"""Replay an offline title search. Does not call Reddit or take an action."""
import os
os.environ.update(HF_HUB_OFFLINE="1", TRANSFORMERS_OFFLINE="1", USE_TF="0",
                  TOKENIZERS_PARALLELISM="false")
from pathlib import Path
import sys
import hashlib
import json
import platform
import argparse

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "web" / "learn"
REV = "1110a243fdf4706b3f48f1d95db1a4f5529b4d41"
MODEL = "sentence-transformers/all-MiniLM-L6-v2"
FILES = {
    "config.json": "953f9c0d463486b10a6871cc2fd59f223b2c70184f49815e7efbcab5d8908b41",
    "tokenizer.json": "be50c3628f2bf5bb5e3a7f17b1f74611b2561a3a27eeab05e5aa30f411572037",
    "1_Pooling/config.json": "4be450dde3b0273bb9787637cfbd28fe04a7ba6ab9d36ac48e92b11e350ffc23",
    "tokenizer_config.json": "acb92769e8195aabd29b7b2137a9e6d6e25c476a4f15aa4355c233426c61576b",
    "special_tokens_map.json": "303df45a03609e4ead04bc3dc1536d0ab19b5358db685b6f3da123d05ec200e3",
    "vocab.txt": "07eced375cec144d27c900241f3e339478dec958f92fddbc551f295c992038a3",
    "model.safetensors": "53aa51172d142c89d9012cce15ae4d6cc0ca6895895114379cacb4fab128d9db"
}


def sha(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()


def run(folder):
    for name, digest in FILES.items():
        if sha(folder / name) != digest:
            raise ValueError("Unexpected file contents: " + name)
    present = {p.relative_to(folder).as_posix() for p in folder.rglob("*") if p.is_file()}
    if present != set(FILES):
        raise ValueError("Use a clean folder with just the seven documented files.")

    import torch
    import transformers
    import tokenizers
    import safetensors
    import torch.nn.functional as F
    from transformers import AutoModel, AutoTokenizer
    torch.set_num_threads(1)
    torch.use_deterministic_algorithms(True)
    torch.manual_seed(0)
    model, info = AutoModel.from_pretrained(
        folder, use_safetensors=True, local_files_only=True, trust_remote_code=False,
        attn_implementation="eager", output_loading_info=True)
    if info["missing_keys"] or info["mismatched_keys"] or info["error_msgs"]:
        raise ValueError("Incomplete checkpoint")
    model = model.float().cpu().eval()
    tokenizer = AutoTokenizer.from_pretrained(folder, use_fast=True,
                                             local_files_only=True, trust_remote_code=False)
    corpus = json.loads((LAB / "inputs.json").read_text())
    papers = corpus["papers"]
    query = corpus["query"]
    # Process each string independently. Excluding candidates never edits embeddings.
    vectors, counts = {}, {}
    with torch.inference_mode():
        for key, text in [("query", query)] + [(p["arxiv"], p["title"]) for p in papers]:
            inputs = tokenizer(text, return_tensors="pt", truncation=True, max_length=256)
            counts[key] = len(inputs.input_ids[0])
            mask = inputs.attention_mask.unsqueeze(-1).float()
            pooled = (model(**inputs).last_hidden_state * mask).sum(1) / mask.sum(1)
            vectors[key] = F.normalize(pooled, p=2, dim=1)[0]
    candidates = [p["arxiv"] for p in papers]
    def ranking(key, ids):
        scores = [{"id": i, "cosine": round(float(torch.dot(vectors[key], vectors[i])), 6)}
                  for i in ids]
        return sorted(scores, key=lambda x: -x["cosine"])

    early = [p["arxiv"] for p in papers if p["submitted"] < "2026-07-18"]
    july = ranking("query", early)
    without = [i for i in early if i != july[0]["id"]]
    return {
        "scope": "Independent title retrieval only. No moderation action or training.",
        "model": MODEL, "revision": REV, "sha256": FILES,
        "weightBytes": (folder / "model.safetensors").stat().st_size,
        "inputsSHA256": sha(LAB / "inputs.json"), "scriptSHA256": sha(Path(__file__)),
        "profile": {"python": platform.python_version(), "platform": platform.system(),
                    "arch": platform.machine(), "torch": str(torch.__version__),
                    "transformers": transformers.__version__, "tokenizers": tokenizers.__version__,
                    "safetensors": safetensors.__version__, "device": "CPU", "threads": 1,
                    "precision": "float32", "attention": "eager", "seed": 0,
                    "pooling": "attention-mask mean, L2 normalized, 384 dimensions",
                    "maxLength": 256, "tokenCounts": counts, "adapters": [],
                    "externalToolsDuringRanking": [], "stateWrites": [],
                    "unusedCheckpointKeys": info["unexpected_keys"]},
        "rankings": {"july": july, "omitFirst": ranking("query", without),
                     "later": ranking("query", candidates),
                     "exactTitle": ranking("2607.14326", early)}
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model_folder", type=Path)
    parser.add_argument("--compare", action="store_true")
    args = parser.parse_args()
    result = run(args.model_folder)
    if args.compare:
        expected = json.loads((LAB / "results.json").read_text())
        for k in ("revision", "inputsSHA256", "scriptSHA256", "sha256"):
            if result[k] != expected[k]:
                sys.exit("Mismatched " + k)
        for name, old in expected["rankings"].items():
            new = result["rankings"][name]
            if [r["id"] for r in new] != [r["id"] for r in old]:
                sys.exit("Different order: " + name)
            if any(abs(a["cosine"] - b["cosine"]) > 0.00001 for a,b in zip(new, old)):
                sys.exit("Score drift: " + name)
        print("All four rankings match within 0.00001. Check environment differences separately.")
        print(json.dumps(result["profile"], indent=2))
    else:
        print(json.dumps(result, indent=2, ensure_ascii=False))
