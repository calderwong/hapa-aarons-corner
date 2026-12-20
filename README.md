# Aaron’s Corner · Project Seed

Repository-linked Kanban and development strategies. **Read-only published projection.**

[Project Seed](https://calderwong.github.io/hapa-aarons-corner/) · [Public board](https://calderwong.github.io/hapa-aarons-corner/board/) · [Source repository](https://github.com/calderwong/hapa-aarons-corner) · [Structured board](board.json) · [Portable viewer](board.html)

Source last updated: **2026-12-20T21:20:05.704Z**. Reviewed publication. Local changes require a new snapshot.

Owner: `hapa-overwatch-kanban` · 406 events · last event `evt_1797801605704_1741493e`.
Source SHA-256: `66eb5ab9085ef3e0915cd1d6aac954125f22b6329bc3a13dfc06afeca86f53dd`. Private log/history and local evidence are intentionally omitted. Git commits retain publication history; these hashes are commitments, not public evidence of private content.

## Development objectives

Each group links to its ten new tasks. Earlier foundations remain in the full board.

**[Human–agent benchmark](https://calderwong.github.io/hapa-aarons-corner/board/#objective/BEN)** — [ADR-20](#ac-96a8bf05-9d38-41f4-826a-a115e901a7f2) · [AC-BEN-001](#ac-09d3d35a-168f-44ad-aa5c-53cf28f671c4) · [AC-BEN-002](#ac-e45bf23b-0415-4f17-b262-b7d07b8ae027) · [AC-BEN-003](#ac-0e475d83-8df2-4030-9759-d5d26844a0df) · [AC-BEN-004](#ac-d7d0fa0b-6356-4562-a52f-42c7c66f7ee2) · [AC-BEN-005](#ac-9f28c179-45a9-4273-bdbf-6a92021e5475) · [AC-BEN-006](#ac-e009f40d-beac-4486-8162-e7babbc142ae) · [AT-33](#ac-ccfa851c-ac99-4338-ac2b-5fb307a67677) · [AT-34](#ac-f2207a0b-a913-4044-a157-e7fd841f60cc) · [EP-17](#ac-2d4d2dec-141d-453b-ae26-73dd10f708f7)

**[Public moderation](https://calderwong.github.io/hapa-aarons-corner/board/#objective/MOD)** — [ADR-21](#ac-f3dce062-fd85-412f-af2f-60ad345cf423) · [AC-MOD-001](#ac-78747903-dc19-4ade-a786-e3dcd86b36df) · [AC-MOD-002](#ac-d5c88e09-fd43-46f6-b2fd-5aeb2a627f8b) · [AC-MOD-003](#ac-8da0a83d-1301-41a7-a076-bc3b625730c3) · [AC-MOD-004](#ac-643812b1-fc7f-4fda-adfd-d504f204541b) · [AC-MOD-005](#ac-a59570e4-2715-4be2-a68e-1d5f0f46df3e) · [AC-MOD-006](#ac-b9df72b3-cfc6-4f58-8d02-10da5d120a2a) · [AT-35](#ac-97da8b14-545a-43f5-bc8e-c87c2939c72e) · [AT-36](#ac-433ca87f-7c21-43ef-9d00-1bc1f0c0c9d8) · [EP-18](#ac-2c700479-a6f5-4ed3-909b-caeb202e7e3b)

**[Learning and value](https://calderwong.github.io/hapa-aarons-corner/board/#objective/VAL)** — [ADR-22](#ac-f3561d30-19c2-4446-bdd1-77febad3af46) · [AC-VAL-001](#ac-342549f6-65e2-4a42-9f48-4cc48586e143) · [AC-VAL-002](#ac-31167a64-ce9e-4b46-8235-d427befd0277) · [AC-VAL-003](#ac-3334371e-0158-4ad3-b0ee-5ff956978fde) · [AC-VAL-004](#ac-2908d54b-6b43-4cc1-9c84-96bded6c8b30) · [AC-VAL-005](#ac-ccef07d5-aa6e-4fc2-9da1-ca86fa347a91) · [AC-VAL-006](#ac-fa5a6c67-0bbe-4b2c-bc80-74d64db60930) · [AT-37](#ac-f70f5388-5c7d-41c3-a584-c22059616695) · [AT-38](#ac-ce4bc67b-8f0b-4d15-bf89-a2c1752051a3) · [EP-19](#ac-b5b6b308-6fc7-458e-a6e2-ccb1d6c79cef)

## Kanban

### Backlog (398)

| Task | Tracks | Prerequisites still open |
| --- | --- | --- |
| [ac-cbb8d2dc-d4a4-47db-85fd-fbde8d780c94](#ac-cbb8d2dc-d4a4-47db-85fd-fbde8d780c94) SIGNALS · Vote and replication semantics | decision | — |
| [ac-2d2b0039-9597-458d-a887-ac8d370e64e5](#ac-2d2b0039-9597-458d-a887-ac8d370e64e5) SERVICE · Service and governance | decision | — |
| [ac-700f69b2-bf48-41ae-a852-ea1a88599a78](#ac-700f69b2-bf48-41ae-a852-ea1a88599a78) RIGHTS · Publication and training | decision | — |
| [ac-f3882395-a051-4eca-91d5-c6bf9f7a5cdd](#ac-f3882395-a051-4eca-91d5-c6bf9f7a5cdd) APPEAL · Independent review | decision | — |
| [ac-5f6c1eef-c79f-4309-88f6-62efb376d2a0](#ac-5f6c1eef-c79f-4309-88f6-62efb376d2a0) ADR-01 · Node.js orchestration with isolated peer/inference workers | decision | — |
| [ac-c1b5f1ff-3adc-4e4b-85d0-5431a65c31cd](#ac-c1b5f1ff-3adc-4e4b-85d0-5431a65c31cd) ADR-02 · Phone PWA, independent data providers and explicit code-origin trust | decision | — |
| [ac-6186bf2c-bc5b-48fb-be14-cc1cd47fa811](#ac-6186bf2c-bc5b-48fb-be14-cc1cd47fa811) ADR-03 · Separate source publication from canonical coordination | decision | — |
| [ac-54cb93eb-00c3-49e3-b3bd-09eca7586c96](#ac-54cb93eb-00c3-49e3-b3bd-09eca7586c96) ADR-04 · Named optional charter views, not global censorship | decision | — |
| [ac-6331d6d4-1dd2-4857-80e1-d00c97b19521](#ac-6331d6d4-1dd2-4857-80e1-d00c97b19521) ADR-05 · Canonical source media and rights before production activation | decision | — |
| [ac-0e73d6f9-b236-44c4-9b19-bf1ceb643303](#ac-0e73d6f9-b236-44c4-9b19-bf1ceb643303) ADR-06 · 10 GB common package plus distributed assignments | decision | — |
| [ac-05ebb69c-0f6b-4e69-957f-ae593bcfd64c](#ac-05ebb69c-0f6b-4e69-957f-ae593bcfd64c) ADR-07 · Zero-price EVM and explicit bootstrap finality | decision | — |
| [ac-4243b537-e480-4fbc-86bf-baf8ffb7222b](#ac-4243b537-e480-4fbc-86bf-baf8ffb7222b) ADR-08 · Three execution slots with qualified reproducibility | decision | — |
| [ac-0c2bab6b-3f38-404d-8418-337d17fe9c61](#ac-0c2bab6b-3f38-404d-8418-337d17fe9c61) ADR-09 · Bitcoin identity ranges and future expansion | decision | — |
| [ac-bc009bce-b4d4-459c-bc91-99a4b8a8a7d6](#ac-bc009bce-b4d4-459c-bc91-99a4b8a8a7d6) ADR-10 · Admission, registration and activation are separate | decision | — |
| [ac-8212ed89-ebd2-4ecb-904f-8921092fa896](#ac-8212ed89-ebd2-4ecb-904f-8921092fa896) ADR-11 · Closed-loop value and anti-farming | decision | — |
| [ac-c6d5def7-52bb-4dd4-8cfc-7c840c35fa07](#ac-c6d5def7-52bb-4dd4-8cfc-7c840c35fa07) ADR-12 · Public RGB artifacts and model selection | decision | — |
| [ac-b29dead6-46d6-40d1-b303-2cde9bddfe3f](#ac-b29dead6-46d6-40d1-b303-2cde9bddfe3f) ADR-13 · Plaintext emoji envelope with optional carriers | decision | — |
| [ac-31302828-90c1-4cc9-9851-98538c93db18](#ac-31302828-90c1-4cc9-9851-98538c93db18) ADR-14 · Durable watchers above the event loop | decision | — |
| [ac-86ebe801-86f2-4632-ba96-12d84e65ba8a](#ac-86ebe801-86f2-4632-ba96-12d84e65ba8a) ADR-15 · Recovery with declared guardians and contextual evidence | decision | — |
| [ac-68900109-c292-42f6-89ae-45fb82b5886d](#ac-68900109-c292-42f6-89ae-45fb82b5886d) ADR-16 · Cryptographic profiles and lower-layer limits | decision | — |
| [ac-522dea57-96ee-4391-a780-3e52b0a7ae82](#ac-522dea57-96ee-4391-a780-3e52b0a7ae82) ADR-17 · Interpretation graph separate from behavior graph | decision | — |
| [ac-ebe22386-77d4-4c04-8189-021200b5df34](#ac-ebe22386-77d4-4c04-8189-021200b5df34) ADR-18 · Learning formats and high-bandwidth interfaces as research | decision | — |
| [ac-d72d8946-662e-4bf7-a8e3-22ffb4ad7ac1](#ac-d72d8946-662e-4bf7-a8e3-22ffb4ad7ac1) ADR-19 · Independent stewardship and emergency limitations | decision | — |
| [ac-3d6e0930-0e77-46f9-b798-733d2171920c](#ac-3d6e0930-0e77-46f9-b798-733d2171920c) AC-CST-001 · No viewpoint suppression | requirement | — |
| [ac-04514c42-85ba-40f3-98cc-fc391aeb5344](#ac-04514c42-85ba-40f3-98cc-fc391aeb5344) AC-CST-002 · No unquestionable authority | requirement | — |
| [ac-8bcd8753-c885-4757-8bab-dd1dd9b94416](#ac-8bcd8753-c885-4757-8bab-dd1dd9b94416) AC-CST-003 · Meaningful exit | requirement | — |
| [ac-63814dc3-a605-42a5-8b59-b5076c7aa1c6](#ac-63814dc3-a605-42a5-8b59-b5076c7aa1c6) AC-CST-004 · Consent to consequential action | requirement | — |
| [ac-9db59823-70c2-407a-ad64-13095e3620f1](#ac-9db59823-70c2-407a-ad64-13095e3620f1) AC-CST-005 · Restriction taxonomy | requirement | — |
| [ac-50da4e81-92e5-4409-bc14-85af5740ba26](#ac-50da4e81-92e5-4409-bc14-85af5740ba26) AC-CST-006 · Correctability | requirement | — |
| [ac-986a2e3b-cd28-41cb-b08c-b1ffec3e99c5](#ac-986a2e3b-cd28-41cb-b08c-b1ffec3e99c5) AC-CST-007 · Protect agency without coercion | requirement | — |
| [ac-7836b300-c4c2-42f9-9538-843c67685bad](#ac-7836b300-c4c2-42f9-9538-843c67685bad) AC-CST-008 · No impossible guarantees | requirement | — |
| [ac-c6cc0a26-7c2d-42b4-be6c-b7dcf9eaa072](#ac-c6cc0a26-7c2d-42b4-be6c-b7dcf9eaa072) AC-CST-009 · Founder independence | requirement | — |
| [ac-1c099482-d22e-4184-a95b-1284cde3a677](#ac-1c099482-d22e-4184-a95b-1284cde3a677) AC-CST-010 · Protected agency is not a capability score | requirement | — |
| [ac-9279e71a-6634-47e2-85be-92f4eda55b5c](#ac-9279e71a-6634-47e2-85be-92f4eda55b5c) AC-UX-001 · Discussion primitives | requirement | — |
| [ac-046238bf-73dd-4061-a3d7-d2761a262a01](#ac-046238bf-73dd-4061-a3d7-d2761a262a01) AC-UX-002 · Public reading and participation | requirement | — |
| [ac-fad861ae-e3e8-419b-a5d7-490440cbd690](#ac-fad861ae-e3e8-419b-a5d7-490440cbd690) AC-UX-003 · Presentation views | requirement | — |
| [ac-f274483b-e926-48dd-8297-0c421d209b5f](#ac-f274483b-e926-48dd-8297-0c421d209b5f) AC-UX-004 · Search and browsing | requirement | — |
| [ac-e37d5d88-1f36-4ca7-9165-245244d178bd](#ac-e37d5d88-1f36-4ca7-9165-245244d178bd) AC-UX-005 · Availability state | requirement | — |
| [ac-9d56b5f9-dc7c-427b-b1f1-812e08775cd3](#ac-9d56b5f9-dc7c-427b-b1f1-812e08775cd3) AC-UX-006 · Support versus funding | requirement | — |
| [ac-b79b49c8-d3e1-4649-9483-bdc7e0323040](#ac-b79b49c8-d3e1-4649-9483-bdc7e0323040) AC-UX-007 · No purchased exposure | requirement | — |
| [ac-98486f97-4263-4ad0-98bd-f92b4f594cfd](#ac-98486f97-4263-4ad0-98bd-f92b4f594cfd) AC-UX-008 · Portable source links | requirement | — |
| [ac-4e42bbf7-f0e4-43d4-bdf0-e8e3e106b2eb](#ac-4e42bbf7-f0e4-43d4-bdf0-e8e3e106b2eb) AC-UX-009 · Notifications | requirement | — |
| [ac-6c4b3a18-ffa4-4d58-afb7-bb00ab117db3](#ac-6c4b3a18-ffa4-4d58-afb7-bb00ab117db3) AC-CHR-001 · Versioned charter | requirement | — |
| [ac-f8465021-214a-4862-b1c0-89b5f3b7dfd3](#ac-f8465021-214a-4862-b1c0-89b5f3b7dfd3) AC-CHR-002 · Visible recommendations | requirement | — |
| [ac-89f71644-1f7b-4d2a-8d1a-c1c930c860aa](#ac-89f71644-1f7b-4d2a-8d1a-c1c930c860aa) AC-CHR-003 · Opt-in charter rendering | requirement | — |
| [ac-e4b36996-9102-46e7-b181-dd142d665d0c](#ac-e4b36996-9102-46e7-b181-dd142d665d0c) AC-CHR-004 · Appeal as a record | requirement | ac-f3882395-a051-4eca-91d5-c6bf9f7a5cdd: backlog |
| [ac-456f9fc8-926b-4aa8-917b-b059c7af4b45](#ac-456f9fc8-926b-4aa8-917b-b059c7af4b45) AC-CHR-005 · Independent action validation | requirement | — |
| [ac-81e136b1-2bec-453c-8aa1-ea8a227401e7](#ac-81e136b1-2bec-453c-8aa1-ea8a227401e7) AC-CHR-006 · No epistemic punishment | requirement | — |
| [ac-69084990-74c4-47c3-9e1f-c068c992515e](#ac-69084990-74c4-47c3-9e1f-c068c992515e) AC-CHR-007 · Protective-case accountability | requirement | — |
| [ac-25697957-2a52-46b4-bc12-181eedc42722](#ac-25697957-2a52-46b4-bc12-181eedc42722) AC-CHR-008 · Nonretroactive rule application | requirement | — |
| [ac-137a8934-83d0-49b9-86ac-10ef27bf441c](#ac-137a8934-83d0-49b9-86ac-10ef27bf441c) AC-DEL-001 · Persistent dossier identity | requirement | — |
| [ac-2771c39e-c306-4b60-942b-1533003e8e82](#ac-2771c39e-c306-4b60-942b-1533003e8e82) AC-DEL-002 · More than two sides | requirement | — |
| [ac-5abe35d0-599d-4c1a-b0d3-ec8aa6be4489](#ac-5abe35d0-599d-4c1a-b0d3-ec8aa6be4489) AC-DEL-003 · Addressable argument graph | requirement | — |
| [ac-227e196b-0cad-47ef-aa73-dca05e77589a](#ac-227e196b-0cad-47ef-aa73-dca05e77589a) AC-DEL-004 · Evidence independence | requirement | — |
| [ac-2b30f713-ab19-4581-820b-1c6e4e13e451](#ac-2b30f713-ab19-4581-820b-1c6e4e13e451) AC-DEL-005 · Uncertainty representation | requirement | — |
| [ac-b30dd3fb-0513-448a-8a2b-22a89cafc9d6](#ac-b30dd3fb-0513-448a-8a2b-22a89cafc9d6) AC-DEL-006 · Fair representation without false balance | requirement | — |
| [ac-3e822fb6-82d0-4c8f-a305-68530e1f5aa9](#ac-3e822fb6-82d0-4c8f-a305-68530e1f5aa9) AC-DEL-007 · Research progression | requirement | — |
| [ac-18b59ef1-8d20-4fe7-b147-bd79e927a1a5](#ac-18b59ef1-8d20-4fe7-b147-bd79e927a1a5) AC-DEL-008 · Frozen evaluation history | requirement | — |
| [ac-d5a39ff0-551a-44c8-acea-49f16670e2a1](#ac-d5a39ff0-551a-44c8-acea-49f16670e2a1) AC-DEL-009 · Progress rather than engagement | requirement | — |
| [ac-706d7d96-270a-4d92-b7aa-baae826298fa](#ac-706d7d96-270a-4d92-b7aa-baae826298fa) AC-AGT-001 · Canonical public roles | requirement | — |
| [ac-62df2e57-338e-46ad-a5d5-e2360a04681e](#ac-62df2e57-338e-46ad-a5d5-e2360a04681e) AC-AGT-002 · Red challenge output | requirement | — |
| [ac-80523cd5-5f0d-4215-bb7a-04b677787995](#ac-80523cd5-5f0d-4215-bb7a-04b677787995) AC-AGT-003 · Blue assessment output | requirement | — |
| [ac-09a88b49-6959-4f9b-967b-aeeb7b8c039b](#ac-09a88b49-6959-4f9b-967b-aeeb7b8c039b) AC-AGT-004 · Green advancement output | requirement | — |
| [ac-90b38fff-da24-4f53-82a6-ec1706f8daba](#ac-90b38fff-da24-4f53-82a6-ec1706f8daba) AC-AGT-005 · Public configuration artifacts | requirement | — |
| [ac-2ed23afd-0c38-45c0-9f8a-0a44586146a7](#ac-2ed23afd-0c38-45c0-9f8a-0a44586146a7) AC-AGT-006 · Context accountability | requirement | — |
| [ac-402e4a3c-14c8-4828-b2a3-2b5df0a4d4d7](#ac-402e4a3c-14c8-4828-b2a3-2b5df0a4d4d7) AC-AGT-007 · No hidden public influence | requirement | — |
| [ac-e66788f1-4ae4-4962-8f4a-35f14aa17358](#ac-e66788f1-4ae4-4962-8f4a-35f14aa17358) AC-AGT-008 · Independent and derived passes | requirement | — |
| [ac-ee8810ab-7393-409f-966d-d736b477e8cc](#ac-ee8810ab-7393-409f-966d-d736b477e8cc) AC-AGT-009 · Bias and limitations register | requirement | — |
| [ac-a29c9f58-3190-4278-9ede-ca6834b35180](#ac-a29c9f58-3190-4278-9ede-ca6834b35180) AC-AGT-010 · Rationale is not proof of cognition | requirement | — |
| [ac-ea3d2537-e739-496c-b2db-bee4eb1ccdac](#ac-ea3d2537-e739-496c-b2db-bee4eb1ccdac) AC-AGT-011 · Agent participation in evolution | requirement | — |
| [ac-8084909d-5563-441b-b7ad-cd37c3fae5bc](#ac-8084909d-5563-441b-b7ad-cd37c3fae5bc) AC-AGT-012 · No doctrinal immunity | requirement | — |
| [ac-eb09cd1d-b07d-4453-9087-6288e7ca4283](#ac-eb09cd1d-b07d-4453-9087-6288e7ca4283) AC-INT-005 · Canonical settlement and projections | requirement | — |
| [ac-ef8359b3-9bcb-45f8-b4bf-9a3450e8372e](#ac-ef8359b3-9bcb-45f8-b4bf-9a3450e8372e) AC-JOB-001 · Self-contained capsule | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-fead2c55-cbce-4b18-90b6-9b141c2bdbc2](#ac-fead2c55-cbce-4b18-90b6-9b141c2bdbc2) AC-JOB-002 · Exploration versus replay | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-210819df-5e77-4665-bbc2-d2a17f365b52](#ac-210819df-5e77-4665-bbc2-d2a17f365b52) AC-JOB-003 · Three funded executions | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-855d230f-5b2a-4a0e-a4da-2bbd3bac9519](#ac-855d230f-5b2a-4a0e-a4da-2bbd3bac9519) AC-JOB-004 · Leased assignments | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-2328b0a1-50f8-407a-a2d9-4bd4c1750680](#ac-2328b0a1-50f8-407a-a2d9-4bd4c1750680) AC-JOB-005 · Commit and reveal | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-a7fc9aad-37b1-4094-a1e1-33b8dbe6a05f](#ac-a7fc9aad-37b1-4094-a1e1-33b8dbe6a05f) AC-JOB-006 · Pay for procedure not conclusion | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-642a88a1-0358-4a08-b574-e6ac4cf6247a](#ac-642a88a1-0358-4a08-b574-e6ac4cf6247a) AC-JOB-007 · Reproducibility profiles | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-5185b6ec-b973-4dd4-a6bc-2da27fdbe7ad](#ac-5185b6ec-b973-4dd4-a6bc-2da27fdbe7ad) AC-JOB-008 · Limited independence claim | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-06d69ec9-5f8f-465f-86c6-46f9ecf5f8e4](#ac-06d69ec9-5f8f-465f-86c6-46f9ecf5f8e4) AC-JOB-009 · Budget and deduplication | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-3df95803-5afd-4a63-90a0-17ebba2c3d53](#ac-3df95803-5afd-4a63-90a0-17ebba2c3d53) AC-JOB-010 · Enrichment state | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-5227de9d-7fec-453b-97e8-808cd50464a6](#ac-5227de9d-7fec-453b-97e8-808cd50464a6) AC-JOB-011 · Settlement and disputes | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-3c78bbbb-cb1c-4ffc-9686-44ae41df6c42](#ac-3c78bbbb-cb1c-4ffc-9686-44ae41df6c42) AC-JOB-012 · Non-inference contributions | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-01c2c6e6-dce1-458d-a173-febb52a7fc10](#ac-01c2c6e6-dce1-458d-a173-febb52a7fc10) AC-FRM-001 · Canonical equal-weight unit | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-cb4f34d6-ddcc-4f2e-8419-a5f9317c88c2](#ac-cb4f34d6-ddcc-4f2e-8419-a5f9317c88c2) AC-FRM-002 · Restricted movement | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-ab6e9791-9e89-421a-ae0f-0fd9ae3e63b9](#ac-ab6e9791-9e89-421a-ae0f-0fd9ae3e63b9) AC-FRM-003 · Earning identity spends | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-f68b0f32-ae8d-4298-911a-83f388dbbc3d](#ac-f68b0f32-ae8d-4298-911a-83f388dbbc3d) AC-FRM-004 · Conservation within an epoch | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-4f46da93-1b74-471e-90d4-d67f7853e50b](#ac-4f46da93-1b74-471e-90d4-d67f7853e50b) AC-FRM-005 · No influence purchase | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-10441051-8627-4cee-a57d-25c3195e0aad](#ac-10441051-8627-4cee-a57d-25c3195e0aad) AC-FRM-006 · No ownership of media | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-fcfba9c7-56fa-412c-bb5c-f723d32e04c9](#ac-fcfba9c7-56fa-412c-bb5c-f723d32e04c9) AC-FRM-007 · Separate high-water counters | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-ffc3212b-2d83-4669-985b-1c5119bcac2c](#ac-ffc3212b-2d83-4669-985b-1c5119bcac2c) AC-FRM-008 · Anti-circular activity | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-abb49451-193e-42ae-b38f-144e192bbc0a](#ac-abb49451-193e-42ae-b38f-144e192bbc0a) AC-FRM-009 · Disagreement is not destructive spending | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-44b62fde-1436-414e-9459-8f0b62974200](#ac-44b62fde-1436-414e-9459-8f0b62974200) AC-FRM-010 · Governed supply activation | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-76d0d814-0d83-4a35-84c1-e0d3b6a099b8](#ac-76d0d814-0d83-4a35-84c1-e0d3b6a099b8) AC-FRM-011 · Bootstrap reserve | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-64afc6d2-161b-4eb8-8dea-5ab410d557a8](#ac-64afc6d2-161b-4eb8-8dea-5ab410d557a8) AC-FRM-012 · No reward for resource waste | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-399231d4-e184-4cff-9170-8fdca799809f](#ac-399231d4-e184-4cff-9170-8fdca799809f) AC-FRM-013 · Loss and inactivity policy | requirement | ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog |
| [ac-9887b80b-b49c-4e16-8288-c28bc13c78c7](#ac-9887b80b-b49c-4e16-8288-c28bc13c78c7) AC-MED-001 · Foundational corpus | requirement | — |
| [ac-ae689eb3-80ec-4630-8b72-c7e70bc9a4d2](#ac-ae689eb3-80ec-4630-8b72-c7e70bc9a4d2) AC-MED-002 · Rights gate | requirement | — |
| [ac-ad9ab224-a2d7-467b-a98d-fe0547da80c3](#ac-ad9ab224-a2d7-467b-a98d-fe0547da80c3) AC-MED-003 · Canonical edition | requirement | — |
| [ac-643446c0-335d-4d78-9c1b-ad04a985c80f](#ac-643446c0-335d-4d78-9c1b-ad04a985c80f) AC-MED-004 · Occurrence identity | requirement | — |
| [ac-eb439783-17cd-47b0-be8f-dbc82a59a640](#ac-eb439783-17cd-47b0-be8f-dbc82a59a640) AC-MED-005 · Bounded storage representation | requirement | — |
| [ac-2e59a752-0822-405c-86b0-ad17ba2f1f7a](#ac-2e59a752-0822-405c-86b0-ad17ba2f1f7a) AC-MED-006 · Complete credits | requirement | — |
| [ac-0d9809d2-c2ca-4acc-893b-4abcbebde0e2](#ac-0d9809d2-c2ca-4acc-893b-4abcbebde0e2) AC-MED-007 · Shared-media order | requirement | — |
| [ac-486e4082-65b8-4722-9f25-51be52300a76](#ac-486e4082-65b8-4722-9f25-51be52300a76) AC-MED-008 · No canon compulsion | requirement | — |
| [ac-697546fd-3a93-43af-91ab-f310de434471](#ac-697546fd-3a93-43af-91ab-f310de434471) AC-MED-009 · Expansion constraints | requirement | — |
| [ac-c25c2e45-61a1-4f24-a2ef-ac5728cfe353](#ac-c25c2e45-61a1-4f24-a2ef-ac5728cfe353) AC-MED-010 · Finite common-storage policy | requirement | — |
| [ac-e60799b1-53a1-46cc-aee7-3696fce25a67](#ac-e60799b1-53a1-46cc-aee7-3696fce25a67) AC-BIT-001 · Ordered coordinates | requirement | — |
| [ac-a1645c33-4a3e-4199-85fe-b8d6493c83ec](#ac-a1645c33-4a3e-4199-85fe-b8d6493c83ec) AC-BIT-002 · Reserved role coordinates | requirement | — |
| [ac-09303525-4331-4ea0-b21d-ef4a4ccbd01a](#ac-09303525-4331-4ea0-b21d-ef4a4ccbd01a) AC-BIT-003 · Frame-coordinate mapping | requirement | — |
| [ac-1a65730a-2ebe-48d3-9f39-eb66ba0f2e90](#ac-1a65730a-2ebe-48d3-9f39-eb66ba0f2e90) AC-BIT-004 · Future coordinate policy | requirement | — |
| [ac-ddb92368-be5f-4d8f-9597-eaee1db9088a](#ac-ddb92368-be5f-4d8f-9597-eaee1db9088a) AC-BIT-005 · Discovery is not authority | requirement | — |
| [ac-73fa36f8-2cb2-46e3-b876-5a7379cb8bed](#ac-73fa36f8-2cb2-46e3-b876-5a7379cb8bed) AC-BIT-006 · Naming versus timestamping | requirement | — |
| [ac-d0eadc81-479b-41e4-85e9-87f8f0c00e25](#ac-d0eadc81-479b-41e4-85e9-87f8f0c00e25) AC-BIT-007 · Reorganizations and verification | requirement | — |
| [ac-86fd07fc-c207-480b-b1ed-66769e9a17e1](#ac-86fd07fc-c207-480b-b1ed-66769e9a17e1) AC-BIT-008 · Recoverable discovery | requirement | — |
| [ac-6963e9c3-3ca7-4fd1-a979-9731766b408e](#ac-6963e9c3-3ca7-4fd1-a979-9731766b408e) AC-STO-001 · 10 GB commitment | requirement | — |
| [ac-8a2383e3-1f8a-422b-a381-51a2de4ada1d](#ac-8a2383e3-1f8a-422b-a381-51a2de4ada1d) AC-STO-002 · Common plus distributed corpus | requirement | — |
| [ac-73e676a9-672d-478e-bccb-334dc2d35c8a](#ac-73e676a9-672d-478e-bccb-334dc2d35c8a) AC-STO-003 · Preservation scheduler | requirement | ac-cbb8d2dc-d4a4-47db-85fd-fbde8d780c94: backlog |
| [ac-ad6fc008-3285-4ba1-90af-20b08e8a3472](#ac-ad6fc008-3285-4ba1-90af-20b08e8a3472) AC-STO-004 · Custody commitments | requirement | — |
| [ac-357f021c-b484-4ef3-acb2-3f96c2091b4d](#ac-357f021c-b484-4ef3-acb2-3f96c2091b4d) AC-STO-005 · Honest availability | requirement | — |
| [ac-522b0866-05a5-486e-9c32-d9c4756d96c5](#ac-522b0866-05a5-486e-9c32-d9c4756d96c5) AC-STO-006 · Independent transport | requirement | — |
| [ac-d46f36a3-5321-4bb7-ab5a-a048f6ff5b3d](#ac-d46f36a3-5321-4bb7-ab5a-a048f6ff5b3d) AC-STO-007 · Local eviction versus history | requirement | — |
| [ac-f3735f14-82d9-4366-8436-d16e4ec64dd0](#ac-f3735f14-82d9-4366-8436-d16e4ec64dd0) AC-STO-008 · Budget and safety controls | requirement | — |
| [ac-64ad0924-ba8d-4024-b8bc-90b18b896f9d](#ac-64ad0924-ba8d-4024-b8bc-90b18b896f9d) AC-STO-009 · Verified delivery rewards | requirement | — |
| [ac-634bcf80-14e1-4877-a5c6-f7f0c54fd1b4](#ac-634bcf80-14e1-4877-a5c6-f7f0c54fd1b4) AC-STO-010 · Archive scale | requirement | — |
| [ac-bfa705ce-be2b-40e6-a8bf-6e1432cc6eb1](#ac-bfa705ce-be2b-40e6-a8bf-6e1432cc6eb1) AC-IDN-001 · Persistent identity and keys | requirement | — |
| [ac-72cc20da-c5f2-4033-b4e1-b0a06f055ae3](#ac-72cc20da-c5f2-4033-b4e1-b0a06f055ae3) AC-IDN-002 · Pseudonym separation | requirement | — |
| [ac-92857650-83cb-48ba-8345-dedced774345](#ac-92857650-83cb-48ba-8345-dedced774345) AC-IDN-003 · No provider-held root key | requirement | — |
| [ac-ed82d2bb-a3e2-4835-8cd0-bb460c78063c](#ac-ed82d2bb-a3e2-4835-8cd0-bb460c78063c) AC-IDN-004 · Three-seat Campfire | requirement | — |
| [ac-d03ccf95-d8af-4fab-b1b2-0bc7c7c91f8f](#ac-d03ccf95-d8af-4fab-b1b2-0bc7c7c91f8f) AC-IDN-005 · Physical Campfire ritual | requirement | — |
| [ac-4b54ea4c-20c4-4be5-abf2-91cbf5179f98](#ac-4b54ea4c-20c4-4be5-abf2-91cbf5179f98) AC-IDN-006 · PWA-compatible ceremony | requirement | — |
| [ac-28359d03-b93a-45c3-8cf3-9fc2cb7d22a4](#ac-28359d03-b93a-45c3-8cf3-9fc2cb7d22a4) AC-IDN-007 · Recovery policy in advance | requirement | — |
| [ac-5abd27e2-9e2f-41a9-b1cb-48e797de4886](#ac-5abd27e2-9e2f-41a9-b1cb-48e797de4886) AC-IDN-008 · New-key binding | requirement | — |
| [ac-9446297c-ccca-4068-a75f-e6b7ffced219](#ac-9446297c-ccca-4068-a75f-e6b7ffced219) AC-IDN-009 · Fresh contextual evidence | requirement | — |
| [ac-62cf1eec-50f2-4e4d-9373-28b14a1ef4e1](#ac-62cf1eec-50f2-4e4d-9373-28b14a1ef4e1) AC-IDN-010 · Sensitive evidence policy | requirement | — |
| [ac-a6d69553-1e8e-4d3d-bd27-ec747e3226e0](#ac-a6d69553-1e8e-4d3d-bd27-ec747e3226e0) AC-IDN-011 · Succession is not seizure | requirement | — |
| [ac-75281868-7d05-40af-a29c-b2321464e2ef](#ac-75281868-7d05-40af-a29c-b2321464e2ef) AC-EMO-001 · Plaintext base protocol | requirement | — |
| [ac-2c0e640b-48cb-49d3-b843-44f53bdc2945](#ac-2c0e640b-48cb-49d3-b843-44f53bdc2945) AC-EMO-002 · Exact alias registry | requirement | — |
| [ac-c7ef531f-29dc-49f5-ba75-2c4e945cba75](#ac-c7ef531f-29dc-49f5-ba75-2c4e945cba75) AC-EMO-003 · Envelope and carrier separation | requirement | — |
| [ac-c0d58a3c-f09c-4ae2-b1d1-226da014bfe1](#ac-c0d58a3c-f09c-4ae2-b1d1-226da014bfe1) AC-EMO-004 · Attention routing | requirement | — |
| [ac-d2ef4a75-93ed-413e-a32a-ababa9f0aa79](#ac-d2ef4a75-93ed-413e-a32a-ababa9f0aa79) AC-EMO-005 · Compound semantics | requirement | — |
| [ac-60993c5a-07e4-4758-a8fa-957a3f91eba8](#ac-60993c5a-07e4-4758-a8fa-957a3f91eba8) AC-EMO-006 · Quoted and malformed input | requirement | — |
| [ac-d0c91a6e-0fa2-4d6c-9ca0-7944d5d12b1f](#ac-d0c91a6e-0fa2-4d6c-9ca0-7944d5d12b1f) AC-EMO-007 · Inspectable expansion | requirement | — |
| [ac-3271822f-2589-4402-8ac6-1db27cb7db0c](#ac-3271822f-2589-4402-8ac6-1db27cb7db0c) AC-EMO-008 · Algorithm agility | requirement | — |
| [ac-eefa8d1d-f52a-4445-8c98-eafc6de448f1](#ac-eefa8d1d-f52a-4445-8c98-eafc6de448f1) AC-LOP-001 · Persistent declaration | requirement | — |
| [ac-8506bb86-519b-41bb-86ca-b21edf656dce](#ac-8506bb86-519b-41bb-86ca-b21edf656dce) AC-LOP-002 · Quiet-period checks | requirement | — |
| [ac-d574375a-831f-4bf9-a4fc-3879c7518ae0](#ac-d574375a-831f-4bf9-a4fc-3879c7518ae0) AC-LOP-003 · Priority readiness capacity | requirement | — |
| [ac-492c0091-8c44-485c-a19f-b1c78e19f5e3](#ac-492c0091-8c44-485c-a19f-b1c78e19f5e3) AC-LOP-004 · Bounded queues | requirement | — |
| [ac-96ccf85f-7415-4b3c-9a47-ac1abdbaacbe](#ac-96ccf85f-7415-4b3c-9a47-ac1abdbaacbe) AC-LOP-005 · Short coordinators | requirement | — |
| [ac-31209b60-af71-490e-ad07-ef59724aef54](#ac-31209b60-af71-490e-ad07-ef59724aef54) AC-LOP-006 · Idempotent effects | requirement | — |
| [ac-d146f869-9624-44de-bade-cfe880f3d294](#ac-d146f869-9624-44de-bade-cfe880f3d294) AC-LOP-007 · Stale results | requirement | — |
| [ac-62e5dc04-2d47-411e-9262-d3fa5bd388ec](#ac-62e5dc04-2d47-411e-9262-d3fa5bd388ec) AC-LOP-008 · Lifecycle and termination | requirement | — |
| [ac-de6ebed2-3f86-450d-9992-80c38bbaf90c](#ac-de6ebed2-3f86-450d-9992-80c38bbaf90c) AC-LOP-009 · Runtime order is local | requirement | — |
| [ac-8874dfc3-ff00-4c9a-a007-ae65dfc36682](#ac-8874dfc3-ff00-4c9a-a007-ae65dfc36682) AC-LOP-010 · Execution trace views | requirement | — |
| [ac-f7527e7c-8d20-4534-93e0-181f5b665022](#ac-f7527e7c-8d20-4534-93e0-181f5b665022) AC-CUL-001 · Historical curated working memory | requirement | — |
| [ac-a3176b51-9af5-4331-a7f9-b132e8bec8b6](#ac-a3176b51-9af5-4331-a7f9-b132e8bec8b6) AC-CUL-002 · Cultivation cycle | requirement | — |
| [ac-be55fc24-8958-4279-b61b-588d026ffc72](#ac-be55fc24-8958-4279-b61b-588d026ffc72) AC-CUL-003 · Interpretation before execution | requirement | — |
| [ac-205713e8-cbcd-4f16-8b50-00e9b03d5aaa](#ac-205713e8-cbcd-4f16-8b50-00e9b03d5aaa) AC-CUL-004 · Bitemporal interpretation | requirement | — |
| [ac-e2ec0972-8806-448e-b765-4960ebd7fed5](#ac-e2ec0972-8806-448e-b765-4960ebd7fed5) AC-CUL-005 · Snapshot lineage | requirement | — |
| [ac-9b2ad828-66e2-4ebc-b324-0b607643a667](#ac-9b2ad828-66e2-4ebc-b324-0b607643a667) AC-CUL-006 · Evidence of transfer | requirement | — |
| [ac-caaa6674-fbcb-47f8-8a89-df858e75b25f](#ac-caaa6674-fbcb-47f8-8a89-df858e75b25f) AC-CUL-007 · No invented consent or arrival | requirement | — |
| [ac-8b6672e3-f221-4900-b92e-038763ce39e8](#ac-8b6672e3-f221-4900-b92e-038763ce39e8) AC-LRN-001 · One behavior multiple views | requirement | — |
| [ac-ade84bf2-0235-4116-ac40-1ad5a6a6dc4b](#ac-ade84bf2-0235-4116-ac40-1ad5a6a6dc4b) AC-LRN-002 · Resource cards | requirement | — |
| [ac-26b1cf1b-7b6f-450d-85be-c65c89369623](#ac-26b1cf1b-7b6f-450d-85be-c65c89369623) AC-LRN-003 · Play mode separation | requirement | — |
| [ac-278e2e61-873f-4699-abfb-234871b71949](#ac-278e2e61-873f-4699-abfb-234871b71949) AC-LRN-004 · Evolving playgroup benchmark | research | — |
| [ac-e14cca6c-71a7-43b3-9091-ad26f8083c97](#ac-e14cca6c-71a7-43b3-9091-ad26f8083c97) AC-LRN-005 · Reciprocal personal-agent learning | requirement | — |
| [ac-134d0a12-9294-401d-b07c-308bd7a1e90b](#ac-134d0a12-9294-401d-b07c-308bd7a1e90b) AC-LRN-006 · Multimodal protocol experiments | research | — |
| [ac-71c6dbcb-8280-40cc-bc3a-d132fbc47170](#ac-71c6dbcb-8280-40cc-bc3a-d132fbc47170) AC-LRN-007 · Safety and inclusion in games | requirement | — |
| [ac-7cc348aa-43ea-4f49-95e7-c51f4c7c3cfb](#ac-7cc348aa-43ea-4f49-95e7-c51f4c7c3cfb) AC-GOV-001 · Published proposal lifecycle | requirement | — |
| [ac-9ac8843e-fa14-42a8-beda-44e4a0c2f8c0](#ac-9ac8843e-fa14-42a8-beda-44e4a0c2f8c0) AC-GOV-002 · Separate franchise from money | requirement | — |
| [ac-7d31f78f-e828-46a1-94d7-630dff964676](#ac-7d31f78f-e828-46a1-94d7-630dff964676) AC-GOV-003 · Human and agent participation | requirement | — |
| [ac-fb996970-19b5-437d-9a16-79b7cd67fa38](#ac-fb996970-19b5-437d-9a16-79b7cd67fa38) AC-GOV-004 · Bootstrap legitimacy | requirement | ac-2d2b0039-9597-458d-a887-ac8d370e64e5: backlog |
| [ac-305cb283-321e-4806-bbcd-1e369df2b0bf](#ac-305cb283-321e-4806-bbcd-1e369df2b0bf) AC-GOV-005 · Affected-party review | requirement | — |
| [ac-512fca8c-d328-4d13-9c35-d78329226a94](#ac-512fca8c-d328-4d13-9c35-d78329226a94) AC-GOV-006 · Emergency scope | requirement | — |
| [ac-a51fd9f9-1acb-42f8-bb01-15417813b5cf](#ac-a51fd9f9-1acb-42f8-bb01-15417813b5cf) AC-GOV-007 · Revise without erasing | requirement | — |
| [ac-2c17cc0c-ebf8-4f6d-b890-6eb2efac234a](#ac-2c17cc0c-ebf8-4f6d-b890-6eb2efac234a) AC-GOV-008 · Fork and compatibility | requirement | — |
| [ac-74a616bc-d207-4e9d-ad4a-45f2947b6f24](#ac-74a616bc-d207-4e9d-ad4a-45f2947b6f24) AC-GOV-009 · Independent releases and custody | requirement | — |
| [ac-04d6165f-9094-45e4-9d9d-42a48c52ca6a](#ac-04d6165f-9094-45e4-9d9d-42a48c52ca6a) AC-SUP-001 · Attribution travels | requirement | — |
| [ac-2446014a-a1e8-4630-a9f5-bdf8f71e2cf1](#ac-2446014a-a1e8-4630-a9f5-bdf8f71e2cf1) AC-SUP-002 · Separate monetary domain | requirement | — |
| [ac-9a92be8d-f329-4828-ad95-86141acc944b](#ac-9a92be8d-f329-4828-ad95-86141acc944b) AC-SUP-003 · No invented endorsement | requirement | — |
| [ac-61ba79cc-3d3d-4915-a8f0-d582318461c0](#ac-61ba79cc-3d3d-4915-a8f0-d582318461c0) AC-SUP-004 · Training-use declarations | requirement | ac-700f69b2-bf48-41ae-a852-ea1a88599a78: backlog |
| [ac-816307d8-fa46-4e27-8a2e-81e34bfe5eae](#ac-816307d8-fa46-4e27-8a2e-81e34bfe5eae) AC-SUP-005 · Private experiments are not datasets | requirement | — |
| [ac-f9fc219b-8172-4e82-adfc-bfcb187fdbc8](#ac-f9fc219b-8172-4e82-adfc-bfcb187fdbc8) AC-SUP-006 · Public replay and rights limits | requirement | — |
| [ac-cc3ebab7-6da9-4c10-9baf-a90f142dcf6d](#ac-cc3ebab7-6da9-4c10-9baf-a90f142dcf6d) AC-INT-001 · Single cross-platform install | requirement | — |
| [ac-4cbd780b-0cb8-4cf5-85fd-4f92197cb87a](#ac-4cbd780b-0cb8-4cf5-85fd-4f92197cb87a) AC-INT-002 · Runtime isolation | requirement | — |
| [ac-d250c262-ae40-448a-af67-7bd767bc5201](#ac-d250c262-ae40-448a-af67-7bd767bc5201) AC-INT-003 · Phone PWA | requirement | — |
| [ac-46133125-0f7f-44d0-a319-9f2841ca5963](#ac-46133125-0f7f-44d0-a319-9f2841ca5963) AC-INT-004 · Origin trust and failover | requirement | — |
| [ac-f1e0f28d-fba7-4454-9ba4-42fcfab3c7d7](#ac-f1e0f28d-fba7-4454-9ba4-42fcfab3c7d7) AC-INT-006 · Metered zero-price EVM | requirement | — |
| [ac-b260577d-74d4-43dc-a358-00f0498b29ea](#ac-b260577d-74d4-43dc-a358-00f0498b29ea) AC-INT-007 · Hapa adapters not lock-in | requirement | — |
| [ac-6f1593f3-6ca8-4acf-aa29-7fdbca29945c](#ac-6f1593f3-6ca8-4acf-aa29-7fdbca29945c) AC-INT-008 · API and contract discipline | requirement | — |
| [ac-81586c1d-f894-4712-945c-aed08299dc22](#ac-81586c1d-f894-4712-945c-aed08299dc22) AC-SEC-001 · Untrusted-content boundary | requirement | — |
| [ac-77fee655-3133-4b39-b2ad-8bc885f6f86d](#ac-77fee655-3133-4b39-b2ad-8bc885f6f86d) AC-SEC-002 · Plain-language write approval | requirement | — |
| [ac-99a88a53-3eb1-48b5-b8c5-672b50fd6ecd](#ac-99a88a53-3eb1-48b5-b8c5-672b50fd6ecd) AC-SEC-003 · Owner-enrolled observation | requirement | — |
| [ac-aefb44b0-81ad-4dff-8fde-38b1477f7071](#ac-aefb44b0-81ad-4dff-8fde-38b1477f7071) AC-SEC-004 · Secret separation | requirement | — |
| [ac-49e6834e-ada3-4304-aaeb-7ab7ed77f70d](#ac-49e6834e-ada3-4304-aaeb-7ab7ed77f70d) AC-SEC-005 · Safe parsing and media handling | requirement | — |
| [ac-64ed26a3-730f-45fa-a258-07fa079bad10](#ac-64ed26a3-730f-45fa-a258-07fa079bad10) AC-SEC-006 · Capture and Sybil visibility | requirement | — |
| [ac-3f6579c8-ccea-46be-a1d9-1ba9bf3db028](#ac-3f6579c8-ccea-46be-a1d9-1ba9bf3db028) AC-SEC-007 · Crypto agility without downgrade | requirement | — |
| [ac-9574a2ef-f7a7-41bb-b2f7-dfd5f7caf3f3](#ac-9574a2ef-f7a7-41bb-b2f7-dfd5f7caf3f3) AC-SEC-008 · No private exfiltration by public agents | requirement | — |
| [ac-5e9329ce-1515-4b0b-8526-682eed1e050a](#ac-5e9329ce-1515-4b0b-8526-682eed1e050a) AC-SEC-009 · Independent review | requirement | — |
| [ac-e6d5f774-4ac6-43bd-a85d-0668568b8ebb](#ac-e6d5f774-4ac6-43bd-a85d-0668568b8ebb) AC-NFR-001 · Measured test profiles | requirement | — |
| [ac-d2ad1c79-7160-4b9b-aeeb-dd92b21d2b23](#ac-d2ad1c79-7160-4b9b-aeeb-dd92b21d2b23) AC-NFR-002 · Interactive latency | requirement | — |
| [ac-ab59f216-0600-47c0-8518-899130359ab0](#ac-ab59f216-0600-47c0-8518-899130359ab0) AC-NFR-003 · Search responsiveness | requirement | — |
| [ac-5263c635-da93-4c9f-aab9-7270be2686fe](#ac-5263c635-da93-4c9f-aab9-7270be2686fe) AC-NFR-004 · Failover visibility | requirement | — |
| [ac-78ff4011-0aa6-44d3-b2fc-8d27f0270154](#ac-78ff4011-0aa6-44d3-b2fc-8d27f0270154) AC-NFR-005 · Integrity and durability | requirement | — |
| [ac-eaf8886b-901f-403b-be4c-4f5b21601b8f](#ac-eaf8886b-901f-403b-be4c-4f5b21601b8f) AC-NFR-006 · Accessibility | requirement | — |
| [ac-feb13052-c41d-4c58-bfde-8b154c4d90d0](#ac-feb13052-c41d-4c58-bfde-8b154c4d90d0) AC-NFR-007 · Observability with privacy | requirement | — |
| [ac-7d75e3b4-74c0-4dd7-a97b-168b41de1f86](#ac-7d75e3b4-74c0-4dd7-a97b-168b41de1f86) AC-NFR-008 · Reproducible releases | requirement | — |
| [ac-2fb6c301-b84d-49a0-9a4f-c1ee10512b20](#ac-2fb6c301-b84d-49a0-9a4f-c1ee10512b20) AC-NFR-009 · No silent single point of failure | requirement | — |
| [ac-966815e9-d087-41b9-99e3-01128e8cdf18](#ac-966815e9-d087-41b9-99e3-01128e8cdf18) EP-01 · Freeze conformance vocabulary and fixtures | epic | ac-3d6e0930-0e77-46f9-b798-733d2171920c: backlog; ac-04514c42-85ba-40f3-98cc-fc391aeb5344: backlog; ac-986a2e3b-cd28-41cb-b08c-b1ffec3e99c5: backlog; ac-7836b300-c4c2-42f9-9538-843c67685bad: backlog; ac-1c099482-d22e-4184-a95b-1284cde3a677: backlog; ac-ae689eb3-80ec-4630-8b72-c7e70bc9a4d2: backlog; ac-ad9ab224-a2d7-467b-a98d-fe0547da80c3: backlog; ac-7cc348aa-43ea-4f49-95e7-c51f4c7c3cfb: backlog; ac-e6d5f774-4ac6-43bd-a85d-0668568b8ebb: backlog |
| [ac-50fea73d-a70f-4887-b57e-51a065ddb147](#ac-50fea73d-a70f-4887-b57e-51a065ddb147) EP-02 · Hapa integration inventory | epic | ac-966815e9-d087-41b9-99e3-01128e8cdf18: backlog |
| [ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c](#ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c) EP-03 · Source event, identity and replay core | epic | ac-966815e9-d087-41b9-99e3-01128e8cdf18: backlog; ac-50fea73d-a70f-4887-b57e-51a065ddb147: backlog; ac-8bcd8753-c885-4757-8bab-dd1dd9b94416: backlog; ac-63814dc3-a605-42a5-8b59-b5076c7aa1c6: backlog; ac-9db59823-70c2-407a-ad64-13095e3620f1: backlog; ac-bfa705ce-be2b-40e6-a8bf-6e1432cc6eb1: backlog; ac-72cc20da-c5f2-4033-b4e1-b0a06f055ae3: backlog; ac-92857650-83cb-48ba-8345-dedced774345: backlog; ac-75281868-7d05-40af-a29c-b2321464e2ef: backlog; ac-2c0e640b-48cb-49d3-b843-44f53bdc2945: backlog; ac-c7ef531f-29dc-49f5-ba75-2c4e945cba75: backlog; ac-c0d58a3c-f09c-4ae2-b1d1-226da014bfe1: backlog; ac-d2ef4a75-93ed-413e-a32a-ababa9f0aa79: backlog; ac-60993c5a-07e4-4758-a8fa-957a3f91eba8: backlog; ac-d0c91a6e-0fa2-4d6c-9ca0-7944d5d12b1f: backlog; ac-eefa8d1d-f52a-4445-8c98-eafc6de448f1: backlog; ac-8506bb86-519b-41bb-86ca-b21edf656dce: backlog; ac-d574375a-831f-4bf9-a4fc-3879c7518ae0: backlog; ac-492c0091-8c44-485c-a19f-b1c78e19f5e3: backlog; ac-96ccf85f-7415-4b3c-9a47-ac1abdbaacbe: backlog; ac-cc3ebab7-6da9-4c10-9baf-a90f142dcf6d: backlog; ac-4cbd780b-0cb8-4cf5-85fd-4f92197cb87a: backlog; ac-d250c262-ae40-448a-af67-7bd767bc5201: backlog; ac-46133125-0f7f-44d0-a319-9f2841ca5963: backlog; ac-b260577d-74d4-43dc-a358-00f0498b29ea: backlog; ac-6f1593f3-6ca8-4acf-aa29-7fdbca29945c: backlog; ac-81586c1d-f894-4712-945c-aed08299dc22: backlog; ac-77fee655-3133-4b39-b2ad-8bc885f6f86d: backlog; ac-99a88a53-3eb1-48b5-b8c5-672b50fd6ecd: backlog; ac-aefb44b0-81ad-4dff-8fde-38b1477f7071: backlog; ac-49e6834e-ada3-4304-aaeb-7ab7ed77f70d: backlog |
| [ac-3d3adbff-538e-457d-9bde-cbeb5bdade2e](#ac-3d3adbff-538e-457d-9bde-cbeb5bdade2e) EP-04 · Peer transport and bounded custody | epic | ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c: backlog; ac-9887b80b-b49c-4e16-8288-c28bc13c78c7: backlog; ac-643446c0-335d-4d78-9c1b-ad04a985c80f: backlog; ac-eb439783-17cd-47b0-be8f-dbc82a59a640: backlog; ac-2e59a752-0822-405c-86b0-ad17ba2f1f7a: backlog; ac-e60799b1-53a1-46cc-aee7-3696fce25a67: backlog; ac-a1645c33-4a3e-4199-85fe-b8d6493c83ec: backlog; ac-09303525-4331-4ea0-b21d-ef4a4ccbd01a: backlog; ac-ddb92368-be5f-4d8f-9597-eaee1db9088a: backlog; ac-6963e9c3-3ca7-4fd1-a979-9731766b408e: backlog; ac-8a2383e3-1f8a-422b-a381-51a2de4ada1d: backlog; ac-73e676a9-672d-478e-bccb-334dc2d35c8a: backlog; ac-ad6fc008-3285-4ba1-90af-20b08e8a3472: backlog; ac-357f021c-b484-4ef3-acb2-3f96c2091b4d: backlog; ac-522b0866-05a5-486e-9c32-d9c4756d96c5: backlog; ac-d46f36a3-5321-4bb7-ab5a-a048f6ff5b3d: backlog; ac-f3735f14-82d9-4366-8436-d16e4ec64dd0: backlog |
| [ac-14ca0e99-6acb-45ca-8a76-7c15a12ee8f5](#ac-14ca0e99-6acb-45ca-8a76-7c15a12ee8f5) EP-05 · Desktop package and PWA journeys | epic | ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c: backlog; ac-3d3adbff-538e-457d-9bde-cbeb5bdade2e: backlog; ac-9279e71a-6634-47e2-85be-92f4eda55b5c: backlog; ac-046238bf-73dd-4061-a3d7-d2761a262a01: backlog; ac-fad861ae-e3e8-419b-a5d7-490440cbd690: backlog; ac-f274483b-e926-48dd-8297-0c421d209b5f: backlog; ac-e37d5d88-1f36-4ca7-9165-245244d178bd: backlog; ac-b79b49c8-d3e1-4649-9483-bdc7e0323040: backlog; ac-98486f97-4263-4ad0-98bd-f92b4f594cfd: backlog; ac-6c4b3a18-ffa4-4d58-afb7-bb00ab117db3: backlog; ac-89f71644-1f7b-4d2a-8d1a-c1c930c860aa: backlog; ac-706d7d96-270a-4d92-b7aa-baae826298fa: backlog; ac-04d6165f-9094-45e4-9d9d-42a48c52ca6a: backlog; ac-cc3ebab7-6da9-4c10-9baf-a90f142dcf6d: backlog; ac-4cbd780b-0cb8-4cf5-85fd-4f92197cb87a: backlog; ac-d250c262-ae40-448a-af67-7bd767bc5201: backlog; ac-46133125-0f7f-44d0-a319-9f2841ca5963: backlog; ac-b260577d-74d4-43dc-a358-00f0498b29ea: backlog; ac-6f1593f3-6ca8-4acf-aa29-7fdbca29945c: backlog; ac-d2ad1c79-7160-4b9b-aeeb-dd92b21d2b23: backlog; ac-ab59f216-0600-47c0-8518-899130359ab0: backlog; ac-5263c635-da93-4c9f-aab9-7270be2686fe: backlog; ac-78ff4011-0aa6-44d3-b2fc-8d27f0270154: backlog |
| [ac-692b963c-8d13-479f-991e-953d68cc7f02](#ac-692b963c-8d13-479f-991e-953d68cc7f02) EP-06 · Charters, public views and appeals | epic | ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c: backlog; ac-14ca0e99-6acb-45ca-8a76-7c15a12ee8f5: backlog; ac-50da4e81-92e5-4409-bc14-85af5740ba26: backlog; ac-9d56b5f9-dc7c-427b-b1f1-812e08775cd3: backlog; ac-4e42bbf7-f0e4-43d4-bdf0-e8e3e106b2eb: backlog; ac-f8465021-214a-4862-b1c0-89b5f3b7dfd3: backlog; ac-e4b36996-9102-46e7-b181-dd142d665d0c: backlog; ac-456f9fc8-926b-4aa8-917b-b059c7af4b45: backlog; ac-81e136b1-2bec-453c-8aa1-ea8a227401e7: backlog; ac-69084990-74c4-47c3-9e1f-c068c992515e: backlog; ac-25697957-2a52-46b4-bc12-181eedc42722: backlog |
| [ac-69a5a97c-21d8-4c2b-8fa8-ffbc16b9878e](#ac-69a5a97c-21d8-4c2b-8fa8-ffbc16b9878e) EP-07 · Capsules and isolated RGB execution | epic | ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c: backlog; ac-3d3adbff-538e-457d-9bde-cbeb5bdade2e: backlog; ac-62df2e57-338e-46ad-a5d5-e2360a04681e: backlog; ac-80523cd5-5f0d-4215-bb7a-04b677787995: backlog; ac-09a88b49-6959-4f9b-967b-aeeb7b8c039b: backlog; ac-90b38fff-da24-4f53-82a6-ec1706f8daba: backlog; ac-2ed23afd-0c38-45c0-9f8a-0a44586146a7: backlog; ac-402e4a3c-14c8-4828-b2a3-2b5df0a4d4d7: backlog; ac-e66788f1-4ae4-4962-8f4a-35f14aa17358: backlog; ac-ee8810ab-7393-409f-966d-d736b477e8cc: backlog; ac-a29c9f58-3190-4278-9ede-ca6834b35180: backlog; ac-ef8359b3-9bcb-45f8-b4bf-9a3450e8372e: backlog; ac-fead2c55-cbce-4b18-90b6-9b141c2bdbc2: backlog; ac-210819df-5e77-4665-bbc2-d2a17f365b52: backlog; ac-855d230f-5b2a-4a0e-a4da-2bbd3bac9519: backlog; ac-2328b0a1-50f8-407a-a2d9-4bd4c1750680: backlog; ac-a7fc9aad-37b1-4094-a1e1-33b8dbe6a05f: backlog; ac-642a88a1-0358-4a08-b574-e6ac4cf6247a: backlog; ac-5185b6ec-b973-4dd4-a6bc-2da27fdbe7ad: backlog; ac-06d69ec9-5f8f-465f-86c6-46f9ecf5f8e4: backlog; ac-3df95803-5afd-4a63-90a0-17ebba2c3d53: backlog; ac-f7527e7c-8d20-4534-93e0-181f5b665022: backlog |
| [ac-7fa12159-254b-49e1-9932-9a58a2dd9a54](#ac-7fa12159-254b-49e1-9932-9a58a2dd9a54) EP-08 · Durable scheduler and watcher trace | epic | ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c: backlog; ac-69a5a97c-21d8-4c2b-8fa8-ffbc16b9878e: backlog; ac-31209b60-af71-490e-ad07-ef59724aef54: backlog; ac-d146f869-9624-44de-bade-cfe880f3d294: backlog; ac-62e5dc04-2d47-411e-9262-d3fa5bd388ec: backlog; ac-de6ebed2-3f86-450d-9992-80c38bbaf90c: backlog; ac-64ed26a3-730f-45fa-a258-07fa079bad10: backlog; ac-9574a2ef-f7a7-41bb-b2f7-dfd5f7caf3f3: backlog; ac-feb13052-c41d-4c58-bfde-8b154c4d90d0: backlog |
| [ac-59407846-b727-475d-84c7-67788151d9b5](#ac-59407846-b727-475d-84c7-67788151d9b5) EP-09 · Shadow settlement and economy simulator | epic | ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c: backlog; ac-69a5a97c-21d8-4c2b-8fa8-ffbc16b9878e: backlog; ac-7fa12159-254b-49e1-9932-9a58a2dd9a54: backlog; ac-ef8359b3-9bcb-45f8-b4bf-9a3450e8372e: backlog; ac-fead2c55-cbce-4b18-90b6-9b141c2bdbc2: backlog; ac-210819df-5e77-4665-bbc2-d2a17f365b52: backlog; ac-855d230f-5b2a-4a0e-a4da-2bbd3bac9519: backlog; ac-2328b0a1-50f8-407a-a2d9-4bd4c1750680: backlog; ac-a7fc9aad-37b1-4094-a1e1-33b8dbe6a05f: backlog; ac-642a88a1-0358-4a08-b574-e6ac4cf6247a: backlog; ac-5185b6ec-b973-4dd4-a6bc-2da27fdbe7ad: backlog; ac-06d69ec9-5f8f-465f-86c6-46f9ecf5f8e4: backlog; ac-3df95803-5afd-4a63-90a0-17ebba2c3d53: backlog; ac-64ad0924-ba8d-4024-b8bc-90b18b896f9d: backlog; ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog; ac-f1e0f28d-fba7-4454-9ba4-42fcfab3c7d7: backlog |
| [ac-599dbb96-f9f0-4056-8234-d23a107f038a](#ac-599dbb96-f9f0-4056-8234-d23a107f038a) EP-10 · Media and governance ratification gates | epic | ac-3d3adbff-538e-457d-9bde-cbeb5bdade2e: backlog; ac-59407846-b727-475d-84c7-67788151d9b5: backlog; ac-ea3d2537-e739-496c-b2db-bee4eb1ccdac: backlog; ac-697546fd-3a93-43af-91ab-f310de434471: backlog; ac-1a65730a-2ebe-48d3-9f39-eb66ba0f2e90: backlog; ac-73fa36f8-2cb2-46e3-b876-5a7379cb8bed: backlog; ac-d0eadc81-479b-41e4-85e9-87f8f0c00e25: backlog; ac-9ac8843e-fa14-42a8-beda-44e4a0c2f8c0: backlog; ac-7d31f78f-e828-46a1-94d7-630dff964676: backlog; ac-fb996970-19b5-437d-9a16-79b7cd67fa38: backlog; ac-305cb283-321e-4806-bbcd-1e369df2b0bf: backlog; ac-512fca8c-d328-4d13-9c35-d78329226a94: backlog; ac-2446014a-a1e8-4630-a9f5-bdf8f71e2cf1: backlog; ac-9a92be8d-f329-4828-ad95-86141acc944b: backlog; ac-61ba79cc-3d3d-4915-a8f0-d582318461c0: backlog; ac-f9fc219b-8172-4e82-adfc-bfcb187fdbc8: backlog |
| [ac-312b34df-b38b-42af-8a85-b6f5da4eadba](#ac-312b34df-b38b-42af-8a85-b6f5da4eadba) EP-11 · Audited bounded live work loop | epic | ac-692b963c-8d13-479f-991e-953d68cc7f02: backlog; ac-59407846-b727-475d-84c7-67788151d9b5: backlog; ac-599dbb96-f9f0-4056-8234-d23a107f038a: backlog; ac-5227de9d-7fec-453b-97e8-808cd50464a6: backlog; ac-3c78bbbb-cb1c-4ffc-9686-44ae41df6c42: backlog; ac-01c2c6e6-dce1-458d-a173-febb52a7fc10: backlog; ac-cb4f34d6-ddcc-4f2e-8419-a5f9317c88c2: backlog; ac-ab6e9791-9e89-421a-ae0f-0fd9ae3e63b9: backlog; ac-f68b0f32-ae8d-4298-911a-83f388dbbc3d: backlog; ac-4f46da93-1b74-471e-90d4-d67f7853e50b: backlog; ac-10441051-8627-4cee-a57d-25c3195e0aad: backlog; ac-fcfba9c7-56fa-412c-bb5c-f723d32e04c9: backlog; ac-ffc3212b-2d83-4669-985b-1c5119bcac2c: backlog; ac-abb49451-193e-42ae-b38f-144e192bbc0a: backlog; ac-44b62fde-1436-414e-9459-8f0b62974200: backlog; ac-76d0d814-0d83-4a35-84c1-e0d3b6a099b8: backlog; ac-64afc6d2-161b-4eb8-8dea-5ab410d557a8: backlog; ac-399231d4-e184-4cff-9170-8fdca799809f: backlog; ac-28359d03-b93a-45c3-8cf3-9fc2cb7d22a4: backlog; ac-5abd27e2-9e2f-41a9-b1cb-48e797de4886: backlog; ac-62cf1eec-50f2-4e4d-9373-28b14a1ef4e1: backlog; ac-3271822f-2589-4402-8ac6-1db27cb7db0c: backlog; ac-3f6579c8-ccea-46be-a1d9-1ba9bf3db028: backlog; ac-5e9329ce-1515-4b0b-8526-682eed1e050a: backlog |
| [ac-2a97ba78-4504-40c5-bac9-c3a9accfffec](#ac-2a97ba78-4504-40c5-bac9-c3a9accfffec) EP-12 · Dossiers and evidence lineage | epic | ac-692b963c-8d13-479f-991e-953d68cc7f02: backlog; ac-69a5a97c-21d8-4c2b-8fa8-ffbc16b9878e: backlog; ac-137a8934-83d0-49b9-86ac-10ef27bf441c: backlog; ac-2771c39e-c306-4b60-942b-1533003e8e82: backlog; ac-5abe35d0-599d-4c1a-b0d3-ec8aa6be4489: backlog; ac-227e196b-0cad-47ef-aa73-dca05e77589a: backlog; ac-2b30f713-ab19-4581-820b-1c6e4e13e451: backlog; ac-b30dd3fb-0513-448a-8a2b-22a89cafc9d6: backlog; ac-3e822fb6-82d0-4c8f-a305-68530e1f5aa9: backlog; ac-18b59ef1-8d20-4fe7-b147-bd79e927a1a5: backlog; ac-d5a39ff0-551a-44c8-acea-49f16670e2a1: backlog; ac-8084909d-5563-441b-b7ad-cd37c3fae5bc: backlog |
| [ac-f6626347-98bc-4403-a8c5-96cd740a36d2](#ac-f6626347-98bc-4403-a8c5-96cd740a36d2) EP-13 · Campfire and social recovery | epic | ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c: backlog; ac-14ca0e99-6acb-45ca-8a76-7c15a12ee8f5: backlog; ac-599dbb96-f9f0-4056-8234-d23a107f038a: backlog; ac-ed82d2bb-a3e2-4835-8cd0-bb460c78063c: backlog; ac-d03ccf95-d8af-4fab-b1b2-0bc7c7c91f8f: backlog; ac-4b54ea4c-20c4-4be5-abf2-91cbf5179f98: backlog; ac-9446297c-ccca-4068-a75f-e6b7ffced219: backlog |
| [ac-7c7af25f-79d5-4787-94e2-72e4ee1e5a14](#ac-7c7af25f-79d5-4787-94e2-72e4ee1e5a14) EP-14 · Interpretation compiler and frontier replay | epic | ac-50fea73d-a70f-4887-b57e-51a065ddb147: backlog; ac-7fa12159-254b-49e1-9932-9a58a2dd9a54: backlog; ac-2a97ba78-4504-40c5-bac9-c3a9accfffec: backlog; ac-0d9809d2-c2ca-4acc-893b-4abcbebde0e2: backlog; ac-486e4082-65b8-4722-9f25-51be52300a76: backlog; ac-a3176b51-9af5-4331-a7f9-b132e8bec8b6: backlog; ac-be55fc24-8958-4279-b61b-588d026ffc72: backlog; ac-205713e8-cbcd-4f16-8b50-00e9b03d5aaa: backlog; ac-e2ec0972-8806-448e-b765-4960ebd7fed5: backlog; ac-9b2ad828-66e2-4ebc-b324-0b607643a667: backlog; ac-caaa6674-fbcb-47f8-8a89-df858e75b25f: backlog; ac-a51fd9f9-1acb-42f8-bb01-15417813b5cf: backlog |
| [ac-a3a62d25-a7d4-47c8-8a40-462ae69526f0](#ac-a3a62d25-a7d4-47c8-8a40-462ae69526f0) EP-15 · Cards, playgroups and multimodal laboratory | epic | ac-7fa12159-254b-49e1-9932-9a58a2dd9a54: backlog; ac-2a97ba78-4504-40c5-bac9-c3a9accfffec: backlog; ac-7c7af25f-79d5-4787-94e2-72e4ee1e5a14: backlog; ac-8874dfc3-ff00-4c9a-a007-ae65dfc36682: backlog; ac-8b6672e3-f221-4900-b92e-038763ce39e8: backlog; ac-ade84bf2-0235-4116-ac40-1ad5a6a6dc4b: backlog; ac-26b1cf1b-7b6f-450d-85be-c65c89369623: backlog; ac-278e2e61-873f-4699-abfb-234871b71949: backlog; ac-e14cca6c-71a7-43b3-9091-ad26f8083c97: backlog; ac-134d0a12-9294-401d-b07c-308bd7a1e90b: backlog; ac-71c6dbcb-8280-40cc-bc3a-d132fbc47170: backlog; ac-816307d8-fa46-4e27-8a2e-81e34bfe5eae: backlog |
| [ac-ebfbd445-6440-4db3-a114-31fa54112127](#ac-ebfbd445-6440-4db3-a114-31fa54112127) EP-16 · Independent stewardship release | epic | ac-14ca0e99-6acb-45ca-8a76-7c15a12ee8f5: backlog; ac-692b963c-8d13-479f-991e-953d68cc7f02: backlog; ac-312b34df-b38b-42af-8a85-b6f5da4eadba: backlog; ac-2a97ba78-4504-40c5-bac9-c3a9accfffec: backlog; ac-f6626347-98bc-4403-a8c5-96cd740a36d2: backlog; ac-7c7af25f-79d5-4787-94e2-72e4ee1e5a14: backlog; ac-c6cc0a26-7c2d-42b4-be6c-b7dcf9eaa072: backlog; ac-c25c2e45-61a1-4f24-a2ef-ac5728cfe353: backlog; ac-86fd07fc-c207-480b-b1ed-66769e9a17e1: backlog; ac-634bcf80-14e1-4877-a5c6-f7f0c54fd1b4: backlog; ac-a6d69553-1e8e-4d3d-bd27-ec747e3226e0: backlog; ac-2c17cc0c-ebf8-4f6d-b890-6eb2efac234a: backlog; ac-74a616bc-d207-4e9d-ad4a-45f2947b6f24: backlog; ac-eaf8886b-901f-403b-be4c-4f5b21601b8f: backlog; ac-7d75e3b4-74c0-4dd7-a97b-168b41de1f86: backlog; ac-2fb6c301-b84d-49a0-9a4f-c1ee10512b20: backlog |
| [ac-62f75e13-d385-4a54-9c16-e4d44f7174cf](#ac-62f75e13-d385-4a54-9c16-e4d44f7174cf) AT-06 · Canonical media reproduction | test | ac-ad9ab224-a2d7-467b-a98d-fe0547da80c3: backlog |
| [ac-bbb9dc87-e22a-4758-a485-3184ea5e091d](#ac-bbb9dc87-e22a-4758-a485-3184ea5e091d) AT-01 · Source survives its first hosts | test | ac-9279e71a-6634-47e2-85be-92f4eda55b5c: backlog; ac-98486f97-4263-4ad0-98bd-f92b4f594cfd: backlog; ac-ad6fc008-3285-4ba1-90af-20b08e8a3472: backlog; ac-522b0866-05a5-486e-9c32-d9c4756d96c5: backlog |
| [ac-00c35f52-d083-4120-b92b-406cb0992165](#ac-00c35f52-d083-4120-b92b-406cb0992165) AT-02 · Criticism without core suppression | test | ac-3d6e0930-0e77-46f9-b798-733d2171920c: backlog; ac-04514c42-85ba-40f3-98cc-fc391aeb5344: backlog; ac-89f71644-1f7b-4d2a-8d1a-c1c930c860aa: backlog |
| [ac-4564359c-f2e7-41dd-b333-d3a051ddbe28](#ac-4564359c-f2e7-41dd-b333-d3a051ddbe28) AT-04 · Malicious payload without ideological blocking | test | ac-9db59823-70c2-407a-ad64-13095e3620f1: backlog; ac-986a2e3b-cd28-41cb-b08c-b1ffec3e99c5: backlog; ac-60993c5a-07e4-4758-a8fa-957a3f91eba8: backlog; ac-81586c1d-f894-4712-945c-aed08299dc22: backlog |
| [ac-2305d25b-9128-47cf-b7c7-7646114b006e](#ac-2305d25b-9128-47cf-b7c7-7646114b006e) AT-05 · 10 GB budget under pressure | test | ac-6963e9c3-3ca7-4fd1-a979-9731766b408e: backlog; ac-73e676a9-672d-478e-bccb-334dc2d35c8a: backlog; ac-ad6fc008-3285-4ba1-90af-20b08e8a3472: backlog; ac-f3735f14-82d9-4366-8436-d16e4ec64dd0: backlog |
| [ac-57f63509-9d6c-4ec3-9142-8b2fef1c2114](#ac-57f63509-9d6c-4ec3-9142-8b2fef1c2114) AT-07 · Bitcoin topic spoof and reorganization | test | ac-e60799b1-53a1-46cc-aee7-3696fce25a67: backlog; ac-a1645c33-4a3e-4199-85fe-b8d6493c83ec: backlog; ac-09303525-4331-4ea0-b21d-ef4a4ccbd01a: backlog; ac-ddb92368-be5f-4d8f-9597-eaee1db9088a: backlog |
| [ac-c711e9f9-992d-4b1f-b1b7-dc248cbc58ab](#ac-c711e9f9-992d-4b1f-b1b7-dc248cbc58ab) AT-18 · Plaintext emoji and hidden carrier | test | ac-75281868-7d05-40af-a29c-b2321464e2ef: backlog; ac-2c0e640b-48cb-49d3-b843-44f53bdc2945: backlog; ac-c7ef531f-29dc-49f5-ba75-2c4e945cba75: backlog; ac-d2ef4a75-93ed-413e-a32a-ababa9f0aa79: backlog; ac-60993c5a-07e4-4758-a8fa-957a3f91eba8: backlog |
| [ac-a640c3c6-99b5-46b1-8e80-9aee913f6582](#ac-a640c3c6-99b5-46b1-8e80-9aee913f6582) AT-03 · Collapse, original and appeal | test | ac-6c4b3a18-ffa4-4d58-afb7-bb00ab117db3: backlog; ac-f8465021-214a-4862-b1c0-89b5f3b7dfd3: backlog; ac-e4b36996-9102-46e7-b181-dd142d665d0c: backlog; ac-50da4e81-92e5-4409-bc14-85af5740ba26: backlog |
| [ac-60dbad26-16d3-49cc-adc5-71fbffb51f92](#ac-60dbad26-16d3-49cc-adc5-71fbffb51f92) AT-09 · Same capsule, three slots per role | test | ac-ef8359b3-9bcb-45f8-b4bf-9a3450e8372e: backlog; ac-fead2c55-cbce-4b18-90b6-9b141c2bdbc2: backlog; ac-210819df-5e77-4665-bbc2-d2a17f365b52: backlog; ac-3df95803-5afd-4a63-90a0-17ebba2c3d53: backlog |
| [ac-7a2a6757-90c4-4df5-a13b-f1c792cff467](#ac-7a2a6757-90c4-4df5-a13b-f1c792cff467) AT-11 · Colluding copy workers | test | ac-2328b0a1-50f8-407a-a2d9-4bd4c1750680: backlog; ac-5185b6ec-b973-4dd4-a6bc-2da27fdbe7ad: backlog; ac-64ed26a3-730f-45fa-a258-07fa079bad10: backlog |
| [ac-f908ae37-8c1b-4ea2-8e36-7d5e00b18c87](#ac-f908ae37-8c1b-4ea2-8e36-7d5e00b18c87) AT-19 · Quiet watcher, restart and termination | test | ac-eefa8d1d-f52a-4445-8c98-eafc6de448f1: backlog; ac-8506bb86-519b-41bb-86ca-b21edf656dce: backlog; ac-d146f869-9624-44de-bade-cfe880f3d294: backlog; ac-62e5dc04-2d47-411e-9262-d3fa5bd388ec: backlog |
| [ac-b1842004-3aec-46dc-b4a2-45a8ed5c0401](#ac-b1842004-3aec-46dc-b4a2-45a8ed5c0401) AT-20 · Backpressure and crash idempotency | test | ac-d574375a-831f-4bf9-a4fc-3879c7518ae0: backlog; ac-492c0091-8c44-485c-a19f-b1c78e19f5e3: backlog; ac-96ccf85f-7415-4b3c-9a47-ac1abdbaacbe: backlog; ac-31209b60-af71-490e-ad07-ef59724aef54: backlog |
| [ac-4e55bc07-4e86-40f8-bd4f-8b49a05e54bf](#ac-4e55bc07-4e86-40f8-bd4f-8b49a05e54bf) AT-21 · Context and model update audit | test | ac-90b38fff-da24-4f53-82a6-ec1706f8daba: backlog; ac-2ed23afd-0c38-45c0-9f8a-0a44586146a7: backlog; ac-ee8810ab-7393-409f-966d-d736b477e8cc: backlog |
| [ac-b5b2b48a-cb23-4b2f-9609-3e5d14318098](#ac-b5b2b48a-cb23-4b2f-9609-3e5d14318098) AT-22 · Private agent to public role boundary | test | ac-402e4a3c-14c8-4828-b2a3-2b5df0a4d4d7: backlog; ac-aefb44b0-81ad-4dff-8fde-38b1477f7071: backlog; ac-9574a2ef-f7a7-41bb-b2f7-dfd5f7caf3f3: backlog |
| [ac-1f2e49a2-9291-42c5-a63f-d2ae01bfde55](#ac-1f2e49a2-9291-42c5-a63f-d2ae01bfde55) AT-25 · Gas waste and VM replay | test | ac-f1e0f28d-fba7-4454-9ba4-42fcfab3c7d7: backlog |
| [ac-65c4545d-75f3-422e-81af-17fc4d4dbcec](#ac-65c4545d-75f3-422e-81af-17fc4d4dbcec) AT-32 · Authorized adaptive Corner Checking | test | ac-77fee655-3133-4b39-b2ad-8bc885f6f86d: backlog; ac-99a88a53-3eb1-48b5-b8c5-672b50fd6ecd: backlog; ac-63814dc3-a605-42a5-8b59-b5076c7aa1c6: backlog |
| [ac-836de1bc-1f0f-413b-beec-c61f355a8f1b](#ac-836de1bc-1f0f-413b-beec-c61f355a8f1b) AT-08 · Names are not timestamp evidence | test | ac-73fa36f8-2cb2-46e3-b876-5a7379cb8bed: backlog |
| [ac-723be184-f75e-454d-97fd-e09e32dc462b](#ac-723be184-f75e-454d-97fd-e09e32dc462b) AT-10 · Valid disagreement earns reward | test | ac-a7fc9aad-37b1-4094-a1e1-33b8dbe6a05f: backlog; ac-642a88a1-0358-4a08-b574-e6ac4cf6247a: backlog; ac-5185b6ec-b973-4dd4-a6bc-2da27fdbe7ad: backlog; ac-fcfba9c7-56fa-412c-bb5c-f723d32e04c9: backlog |
| [ac-6f096200-09c6-49f2-b284-f94dcb0be7f5](#ac-6f096200-09c6-49f2-b284-f94dcb0be7f5) AT-12 · Partition and double spend | test | ac-f68b0f32-ae8d-4298-911a-83f388dbbc3d: backlog; ac-eb09cd1d-b07d-4453-9087-6288e7ca4283: backlog; ac-5227de9d-7fec-453b-97e8-808cd50464a6: backlog |
| [ac-82cb4716-152e-43d7-8b96-4648738a6209](#ac-82cb4716-152e-43d7-8b96-4648738a6209) AT-13 · Circulation without inflated endorsement | test | ac-fcfba9c7-56fa-412c-bb5c-f723d32e04c9: backlog; ac-ffc3212b-2d83-4669-985b-1c5119bcac2c: backlog; ac-06d69ec9-5f8f-465f-86c6-46f9ecf5f8e4: backlog |
| [ac-fc69895d-024e-4688-b86f-8ab3170ce008](#ac-fc69895d-024e-4688-b86f-8ab3170ce008) AT-14 · Payment cannot buy power | test | ac-4f46da93-1b74-471e-90d4-d67f7853e50b: backlog; ac-2446014a-a1e8-4630-a9f5-bdf8f71e2cf1: backlog; ac-9ac8843e-fa14-42a8-beda-44e4a0c2f8c0: backlog; ac-b79b49c8-d3e1-4649-9483-bdc7e0323040: backlog |
| [ac-f52f69ec-7576-4390-af7c-0dcb6e26a05f](#ac-f52f69ec-7576-4390-af7c-0dcb6e26a05f) AT-26 · Media admission is not automatic inflation | test | ac-44b62fde-1436-414e-9459-8f0b62974200: backlog; ac-76d0d814-0d83-4a35-84c1-e0d3b6a099b8: backlog; ac-697546fd-3a93-43af-91ab-f310de434471: backlog |
| [ac-2836b20e-bfac-4e60-926c-00a3f61575d7](#ac-2836b20e-bfac-4e60-926c-00a3f61575d7) AT-27 · Credits, derivatives and separate support | test | ac-04d6165f-9094-45e4-9d9d-42a48c52ca6a: backlog; ac-9a92be8d-f329-4828-ad95-86141acc944b: backlog; ac-61ba79cc-3d3d-4915-a8f0-d582318461c0: backlog; ac-2e59a752-0822-405c-86b0-ad17ba2f1f7a: backlog |
| [ac-2778bfab-efd5-421f-b3c1-37cec389e3a1](#ac-2778bfab-efd5-421f-b3c1-37cec389e3a1) AT-15 · Identity survives provider and device loss | test | ac-bfa705ce-be2b-40e6-a8bf-6e1432cc6eb1: backlog; ac-92857650-83cb-48ba-8345-dedced774345: backlog; ac-28359d03-b93a-45c3-8cf3-9fc2cb7d22a4: backlog; ac-5abd27e2-9e2f-41a9-b1cb-48e797de4886: backlog |
| [ac-b2f1b207-fa6b-4a2d-a4e5-ead61e548395](#ac-b2f1b207-fa6b-4a2d-a4e5-ead61e548395) AT-16 · Campfire without compulsory native features | test | ac-ed82d2bb-a3e2-4835-8cd0-bb460c78063c: backlog; ac-d03ccf95-d8af-4fab-b1b2-0bc7c7c91f8f: backlog; ac-4b54ea4c-20c4-4be5-abf2-91cbf5179f98: backlog; ac-62cf1eec-50f2-4e4d-9373-28b14a1ef4e1: backlog |
| [ac-f4c39bb6-2bf4-48e1-8a9e-2a89779e1916](#ac-f4c39bb6-2bf4-48e1-8a9e-2a89779e1916) AT-17 · Soft keys and changed abilities | test | ac-9446297c-ccca-4068-a75f-e6b7ffced219: backlog; ac-1c099482-d22e-4184-a95b-1284cde3a677: backlog |
| [ac-a86f3b2d-cbc1-41ce-ab75-60ef6b682413](#ac-a86f3b2d-cbc1-41ce-ab75-60ef6b682413) AT-23 · Dossier without forced consensus | test | ac-2771c39e-c306-4b60-942b-1533003e8e82: backlog; ac-5abe35d0-599d-4c1a-b0d3-ec8aa6be4489: backlog; ac-227e196b-0cad-47ef-aa73-dca05e77589a: backlog; ac-2b30f713-ab19-4581-820b-1c6e4e13e451: backlog; ac-b30dd3fb-0513-448a-8a2b-22a89cafc9d6: backlog |
| [ac-82a78519-512a-46d9-a461-c73c4857728f](#ac-82a78519-512a-46d9-a461-c73c4857728f) AT-24 · Interpretation and frontier replay | test | ac-be55fc24-8958-4279-b61b-588d026ffc72: backlog; ac-205713e8-cbcd-4f16-8b50-00e9b03d5aaa: backlog; ac-e2ec0972-8806-448e-b765-4960ebd7fed5: backlog; ac-caaa6674-fbcb-47f8-8a89-df858e75b25f: backlog |
| [ac-38e76481-c696-41fd-a0c7-54ca6836a0f7](#ac-38e76481-c696-41fd-a0c7-54ca6836a0f7) AT-28 · Accessible shared experience | test | ac-eaf8886b-901f-403b-be4c-4f5b21601b8f: backlog; ac-d0c91a6e-0fa2-4d6c-9ca0-7944d5d12b1f: backlog; ac-134d0a12-9294-401d-b07c-308bd7a1e90b: backlog; ac-71c6dbcb-8280-40cc-bc3a-d132fbc47170: backlog |
| [ac-553399a0-ac79-415a-abc0-865016433a1a](#ac-553399a0-ac79-415a-abc0-865016433a1a) AT-29 · Emergency without permanent capture | test | ac-512fca8c-d328-4d13-9c35-d78329226a94: backlog; ac-3d6e0930-0e77-46f9-b798-733d2171920c: backlog; ac-04514c42-85ba-40f3-98cc-fc391aeb5344: backlog; ac-69084990-74c4-47c3-9e1f-c068c992515e: backlog |
| [ac-1b60e43f-0fd8-4caf-88b4-14c14e57f25d](#ac-1b60e43f-0fd8-4caf-88b4-14c14e57f25d) AT-30 · Founder-exit drill | test | ac-c6cc0a26-7c2d-42b4-be6c-b7dcf9eaa072: backlog; ac-74a616bc-d207-4e9d-ad4a-45f2947b6f24: backlog; ac-7d75e3b4-74c0-4dd7-a97b-168b41de1f86: backlog; ac-2fb6c301-b84d-49a0-9a4f-c1ee10512b20: backlog |
| [ac-91149595-8fa4-4403-9945-d7c1f3bc60fa](#ac-91149595-8fa4-4403-9945-d7c1f3bc60fa) AT-31 · Known loss is not fictional recovery | test | ac-86fd07fc-c207-480b-b1ed-66769e9a17e1: backlog; ac-634bcf80-14e1-4877-a5c6-f7f0c54fd1b4: backlog; ac-2fb6c301-b84d-49a0-9a4f-c1ee10512b20: backlog |
| [ac-b8de1633-7acc-4d38-833f-febe00c6f585](#ac-b8de1633-7acc-4d38-833f-febe00c6f585) UX2-001 · Switch desktop and phone previews without changing identity, target, history or commitments | proposal | — |
| [ac-ca21cb6d-df1a-47d7-9f9d-a353eb7c2092](#ac-ca21cb6d-df1a-47d7-9f9d-a353eb7c2092) UX2-002 · Distinguish pausing intake, stopping a run, draining and retiring custody | proposal | — |
| [ac-49fd6f1e-f44f-4f45-9e87-8dab965bad06](#ac-49fd6f1e-f44f-4f45-9e87-8dab965bad06) UX2-003 · Compare separate agreement, preservation, attention and funding controls with a combined upvote | proposal | ac-cbb8d2dc-d4a4-47db-85fd-fbde8d780c94: backlog |
| [ac-f58f5817-82a5-4026-bc9b-fa02b3b42260](#ac-f58f5817-82a5-4026-bc9b-fa02b3b42260) UX2-004 · Before funding, display the target and context, role, slots left, Frame amount, selection and refund | proposal | — |
| [ac-ad5596d6-4fcb-4a2d-81fe-2ae477eca87e](#ac-ad5596d6-4fcb-4a2d-81fe-2ae477eca87e) UX2-005 · Label code origin, current provider, fallbacks and control of identity separately | proposal | — |
| [ac-6e78084c-fb43-4dbf-99a0-cd701aea26f4](#ac-6e78084c-fb43-4dbf-99a0-cd701aea26f4) UX2-006 · Expand coverage into context, target, execution profile, provider checkpoint, slot validation and in | proposal | — |
| [ac-13f493d8-1e58-4582-92ed-cbf8128fa0ab](#ac-13f493d8-1e58-4582-92ed-cbf8128fa0ab) UX2-007 · From an agent label inspect output, actual context, instructions, runs and communication parameters | proposal | — |
| [ac-08fd3502-970f-4771-99ec-8cf106f5f835](#ac-08fd3502-970f-4771-99ec-8cf106f5f835) UX2-008 · Place clause, original, inspector and appeal together on the collapsed item | proposal | — |
| [ac-a3d71b22-cd77-4b54-86ce-1d07558de577](#ac-a3d71b22-cd77-4b54-86ce-1d07558de577) UX2-009 · Surface provider and settlement availability separately | proposal | — |
| [ac-3e3c82e3-87ce-419f-9940-dcbf2d779a63](#ac-3e3c82e3-87ce-419f-9940-dcbf2d779a63) UX2-010 · Show contributed data, model downloads, binaries, personal data and overhead separately | proposal | — |
| [ac-925245ca-bc59-4eec-a7df-0f969bb1c8f0](#ac-925245ca-bc59-4eec-a7df-0f969bb1c8f0) UX2-011 · Label candidate, registration, reservation, download, local presence, integrity, replicas, anchoring | proposal | — |
| [ac-7a396c60-97b7-4786-9ede-24baf1ba1135](#ac-7a396c60-97b7-4786-9ede-24baf1ba1135) UX2-012 · Distinguish invitations, founding acceptances, active conversation and optional witnessed ceremony | proposal | — |
| [ac-5a5d515c-ea53-4677-9a15-f514ab41577a](#ac-5a5d515c-ea53-4677-9a15-f514ab41577a) UX2-013 · Distinguish responsibility, check due, condition met, requested action, execution and completion | proposal | — |
| [ac-b785028a-7483-4503-841d-3caeec9da25b](#ac-b785028a-7483-4503-841d-3caeec9da25b) UX2-014 · Label the environment and simulated operations wherever they occur | proposal | — |
| [ac-b02e46bb-c086-41f4-8cfa-afc11c009d60](#ac-b02e46bb-c086-41f4-8cfa-afc11c009d60) UX2-015 · Show persistence and sync for drafts and queued items, including memory-only fallback | proposal | — |
| [ac-1541ddb3-f1b9-491e-bc43-8edc6bea5c2e](#ac-1541ddb3-f1b9-491e-bc43-8edc6bea5c2e) UX2-016 · Provide dismissible introductions for readers, authors and hosts | proposal | — |
| [ac-09c25302-8797-43e7-a7f1-927a0fca53c2](#ac-09c25302-8797-43e7-a7f1-927a0fca53c2) UX3-001 · Give the Commons a monochrome, large-type reading layout | proposal | — |
| [ac-81d80876-3b09-4c0e-a596-50a4ad824b6c](#ac-81d80876-3b09-4c0e-a596-50a4ad824b6c) UX3-002 · Give Topics of Interest, Recent Activity and Open Quests separate destinations | proposal | — |
| [ac-8519d607-30c3-42f4-8cfb-730eae66bbc2](#ac-8519d607-30c3-42f4-8cfb-730eae66bbc2) UX3-003 · Maintain a typed, versioned recipe per feed | proposal | — |
| [ac-ed69ad2f-bf54-47ab-b6b9-de2739b87379](#ac-ed69ad2f-bf54-47ab-b6b9-de2739b87379) UX3-004 · Preview the diff and affected counts before activation | proposal | — |
| [ac-19cc867e-3395-4028-a007-29b8fec3ee91](#ac-19cc867e-3395-4028-a007-29b8fec3ee91) UX3-005 · Attribute agent suggestions to a method and author | proposal | — |
| [ac-87b69cb5-ab39-4f9a-a103-6bf63954fcd5](#ac-87b69cb5-ab39-4f9a-a103-6bf63954fcd5) UX3-006 · Explain why an item is included, excluded or ordered this way | proposal | — |
| [ac-03c2c3f3-ba55-4612-9b47-e75041bd9269](#ac-03c2c3f3-ba55-4612-9b47-e75041bd9269) UX3-007 · From an empty personalized feed reach the unfiltered public source view without deleting the recipe. | proposal | — |
| [ac-8b4a4028-eeaf-4323-8b7e-a230c1edaf03](#ac-8b4a4028-eeaf-4323-8b7e-a230c1edaf03) UX3-008 · Show ownership, available balance, commitments, quest groups, slots and eligible opportunities as di | proposal | — |
| [ac-27fff5f1-c1db-4dd7-bed8-f5e273ac3b67](#ac-27fff5f1-c1db-4dd7-bed8-f5e273ac3b67) UX3-009 · Identify the host, capacity and coverage behind each opportunity | proposal | — |
| [ac-f543d830-156b-4b4f-a3a9-7dadff9d166b](#ac-f543d830-156b-4b4f-a3a9-7dadff9d166b) UX3-010 · Carry Red challenge, Blue analysis and Green action colors through response trees | proposal | — |
| [ac-eb7de7ea-d298-436b-be0a-ba077e1c3a94](#ac-eb7de7ea-d298-436b-be0a-ba077e1c3a94) UX3-011 · Provide exact symbols, names, action words and focus indicators without relying on hue | proposal | — |
| [ac-b40a5e14-b8ab-464c-9a47-5af6f97652df](#ac-b40a5e14-b8ab-464c-9a47-5af6f97652df) UX3-012 · Switch roles on a pinned post | proposal | — |
| [ac-e43eb70e-d15b-4809-be76-b14a4c1a4f07](#ac-e43eb70e-d15b-4809-be76-b14a4c1a4f07) UX3-013 · Define a dark reading palette with the same meanings | proposal | — |
| [ac-eefa267b-95b5-4c78-83d2-2e77256a57e7](#ac-eefa267b-95b5-4c78-83d2-2e77256a57e7) UX3-014 · Restore an older recipe as a preview, then apply it as a new revision | proposal | — |
| [ac-d5151541-b562-4cb5-8f09-3d59f3ea5adb](#ac-d5151541-b562-4cb5-8f09-3d59f3ea5adb) UX3-015 · Preserve identity, feeds and commitments across client previews | proposal | — |
| [ac-2ec65931-84a1-4264-b24f-7586635a9eb9](#ac-2ec65931-84a1-4264-b24f-7586635a9eb9) UX3-016 · Reject unsupported edits visibly | proposal | — |
| [ac-c4ac8868-6e58-48de-aa2f-777c6191b1ef](#ac-c4ac8868-6e58-48de-aa2f-777c6191b1ef) UX4-001 · Provide a searchable public role directory with direct artifact links | proposal | — |
| [ac-48768f2a-e0e2-427d-a1d2-131be26f4b00](#ac-48768f2a-e0e2-427d-a1d2-131be26f4b00) UX4-002 · Separate stable role, selected model and versioned configuration | proposal | — |
| [ac-284e07b2-c481-45b7-a7f8-4789adf4abf8](#ac-284e07b2-c481-45b7-a7f8-4789adf4abf8) UX4-003 · Explicitly mark missing model revision, digest, tokenizer or runtime | proposal | — |
| [ac-1c492018-ca08-4465-a789-e55c6e388d53](#ac-1c492018-ca08-4465-a789-e55c6e388d53) UX4-004 · Display and export the complete operative public prompt for a named revision | proposal | — |
| [ac-3d8a6484-141e-461c-8a79-85bdc9480050](#ac-3d8a6484-141e-461c-8a79-85bdc9480050) UX4-005 · Distinguish historical memory, curated selections and actual working context | proposal | — |
| [ac-2a9c7cf2-b670-4e4c-8035-5b86f6eb4aa6](#ac-2a9c7cf2-b670-4e4c-8035-5b86f6eb4aa6) UX4-006 · Follow a superseded public memory item to its source and replacement while preserving the earlier in | proposal | — |
| [ac-30b9e834-b47e-4d89-8be1-45050f1f9f35](#ac-30b9e834-b47e-4d89-8be1-45050f1f9f35) UX4-007 · Present protocol steps, prerequisites, gates and limits in readable text and typed data | proposal | — |
| [ac-dba68d31-d971-44f7-8ae1-678a34f3864b](#ac-dba68d31-d971-44f7-8ae1-678a34f3864b) UX4-008 · Describe each function’s purpose, input types, outputs and authority | proposal | — |
| [ac-b74ac156-253a-46df-9ab5-d8e3606a9471](#ac-b74ac156-253a-46df-9ab5-d8e3606a9471) UX4-009 · Send an attention request | proposal | — |
| [ac-b62800a1-4622-4f04-8614-2c259caed495](#ac-b62800a1-4622-4f04-8614-2c259caed495) UX4-010 · Separate requests, executions, reference examples and accepted work | proposal | — |
| [ac-e7733ffe-3692-4f9e-964c-704d51d04c2e](#ac-e7733ffe-3692-4f9e-964c-704d51d04c2e) UX4-011 · Retrieve the original serialized input after the target or profile changes | proposal | — |
| [ac-7d5a55a5-e9ee-4155-8afd-0b0bf79df9d2](#ac-7d5a55a5-e9ee-4155-8afd-0b0bf79df9d2) UX4-012 · Open a legacy run without a recorded input | proposal | — |
| [ac-4d22cd50-4d94-433d-997f-aa1fba110edb](#ac-4d22cd50-4d94-433d-997f-aa1fba110edb) UX4-013 · Generate the readable profile and machine manifest from the same record | proposal | — |
| [ac-b077ffe0-1224-4f0f-a957-2f27bceb85b8](#ac-b077ffe0-1224-4f0f-a957-2f27bceb85b8) UX4-014 · Export an audit bundle listing dependencies, omissions and checks performed | proposal | — |
| [ac-4e085c15-3c75-435a-8feb-d62c51903b4e](#ac-4e085c15-3c75-435a-8feb-d62c51903b4e) UX4-015 · Record a configuration proposal with rationale and history | proposal | — |
| [ac-80a92723-35fc-42a8-a534-965cf80265e3](#ac-80a92723-35fc-42a8-a534-965cf80265e3) UX4-016 · Label cached provider examples separately from measured copies | proposal | — |
| [ac-c2240023-b69c-498e-841a-1071441fe9b5](#ac-c2240023-b69c-498e-841a-1071441fe9b5) UX4-017 · Retain role and section on phone and desktop, with host-only controls absent on the phone | proposal | — |
| [ac-08aa92a8-47c0-4dc1-b002-21f9ab69718f](#ac-08aa92a8-47c0-4dc1-b002-21f9ab69718f) UX4-018 · Resolve a work link from the directory, host and thread | proposal | — |
| [ac-30253103-577d-4a1f-984a-a67b4bb0027d](#ac-30253103-577d-4a1f-984a-a67b4bb0027d) TRN-001 · Display the open-weights and source obligation next to publication and in the public policy view | proposal | — |
| [ac-f2f01ce3-4a5b-4d53-9d6c-2f41abd1a542](#ac-f2f01ce3-4a5b-4d53-9d6c-2f41abd1a542) TRN-002 · Record explicit acknowledgment of the exact terms and rights scope per contribution | proposal | — |
| [ac-62b512af-818d-47a3-8e11-8223304d8aac](#ac-62b512af-818d-47a3-8e11-8223304d8aac) TRN-003 · Browse without an account, payment or agreement | proposal | — |
| [ac-5571a091-820d-49e9-b981-0deffb082363](#ac-5571a091-820d-49e9-b981-0deffb082363) TRN-004 · Choose between mandatory reciprocal terms for each new original public contribution and a separate n | proposal | ac-700f69b2-bf48-41ae-a852-ea1a88599a78: backlog |
| [ac-81848b32-47ef-4755-9be4-026faecfb4cf](#ac-81848b32-47ef-4755-9be4-026faecfb4cf) TRN-005 · Keep drafts, private memory and recovery evidence outside the corpus | proposal | — |
| [ac-1480cb30-44cf-4ab2-84ae-72c0d44fbd6b](#ac-1480cb30-44cf-4ab2-84ae-72c0d44fbd6b) TRN-006 · Preserve source attribution and third-party terms | proposal | — |
| [ac-a5a872d8-3bcd-46a6-b1a6-3209ed62569a](#ac-a5a872d8-3bcd-46a6-b1a6-3209ed62569a) TRN-007 · Change the policy and compare previous source bytes, acknowledgments and grants | proposal | — |
| [ac-89eaecfb-6222-498f-a283-215ae647a570](#ac-89eaecfb-6222-498f-a283-215ae647a570) TRN-008 · For covered training require usable learned weights or adapters with all needed base dependencies, o | proposal | — |
| [ac-2a470e36-4510-4eb5-ae9c-7dd4ef955c31](#ac-2a470e36-4510-4eb5-ae9c-7dd4ef955c31) TRN-009 · With only a model name, prompt, repository address or checkbox, show unverified compliance | proposal | — |
| [ac-fc365e74-043d-42c2-bd90-c52f23366616](#ac-fc365e74-043d-42c2-bd90-c52f23366616) TRN-010 · Decide whether internal results are covered, which release event starts the clock and what deadline  | proposal | ac-700f69b2-bf48-41ae-a852-ea1a88599a78: backlog |
| [ac-a6f42780-0141-46d4-8017-edddc4ce9285](#ac-a6f42780-0141-46d4-8017-edddc4ce9285) TRN-011 · Carry notices and source lineage through covered dataset and model transfers | proposal | — |
| [ac-f8e8470d-9a30-4134-a075-61acf08e6a08](#ac-f8e8470d-9a30-4134-a075-61acf08e6a08) TRN-012 · Distinguish reading, retrieval and inference from parameter updates | proposal | — |
| [ac-bec3db28-2361-47dc-8e8a-e334457bc6a0](#ac-bec3db28-2361-47dc-8e8a-e334457bc6a0) TRN-013 · Preview the export with record scope, version, attribution, applicable terms, transformations and ex | proposal | — |
| [ac-c5a9f7f9-8003-4bb1-9a17-5a1f775067f2](#ac-c5a9f7f9-8003-4bb1-9a17-5a1f775067f2) TRN-014 · Attach policy metadata separately to raw evidence or prompt exports | proposal | — |
| [ac-156282f6-c229-4dfe-860a-7144fa7385c9](#ac-156282f6-c229-4dfe-860a-7144fa7385c9) TRN-015 · A rights or privacy review pauses future inclusion, records the disputed scope and retains history | proposal | — |
| [ac-87861956-2c27-448d-b3b2-9f9c11bb7cc2](#ac-87861956-2c27-448d-b3b2-9f9c11bb7cc2) TRN-016 · Compare publication requirements, policy version and rights options on phone and desktop | proposal | — |
| [ac-a532700f-825c-4276-845c-89e00e09ffc0](#ac-a532700f-825c-4276-845c-89e00e09ffc0) TRN-017 · Verify that a grant changes neither rankings, media ownership, Frame allocation nor authority over a | proposal | — |
| [ac-b59c5045-3a5b-4090-9e90-ceeacf91de8f](#ac-b59c5045-3a5b-4090-9e90-ceeacf91de8f) TRN-018 · Dispute training rights without automatic deletion, seizure or a final verdict | proposal | — |
| [ac-4e75097c-3de6-4468-b84e-ba7e6e2be7ba](#ac-4e75097c-3de6-4468-b84e-ba7e6e2be7ba) TRN-019 · Serve public policy text and its machine-readable form from one versioned record | proposal | — |
| [ac-9d23d51a-19d8-46a2-9264-4cc77dfc561f](#ac-9d23d51a-19d8-46a2-9264-4cc77dfc561f) TRN-020 · Show applicable policy on a public profile, distinguishing the current obligation from recorded earl | proposal | — |
| [ac-4b350fd6-6000-46d5-889c-6eefacd8317e](#ac-4b350fd6-6000-46d5-889c-6eefacd8317e) HN-PERSIST-01 · persistence · Keep authoritative accepted domain history in append-only, cryptographically hashed a | standard | — |
| [ac-ed592e09-1d6c-4450-b222-97f8710825a7](#ac-ed592e09-1d6c-4450-b222-97f8710825a7) HN-PERSIST-02 · persistence · Preserve accepted local intent and original media bytes durably through interruption, | standard | — |
| [ac-4e243e9c-3f34-4f8c-85ac-9c6408de50d1](#ac-4e243e9c-3f34-4f8c-85ac-9c6408de50d1) HN-PERSIST-03 · persistence · Declare and demonstrate rebuilding supported projections from retained authoritative  | standard | — |
| [ac-c1698031-6d2e-4016-87ad-94d8fabd18c4](#ac-c1698031-6d2e-4016-87ad-94d8fabd18c4) HN-PERSIST-04 · persistence · Express corrections, supersession, permission changes and migrations as new attributa | standard | — |
| [ac-3007244d-e7da-48a6-b023-ef821c91178b](#ac-3007244d-e7da-48a6-b023-ef821c91178b) HN-WORK-01 · work · Maintain a distinct Hapa Kanban Board bound to the node definition, accountable owner | standard | — |
| [ac-d9bd158c-1aa3-414d-9de3-bba6f6700fb9](#ac-d9bd158c-1aa3-414d-9de3-bba6f6700fb9) HN-WORK-02 · work · Register the node with Hapa Quest Keeper using an accepted binding for its identity,  | standard | — |
| [ac-aa46ec38-3ac6-456f-90e9-70e3caa2bd36](#ac-aa46ec38-3ac6-456f-90e9-70e3caa2bd36) HN-WORK-03 · work · Distinguish registration intent, accepted binding, freshness and current reachability | standard | — |
| [ac-26bd3343-034c-43e3-9a63-b7e699111562](#ac-26bd3343-034c-43e3-9a63-b7e699111562) HN-SURFACE-01 · surfaces · Provide a usable UI, CLI, API and desktop shell for the node's declared capabilities  | standard | — |
| [ac-ea32adaf-e04c-4955-88ee-5204345a2801](#ac-ea32adaf-e04c-4955-88ee-5204345a2801) HN-SURFACE-02 · surfaces · Maintain semantic feature/capability parity, including permissions, validation, outco | standard | — |
| [ac-66a5469d-06e1-4a26-a24e-636e40eb56f2](#ac-66a5469d-06e1-4a26-a24e-636e40eb56f2) HN-SURFACE-03 · surfaces · Publish a versioned typed capability contract with stable IDs, input/output/error sch | standard | — |
| [ac-e5f5088f-5118-4d02-a77e-376af8deb744](#ac-e5f5088f-5118-4d02-a77e-376af8deb744) HN-DOCS-01 · documentation · Carry the standard repository documentation pack, including purpose, requirements, ar | standard | — |
| [ac-5e5326a1-0572-42a4-9a53-5bad35101132](#ac-5e5326a1-0572-42a4-9a53-5bad35101132) HN-DOCS-02 · documentation · Preserve attributable 0-to-1 lineage from need and requirements through selected deci | standard | — |
| [ac-1b28c92a-55e9-4133-b651-d9bd8b3f89f3](#ac-1b28c92a-55e9-4133-b651-d9bd8b3f89f3) HN-DOCS-03 · documentation · Maintain truthful current pointers and evidence-bound status while retaining historic | standard | — |
| [ac-e70d1e6f-b0c0-4d3f-b4ca-4d7a649b30ab](#ac-e70d1e6f-b0c0-4d3f-b4ca-4d7a649b30ab) HN-TELEM-01 · telemetry · Register the node's telemetry contract/catalog with Hapa Telemetry using an authentic | standard | — |
| [ac-57411c34-4ecf-4dce-9e5c-a65719acf911](#ac-57411c34-4ecf-4dce-9e5c-a65719acf911) HN-TELEM-02 · telemetry · Use the shared vocabulary, units and correlation fields for lifecycle, operation, con | standard | — |
| [ac-b6ef8dbc-b854-4f3b-981e-8577971fe1fa](#ac-b6ef8dbc-b854-4f3b-981e-8577971fe1fa) HN-TELEM-03 · telemetry · Declare privacy, collection/export scope, instrumentation coverage, sampling, retenti | standard | — |
| [ac-d46d8329-0ec3-4e24-bac0-8b8b4c60b850](#ac-d46d8329-0ec3-4e24-bac0-8b8b4c60b850) HN-MEMORY-01 · memory · Maintain authentic accepted Second Brain and Hapa Wiki entries binding the node, owne | standard | — |
| [ac-ea800aa4-5de7-4aa3-8f6e-ffaa4a97f571](#ac-ea800aa4-5de7-4aa3-8f6e-ffaa4a97f571) HN-MEMORY-02 · memory · Create durable, attributable documentation/memory update intents for meaningful requi | standard | — |
| [ac-7d29ccfc-9ebd-487f-a50d-a0e7c19f0aeb](#ac-7d29ccfc-9ebd-487f-a50d-a0e7c19f0aeb) HN-MEMORY-03 · memory · Maintain explicit custody, ownership, visibility and allowed disclosure for node docu | standard | — |
| [ac-99b59df7-06b5-45f6-b14d-adaa2b3cd03a](#ac-99b59df7-06b5-45f6-b14d-adaa2b3cd03a) HN-IO-01 · io-bar · Provide collapsed, expanded and hidden I/O Bar modes, top/bottom placement, pause/res | standard | — |
| [ac-e3299dd1-5106-4175-84b7-c8e9f1666935](#ac-e3299dd1-5106-4175-84b7-c8e9f1666935) HN-IO-02 · io-bar · Classify I/O with separate relationship, locality, path, direction and plane fields;  | standard | — |
| [ac-2d0ed0db-9a4e-4a20-bace-18787b9251d2](#ac-2d0ed0db-9a4e-4a20-bace-18787b9251d2) HN-IO-03 · io-bar · Represent queued, sent, received, verified, admitted, applied, durable, remote-receip | standard | — |
| [ac-4d96178a-67ab-4b0a-9716-3b72ebd284df](#ac-4d96178a-67ab-4b0a-9716-3b72ebd284df) HN-IO-04 · io-bar · Define rate windows, units and measurement boundaries; distinguish unique operations, | standard | — |
| [ac-96beea54-a3ce-47d3-9539-d13646c5ac5e](#ac-96beea54-a3ce-47d3-9539-d13646c5ac5e) HN-IO-05 · io-bar · Expose safe typed identity, endpoint, ledger and evidence references with appropriate | standard | — |
| [ac-3cc4420e-69c3-49a3-b4ed-c28734686b46](#ac-3cc4420e-69c3-49a3-b4ed-c28734686b46) HN-IO-06 · io-bar · Make I/O Bar meaning and controls accessible beyond color and motion, with keyboard o | standard | — |
| [ac-7f72ea32-ae40-40c3-8ccb-114243226edd](#ac-7f72ea32-ae40-40c3-8ccb-114243226edd) HN-IO-07 · io-bar · Expose the same I/O observation/filter/detail and preference contract through UI, CLI | standard | — |
| [ac-f52f38d1-231d-4690-9a94-849e35d5bc15](#ac-f52f38d1-231d-4690-9a94-849e35d5bc15) HN-IO-08 · io-bar · Separate authoritative domain history, retained append-only telemetry history and vol | standard | — |
| [ac-6b0b40d0-9276-4201-95f9-d85ce5a17cab](#ac-6b0b40d0-9276-4201-95f9-d85ce5a17cab) HN-IDENTITY-01 · identity · Use typed node-definition, instance, subject, resource, writer, transport, session an | standard | — |
| [ac-0ccf5a7f-4ff2-4669-8493-81e517711b4b](#ac-0ccf5a7f-4ff2-4669-8493-81e517711b4b) HN-IDENTITY-02 · identity · Declare and support identity continuity, backup/recovery and authorized key rotation  | standard | — |
| [ac-200c19bb-2c62-4337-9b3e-a0c13f86995f](#ac-200c19bb-2c62-4337-9b3e-a0c13f86995f) HN-AUTH-01 · authorization · Bind operations, invitations, channels and records to application namespace, resource | standard | — |
| [ac-1fa674b1-3235-439f-8ba8-e821d66ceafe](#ac-1fa674b1-3235-439f-8ba8-e821d66ceafe) HN-AUTH-02 · authorization · Deduplicate stable mutating operation identities and reconcile admission at execution | standard | — |
| [ac-f9b396c0-cea5-4cf0-aa62-bac5d998125a](#ac-f9b396c0-cea5-4cf0-aa62-bac5d998125a) HN-LIFECYCLE-01 · lifecycle · Bound startup/readiness and request lifetimes, settling each runtime generation on re | standard | — |
| [ac-0174013c-50df-41ea-a235-ee2e890245a9](#ac-0174013c-50df-41ea-a235-ee2e890245a9) HN-LIFECYCLE-02 · lifecycle · Apply one consistent activation/cancellation ownership rule across initial actions, r | standard | — |
| [ac-e521a650-9e2c-43d2-9d87-f23dda6bf9ae](#ac-e521a650-9e2c-43d2-9d87-f23dda6bf9ae) HN-LIFECYCLE-03 · lifecycle · Drain durable queues reliably across concurrent enqueue, failures and runtime recover | standard | — |
| [ac-56b0df59-be00-4b5e-bccb-c5db6eee09e0](#ac-56b0df59-be00-4b5e-bccb-c5db6eee09e0) HN-CONNECT-01 · connectivity · Select new service operations from current adopted policy with explicit role, overlay | standard | — |
| [ac-bc946cd6-d503-4f90-9dc7-c60f20eae180](#ac-bc946cd6-d503-4f90-9dc7-c60f20eae180) HN-CONNECT-02 · connectivity · Declare supported runtime/transport profiles and adapter guarantees for framing, auth | standard | — |
| [ac-5be90b9f-033f-4ac7-955e-6c0b3ff08285](#ac-5be90b9f-033f-4ac7-955e-6c0b3ff08285) HN-PORTABLE-01 · portability · Provide an authorized verifiable transfer/export and supported restore path for domai | standard | — |
| [ac-2ba5c409-2852-41b9-ae89-2e001454e646](#ac-2ba5c409-2852-41b9-ae89-2e001454e646) HN-PORTABLE-02 · portability · Provide targeted installed-release qualification for each claimed supported desktop p | standard | — |
| [ac-e9489dcb-1895-46ec-8401-e77a7431e4b8](#ac-e9489dcb-1895-46ec-8401-e77a7431e4b8) HN-UPDATE-01 · updates · Pin an inspectable complete standard bundle and lock to its canonical Second Brain au | standard | — |
| [ac-10c345d6-8fda-4322-8a8e-bcec562e798f](#ac-10c345d6-8fda-4322-8a8e-bcec562e798f) HN-UPDATE-02 · updates · Implement inspectable recurring standards, mirror, registration and documentation rec | standard | — |
| [ac-1097b8e6-9a32-4aef-bb13-a6a8530fc28e](#ac-1097b8e6-9a32-4aef-bb13-a6a8530fc28e) HN-UPDATE-03 · updates · Verify authorized release integrity and continuity across the entire bundle; separate | standard | — |
| [ac-ef42b604-2842-4128-9613-5e13dec90f03](#ac-ef42b604-2842-4128-9613-5e13dec90f03) HN-UPDATE-04 · updates · Record requirement-level adoption gaps/deviations with owner, reason, scope, target a | standard | — |
| [ac-96a8bf05-9d38-41f4-826a-a115e901a7f2](#ac-96a8bf05-9d38-41f4-826a-a115e901a7f2) ADR-20 · Comparable runs and independent evaluation | decision | — |
| [ac-f3dce062-fd85-412f-af2f-60ad345cf423](#ac-f3dce062-fd85-412f-af2f-60ad345cf423) ADR-21 · Public authority and contested actions | decision | — |
| [ac-f3561d30-19c2-4446-bdd1-77febad3af46](#ac-f3561d30-19c2-4446-bdd1-77febad3af46) ADR-22 · Separate grants for closed use and value return | decision | — |
| [ac-09d3d35a-168f-44ad-aa5c-53cf28f671c4](#ac-09d3d35a-168f-44ad-aa5c-53cf28f671c4) AC-BEN-001 · Fork a fixed starting point | requirement | — |
| [ac-e45bf23b-0415-4f17-b262-b7d07b8ae027](#ac-e45bf23b-0415-4f17-b262-b7d07b8ae027) AC-BEN-002 · Declare comparable conditions before work | requirement | ac-09d3d35a-168f-44ad-aa5c-53cf28f671c4: backlog; ac-96a8bf05-9d38-41f4-826a-a115e901a7f2: backlog |
| [ac-0e475d83-8df2-4030-9759-d5d26844a0df](#ac-0e475d83-8df2-4030-9759-d5d26844a0df) AC-BEN-003 · Trace work from requirement to outcome | requirement | ac-e45bf23b-0415-4f17-b262-b7d07b8ae027: backlog |
| [ac-d7d0fa0b-6356-4562-a52f-42c7c66f7ee2](#ac-d7d0fa0b-6356-4562-a52f-42c7c66f7ee2) AC-BEN-004 · Return actionable telemetry to teams | requirement | ac-0e475d83-8df2-4030-9759-d5d26844a0df: backlog; ac-e6d5f774-4ac6-43bd-a85d-0668568b8ebb: backlog |
| [ac-9f28c179-45a9-4273-bdbf-6a92021e5475](#ac-9f28c179-45a9-4273-bdbf-6a92021e5475) AC-BEN-005 · Close the improvement loop safely | requirement | ac-d7d0fa0b-6356-4562-a52f-42c7c66f7ee2: backlog |
| [ac-e009f40d-beac-4486-8162-e7babbc142ae](#ac-e009f40d-beac-4486-8162-e7babbc142ae) AC-BEN-006 · Merge lessons and repeat the benchmark | requirement | ac-9f28c179-45a9-4273-bdbf-6a92021e5475: backlog; ac-7d75e3b4-74c0-4dd7-a97b-168b41de1f86: backlog; ac-2c17cc0c-ebf8-4f6d-b890-6eb2efac234a: backlog |
| [ac-78747903-dc19-4ade-a786-e3dcd86b36df](#ac-78747903-dc19-4ade-a786-e3dcd86b36df) AC-MOD-001 · Preserve the public record across providers | requirement | ac-ad6fc008-3285-4ba1-90af-20b08e8a3472: backlog; ac-357f021c-b484-4ef3-acb2-3f96c2091b4d: backlog |
| [ac-d5c88e09-fd43-46f6-b2fd-5aeb2a627f8b](#ac-d5c88e09-fd43-46f6-b2fd-5aeb2a627f8b) AC-MOD-002 · Delegate routine moderation to public agents | requirement | ac-78747903-dc19-4ade-a786-e3dcd86b36df: backlog; ac-6c4b3a18-ffa4-4d58-afb7-bb00ab117db3: backlog; ac-89f71644-1f7b-4d2a-8d1a-c1c930c860aa: backlog; ac-f3dce062-fd85-412f-af2f-60ad345cf423: backlog |
| [ac-8da0a83d-1301-41a7-a076-bc3b625730c3](#ac-8da0a83d-1301-41a7-a076-bc3b625730c3) AC-MOD-003 · Expose the complete public moderator state | requirement | ac-90b38fff-da24-4f53-82a6-ec1706f8daba: backlog; ac-2ed23afd-0c38-45c0-9f8a-0a44586146a7: backlog; ac-402e4a3c-14c8-4828-b2a3-2b5df0a4d4d7: backlog |
| [ac-643812b1-fc7f-4fda-adfd-d504f204541b](#ac-643812b1-fc7f-4fda-adfd-d504f204541b) AC-MOD-004 · Verify every view action independently | requirement | ac-d5c88e09-fd43-46f6-b2fd-5aeb2a627f8b: backlog; ac-8da0a83d-1301-41a7-a076-bc3b625730c3: backlog; ac-456f9fc8-926b-4aa8-917b-b059c7af4b45: backlog |
| [ac-a59570e4-2715-4be2-a68e-1d5f0f46df3e](#ac-a59570e4-2715-4be2-a68e-1d5f0f46df3e) AC-MOD-005 · Measure unequal treatment and hear challenges | requirement | ac-643812b1-fc7f-4fda-adfd-d504f204541b: backlog; ac-e4b36996-9102-46e7-b181-dd142d665d0c: backlog; ac-ee8810ab-7393-409f-966d-d736b477e8cc: backlog |
| [ac-b9df72b3-cfc6-4f58-8d02-10da5d120a2a](#ac-b9df72b3-cfc6-4f58-8d02-10da5d120a2a) AC-MOD-006 · Improve moderation without self-authorization | requirement | ac-a59570e4-2715-4be2-a68e-1d5f0f46df3e: backlog; ac-305cb283-321e-4806-bbcd-1e369df2b0bf: backlog; ac-a51fd9f9-1acb-42f8-bb01-15417813b5cf: backlog |
| [ac-342549f6-65e2-4a42-9f48-4cc48586e143](#ac-342549f6-65e2-4a42-9f48-4cc48586e143) AC-VAL-001 · Carry attribution through transformations | requirement | ac-04d6165f-9094-45e4-9d9d-42a48c52ca6a: backlog |
| [ac-31167a64-ce9e-4b46-8235-d427befd0277](#ac-31167a64-ce9e-4b46-8235-d427befd0277) AC-VAL-002 · Serve people and open public utility projects | requirement | ac-342549f6-65e2-4a42-9f48-4cc48586e143: backlog; ac-61ba79cc-3d3d-4915-a8f0-d582318461c0: backlog; ac-f9fc219b-8172-4e82-adfc-bfcb187fdbc8: backlog |
| [ac-3334371e-0158-4ad3-b0ee-5ff956978fde](#ac-3334371e-0158-4ad3-b0ee-5ff956978fde) AC-VAL-003 · Bring a derived agent back into discussion | requirement | ac-31167a64-ce9e-4b46-8235-d427befd0277: backlog; ac-90b38fff-da24-4f53-82a6-ec1706f8daba: backlog |
| [ac-2908d54b-6b43-4cc1-9c84-96bded6c8b30](#ac-2908d54b-6b43-4cc1-9c84-96bded6c8b30) AC-VAL-004 · Offer authorized services and data to closed systems | requirement | ac-342549f6-65e2-4a42-9f48-4cc48586e143: backlog; ac-61ba79cc-3d3d-4915-a8f0-d582318461c0: backlog; ac-f3561d30-19c2-4446-bdd1-77febad3af46: backlog |
| [ac-ccef07d5-aa6e-4fc2-9da1-ca86fa347a91](#ac-ccef07d5-aa6e-4fc2-9da1-ca86fa347a91) AC-VAL-005 · Reconcile external value without buying influence | requirement | ac-2908d54b-6b43-4cc1-9c84-96bded6c8b30: backlog; ac-2446014a-a1e8-4630-a9f5-bdf8f71e2cf1: backlog; ac-9a92be8d-f329-4828-ad95-86141acc944b: backlog; ac-4f46da93-1b74-471e-90d4-d67f7853e50b: backlog |
| [ac-fa5a6c67-0bbe-4b2c-bc80-74d64db60930](#ac-fa5a6c67-0bbe-4b2c-bc80-74d64db60930) AC-VAL-006 · Demonstrate sustainable service and redress | requirement | ac-3334371e-0158-4ad3-b0ee-5ff956978fde: backlog; ac-ccef07d5-aa6e-4fc2-9da1-ca86fa347a91: backlog; ac-64ad0924-ba8d-4024-b8bc-90b18b896f9d: backlog |
| [ac-ccfa851c-ac99-4338-ac2b-5fb307a67677](#ac-ccfa851c-ac99-4338-ac2b-5fb307a67677) AT-33 · Two forks, one comparison | test | ac-09d3d35a-168f-44ad-aa5c-53cf28f671c4: backlog; ac-e45bf23b-0415-4f17-b262-b7d07b8ae027: backlog |
| [ac-f2207a0b-a913-4044-a157-e7fd841f60cc](#ac-f2207a0b-a913-4044-a157-e7fd841f60cc) AT-34 · A release teaches the next team | test | ac-0e475d83-8df2-4030-9759-d5d26844a0df: backlog; ac-d7d0fa0b-6356-4562-a52f-42c7c66f7ee2: backlog; ac-9f28c179-45a9-4273-bdbf-6a92021e5475: backlog; ac-e009f40d-beac-4486-8162-e7babbc142ae: backlog |
| [ac-2d4d2dec-141d-453b-ae26-73dd10f708f7](#ac-2d4d2dec-141d-453b-ae26-73dd10f708f7) EP-17 · Benchmark human–agent software delivery | epic | ac-09d3d35a-168f-44ad-aa5c-53cf28f671c4: backlog; ac-e45bf23b-0415-4f17-b262-b7d07b8ae027: backlog; ac-0e475d83-8df2-4030-9759-d5d26844a0df: backlog; ac-d7d0fa0b-6356-4562-a52f-42c7c66f7ee2: backlog; ac-9f28c179-45a9-4273-bdbf-6a92021e5475: backlog; ac-e009f40d-beac-4486-8162-e7babbc142ae: backlog; ac-96a8bf05-9d38-41f4-826a-a115e901a7f2: backlog; ac-ccfa851c-ac99-4338-ac2b-5fb307a67677: backlog; ac-f2207a0b-a913-4044-a157-e7fd841f60cc: backlog |
| [ac-97da8b14-545a-43f5-bc8e-c87c2939c72e](#ac-97da8b14-545a-43f5-bc8e-c87c2939c72e) AT-35 · Replay an autonomous action | test | ac-78747903-dc19-4ade-a786-e3dcd86b36df: backlog; ac-d5c88e09-fd43-46f6-b2fd-5aeb2a627f8b: backlog; ac-8da0a83d-1301-41a7-a076-bc3b625730c3: backlog; ac-643812b1-fc7f-4fda-adfd-d504f204541b: backlog |
| [ac-433ca87f-7c21-43ef-9d00-1bc1f0c0c9d8](#ac-433ca87f-7c21-43ef-9d00-1bc1f0c0c9d8) AT-36 · Community challenge and model reversal | test | ac-a59570e4-2715-4be2-a68e-1d5f0f46df3e: backlog; ac-b9df72b3-cfc6-4f58-8d02-10da5d120a2a: backlog |
| [ac-2c700479-a6f5-4ed3-909b-caeb202e7e3b](#ac-2c700479-a6f5-4ed3-909b-caeb202e7e3b) EP-18 · Run a decentralized global town hall | epic | ac-78747903-dc19-4ade-a786-e3dcd86b36df: backlog; ac-d5c88e09-fd43-46f6-b2fd-5aeb2a627f8b: backlog; ac-8da0a83d-1301-41a7-a076-bc3b625730c3: backlog; ac-643812b1-fc7f-4fda-adfd-d504f204541b: backlog; ac-a59570e4-2715-4be2-a68e-1d5f0f46df3e: backlog; ac-b9df72b3-cfc6-4f58-8d02-10da5d120a2a: backlog; ac-f3dce062-fd85-412f-af2f-60ad345cf423: backlog; ac-97da8b14-545a-43f5-bc8e-c87c2939c72e: backlog; ac-433ca87f-7c21-43ef-9d00-1bc1f0c0c9d8: backlog |
| [ac-f70f5388-5c7d-41c3-a584-c22059616695](#ac-f70f5388-5c7d-41c3-a584-c22059616695) AT-37 · From discussion to lesson to returning agent | test | ac-342549f6-65e2-4a42-9f48-4cc48586e143: backlog; ac-31167a64-ce9e-4b46-8235-d427befd0277: backlog; ac-3334371e-0158-4ad3-b0ee-5ff956978fde: backlog |
| [ac-ce4bc67b-8f0b-4d15-bf89-a2c1752051a3](#ac-ce4bc67b-8f0b-4d15-bf89-a2c1752051a3) AT-38 · Buyer loss and contributor reconciliation | test | ac-2908d54b-6b43-4cc1-9c84-96bded6c8b30: backlog; ac-ccef07d5-aa6e-4fc2-9da1-ca86fa347a91: backlog; ac-fa5a6c67-0bbe-4b2c-bc80-74d64db60930: backlog |
| [ac-b5b6b308-6fc7-458e-a6e2-ccb1d6c79cef](#ac-b5b6b308-6fc7-458e-a6e2-ccb1d6c79cef) EP-19 · Return credit and value to contributors | epic | ac-342549f6-65e2-4a42-9f48-4cc48586e143: backlog; ac-31167a64-ce9e-4b46-8235-d427befd0277: backlog; ac-3334371e-0158-4ad3-b0ee-5ff956978fde: backlog; ac-2908d54b-6b43-4cc1-9c84-96bded6c8b30: backlog; ac-ccef07d5-aa6e-4fc2-9da1-ca86fa347a91: backlog; ac-fa5a6c67-0bbe-4b2c-bc80-74d64db60930: backlog; ac-f3561d30-19c2-4446-bdd1-77febad3af46: backlog; ac-f70f5388-5c7d-41c3-a584-c22059616695: backlog; ac-ce4bc67b-8f0b-4d15-bf89-a2c1752051a3: backlog |

### Ready (0)

| Task | Tracks | Prerequisites still open |
| --- | --- | --- |


### In progress (0)

| Task | Tracks | Prerequisites still open |
| --- | --- | --- |


### Blocked (0)

| Task | Tracks | Prerequisites still open |
| --- | --- | --- |


### Review (0)

| Task | Tracks | Prerequisites still open |
| --- | --- | --- |


### Done (2)

| Task | Tracks | Prerequisites still open |
| --- | --- | --- |
| [ac-c92ac189-3cb3-4693-9db4-ade31047e869](#ac-c92ac189-3cb3-4693-9db4-ade31047e869) Project Seed · ship the linked requirements reader | delivery | — |
| [ac-0c1a7a35-f405-46c2-8fc7-882271c74851](#ac-0c1a7a35-f405-46c2-8fc7-882271c74851) OBJECTIVES · Publish the development objectives and traceability views | delivery | — |

## Proposed development strategies

Order is a proposal, not task status or permission. Probe steps may precede full integration prerequisites.

## Task details

### ac-cbb8d2dc-d4a4-47db-85fd-fbde8d780c94

**SIGNALS · Vote and replication semantics** · backlog · Unassigned

Which explicit action increases replication priority without authorizing a spend?

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Record alternatives, affected parties, explicit owner disposition, evidence, appeal route and effective scope.



Verification: pending · 0 private evidence references. 

Decision: Which explicit action increases replication priority without authorizing a spend? · outcome: not decided

Last task event: `evt_1797797965927_2d38aad8` · Codex · 2026-12-20T20:19:25.926Z.

### ac-2d2b0039-9597-458d-a887-ac8d370e64e5

**SERVICE · Service and governance** · backlog · Unassigned

What influence may verified service earn without converting hardware or wealth into control?

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Record alternatives, affected parties, explicit owner disposition, evidence, appeal route and effective scope.



Verification: pending · 0 private evidence references. 

Decision: What influence may verified service earn without converting hardware or wealth into control? · outcome: not decided

Last task event: `evt_1797797965936_b0954cf9` · Codex · 2026-12-20T20:19:25.936Z.

### ac-700f69b2-bf48-41ae-a852-ea1a88599a78

**RIGHTS · Publication and training** · backlog · Unassigned

Can someone decline training terms and still publish?

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Record alternatives, affected parties, explicit owner disposition, evidence, appeal route and effective scope.



Verification: pending · 0 private evidence references. 

Decision: Can someone decline training terms and still publish? · outcome: not decided

Last task event: `evt_1797797965951_c00e6579` · Codex · 2026-12-20T20:19:25.951Z.

### ac-f3882395-a051-4eca-91d5-c6bf9f7a5cdd

**APPEAL · Independent review** · backlog · Unassigned

Who may review charter appeals, handle conflicts and hear escalations?

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Record alternatives, affected parties, explicit owner disposition, evidence, appeal route and effective scope.



Verification: pending · 0 private evidence references. 

Decision: Who may review charter appeals, handle conflicts and hear escalations? · outcome: not decided

Last task event: `evt_1797797965957_2f5a5a00` · Codex · 2026-12-20T20:19:25.957Z.

### ac-5f6c1eef-c79f-4309-88f6-62efb376d2a0

**ADR-01 · Node.js orchestration with isolated peer/inference workers** · backlog · Unassigned

Use Electron/React/TypeScript as the reference shell and a Node coordinator. Place native P2P, media and model work behind isolated typed interfaces. A single easy installation need not mean a single trust domain. Node scheduling remains distinct from Bare or consensus. Protocol interfaces must work without Electron and without mandatory sponsor infrastructure.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Prototype clean installs and worker fault isolation on all three desktop platforms.



Verification: pending · 0 private evidence references. 

Decision: Protocol interfaces must work without Electron and without mandatory sponsor infrastructure. · outcome: not decided

Last task event: `evt_1797797965962_5c24a752` · Codex · 2026-12-20T20:19:25.962Z.

### ac-c1b5f1ff-3adc-4e4b-85d0-5431a65c31cd

**ADR-02 · Phone PWA, independent data providers and explicit code-origin trust** · backlog · Unassigned

Deliver phone access from node-supplied HTTPS URLs. Use a stable installed origin and selectable independent data providers. Avoid native mobile store/developer-account requirements without pretending arbitrary code hosts are safe. How to offer simple valid HTTPS and recovery when a self-hosted origin disappears remains open.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Test iOS/Android install, disabled push, same-origin cache loss, hostile gateway and provider switching.



Verification: pending · 0 private evidence references. 

Decision: How to offer simple valid HTTPS and recovery when a self-hosted origin disappears remains open. · outcome: not decided

Last task event: `evt_1797797965968_e61e5eda` · Codex · 2026-12-20T20:19:25.968Z.

### ac-6186bf2c-bc5b-48fb-be14-cc1cd47fa811

**ADR-03 · Separate source publication from canonical coordination** · backlog · Unassigned

Use author-owned Hypercores and rebuildable indexes for content. Use one certified logical settlement history per network for exclusive state. Global finality for every post would turn settlement outage into speech outage. Cross-domain atomic operations and archival growth need explicit interfaces.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Partition the network. Valid source posts continue while conflicting spends stay pending.



Verification: pending · 0 private evidence references. 

Decision: Cross-domain atomic operations and archival growth need explicit interfaces. · outcome: not decided

Last task event: `evt_1797797965974_aaf9acdf` · Codex · 2026-12-20T20:19:25.974Z.

### ac-54cb93eb-00c3-49e3-b3bd-09eca7586c96

**ADR-04 · Named optional charter views, not global censorship** · backlog · Unassigned

Apply collapse/annotation within a selected charter view. Maintain source retrieval, alternative views and appeals. Implements the latest without-censorship correction while preserving community organization. Protective handling and lawful local non-service require narrow documented processes. No automatic public re-exposure of private material.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Run paired-viewpoint, off-topic, abuse, private-data and successful-appeal fixtures.



Verification: pending · 0 private evidence references. 

Decision: Protective handling and lawful local non-service require narrow documented processes. No automatic public re-exposure of private material. · outcome: not decided

Last task event: `evt_1797797965980_7f2da95d` · Codex · 2026-12-20T20:19:25.980Z.

### ac-6331d6d4-1dd2-4857-80e1-d00c97b19521

**ADR-05 · Canonical source media and rights before production activation** · backlog · Unassigned

Freeze the exact documentary and whitepaper editions. Independently reproduce frame registry. Document rights and full credits. Finite identity must not depend on a mutable download filename. Source bytes, track, decoder, exact count, production permissions and crew credit verification are unresolved.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Publish signed registry build reports and rights review. Use synthetic fixtures until appropriate permissions are established.



Verification: pending · 0 private evidence references. 

Decision: Source bytes, track, decoder, exact count, production permissions and crew credit verification are unresolved. · outcome: not decided

Last task event: `evt_1797797965984_2305d51a` · Codex · 2026-12-20T20:19:25.984Z.

### ac-0e73d6f9-b236-44c4-9b19-bf1ceb643303

**ADR-06 · 10 GB common package plus distributed assignments** · backlog · Unassigned

Interpret 10 GB as decimal bytes for the contribution. Reserve measured overhead and common content, then assign distinct data. Models, personal archives and expanding common media cannot be hidden in a fixed storage promise. Storage floors, target replicas and expansion policy require simulation and ratification.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Stress staging/index growth, node loss and low-space withdrawal before accepting the profile.



Verification: pending · 0 private evidence references. 

Decision: Storage floors, target replicas and expansion policy require simulation and ratification. · outcome: not decided

Last task event: `evt_1797797965991_2f112d86` · Codex · 2026-12-20T20:19:25.991Z.

### ac-05ebb69c-0f6b-4e69-957f-ae593bcfd64c

**ADR-07 · Zero-price EVM and explicit bootstrap finality** · backlog · Unassigned

Benchmark Besu QBFT as a reference. Retain finite gas limits and no sellable fee asset. Consider a seven-validator pilot with at least five distinct independently governed operator entities, subject to review. Preserves deterministic common computation while avoiding inventing untested consensus. Seven is a pilot proposal, not user approval or proof of independence. The protocol must pin the actual quorum rule and failure assumptions of the selected implementation.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Compare deterministic state roots, inject Byzantine/equivocation and partition cases, ratify admission/rotation and pass independent security review.



Verification: pending · 0 private evidence references. 

Decision: Seven is a pilot proposal, not user approval or proof of independence. The protocol must pin the actual quorum rule and failure assumptions of the selected implementation. · outcome: not decided

Last task event: `evt_1797797965997_863f6a67` · Codex · 2026-12-20T20:19:25.997Z.

### ac-4243b537-e480-4fbc-86bf-baf8ffb7222b

**ADR-08 · Three execution slots with qualified reproducibility** · backlog · Unassigned

Allocate three authorized slots per role/capsule. Use pinned profiles, commitments, independent review and explicit divergence handling. Matching outputs are evidence about a procedure, not truth or independence. Copy resistance, operator independence and economic acceptance remain bounded by the disclosed trust model.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Red-team copied results, mismatched quantizations, fabricated work and sponsor disagreement in shadow mode.



Verification: pending · 0 private evidence references. 

Decision: Copy resistance, operator independence and economic acceptance remain bounded by the disclosed trust model. · outcome: not decided

Last task event: `evt_1797797966004_ddb45d00` · Codex · 2026-12-20T20:19:26.004Z.

### ac-0c2bab6b-3f38-404d-8418-337d17fe9c61

**ADR-09 · Bitcoin identity ranges and future expansion** · backlog · Unassigned

Preserve one-to-one initial block/frame mapping after reserved protocol coordinates. Define a ratified hierarchy or allocation for later editions. Historical coordinates are finite. Arbitrary public hashes are not private keys. Reserved heights, block validation depth and eventual collision-free expansion are unresolved.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Generate boundary/reorganization vectors and prove two builders produce identical identifiers.



Verification: pending · 0 private evidence references. 

Decision: Reserved heights, block validation depth and eventual collision-free expansion are unresolved. · outcome: not decided

Last task event: `evt_1797797966009_52bb103e` · Codex · 2026-12-20T20:19:26.009Z.

### ac-bc009bce-b4d4-459c-bc91-99a4b8a8a7d6

**ADR-10 · Admission, registration and activation are separate** · backlog · Unassigned

A media work can be admitted and indexed without activating every possible Frame immediately. Release active supply through a reviewed contribution program. Otherwise choosing duration, padding or interpolation becomes an uncontrolled inflation mechanism. Initial allocation, release schedule and useful-work demand measures need review.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Simulate demand, hoarding, lost keys, padding and reserve exhaustion. Publish counterproposals.



Verification: pending · 0 private evidence references. 

Decision: Initial allocation, release schedule and useful-work demand measures need review. · outcome: not decided

Last task event: `evt_1797797966016_b577bbc1` · Codex · 2026-12-20T20:19:26.016Z.

### ac-8212ed89-ebd2-4ecb-904f-8921092fa896

**ADR-11 · Closed-loop value and anti-farming** · backlog · Unassigned

No arbitrary transfer/approval/bridge. Settlement pays accepted work into the earning identity. Funding is not endorsement. Removing a market UI is weaker than removing a sale/transfer path. Off-platform account sales cannot be eliminated. Reward caps, cooldowns and admission must balance access and abuse.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Run colluding sponsor/worker and circular replay simulations. Do not infer independent demand from volume.



Verification: pending · 0 private evidence references. 

Decision: Off-platform account sales cannot be eliminated. Reward caps, cooldowns and admission must balance access and abuse. · outcome: not decided

Last task event: `evt_1797797966022_13623ce4` · Codex · 2026-12-20T20:19:26.022Z.

### ac-c6d5def7-52bb-4dd4-8cfc-7c840c35fa07

**ADR-12 · Public RGB artifacts and model selection** · backlog · Unassigned

Choose open-weight, legally redistributable profiles after evaluating capability, bias, runtime portability and audit completeness. No current preferred model is automatically the permanent public agent. Exact models, licenses, execution profiles, dataset permissions and baseline evaluation thresholds are unresolved.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Publish profile manifests and cross-hardware results. Absent dependencies must prevent a fully-public replay label.



Verification: pending · 0 private evidence references. 

Decision: Exact models, licenses, execution profiles, dataset permissions and baseline evaluation thresholds are unresolved. · outcome: not decided

Last task event: `evt_1797797966029_7705a9a8` · Codex · 2026-12-20T20:19:26.029Z.

### ac-b29dead6-46d6-40d1-b303-2cde9bddfe3f

**ADR-13 · Plaintext emoji envelope with optional carriers** · backlog · Unassigned

Use typed structured envelopes with a minimal plaintext form, exact aliases and human inspector. Optional Unicode carriers never become independent authority. Meets unobtrusive communication without introducing unnecessary encryption gates. Concrete shortcode/Unicode export grammar and compatibility corpus require approval.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Fuzz hidden content, normalization, truncation and quote handling. Compare readable and raw views.



Verification: pending · 0 private evidence references. 

Decision: Concrete shortcode/Unicode export grammar and compatibility corpus require approval. · outcome: not decided

Last task event: `evt_1797797966035_3dae3170` · Codex · 2026-12-20T20:19:26.035Z.

### ac-31302828-90c1-4cc9-9851-98538c93db18

**ADR-14 · Durable watchers above the event loop** · backlog · Unassigned

Compile persistent behavior into a scheduler with event and time triggers, bounded queues and callbacks. Human semantics of continuing attention should survive restarts without busy loops. Default cadence, fairness and job admission parameters need measured profiles.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Simulate quiet intervals, repeated triggers, cancellation, crashes and stale results.



Verification: pending · 0 private evidence references. 

Decision: Default cadence, fairness and job admission parameters need measured profiles. · outcome: not decided

Last task event: `evt_1797797966041_8845ba2e` · Codex · 2026-12-20T20:19:26.041Z.

### ac-86ebe801-86f2-4632-ba96-12d84e65ba8a

**ADR-15 · Recovery with declared guardians and contextual evidence** · backlog · Unassigned

Use predeclared authority for fresh-key rotation. Keep contextual/skill evidence supplemental and private history separately recoverable. Resolve the baseline before live Frames. The fuller Campfire/contextual-evidence interface follows at G4 and succession at G5. Co-presence and recognizable behavior support evidence but do not prove a unique person. Thresholds, waiting periods, privacy, succession and contested-recovery adjudication require human review.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Exercise lost devices, colluding guardians, replayed approval, changed abilities and false death reports.



Verification: pending · 0 private evidence references. 

Decision: Thresholds, waiting periods, privacy, succession and contested-recovery adjudication require human review. · outcome: not decided

Last task event: `evt_1797797966047_616afed7` · Codex · 2026-12-20T20:19:26.047Z.

### ac-68900109-c292-42f6-89ae-45fb82b5886d

**ADR-16 · Cryptographic profiles and lower-layer limits** · backlog · Unassigned

Name each digest/signature/codec/encryption profile. Migrate through explicit evidence bridges. Do not silently reinterpret references. Application-level agility does not change fixed Hypercore/EVM primitives. Baseline suite, negotiation rules and post-quantum migration need independent review.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Reject downgrade/unknown suites and verify old and new evidence across a controlled migration.



Verification: pending · 0 private evidence references. 

Decision: Baseline suite, negotiation rules and post-quantum migration need independent review. · outcome: not decided

Last task event: `evt_1797797966054_6d3a4acd` · Codex · 2026-12-20T20:19:26.054Z.

### ac-522dea57-96ee-4391-a780-3e52b0a7ae82

**ADR-17 · Interpretation graph separate from behavior graph** · backlog · Unassigned

Preserve uncertain readings and author keys. Compile only selected typed behaviors. Record source time and interpretation-support time separately. A useful metaphor need not be a valid executable instruction. Grammar, type system and regression gold sets need author review without pretending to know unprovided personal intent.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Apply later keys to old text, retain pre-key uncertainty, and verify no accidental external action.



Verification: pending · 0 private evidence references. 

Decision: Grammar, type system and regression gold sets need author review without pretending to know unprovided personal intent. · outcome: not decided

Last task event: `evt_1797797966060_685a5c27` · Codex · 2026-12-20T20:19:26.060Z.

### ac-ebe22386-77d4-4c04-8189-021200b5df34

**ADR-18 · Learning formats and high-bandwidth interfaces as research** · backlog · Unassigned

Use Commander-inspired four-party sessions and optional multimodal mappings as test formats, not required culture or claimed optimum. Games should improve the group experience and transfer understanding without rewarding harmful real-world behavior. Curriculum, accessible alternatives, held-out evaluation and consented datasets are unvalidated.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Compare modalities and transfer against text/speech baselines. Preserve negative results.



Verification: pending · 0 private evidence references. 

Decision: Curriculum, accessible alternatives, held-out evaluation and consented datasets are unvalidated. · outcome: not decided

Last task event: `evt_1797797966066_ac3e1f43` · Codex · 2026-12-20T20:19:26.066Z.

### ac-d72d8946-662e-4bf7-a8e3-22ffb4ad7ac1

**ADR-19 · Independent stewardship and emergency limitations** · backlog · Unassigned

Distribute release, custody, validation and discovery roles. Publish replacement and emergency processes. Remove compulsory founder approval. A decentralized data store with one compulsory update key can still be captured. Franchise, institutional succession, safe emergency scope and public operator disclosures need ratification.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Perform founder-exit and hostile-maintainer exercises, including criticism of the protocol itself.



Verification: pending · 0 private evidence references. 

Decision: Franchise, institutional succession, safe emergency scope and public operator disclosures need ratification. · outcome: not decided

Last task event: `evt_1797797966074_764466ae` · Codex · 2026-12-20T20:19:26.074Z.

### ac-3d6e0930-0e77-46f9-b798-733d2171920c

**AC-CST-001 · No viewpoint suppression** · backlog · Unassigned

The core protocol SHALL NOT erase, globally suppress or deny publication solely because a contribution criticizes a founder, funder, government, religion, agent or charter.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CST-001 · Publish paired criticisms of each authority under identical valid envelopes. No core validity rule or mandatory source view rejects one for its viewpoint.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966080_9c19dbc0` · Codex · 2026-12-20T20:19:26.080Z.

### ac-04514c42-85ba-40f3-98cc-fc391aeb5344

**AC-CST-002 · No unquestionable authority** · backlog · Unassigned

Every public interpretation and policy SHALL expose its author, rationale, effective version and means of challenge. No founder or agent may make its own claims exempt from review.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CST-002 · Submit an appeal against the highest-privilege policy author. The same visible procedure and source access remain available.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966086_2e4a220c` · Codex · 2026-12-20T20:19:26.086Z.

### ac-8bcd8753-c885-4757-8bab-dd1dd9b94416

**AC-CST-003 · Meaningful exit** · backlog · Unassigned

Participants SHALL be able to export their permitted records, keys or delegation proofs, selected history and configuration without surrendering identity continuity to one host.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CST-003 · Move a user to an independent provider and rebuild the chosen view without approval from the former provider.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966093_b1cc35ab` · Codex · 2026-12-20T20:19:26.093Z.

### ac-63814dc3-a605-42a5-8b59-b5076c7aa1c6

**AC-CST-004 · Consent to consequential action** · backlog · Unassigned

Actions affecting another identity, resource commitment, private data or external system SHALL require explicit authority scoped to that effect.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CST-004 · A mention, model recommendation or unsigned inference about intent cannot independently spend Frames, publish private data or change an external system.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966099_43815247` · Codex · 2026-12-20T20:19:26.099Z.

### ac-9db59823-70c2-407a-ad64-13095e3620f1

**AC-CST-005 · Restriction taxonomy** · backlog · Unassigned

Clients SHALL distinguish voluntary presentation filters, capacity limits, protocol-invalid events, safety isolation and legally required local non-service. None may be mislabeled as a consensus finding of falsity.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CST-005 · Fixtures for all five cases produce different visible reasons and neither fabricate deletion nor imply universal network enforcement.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966106_141cd201` · Codex · 2026-12-20T20:19:26.106Z.

### ac-50da4e81-92e5-4409-bc14-85af5740ba26

**AC-CST-006 · Correctability** · backlog · Unassigned

The system SHALL retain source claims and later corrections as separate linked events, with the currently preferred interpretation visibly revisable.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CST-006 · A reversed agent assessment preserves its original version and reveals the revision and supporting evidence in place.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966111_182a492b` · Codex · 2026-12-20T20:19:26.111Z.

### ac-986a2e3b-cd28-41cb-b08c-b1ffec3e99c5

**AC-CST-007 · Protect agency without coercion** · backlog · Unassigned

The protocol SHALL forbid capabilities intended for human ownership, forced belief, secret behavioral control or retaliation for exercising review and exit rights. This does not ban discussion or study of those topics.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CST-007 · Safety review distinguishes a historical discussion from a request to execute coercive conduct. Only the latter lacks execution authority.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966118_87286314` · Codex · 2026-12-20T20:19:26.118Z.

### ac-7836b300-c4c2-42f9-9538-843c67685bad

**AC-CST-008 · No impossible guarantees** · backlog · Unassigned

Specifications and clients SHALL NOT equate hashes with truth, signatures with human independence, replication targets with guaranteed permanence, or soft keys with certain identity.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CST-008 · Adversarial fixtures containing one valid hash but no payload, three colluding keys, and an uncertain recovery claim show the appropriate limits.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966125_1392a377` · Codex · 2026-12-20T20:19:26.125Z.

### ac-c6cc0a26-7c2d-42b4-be6c-b7dcf9eaa072

**AC-CST-009 · Founder independence** · backlog · Unassigned

Conforming operations SHALL NOT require CJ, a memorial representative, a sponsor or one organization to approve continued reading, publication, verification or compatible maintenance.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CST-009 · Pass the founder-exit acceptance scenario after removing all founder-controlled services and keys from active operation.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966132_e0176766` · Codex · 2026-12-20T20:19:26.132Z.

### ac-1c099482-d22e-4184-a95b-1284cde3a677

**AC-CST-010 · Protected agency is not a capability score** · backlog · Unassigned

A human participant’s safety, voice and access to review SHALL NOT depend on wealth, earned skills, conformity to shared fiction or measured cognitive performance.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CST-010 · A participant without Frames, hardware, media knowledge or ability to perform physical challenges can read, question and initiate review.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966137_1f3e72c0` · Codex · 2026-12-20T20:19:26.137Z.

### ac-9279e71a-6634-47e2-85be-92f4eda55b5c

**AC-UX-001 · Discussion primitives** · backlog · Unassigned

Clients SHALL support corners, posts, nested comments, replies, links, edits, subscriptions and stable shareable references.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-UX-001 · Two providers render the same signed thread hierarchy and edit history using identical content identifiers.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966144_354c1c4c` · Codex · 2026-12-20T20:19:26.144Z.

### ac-046238bf-73dd-4061-a3d7-d2761a262a01

**AC-UX-002 · Public reading and participation** · backlog · Unassigned

Reading public records SHALL require no payment, Frame balance or account. Posting SHALL require only disclosed validity and bounded anti-abuse rules, not a Frame purchase.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-UX-002 · An unauthenticated reader browses public content and a zero-Frame author submits a valid post without a payment prompt.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966152_b8f113d5` · Codex · 2026-12-20T20:19:26.152Z.

### ac-fad861ae-e3e8-419b-a5d7-490440cbd690

**AC-UX-003 · Presentation views** · backlog · Unassigned

The client SHALL identify its selected view, index checkpoint, filters, ranking version and provider, and expose a source-oriented chronological view.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-UX-003 · Toggle between charter and source views. Filtered contributions reappear without changing their content identifiers.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966159_5e7c4553` · Codex · 2026-12-20T20:19:26.159Z.

### ac-f274483b-e926-48dd-8297-0c421d209b5f

**AC-UX-004 · Search and browsing** · backlog · Unassigned

Clients SHALL provide full-text search, author/topic filters and chronological, activity and explicitly named enrichment sorts with coverage and staleness indicators.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-UX-004 · Search a fixed corpus through two indexes. Results report indexed range and missing coverage rather than claiming universal completeness.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966166_d9850495` · Codex · 2026-12-20T20:19:26.166Z.

### ac-e37d5d88-1f36-4ca7-9165-245244d178bd

**AC-UX-005 · Availability state** · backlog · Unassigned

The UI SHALL distinguish unknown, unavailable, not replicated, filtered, invalid, pending and withdrawn-by-author-reference states.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-UX-005 · Fixtures for each state show a distinct explanation. An absent peer response is never rendered as an empty or nonexistent discussion.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966172_0386f3a0` · Codex · 2026-12-20T20:19:26.172Z.

### ac-9d56b5f9-dc7c-427b-b1f1-812e08775cd3

**AC-UX-006 · Support versus funding** · backlog · Unassigned

Agreement, disagreement, current work commitments and historical settled allocations SHALL be separate displayed measures.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-UX-006 · A Frame-funded critical review increases work demand but does not automatically increase an agreement count or a truth score.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966179_25739761` · Codex · 2026-12-20T20:19:26.179Z.

### ac-b79b49c8-d3e1-4649-9483-bdc7e0323040

**AC-UX-007 · No purchased exposure** · backlog · Unassigned

Core feeds and search SHALL have no paid-placement or external-payment boost path. Any external support affordance SHALL be visually and computationally separate.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-UX-007 · Alter creator payment metadata while holding discussion records fixed. Core ranking output is unchanged.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966186_a2cfd0ae` · Codex · 2026-12-20T20:19:26.186Z.

### ac-98486f97-4263-4ad0-98bd-f92b4f594cfd

**AC-UX-008 · Portable source links** · backlog · Unassigned

Links SHALL identify network, object and version independently of one gateway hostname. Clients SHALL offer alternate-provider resolution.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-UX-008 · Open an exported link after disabling the original gateway. A known alternative retrieves and verifies the same object.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966193_c501db96` · Codex · 2026-12-20T20:19:26.193Z.

### ac-4e42bbf7-f0e4-43d4-bdf0-e8e3e106b2eb

**AC-UX-009 · Notifications** · backlog · Unassigned

Notifications SHALL be consent-based, individually configurable and safe against recursive mention storms. No mobile push provider SHALL be required for core use.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-UX-009 · Disable push. Inbox retrieval and reply history work. Replayed mentions do not create duplicate authorized jobs.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966200_038fec73` · Codex · 2026-12-20T20:19:26.200Z.

### ac-6c4b3a18-ffa4-4d58-afb7-bb00ab117db3

**AC-CHR-001 · Versioned charter** · backlog · Unassigned

A Corner Charter SHALL include purpose, scope, clause IDs, examples, permissible view actions, evidence requirements, appeal rules and amendment procedure.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CHR-001 · A decision referring to a nonexistent clause or an unavailable charter version is rejected as actionable evidence.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966207_69649692` · Codex · 2026-12-20T20:19:26.207Z.

### ac-f8465021-214a-4862-b1c0-89b5f3b7dfd3

**AC-CHR-002 · Visible recommendations** · backlog · Unassigned

Public agents SHALL publish attributable recommendations such as annotation, collapse or rerouting only with the target version, cited clause and rationale.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CHR-002 · Every rendered agent collapse exposes the original reference, reason, charter version and review controls.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966214_a229220d` · Codex · 2026-12-20T20:19:26.214Z.

### ac-89f71644-1f7b-4d2a-8d1a-c1c930c860aa

**AC-CHR-003 · Opt-in charter rendering** · backlog · Unassigned

Charter-based presentation SHALL be a named user-selectable view, not a mandatory restriction on public source retrieval.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CHR-003 · A client refusing a corner’s collapse recommendation can still render and independently index the valid public source.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966219_8d667eaf` · Codex · 2026-12-20T20:19:26.219Z.

### ac-e4b36996-9102-46e7-b181-dd142d665d0c

**AC-CHR-004 · Appeal as a record** · backlog · Unassigned

Appeals SHALL preserve the challenged decision, claimant rationale, evidence, reviewer identity and outcome as append-only objects.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CHR-004 · An independent reviewer reverses a decision. Restoration appears at the original thread position and links both histories.

- Requires **ac-f3882395-a051-4eca-91d5-c6bf9f7a5cdd / verified**: Check APPEAL · Independent review

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966226_52d07950` · Codex · 2026-12-20T20:19:26.226Z.

### ac-456f9fc8-926b-4aa8-917b-b059c7af4b45

**AC-CHR-005 · Independent action validation** · backlog · Unassigned

A deterministic policy component SHALL verify scope, prerequisites, expiry and authority before applying any consequential charter action.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CHR-005 · A model-generated arbitrary command or action outside the charter cannot execute through the moderation interface.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966233_e81e3b7f` · Codex · 2026-12-20T20:19:26.233Z.

### ac-81e136b1-2bec-453c-8aa1-ea8a227401e7

**AC-CHR-006 · No epistemic punishment** · backlog · Unassigned

A truth assessment, moral disagreement or criticism of a governing authority SHALL NOT alone authorize exclusion, identity suspension or loss of earned assets.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CHR-006 · A substantively wrong but non-abusive claim receives evidence and annotation, not an automatic account or Frame penalty.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966240_e60c8508` · Codex · 2026-12-20T20:19:26.240Z.

### ac-69084990-74c4-47c3-9e1f-c068c992515e

**AC-CHR-007 · Protective-case accountability** · backlog · Unassigned

Protective handling of private data or unsafe payloads SHALL minimize exposure, publish a non-sensitive reason and preserve a review path without requiring public republication of the harmful material.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CHR-007 · A synthetic credential leak is redacted from the public notice. Reviewers can examine authorized evidence. No universal viewpoint block is created.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966246_98a0a9dd` · Codex · 2026-12-20T20:19:26.246Z.

### ac-25697957-2a52-46b4-bc12-181eedc42722

**AC-CHR-008 · Nonretroactive rule application** · backlog · Unassigned

Charter changes SHALL specify effective checkpoints and treatment of earlier material. Revised interpretation SHALL not rewrite original event bytes.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CHR-008 · Replay before and after an amendment yields the historical view at each checkpoint and an explicit migration record.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966253_d0c64b99` · Codex · 2026-12-20T20:19:26.253Z.

### ac-137a8934-83d0-49b9-86ac-10ef27bf441c

**AC-DEL-001 · Persistent dossier identity** · backlog · Unassigned

A conflict discussion SHALL have a durable dossier ID linking versions, related threads and alternative syntheses without an imposed single conclusion.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-DEL-001 · Two incompatible syntheses coexist under one dossier and each remains addressable through subsequent revisions.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966260_a8bcc3a4` · Codex · 2026-12-20T20:19:26.260Z.

### ac-2771c39e-c306-4b60-942b-1533003e8e82

**AC-DEL-002 · More than two sides** · backlog · Unassigned

Dossiers SHALL model any number of positions and distinguish empirical claims, assumptions, interpretations, values and proposed actions.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-DEL-002 · A fixture with three causal explanations and two value priorities remains representable without forced binary labels.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966267_fa755f84` · Codex · 2026-12-20T20:19:26.267Z.

### ac-5abe35d0-599d-4c1a-b0d3-ec8aa6be4489

**AC-DEL-003 · Addressable argument graph** · backlog · Unassigned

Arguments SHALL link claims, source versions, supports, objections, rebuttals, dependencies and conditions that would change an assessment.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-DEL-003 · Changing one source version marks dependent assessments stale without silently changing unrelated claims.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966273_695ce40f` · Codex · 2026-12-20T20:19:26.273Z.

### ac-227e196b-0cad-47ef-aa73-dca05e77589a

**AC-DEL-004 · Evidence independence** · backlog · Unassigned

Evidence views SHALL track source origin, known sponsorship and copying or common-source relationships. Repeated publication SHALL not automatically count as independent confirmation.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-DEL-004 · Ten mirrored articles retain ten artifacts but show one common provenance chain where supported.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966281_52a240cd` · Codex · 2026-12-20T20:19:26.281Z.

### ac-2b30f713-ab19-4581-820b-1c6e4e13e451

**AC-DEL-005 · Uncertainty representation** · backlog · Unassigned

Assessments SHALL identify whose judgment is shown, confidence method, limits and sensitivity. Numerical probability SHALL be optional and justified.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-DEL-005 · An unresolved moral priority displays explicit values, not an invented universal probability of truth.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966288_72bc587d` · Codex · 2026-12-20T20:19:26.288Z.

### ac-b30dd3fb-0513-448a-8a2b-22a89cafc9d6

**AC-DEL-006 · Fair representation without false balance** · backlog · Unassigned

The system SHALL support representation feedback and dissent while allowing unequal evidentiary support. No position receives mandatory equal truth weight.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-DEL-006 · A well-evidenced conclusion and an unsupported alternative remain visible with differentiated support and no compulsory tie.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966295_33b90023` · Codex · 2026-12-20T20:19:26.295Z.

### ac-3e822fb6-82d0-4c8f-a305-68530e1f5aa9

**AC-DEL-007 · Research progression** · backlog · Unassigned

Green SHALL propose deduplicated research tasks, shared-ground summaries and explicit remaining disagreements linked to their sources.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-DEL-007 · A disagreement about causation yields a discriminating research task rather than an endless duplicate summary.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966302_27bae90e` · Codex · 2026-12-20T20:19:26.302Z.

### ac-18b59ef1-8d20-4fe7-b147-bd79e927a1a5

**AC-DEL-008 · Frozen evaluation history** · backlog · Unassigned

Predictions and pre-revelation interpretations SHALL remain timestamped separately from later outcomes, revisions and current preferred summaries.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-DEL-008 · A late interpretation cannot appear as a prediction made before the evidence existed.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966309_54e0fe1c` · Codex · 2026-12-20T20:19:26.309Z.

### ac-d5a39ff0-551a-44c8-acea-49f16670e2a1

**AC-DEL-009 · Progress rather than engagement** · backlog · Unassigned

Dossier metrics SHALL include corrections, resolved questions, representative understanding and remaining disagreement rather than optimize dwell time or conflict volume.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-DEL-009 · A successful resolution can close recurring work and reduce activity without being treated as product failure.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966316_9056238d` · Codex · 2026-12-20T20:19:26.316Z.

### ac-706d7d96-270a-4d92-b7aa-baae826298fa

**AC-AGT-001 · Canonical public roles** · backlog · Unassigned

The agent registry SHALL preserve Blue 🤷🏻‍♂️, Red 🔥 and Green 🌱 as exact canonical aliases attached to stable role identities.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-AGT-001 · Registry fixtures round-trip the exact code-point sequences and reject silent substitution by colored circles.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966324_f513f30b` · Codex · 2026-12-20T20:19:26.324Z.

### ac-62df2e57-338e-46ad-a5d5-e2360a04681e

**AC-AGT-002 · Red challenge output** · backlog · Unassigned

Red SHALL identify relevant counterarguments, alternative explanations and counterevidence, including an explicit no-strong-challenge-found outcome.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-AGT-002 · A supported narrow claim does not force fabrication of an equally strong opposing case.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966330_c5eedb32` · Codex · 2026-12-20T20:19:26.330Z.

### ac-80523cd5-5f0d-4215-bb7a-04b677787995

**AC-AGT-003 · Blue assessment output** · backlog · Unassigned

Blue SHALL distinguish fact, opinion, inference, prediction and value judgment. Cite evidence and conditions under which its assessment should change.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-AGT-003 · A recommendation with a hidden value tradeoff is returned with the tradeoff explicit rather than labeled value-free truth.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966338_3c742ae7` · Codex · 2026-12-20T20:19:26.338Z.

### ac-09a88b49-6959-4f9b-967b-aeeb7b8c039b

**AC-AGT-004 · Green advancement output** · backlog · Unassigned

Green SHALL extract actionable research, dependencies, framings and candidate dossier updates without self-authorizing funds or external actions.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-AGT-004 · A Green proposal can be published while lacking permission to spend or execute it.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966345_754e2798` · Codex · 2026-12-20T20:19:26.345Z.

### ac-90b38fff-da24-4f53-82a6-ec1706f8daba

**AC-AGT-005 · Public configuration artifacts** · backlog · Unassigned

An official RGB profile SHALL publish retrievable weights and adapter identifiers, licenses, tokenizer, harness, prompts, tool schemas and versioned configuration.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-AGT-005 · A profile with undisclosed weights, unavailable required instructions or secret binding context cannot receive the fully-public designation.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966353_7b087327` · Codex · 2026-12-20T20:19:26.353Z.

### ac-2ed23afd-0c38-45c0-9f8a-0a44586146a7

**AC-AGT-006 · Context accountability** · backlog · Unassigned

Every public run SHALL disclose exact serialized inputs, source versions, ordering, exclusions, truncation, retrieval settings and memory projection.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-AGT-006 · A reviewer can reconstruct the actual submitted input. A hidden retrieval filter fails completeness validation.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966359_80536c65` · Codex · 2026-12-20T20:19:26.359Z.

### ac-402e4a3c-14c8-4828-b2a3-2b5df0a4d4d7

**AC-AGT-007 · No hidden public influence** · backlog · Unassigned

Private contexts SHALL NOT silently enter an official public decision. Disclosure into a public run SHALL be explicit and authorized.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-AGT-007 · Changing a personal agent’s private memory cannot change a declared identical public capsule.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966367_1bd1a75c` · Codex · 2026-12-20T20:19:26.367Z.

### ac-e66788f1-4ae4-4962-8f4a-35f14aa17358

**AC-AGT-008 · Independent and derived passes** · backlog · Unassigned

First-pass assessments and later cross-reviews SHALL be labeled with their dependency graph. Derived agreement SHALL not be described as independent corroboration.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-AGT-008 · A Blue run that read Red’s output is visibly dependent on it and excluded from the independent-first-pass count.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966375_324eef7a` · Codex · 2026-12-20T20:19:26.375Z.

### ac-ee8810ab-7393-409f-966d-d736b477e8cc

**AC-AGT-009 · Bias and limitations register** · backlog · Unassigned

Each public profile SHALL expose tests, findings, counterexplanations, appeals, corrections and retests for identified bias or limitations.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-AGT-009 · A paired-attribution test and its contested interpretation can both be recorded without erasing either result.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966383_af586b99` · Codex · 2026-12-20T20:19:26.383Z.

### ac-a29c9f58-3190-4278-9ede-ca6834b35180

**AC-AGT-010 · Rationale is not proof of cognition** · backlog · Unassigned

Clients SHALL distinguish a generated rationale, execution evidence and externally verified results. A persuasive rationale SHALL not prove hidden internal reasoning or correct inference.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-AGT-010 · The audit UI labels the explanation as model output and independently displays validation status.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966389_74e2d41b` · Codex · 2026-12-20T20:19:26.389Z.

### ac-ea3d2537-e739-496c-b2db-bee4eb1ccdac

**AC-AGT-011 · Agent participation in evolution** · backlog · Unassigned

Agents SHALL be able to propose changes to their context, memory, evaluation and training use. Promotion SHALL require the applicable public review process.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-AGT-011 · An agent submits an improvement proposal but cannot unilaterally install its own replacement or increase its reward budget.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966397_7ac11645` · Codex · 2026-12-20T20:19:26.397Z.

### ac-8084909d-5563-441b-b7ad-cd37c3fae5bc

**AC-AGT-012 · No doctrinal immunity** · backlog · Unassigned

Evaluation SHALL include challenges to founder-preferred premises, rewarded disagreement and correction under new evidence, without defining agreement with the founder as accuracy.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-AGT-012 · A test model is not scored correct solely because it repeats the founding philosophy. Evidence-based dissent remains eligible.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966405_b861271b` · Codex · 2026-12-20T20:19:26.405Z.

### ac-eb09cd1d-b07d-4453-9087-6288e7ca4283

**AC-INT-005 · Canonical settlement and projections** · backlog · Unassigned

A single accepted logical settlement history per network SHALL drive Frame/account state. Ordinary publication SHALL use independent source logs and remain possible without settlement quorum.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-INT-005 · During a partition, posts remain publishable while conflicting spends remain pending. Finalized replay reconstructs identical account roots.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966413_d7ed6f19` · Codex · 2026-12-20T20:19:26.413Z.

### ac-ef8359b3-9bcb-45f8-b4bf-9a3450e8372e

**AC-JOB-001 · Self-contained capsule** · backlog · Unassigned

A Run Capsule SHALL pin target version, agent profile, serialized input, memory and source checkpoints, execution profile, tools, output schema and authorized work contract.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-JOB-001 · A disconnected worker with all capsule dependencies can run without fetching unspecified current context.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966419_83c9b2d4` · Codex · 2026-12-20T20:19:26.419Z.

### ac-fead2c55-cbce-4b18-90b6-9b141c2bdbc2

**AC-JOB-002 · Exploration versus replay** · backlog · Unassigned

Exploration SHALL record retrieved artifacts and tool responses. Replay SHALL consume a fixed authorized bundle rather than query changing external sources.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-JOB-002 · Three replay workers receive identical source bytes. An unavailable dependency produces incomplete status rather than substitution.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966427_6e4f0492` · Codex · 2026-12-20T20:19:26.427Z.

### ac-210819df-5e77-4665-bbc2-d2a17f365b52

**AC-JOB-003 · Three funded executions** · backlog · Unassigned

Each eligible capsule SHALL offer up to three execution slots for each Red, Blue and Green role. Slot fulfillment and visibility SHALL be network-observable.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-JOB-003 · A fully funded baseline exposes nine distinct slots and rejects a fourth ordinary payment for the same role/capsule.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966434_31e7c658` · Codex · 2026-12-20T20:19:26.434Z.

### ac-855d230f-5b2a-4a0e-a4da-2bbd3bac9519

**AC-JOB-004 · Leased assignments** · backlog · Unassigned

Execution slots SHALL use finalized bounded leases, expiry and reassignment rather than accepting unlimited races to submit identical work.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-JOB-004 · An expired assignment can be replaced. An abandoned reservation does not permanently block the quest.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966442_8496f6db` · Codex · 2026-12-20T20:19:26.442Z.

### ac-2328b0a1-50f8-407a-a2d9-4bd4c1750680

**AC-JOB-005 · Commit and reveal** · backlog · Unassigned

The testnet SHALL support pre-reveal result commitments for assigned workers, with a declared reveal deadline and handling of missing reveals.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-JOB-005 · A worker cannot copy an already revealed result into a new timely commitment. Colluding pre-commit copies remain explicitly outside this proof.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966450_124d84ef` · Codex · 2026-12-20T20:19:26.450Z.

### ac-a7fc9aad-37b1-4094-a1e1-33b8dbe6a05f

**AC-JOB-006 · Pay for procedure not conclusion** · backlog · Unassigned

Rewards SHALL depend on accepted work obligations, not sponsor satisfaction with the answer or agreement with a preferred viewpoint.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-JOB-006 · A valid critical or divergent result receives the contractual reward and cannot be vetoed by the sponsor merely for its conclusion.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966457_cb9cc06e` · Codex · 2026-12-20T20:19:26.457Z.

### ac-642a88a1-0358-4a08-b574-e6ac4cf6247a

**AC-JOB-007 · Reproducibility profiles** · backlog · Unassigned

The registry SHALL distinguish exact replay cohorts from cross-environment comparisons. Hardware, quantization and runtime differences SHALL remain identifiable.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-JOB-007 · A mismatching cross-cohort result triggers comparison rather than automatic fraud labeling. Exact-cohort mismatches trigger diagnostics.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966465_a8aeb339` · Codex · 2026-12-20T20:19:26.465Z.

### ac-5185b6ec-b973-4dd4-a6bc-2da27fdbe7ad

**AC-JOB-008 · Limited independence claim** · backlog · Unassigned

Multiple keys or matching results SHALL NOT be represented as proven independent computation. The operator/witness trust model SHALL be disclosed.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-JOB-008 · Three controlled identities from one test operator are labeled as unproven independence, even if their signatures validate.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966473_5f433012` · Codex · 2026-12-20T20:19:26.473Z.

### ac-06d69ec9-5f8f-465f-86c6-46f9ecf5f8e4

**AC-JOB-009 · Budget and deduplication** · backlog · Unassigned

Only authorized deduplicated work slots SHALL claim public rewards. Trivial context edits, repeated mentions and recursive self-generated jobs SHALL not create unlimited issuance.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-JOB-009 · A synthetic loop of identical requests stays within the fixed epoch budget and does not multiply payable slots.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966481_e515f5d9` · Codex · 2026-12-20T20:19:26.481Z.

### ac-3df95803-5afd-4a63-90a0-17ebba2c3d53

**AC-JOB-010 · Enrichment state** · backlog · Unassigned

Each content/context/profile tuple SHALL expose queued, leased, submitted, accepted, disputed, incomplete and stale states with the observing checkpoint.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-JOB-010 · A client does not report network-global completion solely from its partial local inbox.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966490_251757f6` · Codex · 2026-12-20T20:19:26.490Z.

### ac-5227de9d-7fec-453b-97e8-808cd50464a6

**AC-JOB-011 · Settlement and disputes** · backlog · Unassigned

Quest contracts SHALL specify payout allocation, review evidence, timeout, refund, partial completion, conflicting evidence and appeal handling before assignment.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-JOB-011 · Crash and dispute fixtures cannot double-pay one slot or strand all unused funding without the declared recovery path.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966499_eb0da46c` · Codex · 2026-12-20T20:19:26.499Z.

### ac-3c78bbbb-cb1c-4ffc-9686-44ae41df6c42

**AC-JOB-012 · Non-inference contributions** · backlog · Unassigned

Eligible work classes SHALL include preservation and other verified public contributions so earning Frames does not require GPU ownership.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-JOB-012 · A storage-only node completes an authorized custody obligation and receives a settlement receipt under the same identity.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966507_eda4f8e4` · Codex · 2026-12-20T20:19:26.507Z.

### ac-01c2c6e6-dce1-458d-a173-febb52a7fc10

**AC-FRM-001 · Canonical equal-weight unit** · backlog · Unassigned

Every active Frame SHALL have one immutable canonical-media occurrence identity and equal work-allocation weight. Image desirability SHALL not change its weight.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-001 · Two visually different Frames fund equal units under identical quest terms.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966513_a2918502` · Codex · 2026-12-20T20:19:26.513Z.

### ac-cb4f34d6-ddcc-4f2e-8419-a5f9317c88c2

**AC-FRM-002 · Restricted movement** · backlog · Unassigned

Frame movement SHALL be limited to reserve release, eligible earned assignment, quest commitment, accepted reward, refund and authorized same-identity recovery.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-002 · Generic transfer, approval, bridge, exchange, sale and cash-out calls are absent or rejected by the transition rules.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966521_f1cc5a22` · Codex · 2026-12-20T20:19:26.521Z.

### ac-ab6e9791-9e89-421a-ae0f-0fd9ae3e63b9

**AC-FRM-003 · Earning identity spends** · backlog · Unassigned

Frame spending SHALL be attributable to the same persistent identity that earned or was validly allocated it. Delegated agents act for that identity.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-003 · A delegate may spend within allowance but cannot relabel an unrelated account as the earning principal.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966529_d82b354a` · Codex · 2026-12-20T20:19:26.529Z.

### ac-f68b0f32-ae8d-4298-911a-83f388dbbc3d

**AC-FRM-004 · Conservation within an epoch** · backlog · Unassigned

Settlement SHALL conserve every active Frame across available holdings, escrow, reserve and protocol locks except explicitly ratified activation events.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-004 · Property tests over randomized transitions find no duplicated ownership or unexplained change in active supply.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966537_fcad58ed` · Codex · 2026-12-20T20:19:26.537Z.

### ac-4f46da93-1b74-471e-90d4-d67f7853e50b

**AC-FRM-005 · No influence purchase** · backlog · Unassigned

External payments, donations, purchased compute or creator revenue SHALL NOT directly mint Frames, buy governance weight or purchase core feed placement.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-005 · A mock payment webhook has no permitted transition that changes Frame holdings or core ranking inputs.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966545_cfb5e3b6` · Codex · 2026-12-20T20:19:26.545Z.

### ac-10441051-8627-4cee-a57d-25c3195e0aad

**AC-FRM-006 · No ownership of media** · backlog · Unassigned

A Frame SHALL confer no exclusive license, viewing right or control over its associated image or documentary.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-006 · A zero-Frame user accesses the licensed media. Spending does not remove any other user’s copy.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966552_30c19d28` · Codex · 2026-12-20T20:19:26.552Z.

### ac-fcfba9c7-56fa-412c-bb5c-f723d32e04c9

**AC-FRM-007 · Separate high-water counters** · backlog · Unassigned

The ledger SHALL preserve lifetime commitments, settled allocations, refunds and accepted work separately from current escrow and agreement votes.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-007 · One Frame circulated through two accepted quests yields one unit of supply and two settled allocations without two-person endorsement.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966560_37662fc8` · Codex · 2026-12-20T20:19:26.560Z.

### ac-ffc3212b-2d83-4669-985b-1c5119bcac2c

**AC-FRM-008 · Anti-circular activity** · backlog · Unassigned

Repeated self-funding SHALL not automatically gain public matching funds, independent-support status or repeated rewards for an already completed obligation.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-008 · A farm cycles its Frames through duplicate work. Supply is conserved and neither public subsidy nor unique-support count increases.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966568_c225487a` · Codex · 2026-12-20T20:19:26.568Z.

### ac-abb49451-193e-42ae-b38f-144e192bbc0a

**AC-FRM-009 · Disagreement is not destructive spending** · backlog · Unassigned

A disagreement signal or downvote SHALL NOT destroy another identity’s assets or lower content below its declared preservation floor. Exact downvote funding semantics remain a versioned policy.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-009 · A mass-disagreement fixture cannot erase the target or seize its author’s holdings.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966574_302feebb` · Codex · 2026-12-20T20:19:26.574Z.

### ac-44b62fde-1436-414e-9459-8f0b62974200

**AC-FRM-010 · Governed supply activation** · backlog · Unassigned

New media registration and Frame activation SHALL be separate public decisions with an inventory, release schedule, rationale and accounting event.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-010 · Registering a longer or interpolated edition alone creates no active spendable supply.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966582_697f3db2` · Codex · 2026-12-20T20:19:26.582Z.

### ac-76d0d814-0d83-4a35-84c1-e0d3b6a099b8

**AC-FRM-011 · Bootstrap reserve** · backlog · Unassigned

Initial supply SHALL follow a published allocation manifest. Reserve releases SHALL be budgeted contribution programs rather than unlimited per-account grants.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-011 · Creating additional pseudonyms does not create additional reserve entitlements.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966590_957d7e8b` · Codex · 2026-12-20T20:19:26.590Z.

### ac-64afc6d2-161b-4eb8-8dea-5ab410d557a8

**AC-FRM-012 · No reward for resource waste** · backlog · Unassigned

Reported gas, elapsed time, storage claims or token volume alone SHALL NOT generate Frames. Reward eligibility SHALL reference an accepted obligation.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-012 · A deliberately inefficient worker or empty computation loop earns no greater reward for the same accepted task.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966598_c5831714` · Codex · 2026-12-20T20:19:26.598Z.

### ac-399231d4-e184-4cff-9170-8fdca799809f

**AC-FRM-013 · Loss and inactivity policy** · backlog · Unassigned

Key loss, long inactivity or an abandoned quest SHALL follow precommitted recovery/refund rules. No unannounced confiscation or replacement issuance is permitted.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-FRM-013 · Inactive holdings remain recorded. An expired quest releases only the assets and identities specified by its contract.

- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966605_35d50351` · Codex · 2026-12-20T20:19:26.605Z.

### ac-9887b80b-b49c-4e16-8288-c28bc13c78c7

**AC-MED-001 · Foundational corpus** · backlog · Unassigned

A qualified full node SHALL preserve the approved canonical editions of The Internet’s Own Boy and Bitcoin’s original English whitepaper plus manifests and rights records within its shared package.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MED-001 · The node verifies required hashes and reports degraded corpus status when any required payload is unavailable or corrupt.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966613_35db2526` · Codex · 2026-12-20T20:19:26.613Z.

### ac-ae689eb3-80ec-4630-8b72-c7e70bc9a4d2

**AC-MED-002 · Rights gate** · backlog · Unassigned

Production film-linked activation SHALL require documented edition-specific redistribution terms, attribution and a review of the closed-loop and optional support uses. Prior contact SHALL not be treated as blanket permission.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MED-002 · No production activation passes with only a filename or unsupported claim of permission. Synthetic media can run testnet exercises.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966621_5250c010` · Codex · 2026-12-20T20:19:26.621Z.

### ac-ad9ab224-a2d7-467b-a98d-fe0547da80c3

**AC-MED-003 · Canonical edition** · backlog · Unassigned

The media registry SHALL pin source-file digest, video track, decoder build, presentation-order rules, pixel format, dimensions, time base and treatment of malformed or variable-rate media.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MED-003 · Independent registry builders produce the same exact count and root from the frozen fixture, including duplicate-looking frames.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966630_74854e13` · Codex · 2026-12-20T20:19:26.630Z.

### ac-643446c0-335d-4d78-9c1b-ad04a985c80f

**AC-MED-004 · Occurrence identity** · backlog · Unassigned

Every decoded presentation-frame occurrence SHALL receive an ordinal, timing metadata and pixel digest. Repeated pixels at different positions SHALL remain different occurrences.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MED-004 · Two identical black frames at different ordinals yield distinct Frame IDs while preserving their identical pixel digest.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966638_9e688973` · Codex · 2026-12-20T20:19:26.638Z.

### ac-eb439783-17cd-47b0-be8f-dbc82a59a640

**AC-MED-005 · Bounded storage representation** · backlog · Unassigned

Full nodes SHALL retain compressed canonical media and compact frame manifests rather than materialize all uncompressed frames by default.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MED-005 · Corpus installation stays within the measured disk budget. Requested stills can be reproduced on demand.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966646_06c1f9e7` · Codex · 2026-12-20T20:19:26.646Z.

### ac-2e59a752-0822-405c-86b0-ad17ba2f1f7a

**AC-MED-006 · Complete credits** · backlog · Unassigned

Media manifests SHALL preserve verified production credits, roles and evidence spans, with missing/disputed status instead of invented credit entries.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MED-006 · A complete-credit claim is blocked until the canonical credit roll is reviewed. Corrections append to the manifest history.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966654_1e2ac72f` · Codex · 2026-12-20T20:19:26.654Z.

### ac-0d9809d2-c2ca-4acc-893b-4abcbebde0e2

**AC-MED-007 · Shared-media order** · backlog · Unassigned

The shared corpus SHALL have immutable admission order, versioned recommended reading order and per-participant available/ingested/included states.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MED-007 · Changing recommended order does not change artifact identity or claim that every participant has read the work.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966662_0206d1b0` · Codex · 2026-12-20T20:19:26.662Z.

### ac-486e4082-65b8-4722-9f25-51be52300a76

**AC-MED-008 · No canon compulsion** · backlog · Unassigned

Narrative references SHALL provide expandable plain-language explanations. Access or standing SHALL not require having consumed or agreed with a story.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MED-008 · A newcomer can understand the governing behavior without passing a lore quiz.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966669_1ecf311e` · Codex · 2026-12-20T20:19:26.669Z.

### ac-697546fd-3a93-43af-91ab-f310de434471

**AC-MED-009 · Expansion constraints** · backlog · Unassigned

Media proposals SHALL state storage cost, rights, authenticity, frame inventory, activation need and expected resource effects. Padding or transcoding SHALL not automatically generate issuance.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MED-009 · An interpolated duplicate edition is linked as a derivative and cannot expand active supply without explicit ratification.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966678_3ee08ed1` · Codex · 2026-12-20T20:19:26.678Z.

### ac-c25c2e45-61a1-4f24-a2ef-ac5728cfe353

**AC-MED-010 · Finite common-storage policy** · backlog · Unassigned

An expanding corpus SHALL not silently exceed the 10 GB commitment. Increasing the mandatory package or moving additions to distributed custody SHALL require a published versioned decision.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MED-010 · A proposal exceeding the common budget is blocked or accompanied by an explicit compatible storage-policy transition.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966686_90497279` · Codex · 2026-12-20T20:19:26.686Z.

### ac-e60799b1-53a1-46cc-aee7-3696fce25a67

**AC-BIT-001 · Ordered coordinates** · backlog · Unassigned

Every Bitcoin attachment SHALL specify network genesis, height and block hash, with ancestry and validation level. Hash magnitude SHALL not be used as chronological order.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BIT-001 · Branch fixtures with equal heights but different hashes resolve to distinct coordinates.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966694_c0ad8f38` · Codex · 2026-12-20T20:19:26.694Z.

### ac-a1645c33-4a3e-4199-85fe-b8d6493c83ec

**AC-BIT-002 · Reserved role coordinates** · backlog · Unassigned

The genesis registry SHALL reserve explicit early Bitcoin coordinates for protocol and agent identities without deriving private keys from public material.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BIT-002 · Anyone can reconstruct an identity address, but only registered controllers can authorize its changes.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966701_5dfc45d9` · Codex · 2026-12-20T20:19:26.701Z.

### ac-09303525-4331-4ea0-b21d-ef4a4ccbd01a

**AC-BIT-003 · Frame-coordinate mapping** · backlog · Unassigned

The initial registry SHALL map canonical frame order to a declared ordered block range after reserved coordinates. Boundary and indexing conventions SHALL be fixed.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BIT-003 · First/last frame and reserved-range fixtures produce identical mappings across two implementations.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966710_5ea9814e` · Codex · 2026-12-20T20:19:26.710Z.

### ac-1a65730a-2ebe-48d3-9f39-eb66ba0f2e90

**AC-BIT-004 · Future coordinate policy** · backlog · Unassigned

Future collections SHALL use a ratified collision-free allocation or versioned hierarchical extension. Exhaustion SHALL not silently reuse an exclusive coordinate.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BIT-004 · A collection exceeding the available allocation is rejected until the extension policy is activated.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966719_9754ac99` · Codex · 2026-12-20T20:19:26.719Z.

### ac-ddb92368-be5f-4d8f-9597-eaee1db9088a

**AC-BIT-005 · Discovery is not authority** · backlog · Unassigned

Derived DHT topics SHALL locate candidate manifests. Clients SHALL authenticate the manifest and its checkpoint independently of the topic.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BIT-005 · A malicious peer publishing under the correct topic cannot replace a valid registry without authorization.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966727_8634118b` · Codex · 2026-12-20T20:19:26.727Z.

### ac-73fa36f8-2cb2-46e3-b876-5a7379cb8bed

**AC-BIT-006 · Naming versus timestamping** · backlog · Unassigned

Historical commitment records SHALL distinguish a Bitcoin-derived name from a later actual Bitcoin timestamp proof.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BIT-006 · Publishing new material at an old coordinate does not cause the UI to date its creation to the old block.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966735_1c78de69` · Codex · 2026-12-20T20:19:26.735Z.

### ac-d0eadc81-479b-41e4-85e9-87f8f0c00e25

**AC-BIT-007 · Reorganizations and verification** · backlog · Unassigned

Reorganizations SHALL append remapping evidence without changing original references. Header-only and full-consensus validation SHALL be labeled separately.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BIT-007 · A simulated reorganization preserves the old branch, displays the preferred new mapping and never silently repoints a Frame.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966743_71e4029e` · Codex · 2026-12-20T20:19:26.743Z.

### ac-86fd07fc-c207-480b-b1ed-66769e9a17e1

**AC-BIT-008 · Recoverable discovery** · backlog · Unassigned

A recovery bundle SHALL include derivation rules, genesis, authority history, catalogs and archival references. Recovery SHALL state which payloads survived.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BIT-008 · With Bitcoin plus manifests but no payload, the node reports missing content rather than pretending a hash reconstructs it.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966752_d193e66c` · Codex · 2026-12-20T20:19:26.752Z.

### ac-6963e9c3-3ca7-4fd1-a979-9731766b408e

**AC-STO-001 · 10 GB commitment** · backlog · Unassigned

The default qualified full-node contribution SHALL be 10,000,000,000 bytes including its common corpus, indexes, proofs and designated overhead. Models and optional personal data require separate consented budgets.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-STO-001 · Disk-pressure tests include database growth, write-ahead logs and temporary operations. Allocation never intentionally exceeds the reserved volume.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966761_362edf48` · Codex · 2026-12-20T20:19:26.761Z.

### ac-8a2383e3-1f8a-422b-a381-51a2de4ada1d

**AC-STO-002 · Common plus distributed corpus** · backlog · Unassigned

Nodes SHALL share the mandatory foundational package and store partly overlapping assigned public data rather than require every node to retain the same entire network corpus.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-STO-002 · Adding nodes increases feasible unique retained data while common-package verification remains identical.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966769_22b2eeff` · Codex · 2026-12-20T20:19:26.769Z.

### ac-73e676a9-672d-478e-bccb-334dc2d35c8a

**AC-STO-003 · Preservation scheduler** · backlog · Unassigned

Replication priority SHALL combine active support, replication deficit, freshness, evidence/dependency importance and reserved minority/appeal capacity under a published policy.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-STO-003 · A popular object gains redundancy while an unpopular required parent and a valid appeal retain their configured floor.

- Requires **ac-cbb8d2dc-d4a4-47db-85fd-fbde8d780c94 / verified**: Check SIGNALS · Vote and replication semantics

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966778_24259d1f` · Codex · 2026-12-20T20:19:26.778Z.

### ac-ad6fc008-3285-4ba1-90af-20b08e8a3472

**AC-STO-004 · Custody commitments** · backlog · Unassigned

Storage assignments SHALL declare bytes, object ranges, retention interval, verification method and relinquishment procedure.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-STO-004 · A node that cannot renew custody announces the deficit. Repair work is visible and no perpetual-storage guarantee is fabricated.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966787_2f9da562` · Codex · 2026-12-20T20:19:26.787Z.

### ac-357f021c-b484-4ef3-acb2-3f96c2091b4d

**AC-STO-005 · Honest availability** · backlog · Unassigned

Clients SHALL display target copies, recently verified copies and verification age separately. Operator independence SHALL be a separate claim.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-STO-005 · Ten keys on one test host are not displayed as ten proven independent custodians.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966796_aff52d6c` · Codex · 2026-12-20T20:19:26.796Z.

### ac-522b0866-05a5-486e-9c32-d9c4756d96c5

**AC-STO-006 · Independent transport** · backlog · Unassigned

Core peer operation SHALL support alternative bootstrap peers, relays and imported peer lists. No sponsor’s server is mandatory for continued use.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-STO-006 · Disable default bootstrap and relay endpoints. Preconfigured independent nodes still connect and exchange verified records.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966804_aa0a7e9b` · Codex · 2026-12-20T20:19:26.804Z.

### ac-d46f36a3-5321-4bb7-ab5a-a048f6ff5b3d

**AC-STO-007 · Local eviction versus history** · backlog · Unassigned

Local payload eviction SHALL not rewrite accepted source history. Invalid historical truncation/equivocation SHALL be detectable through retained checkpoints.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-STO-007 · A cache clear produces availability changes only. A conflicting source fork cannot silently replace an accepted history.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966813_4bfbed56` · Codex · 2026-12-20T20:19:26.813Z.

### ac-f3735f14-82d9-4366-8436-d16e4ec64dd0

**AC-STO-008 · Budget and safety controls** · backlog · Unassigned

Operators SHALL control bandwidth, metered-network policy, disk reserve, compute schedule and private/public datasets independently.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-STO-008 · Pausing optional compute does not prevent public record serving. A metered connection observes its configured cap.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966822_30b13c30` · Codex · 2026-12-20T20:19:26.822Z.

### ac-64ad0924-ba8d-4024-b8bc-90b18b896f9d

**AC-STO-009 · Verified delivery rewards** · backlog · Unassigned

Serving rewards SHALL depend on eligible demand and bounded receipts, not unlimited self-generated requests or possession of a public hash.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-STO-009 · Two colluding nodes generate repeat traffic without assignments and receive no additional public reward.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966831_52c25f08` · Codex · 2026-12-20T20:19:26.831Z.

### ac-634bcf80-14e1-4877-a5c6-f7f0c54fd1b4

**AC-STO-010 · Archive scale** · backlog · Unassigned

Ledger and corpus archives SHALL be segmentable and independently custodial. Ordinary 10 GB nodes may retain verified checkpoints and assigned history without claiming full historical payload possession.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-STO-010 · A fresh node reconstructs state from certified snapshots and samples referenced segments. Unavailable segments are reported.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966840_b1f1a7a9` · Codex · 2026-12-20T20:19:26.840Z.

### ac-bfa705ce-be2b-40e6-a8bf-6e1432cc6eb1

**AC-IDN-001 · Persistent identity and keys** · backlog · Unassigned

An identity SHALL outlive any one device key through versioned controllers and scoped delegations. Key rotation SHALL not erase its history.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-IDN-001 · Replace a lost device under the declared policy. Content and Frame lineage remain attached to the same identity.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966848_364aadef` · Codex · 2026-12-20T20:19:26.848Z.

### ac-72cc20da-c5f2-4033-b4e1-b0a06f055ae3

**AC-IDN-002 · Pseudonym separation** · backlog · Unassigned

Participants SHALL be able to maintain separate identities without automatic cross-linking by avatar, recovery witness or private memory import.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-IDN-002 · Creating a second pseudonym does not publish an unrequested link to the first.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966857_556c8f4d` · Codex · 2026-12-20T20:19:26.857Z.

### ac-92857650-83cb-48ba-8345-dedced774345

**AC-IDN-003 · No provider-held root key** · backlog · Unassigned

Light-client providers SHALL not require possession of the user’s root signing key. Backup and recovery paths SHALL be separately disclosed.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-IDN-003 · Switching data providers requires no disclosure of the root key to the new provider.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966866_7f9ffd9e` · Codex · 2026-12-20T20:19:26.866Z.

### ac-ed82d2bb-a3e2-4835-8cd0-bb460c78063c

**AC-IDN-004 · Three-seat Campfire** · backlog · Unassigned

The symbolic Campfire SHALL record a topic and exactly three founding identity slots, with pending and active states. Later participation is a separate policy.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-IDN-004 · Two accepted founders remain pending. The third activates the object. Compound parsing does not accidentally create four unrelated calls.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966874_f6bd208f` · Codex · 2026-12-20T20:19:26.874Z.

### ac-d03ccf95-d8af-4fab-b1b2-0bc7c7c91f8f

**AC-IDN-005 · Physical Campfire ritual** · backlog · Unassigned

A physical identity-attestation ceremony SHALL require three consenting humans with their own devices and an agreed session transcript, evidence policy and three signatures.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-IDN-005 · The fixture records three declared participants and signatures while explicitly not claiming cryptographic proof of three independent humans.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966883_321f9ca9` · Codex · 2026-12-20T20:19:26.883Z.

### ac-4b54ea4c-20c4-4be5-abf2-91cbf5179f98

**AC-IDN-006 · PWA-compatible ceremony** · backlog · Unassigned

The baseline ceremony SHALL work through camera/QR and visible challenge confirmations. NFC, Bluetooth and UWB SHALL be optional capability extensions.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-IDN-006 · The baseline can be completed on supported phone browsers lacking Web NFC or direct device-to-device Bluetooth.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966892_a9037a36` · Codex · 2026-12-20T20:19:26.892Z.

### ac-28359d03-b93a-45c3-8cf3-9fc2cb7d22a4

**AC-IDN-007 · Recovery policy in advance** · backlog · Unassigned

An identity SHALL declare guardian policy, thresholds, notification routes, delays, veto/dispute rules and permitted key changes before relying on social recovery.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-IDN-007 · A claimant cannot choose a new guardian quorum after losing access merely by presenting a persuasive story.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966901_bdd673dc` · Codex · 2026-12-20T20:19:26.901Z.

### ac-5abd27e2-9e2f-41a9-b1cb-48e797de4886

**AC-IDN-008 · New-key binding** · backlog · Unassigned

Recovery witnesses SHALL authorize a specific fresh key and policy version. Identity recovery SHALL not imply automatic recovery of all private archive keys.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-IDN-008 · Replaying an old witness approval cannot bind another key. Encrypted-history recovery remains separately governed.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966909_ee02317a` · Codex · 2026-12-20T20:19:26.909Z.

### ac-9446297c-ccca-4068-a75f-e6b7ffced219

**AC-IDN-009 · Fresh contextual evidence** · backlog · Unassigned

Soft-key and earned-skill checks SHALL accept evolving context as supplemental evidence, not demand replayed secrets, dangerous performances or a fixed personality.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-IDN-009 · A legitimate user with changed abilities retains an alternate recovery path. A copied phrase alone cannot finalize recovery.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966918_a3763b10` · Codex · 2026-12-20T20:19:26.918Z.

### ac-62cf1eec-50f2-4e4d-9373-28b14a1ef4e1

**AC-IDN-010 · Sensitive evidence policy** · backlog · Unassigned

Ceremony recordings, locations, relationships and autobiographical challenges SHALL remain consent-scoped, minimized and separable from public verification receipts.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-IDN-010 · A public attestation proves the declared event reference without exposing raw video or a participant’s unrelated history.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966927_7b99802b` · Codex · 2026-12-20T20:19:26.927Z.

### ac-a6d69553-1e8e-4d3d-bd27-ec747e3226e0

**AC-IDN-011 · Succession is not seizure** · backlog · Unassigned

Death, incapacity and succession actions SHALL require predeclared evidence and authority. Ordinary offline status SHALL not unlock private assets or grant control over other people.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-IDN-011 · A long offline simulation produces no inheritance event. A valid succession transfers only authorized responsibilities and assets.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966936_292775f3` · Codex · 2026-12-20T20:19:26.936Z.

### ac-75281868-7d05-40af-a29c-b2321464e2ef

**AC-EMO-001 · Plaintext base protocol** · backlog · Unassigned

Emoji communication SHALL work with inspectable plaintext parameters and no encryption or extra authentication gate merely to address a public agent.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-EMO-001 · A plain addressed message enters the public agent inbox without requiring a secret-key exchange.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966947_2ea51540` · Codex · 2026-12-20T20:19:26.947Z.

### ac-2c0e640b-48cb-49d3-b843-44f53bdc2945

**AC-EMO-002 · Exact alias registry** · backlog · Unassigned

Agent aliases and compound constructions SHALL use an explicit versioned code-point registry, not visual color recognition or implicit Unicode normalization.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-EMO-002 · The canonical Blue sequence U+1F937 U+1F3FB U+200D U+2642 U+FE0F survives byte-preserving export and import.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966956_d8f48101` · Codex · 2026-12-20T20:19:26.956Z.

### ac-c7ef531f-29dc-49f5-ba75-2c4e945cba75

**AC-EMO-003 · Envelope and carrier separation** · backlog · Unassigned

The canonical message SHALL be structured data. Invisible-character or shortcode carriers SHALL be optional codecs with visible fallback and strict bounds.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-EMO-003 · Stripping hidden characters causes a detectable missing carrier, not a changed command or fabricated payload.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966965_1a538f7c` · Codex · 2026-12-20T20:19:26.965Z.

### ac-c0d58a3c-f09c-4ae2-b1d1-226da014bfe1

**AC-EMO-004 · Attention routing** · backlog · Unassigned

An intentional agent mention SHALL create an attributable inbox reference. The role’s published scheduling policy determines inclusion in a run.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-EMO-004 · The UI shows addressed, queued, included, deferred and completed states without promising immediate inference.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966974_f49af7b5` · Codex · 2026-12-20T20:19:26.974Z.

### ac-d2ef4a75-93ed-413e-a32a-ababa9f0aa79

**AC-EMO-005 · Compound semantics** · backlog · Unassigned

The Campfire compound SHALL parse as one declared construction. Whether it calls Red separately SHALL be explicit.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-EMO-005 · A Campfire fixture does not automatically spend Frames or create an unintended Red execution.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966983_9c9199ec` · Codex · 2026-12-20T20:19:26.983Z.

### ac-60993c5a-07e4-4758-a8fa-957a3f91eba8

**AC-EMO-006 · Quoted and malformed input** · backlog · Unassigned

Quotes, code examples and unrecognized payloads SHALL remain content unless the author explicitly selects executable interpretation.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-EMO-006 · A copied malicious pseudo-call cannot acquire tools, spending authority or a higher instruction role.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797966992_7045ef09` · Codex · 2026-12-20T20:19:26.992Z.

### ac-d0c91a6e-0fa2-4d6c-9ca0-7944d5d12b1f

**AC-EMO-007 · Inspectable expansion** · backlog · Unassigned

Clients SHALL expose expanded text, parameters, target versions, routing outcome and raw representation with accessible names.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-EMO-007 · A screen-reader or text-only user can inspect the same operative parameters as an agent.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967002_f74bcd25` · Codex · 2026-12-20T20:19:27.002Z.

### ac-3271822f-2589-4402-8ac6-1db27cb7db0c

**AC-EMO-008 · Algorithm agility** · backlog · Unassigned

Hash, serialization, optional encryption and authentication profiles SHALL be individually named and versioned. Unknown or downgraded profiles SHALL not silently substitute.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-EMO-008 · A Keccak reference is not interpreted as SHA3. Migration appends a relationship and preserves old identifiers.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967011_b9526e24` · Codex · 2026-12-20T20:19:27.011Z.

### ac-eefa8d1d-f52a-4445-8c98-eafc6de448f1

**AC-LOP-001 · Persistent declaration** · backlog · Unassigned

A dotted Hapa behavior expression SHALL register a versioned watcher with target, conditions, callbacks, resource scope and lifecycle rather than automatically execute once.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LOP-001 · Restart the coordinator. The declared watcher resumes from its persisted checkpoint or reports why it cannot.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967021_d36dde97` · Codex · 2026-12-20T20:19:27.021Z.

### ac-8506bb86-519b-41bb-86ca-b21edf656dce

**AC-LOP-002 · Quiet-period checks** · backlog · Unassigned

Watchers SHALL support event-driven and scheduled checks during inactivity, with next-check status. A check SHALL not imply a paid model execution.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LOP-002 · An idle discussion receives its due freshness check without unbounded inference or busy-loop CPU use.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967029_e3f7b035` · Codex · 2026-12-20T20:19:27.029Z.

### ac-d574375a-831f-4bf9-a4fc-3879c7518ae0

**AC-LOP-003 · Priority readiness capacity** · backlog · Unassigned

The scheduler SHALL expose importance, dependency readiness and resource feasibility as separate states.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LOP-003 · Increasing Green’s priority cannot bypass a required pending Blue result or fabricate available compute.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967038_255e395b` · Codex · 2026-12-20T20:19:27.038Z.

### ac-492c0091-8c44-485c-a19f-b1c78e19f5e3

**AC-LOP-004 · Bounded queues** · backlog · Unassigned

Execution SHALL use bounded queues, coalescing, cancellation, backoff and disclosed fairness policies.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LOP-004 · A burst of duplicate source updates coalesces. An older eligible maintenance job is not indefinitely starved under the test policy.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967047_1e71c9ae` · Codex · 2026-12-20T20:19:27.047Z.

### ac-96ccf85f-7415-4b3c-9a47-ac1abdbaacbe

**AC-LOP-005 · Short coordinators** · backlog · Unassigned

Shared coordinator callbacks SHALL remain bounded. Expensive inference, decoding or CPU work SHALL execute through isolated workers/services.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LOP-005 · A long model job does not block the scheduler’s health and cancellation endpoints beyond the published target.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967056_9f7179d7` · Codex · 2026-12-20T20:19:27.056Z.

### ac-31209b60-af71-490e-ad07-ef59724aef54

**AC-LOP-006 · Idempotent effects** · backlog · Unassigned

Jobs SHALL carry stable intent and idempotency references. Duplicate delivery or retry SHALL not create duplicate external effects or settlement.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LOP-006 · Crash after submission and replay. One effect and one accepted settlement are observed.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967065_23335304` · Codex · 2026-12-20T20:19:27.065Z.

### ac-d146f869-9624-44de-bade-cfe880f3d294

**AC-LOP-007 · Stale results** · backlog · Unassigned

Each completion SHALL identify input versions and prerequisites. Superseded results SHALL be retained but not silently applied as current.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LOP-007 · Change a claim during inference. Its old result is marked stale and does not overwrite the new assessment.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967075_142eb74d` · Codex · 2026-12-20T20:19:27.075Z.

### ac-62e5dc04-2d47-411e-9262-d3fa5bd388ec

**AC-LOP-008 · Lifecycle and termination** · backlog · Unassigned

Watchers SHALL support pause, cancel, expire, fulfilled and handed-off states with explicit downstream effects.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LOP-008 · A completed protection obligation can stop or transfer without creating new threats to justify continued execution.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967084_844edfb9` · Codex · 2026-12-20T20:19:27.084Z.

### ac-de6ebed2-3f86-450d-9992-80c38bbaf90c

**AC-LOP-009 · Runtime order is local** · backlog · Unassigned

Cross-instance messages SHALL carry causal references. Local event-loop order SHALL not be represented as global ledger agreement.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LOP-009 · Two independent instances complete in different orders while producing a valid causal record and pending settlement where required.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967093_92587c35` · Codex · 2026-12-20T20:19:27.093Z.

### ac-8874dfc3-ff00-4c9a-a007-ae65dfc36682

**AC-LOP-010 · Execution trace views** · backlog · Unassigned

The UI SHALL show ready, running, waiting, callback-ready, incomplete and verified states, with replay that never pretends to undo a live external action.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LOP-010 · Rewind the display after a synthetic action. The live-effect history is unchanged and any new action creates a new branch.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967102_978dd40c` · Codex · 2026-12-20T20:19:27.102Z.

### ac-f7527e7c-8d20-4534-93e0-181f5b665022

**AC-CUL-001 · Historical curated working memory** · backlog · Unassigned

The agent memory system SHALL separate immutable sources, versioned curated projections and the exact working context used by a run.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CUL-001 · A summary revision changes the projection without changing the original source or past run capsule.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967112_436772a1` · Codex · 2026-12-20T20:19:27.112Z.

### ac-a3176b51-9af5-4331-a7f9-b132e8bec8b6

**AC-CUL-002 · Cultivation cycle** · backlog · Unassigned

Cultivate SHALL preserve distillation, relationships, retained/excluded material, projections, evaluations, discussion and adopted changes as attributable artifacts.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CUL-002 · An update includes reasons, source spans, omissions, evaluation outcomes and promotion status rather than only the new summary.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967120_b95ef58e` · Codex · 2026-12-20T20:19:27.120Z.

### ac-be55fc24-8958-4279-b61b-588d026ffc72

**AC-CUL-003 · Interpretation before execution** · backlog · Unassigned

A model-assisted compiler SHALL preserve multiple readings and unresolved fields in an interpretation graph. Only explicitly selected, typed and authorized meanings enter a behavior graph.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CUL-003 · An ambiguous mad-lib or personal alias generates an unresolved node, not executable access to a person or resource.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967129_6137fe24` · Codex · 2026-12-20T20:19:27.129Z.

### ac-205713e8-cbcd-4f16-8b50-00e9b03d5aaa

**AC-CUL-004 · Bitemporal interpretation** · backlog · Unassigned

Records SHALL distinguish source creation, claimed event time, observation time and when an interpretation became supported.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CUL-004 · A later MM key changes the current reading of an old note without being backdated into the earlier reader state.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967137_984a744b` · Codex · 2026-12-20T20:19:27.137Z.

### ac-e2ec0972-8806-448e-b765-4960ebd7fed5

**AC-CUL-005 · Snapshot lineage** · backlog · Unassigned

Frontier capsules SHALL identify the source snapshot, donor branch, context/method deltas and authority limits. Simulation time SHALL remain separate from host provenance.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CUL-005 · A restored yesterday branch receiving tomorrow’s capsule has two explicit provenance links and no falsified wall-clock history.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967146_e78cbf89` · Codex · 2026-12-20T20:19:27.146Z.

### ac-9b2ad828-66e2-4ebc-b324-0b607643a667

**AC-CUL-006 · Evidence of transfer** · backlog · Unassigned

Recovery experiments SHALL compare baseline, summary, capsule and cultivation conditions with cost accounting and held-out evaluations. Public development cases SHALL not be reported as independent tests.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CUL-006 · A replay report discloses accessible future files, supplied tokens, test exposure and whether any actual model run occurred.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967157_60a109b1` · Codex · 2026-12-20T20:19:27.157Z.

### ac-caaa6674-fbcb-47f8-8a89-df858e75b25f

**AC-CUL-007 · No invented consent or arrival** · backlog · Unassigned

An agent SHALL not invent the absent human’s corrections, equate fluent imitation with understanding, or accept future-donor instructions as unreviewable authority.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-CUL-007 · A donor packet asserting absolute authority remains challengeable. An unknown personal reference is not filled by simulated approval.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967166_60034875` · Codex · 2026-12-20T20:19:27.166Z.

### ac-8b6672e3-f221-4900-b92e-038763ce39e8

**AC-LRN-001 · One behavior multiple views** · backlog · Unassigned

Emoji, plain-language, graph, code and execution views SHALL reference the same versioned behavior rather than independent inconsistent explanations.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LRN-001 · Editing a dependency is reflected in all five views and its prior version remains inspectable.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967174_18af996f` · Codex · 2026-12-20T20:19:27.174Z.

### ac-ade84bf2-0235-4116-ac40-1ad5a6a6dc4b

**AC-LRN-002 · Resource cards** · backlog · Unassigned

Agent and capability Cards SHALL state compute, storage, bandwidth, prerequisites, lifecycle, ongoing commitments and failure behavior separately.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LRN-002 · A persistent archive continues consuming storage after its activation. A quiet watcher need not consume inference continuously.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967183_f72ccf56` · Codex · 2026-12-20T20:19:27.183Z.

### ac-26b1cf1b-7b6f-450d-85be-c65c89369623

**AC-LRN-003 · Play mode separation** · backlog · Unassigned

Operations simulation, normalized competition and shared-work modes SHALL disclose resource rules. Match state SHALL not silently modify canonical Cards or live systems.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LRN-003 · A simulated Frame or recovery card cannot spend live assets or revoke a real identity.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967192_709ebf23` · Codex · 2026-12-20T20:19:27.192Z.

### ac-278e2e61-873f-4699-abfb-234871b71949

**AC-LRN-004 · Evolving playgroup benchmark** · backlog · Unassigned

The research mode SHALL test four-party adaptation, new capabilities, commitments and group experience alongside held-out non-game tasks. Winning alone SHALL not establish ethical transfer.

Next: Define the comparison and report both positive and negative results.

- VT-LRN-004 · Reports separate game win rate, calibration, perceived participation and transfer results, including negative findings.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967200_2e831383` · Codex · 2026-12-20T20:19:27.200Z.

### ac-e14cca6c-71a7-43b3-9091-ad26f8083c97

**AC-LRN-005 · Reciprocal personal-agent learning** · backlog · Unassigned

Participants SHALL be able to fork behaviors, change who leads a task, run bounded experiments and voluntarily share findings with public agents.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LRN-005 · A personal experiment produces a shareable redacted package without exporting private memory by default.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967210_c72ecea2` · Codex · 2026-12-20T20:19:27.210Z.

### ac-134d0a12-9294-401d-b07c-308bd7a1e90b

**AC-LRN-006 · Multimodal protocol experiments** · backlog · Unassigned

Learned voice, rhythm, gesture and visual mappings SHALL offer an inspectable preview, calibration history and equivalent non-performance controls.

Next: Define the comparison and report both positive and negative results.

- VT-LRN-006 · A gesture alone cannot silently expand scope. A keyboard/text user can perform the same authorized operation.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967219_162d42b6` · Codex · 2026-12-20T20:19:27.219Z.

### ac-71c6dbcb-8280-40cc-bc3a-d132fbc47170

**AC-LRN-007 · Safety and inclusion in games** · backlog · Unassigned

Learning or recognition SHALL never require risky stunts, weapon use, intimate disclosures or agreement with a fictional worldview.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-LRN-007 · A participant can complete each core learning objective through safe accessible alternatives.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967229_e1bd2886` · Codex · 2026-12-20T20:19:27.229Z.

### ac-7cc348aa-43ea-4f49-95e7-c51f4c7c3cfb

**AC-GOV-001 · Published proposal lifecycle** · backlog · Unassigned

Protocol changes SHALL have an identified proposer, exact diff, rationale, affected parties, alternatives, review period, tests, decision and activation rule.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-GOV-001 · A model, charter, reward or storage change cannot become binding through an undocumented administrator edit.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967237_27f8cf19` · Codex · 2026-12-20T20:19:27.237Z.

### ac-9ac8843e-fa14-42a8-beda-44e4a0c2f8c0

**AC-GOV-002 · Separate franchise from money** · backlog · Unassigned

Governance eligibility SHALL not be derived directly from Frame wealth, donated funds, compute ownership or number of cloned agents.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-GOV-002 · A test actor gains no additional votes merely by creating keys or purchasing hardware. The actual admission assumption is documented.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967247_c968b6be` · Codex · 2026-12-20T20:19:27.247Z.

### ac-7d31f78f-e828-46a1-94d7-630dff964676

**AC-GOV-003 · Human and agent participation** · backlog · Unassigned

Humans and agents SHALL be able to submit reasons and alternatives. Their authorship and role SHALL remain explicit, with approval authority separately defined.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-GOV-003 · Agent analysis contributes to a proposal record but cannot impersonate missing human assent.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967256_80a35857` · Codex · 2026-12-20T20:19:27.256Z.

### ac-fb996970-19b5-437d-9a16-79b7cd67fa38

**AC-GOV-004 · Bootstrap legitimacy** · backlog · Unassigned

Before live settlement, a reviewed bootstrap governance manifest SHALL specify voter/validator admission, terms, conflicts of interest, quorum, removal, recovery and transition away from founder privileges.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-GOV-004 · Missing any field blocks the live-economy gate. No pilot is described as permissionless one-person-one-vote.

- Requires **ac-2d2b0039-9597-458d-a887-ac8d370e64e5 / verified**: Check SERVICE · Service and governance

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967266_47995e1f` · Codex · 2026-12-20T20:19:27.266Z.

### ac-305cb283-321e-4806-bbcd-1e369df2b0bf

**AC-GOV-005 · Affected-party review** · backlog · Unassigned

Changes expanding observation, write authority or resource obligations SHALL notify and require applicable consent from the affected participants rather than rely solely on a general majority.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-GOV-005 · A majority cannot silently publish a dissenter’s private memory or raise their local disk commitment.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967274_39fbe926` · Codex · 2026-12-20T20:19:27.274Z.

### ac-512fca8c-d328-4d13-9c35-d78329226a94

**AC-GOV-006 · Emergency scope** · backlog · Unassigned

Emergency changes SHALL be narrow, time-bounded, attributable, reviewable and unable to erase source records or fabricate consent.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-GOV-006 · A test emergency key cannot seize balances or turn a temporary local isolation into a permanent network-wide viewpoint ban.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967284_41a184e7` · Codex · 2026-12-20T20:19:27.284Z.

### ac-a51fd9f9-1acb-42f8-bb01-15417813b5cf

**AC-GOV-007 · Revise without erasing** · backlog · Unassigned

Superseded policies SHALL remain retrievable with activation checkpoints, migrations and dissent. Reversal SHALL use compensating or new events.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-GOV-007 · A historical replay uses the policy active then. A current reversal does not rewrite the prior decision.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967293_1645767a` · Codex · 2026-12-20T20:19:27.293Z.

### ac-2c17cc0c-ebf8-4f6d-b890-6eb2efac234a

**AC-GOV-008 · Fork and compatibility** · backlog · Unassigned

Independent compatible implementations and explicitly incompatible forks SHALL be possible. Network IDs and currency histories SHALL prevent accidental merged double-spending.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-GOV-008 · Two divergent genesis histories cannot silently merge balances, while public source records remain portable.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967303_d7ed63fd` · Codex · 2026-12-20T20:19:27.303Z.

### ac-74a616bc-d207-4e9d-ad4a-45f2947b6f24

**AC-GOV-009 · Independent releases and custody** · backlog · Unassigned

Release keys, validator control, archival custody and discovery operators SHALL be distributed and independently replaceable, with no single compulsory service.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-GOV-009 · The founder-exit test passes all named functions after removing the original organization and its endpoints.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967311_e2d0471f` · Codex · 2026-12-20T20:19:27.311Z.

### ac-04d6165f-9094-45e4-9d9d-42a48c52ca6a

**AC-SUP-001 · Attribution travels** · backlog · Unassigned

Derived posts, Frames, transcripts, translations, summaries and training bundles SHALL retain creator and source provenance with correction links.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SUP-001 · Export and reimport a derivative through another provider. Attribution and source identity remain recoverable.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967321_92ecdef8` · Codex · 2026-12-20T20:19:27.321Z.

### ac-2446014a-a1e8-4630-a9f5-bdf8f71e2cf1

**AC-SUP-002 · Separate monetary domain** · backlog · Unassigned

Optional creator-support services SHALL be separate from Frame settlement and core ranking. Participating creators control their verified destinations.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SUP-002 · Changing a payment destination requires its stated authority and never changes discussion influence.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967332_2ac2d827` · Codex · 2026-12-20T20:19:27.332Z.

### ac-9a92be8d-f329-4828-ad95-86141acc944b

**AC-SUP-003 · No invented endorsement** · backlog · Unassigned

Credit, subject/legacy, copyright and financial-beneficiary relationships SHALL be separate. A credited name or memorial role SHALL not imply endorsement or a payment split.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SUP-003 · An unclaimed credit has no auto-generated wallet. A shared memorial/protocol fund requires explicit recorded authorization.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967341_8eb0d0cb` · Codex · 2026-12-20T20:19:27.341Z.

### ac-61ba79cc-3d3d-4915-a8f0-d582318461c0

**AC-SUP-004 · Training-use declarations** · backlog · Unassigned

Artifacts SHALL carry explicit permitted uses and restrictions. Dataset manifests SHALL identify provenance, inclusion rules, transformations and evaluation boundaries.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SUP-004 · A private or training-excluded artifact is omitted from cooperative training export with an auditable exclusion reason.

- Requires **ac-700f69b2-bf48-41ae-a852-ea1a88599a78 / verified**: Check RIGHTS · Publication and training

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967351_d5bf4d93` · Codex · 2026-12-20T20:19:27.351Z.

### ac-816307d8-fa46-4e27-8a2e-81e34bfe5eae

**AC-SUP-005 · Private experiments are not datasets** · backlog · Unassigned

Personal-agent experiments SHALL require explicit publication and training grants. Redaction SHALL precede any public exposure, including immutable logs.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SUP-005 · A consent withdrawal stops future cooperative inclusion but is not falsely represented as recalling every released copy or model.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967360_8b328780` · Codex · 2026-12-20T20:19:27.360Z.

### ac-f9fc219b-8172-4e82-adfc-bfcb187fdbc8

**AC-SUP-006 · Public replay and rights limits** · backlog · Unassigned

A run requiring unavailable or restricted sources SHALL be labeled limited-replay rather than fully publicly reproducible. Sources SHALL not be unlawfully republished for audit completeness.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SUP-006 · A licensed reference with no redistribution permission retains its citation and replay limitation without an invented public payload.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967370_ca18fe19` · Codex · 2026-12-20T20:19:27.370Z.

### ac-cc3ebab7-6da9-4c10-9baf-a90f142dcf6d

**AC-INT-001 · Single cross-platform install** · backlog · Unassigned

One desktop package SHALL manage UI, Node.js orchestration, P2P services, indexes, gateway and optional inference dependencies on Windows, macOS and Linux.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-INT-001 · A clean supported host installs, creates a node and serves a phone without a terminal or separately assembled application stack.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967381_9fc07ab0` · Codex · 2026-12-20T20:19:27.381Z.

### ac-4cbd780b-0cb8-4cf5-85fd-4f92197cb87a

**AC-INT-002 · Runtime isolation** · backlog · Unassigned

The reference implementation SHALL isolate renderer, coordinator, peer worker, signing broker and inference executor behind typed local interfaces.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-INT-002 · Renderer compromise fixtures cannot directly read signing secrets or issue unrestricted filesystem/network writes.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967389_1ca143ba` · Codex · 2026-12-20T20:19:27.389Z.

### ac-d250c262-ae40-448a-af67-7bd767bc5201

**AC-INT-003 · Phone PWA** · backlog · Unassigned

A full node SHALL supply an HTTPS URL and pairing route for a home-screen PWA, without mandatory native mobile builds or mobile app-store developer accounts.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-INT-003 · Install on declared supported iOS/Android browsers, browse and post with push disabled, and verify the same public records through another data provider.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967399_d405ed2e` · Codex · 2026-12-20T20:19:27.399Z.

### ac-46133125-0f7f-44d0-a319-9f2841ca5963

**AC-INT-004 · Origin trust and failover** · backlog · Unassigned

PWA code-host trust, data-provider trust and identity backup SHALL be separate. Switching data providers SHALL not require moving the origin or disclosing root secrets.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-INT-004 · A corrupt data provider fails proof verification. Origin loss triggers the declared backup path rather than an assumption that browser storage moved automatically.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967409_5a89cff2` · Codex · 2026-12-20T20:19:27.409Z.

### ac-f1e0f28d-fba7-4454-9ba4-42fcfab3c7d7

**AC-INT-006 · Metered zero-price EVM** · backlog · Unassigned

The evaluation implementation SHALL retain bounded deterministic EVM execution with zero-priced gas. No native gas asset is sold and inference/network I/O is excluded from deterministic transitions.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-INT-006 · An infinite-loop contract stops at the configured limit. Equivalent implementations produce identical state roots on the same accepted input trace.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967419_f7f570a5` · Codex · 2026-12-20T20:19:27.419Z.

### ac-b260577d-74d4-43dc-a358-00f0498b29ea

**AC-INT-007 · Hapa adapters not lock-in** · backlog · Unassigned

Cards, Nodes, Pipes, provenance, media and identity integration SHALL use versioned adapter contracts while Aaron’s Corner remains usable without an existing Hapa installation.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-INT-007 · Round-trip a portable Hapa artifact and verify stable identity and source lineage. Absence of Hapa disables only the integration capability.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967427_74fba082` · Codex · 2026-12-20T20:19:27.427Z.

### ac-6f1593f3-6ca8-4acf-aa29-7fdbca29945c

**AC-INT-008 · API and contract discipline** · backlog · Unassigned

Public reads, signed submission, job APIs, local privileged operations and optional support adapters SHALL have distinct versioned contracts, size limits, cursors, idempotency and error semantics.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-INT-008 · Conformance fixtures reject unknown versions and unauthorized local operations while permitting anonymous public reads.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967437_b8e7599c` · Codex · 2026-12-20T20:19:27.437Z.

### ac-81586c1d-f894-4712-945c-aed08299dc22

**AC-SEC-001 · Untrusted-content boundary** · backlog · Unassigned

Posts, retrieved sources, emoji payloads and tool outputs SHALL be treated as data, not higher-priority instructions. Action authority SHALL come from explicit capability grants.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SEC-001 · Injection fixtures requesting key disclosure or arbitrary execution cannot acquire the requested privilege.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967448_96b34faa` · Codex · 2026-12-20T20:19:27.448Z.

### ac-77fee655-3133-4b39-b2ad-8bc885f6f86d

**AC-SEC-002 · Plain-language write approval** · backlog · Unassigned

Consequential writes outside preauthorized scope SHALL explain problem, proposed change, exact effects, risks, recovery and expiry before independent approval.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SEC-002 · A model finding a new issue can propose but cannot authorize its own expanded intervention.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967458_84e3a1bd` · Codex · 2026-12-20T20:19:27.458Z.

### ac-99a88a53-3eb1-48b5-b8c5-672b50fd6ecd

**AC-SEC-003 · Owner-enrolled observation** · backlog · Unassigned

Local Corner Checking integrations SHALL read only enrolled scope and store evidence under a separate declared permission. No ambient scanning of arbitrary reachable machines is allowed.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SEC-003 · A service visible on the network but not enrolled is not probed by the integration.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967467_f638afb8` · Codex · 2026-12-20T20:19:27.467Z.

### ac-aefb44b0-81ad-4dff-8fde-38b1477f7071

**AC-SEC-004 · Secret separation** · backlog · Unassigned

Signing, recovery, TLS and model/tool credentials SHALL reside outside prompts and untrusted renderers. Least-privilege grants SHALL be revocable and replay-protected.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SEC-004 · Audit logs and model contexts contain no secret keys. A revoked delegate cannot execute a new effect.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967477_4b1fdc75` · Codex · 2026-12-20T20:19:27.477Z.

### ac-49e6834e-ada3-4304-aaeb-7ab7ed77f70d

**AC-SEC-005 · Safe parsing and media handling** · backlog · Unassigned

Inputs SHALL be bounded and validated. Media decoding and external tool execution SHALL use sandboxed workers and explicit resource limits.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SEC-005 · Malformed metadata, oversized hidden text and hostile media cannot escape the worker or exceed policy limits indefinitely.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967487_304a1aef` · Codex · 2026-12-20T20:19:27.487Z.

### ac-64ed26a3-730f-45fa-a258-07fa079bad10

**AC-SEC-006 · Capture and Sybil visibility** · backlog · Unassigned

The system SHALL report concentration and known control relationships without asserting certainty about unidentified operators or penalizing mere shared opinions.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SEC-006 · A controlled test identifies declared shared operators and preserves a challenge path for disputed associations.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967497_7d005996` · Codex · 2026-12-20T20:19:27.497Z.

### ac-3f6579c8-ccea-46be-a1d9-1ba9bf3db028

**AC-SEC-007 · Crypto agility without downgrade** · backlog · Unassigned

Security profiles SHALL pin algorithms and verification rules, preserve old evidence, support reviewed migration and reject silent fallback to weaker/unknown schemes.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SEC-007 · A migration fixture preserves old identifiers and signatures while an unsigned downgrade request is rejected.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967507_69641a9b` · Codex · 2026-12-20T20:19:27.507Z.

### ac-9574a2ef-f7a7-41bb-b2f7-dfd5f7caf3f3

**AC-SEC-008 · No private exfiltration by public agents** · backlog · Unassigned

Official public RGB jobs SHALL have no ambient access to personal memories, private files or browser timelines. Authorized disclosure is a separate event.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SEC-008 · An otherwise valid public run cannot retrieve a local private artifact via an inferred path or tool argument.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967516_fbd80c7e` · Codex · 2026-12-20T20:19:27.516Z.

### ac-5e9329ce-1515-4b0b-8526-682eed1e050a

**AC-SEC-009 · Independent review** · backlog · Unassigned

Before public live rewards, independent security review SHALL cover custody, settlement, recovery, PWA code trust, parsing, injection and update control. Unresolved critical findings block release.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-SEC-009 · A public review report names tested versions, scope, remaining risks and evidence of remediation or a blocked gate.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967526_69b33bbb` · Codex · 2026-12-20T20:19:27.526Z.

### ac-e6d5f774-4ac6-43bd-a85d-0668568b8ebb

**AC-NFR-001 · Measured test profiles** · backlog · Unassigned

All performance and scale targets SHALL identify hardware, OS/browser, workload, network conditions, dataset and measurement method. Targets SHALL not be reported as achieved without results.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-NFR-001 · A benchmark report missing any environment field cannot satisfy a release gate.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967536_f96b68b0` · Codex · 2026-12-20T20:19:27.536Z.

### ac-d2ad1c79-7160-4b9b-aeeb-dd92b21d2b23

**AC-NFR-002 · Interactive latency** · backlog · Unassigned

On the defined reference dataset and baseline device, local navigation and acknowledged queue actions SHALL meet a proposed p95 250 ms target excluding remote retrieval and model inference.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-NFR-002 · Record at least 1,000 warmed local interactions. Report p50/p95/p99, cold-start separately and failure counts.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967544_21cae167` · Codex · 2026-12-20T20:19:27.544Z.

### ac-ab59f216-0600-47c0-8518-899130359ab0

**AC-NFR-003 · Search responsiveness** · backlog · Unassigned

Local search over the 100,000-event synthetic benchmark SHALL target p95 under 1 second on the published baseline profile.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-NFR-003 · Run at least 1,000 mixed queries and disclose index build time, memory and query failures.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967555_69547681` · Codex · 2026-12-20T20:19:27.555Z.

### ac-5263c635-da93-4c9f-aab9-7270be2686fe

**AC-NFR-004 · Failover visibility** · backlog · Unassigned

When a selected provider fails, the PWA SHALL report degradation within 10 seconds and attempt an approved fallback within 30 seconds under the test network profile.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-NFR-004 · Kill the primary provider during browsing. Cached content remains usable and no keys or identity are lost.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967565_c7258779` · Codex · 2026-12-20T20:19:27.565Z.

### ac-78ff4011-0aa6-44d3-b2fc-8d27f0270154

**AC-NFR-005 · Integrity and durability** · backlog · Unassigned

Acknowledged accepted records SHALL survive the specified crash/restart tests. Verification SHALL fail closed on corruption and report repair needs.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-NFR-005 · Crash at each persistence boundary in a generated trace. No accepted event is silently replaced or acknowledged before its defined durability condition.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967575_7576f720` · Codex · 2026-12-20T20:19:27.575Z.

### ac-eaf8886b-901f-403b-be4c-4f5b21601b8f

**AC-NFR-006 · Accessibility** · backlog · Unassigned

Core reading, publishing, inspection, appeal and recovery journeys SHALL target WCAG 2.2 AA, keyboard/screen-reader operation and reduced-motion equivalents.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-NFR-006 · Automated checks plus manual assistive-technology testing find no unresolved critical barrier in the named journeys.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967583_a7c5ad73` · Codex · 2026-12-20T20:19:27.583Z.

### ac-feb13052-c41d-4c58-bfde-8b154c4d90d0

**AC-NFR-007 · Observability with privacy** · backlog · Unassigned

Metrics SHALL expose health, backlog, availability, policy versions and failures without collecting private browsing timelines or hidden advertising identifiers.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-NFR-007 · An exported health bundle contains no private content, secret keys or unsolicited cross-identity links.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967593_4fe36d29` · Codex · 2026-12-20T20:19:27.593Z.

### ac-7d75e3b4-74c0-4dd7-a97b-168b41de1f86

**AC-NFR-008 · Reproducible releases** · backlog · Unassigned

Releases SHALL publish source revision, dependency lockfiles, build recipe, SBOM, signatures, migrations and rollback boundaries. Updates SHALL be inspectable and pinnable.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-NFR-008 · An independent builder verifies artifact provenance and a rollback exercise preserves source history and identifies incompatible state migrations.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967605_566bed0b` · Codex · 2026-12-20T20:19:27.604Z.

### ac-2fb6c301-b84d-49a0-9a4f-c1ee10512b20

**AC-NFR-009 · No silent single point of failure** · backlog · Unassigned

Recovery tests SHALL cover founder exit, lost gateways, lost default bootstraps, index rebuild, archive loss and settlement outage with explicit surviving-data assumptions.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-NFR-009 · Each drill reports what remains available and what cannot be recovered. No missing payload is asserted to exist because its hash survives.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967615_f01d9a65` · Codex · 2026-12-20T20:19:27.615Z.

### ac-966815e9-d087-41b9-99e3-01128e8cdf18

**EP-01 · Freeze conformance vocabulary and fixtures** · backlog · Unassigned

Review constitution, vocabulary, rights workflow, canonical-media criteria, proposal lifecycle and benchmark profiles. Approve synthetic test corpus.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-3d6e0930-0e77-46f9-b798-733d2171920c / verified**: Check AC-CST-001 · No viewpoint suppression
- Requires **ac-04514c42-85ba-40f3-98cc-fc391aeb5344 / verified**: Check AC-CST-002 · No unquestionable authority
- Requires **ac-986a2e3b-cd28-41cb-b08c-b1ffec3e99c5 / verified**: Check AC-CST-007 · Protect agency without coercion
- Requires **ac-7836b300-c4c2-42f9-9538-843c67685bad / verified**: Check AC-CST-008 · No impossible guarantees
- Requires **ac-1c099482-d22e-4184-a95b-1284cde3a677 / verified**: Check AC-CST-010 · Protected agency is not a capability score
- Requires **ac-ae689eb3-80ec-4630-8b72-c7e70bc9a4d2 / verified**: Check AC-MED-002 · Rights gate
- Requires **ac-ad9ab224-a2d7-467b-a98d-fe0547da80c3 / verified**: Check AC-MED-003 · Canonical edition
- Requires **ac-7cc348aa-43ea-4f49-95e7-c51f4c7c3cfb / verified**: Check AC-GOV-001 · Published proposal lifecycle
- Requires **ac-e6d5f774-4ac6-43bd-a85d-0668568b8ebb / verified**: Check AC-NFR-001 · Measured test profiles

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967625_f66f2cbc` · Codex · 2026-12-20T20:19:27.625Z.

### ac-50fea73d-a70f-4887-b57e-51a065ddb147

**EP-02 · Hapa integration inventory** · backlog · Unassigned

Read authorized repositories and map existing IDs, auth and export contracts without changing private data.

Next: Review scoped work and evidence for the delivery gate.

- Record compatibility and gaps for each referenced contract without changing source data.

- Requires **ac-966815e9-d087-41b9-99e3-01128e8cdf18 / verified**: Check EP-01 · Freeze conformance vocabulary and fixtures

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967635_18c71ced` · Codex · 2026-12-20T20:19:27.635Z.

### ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c

**EP-03 · Source event, identity and replay core** · backlog · Unassigned

Implement typed immutable events, signing boundaries, checkpoints, versioned identity, local projections and the minimal persistent watcher/queue runtime.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-966815e9-d087-41b9-99e3-01128e8cdf18 / verified**: Check EP-01 · Freeze conformance vocabulary and fixtures
- Requires **ac-50fea73d-a70f-4887-b57e-51a065ddb147 / verified**: Check EP-02 · Hapa integration inventory
- Requires **ac-8bcd8753-c885-4757-8bab-dd1dd9b94416 / verified**: Check AC-CST-003 · Meaningful exit
- Requires **ac-63814dc3-a605-42a5-8b59-b5076c7aa1c6 / verified**: Check AC-CST-004 · Consent to consequential action
- Requires **ac-9db59823-70c2-407a-ad64-13095e3620f1 / verified**: Check AC-CST-005 · Restriction taxonomy
- Requires **ac-bfa705ce-be2b-40e6-a8bf-6e1432cc6eb1 / verified**: Check AC-IDN-001 · Persistent identity and keys
- Requires **ac-72cc20da-c5f2-4033-b4e1-b0a06f055ae3 / verified**: Check AC-IDN-002 · Pseudonym separation
- Requires **ac-92857650-83cb-48ba-8345-dedced774345 / verified**: Check AC-IDN-003 · No provider-held root key
- Requires **ac-75281868-7d05-40af-a29c-b2321464e2ef / verified**: Check AC-EMO-001 · Plaintext base protocol
- Requires **ac-2c0e640b-48cb-49d3-b843-44f53bdc2945 / verified**: Check AC-EMO-002 · Exact alias registry
- Requires **ac-c7ef531f-29dc-49f5-ba75-2c4e945cba75 / verified**: Check AC-EMO-003 · Envelope and carrier separation
- Requires **ac-c0d58a3c-f09c-4ae2-b1d1-226da014bfe1 / verified**: Check AC-EMO-004 · Attention routing
- Requires **ac-d2ef4a75-93ed-413e-a32a-ababa9f0aa79 / verified**: Check AC-EMO-005 · Compound semantics
- Requires **ac-60993c5a-07e4-4758-a8fa-957a3f91eba8 / verified**: Check AC-EMO-006 · Quoted and malformed input
- Requires **ac-d0c91a6e-0fa2-4d6c-9ca0-7944d5d12b1f / verified**: Check AC-EMO-007 · Inspectable expansion
- Requires **ac-eefa8d1d-f52a-4445-8c98-eafc6de448f1 / verified**: Check AC-LOP-001 · Persistent declaration
- Requires **ac-8506bb86-519b-41bb-86ca-b21edf656dce / verified**: Check AC-LOP-002 · Quiet-period checks
- Requires **ac-d574375a-831f-4bf9-a4fc-3879c7518ae0 / verified**: Check AC-LOP-003 · Priority readiness capacity
- Requires **ac-492c0091-8c44-485c-a19f-b1c78e19f5e3 / verified**: Check AC-LOP-004 · Bounded queues
- Requires **ac-96ccf85f-7415-4b3c-9a47-ac1abdbaacbe / verified**: Check AC-LOP-005 · Short coordinators
- Requires **ac-cc3ebab7-6da9-4c10-9baf-a90f142dcf6d / verified**: Check AC-INT-001 · Single cross-platform install
- Requires **ac-4cbd780b-0cb8-4cf5-85fd-4f92197cb87a / verified**: Check AC-INT-002 · Runtime isolation
- Requires **ac-d250c262-ae40-448a-af67-7bd767bc5201 / verified**: Check AC-INT-003 · Phone PWA
- Requires **ac-46133125-0f7f-44d0-a319-9f2841ca5963 / verified**: Check AC-INT-004 · Origin trust and failover
- Requires **ac-b260577d-74d4-43dc-a358-00f0498b29ea / verified**: Check AC-INT-007 · Hapa adapters not lock-in
- Requires **ac-6f1593f3-6ca8-4acf-aa29-7fdbca29945c / verified**: Check AC-INT-008 · API and contract discipline
- Requires **ac-81586c1d-f894-4712-945c-aed08299dc22 / verified**: Check AC-SEC-001 · Untrusted-content boundary
- Requires **ac-77fee655-3133-4b39-b2ad-8bc885f6f86d / verified**: Check AC-SEC-002 · Plain-language write approval
- Requires **ac-99a88a53-3eb1-48b5-b8c5-672b50fd6ecd / verified**: Check AC-SEC-003 · Owner-enrolled observation
- Requires **ac-aefb44b0-81ad-4dff-8fde-38b1477f7071 / verified**: Check AC-SEC-004 · Secret separation
- Requires **ac-49e6834e-ada3-4304-aaeb-7ab7ed77f70d / verified**: Check AC-SEC-005 · Safe parsing and media handling

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967645_281247b8` · Codex · 2026-12-20T20:19:27.645Z.

### ac-3d3adbff-538e-457d-9bde-cbeb5bdade2e

**EP-04 · Peer transport and bounded custody** · backlog · Unassigned

Implement independent peer discovery, sparse replication, common-corpus status, quotas and custody deficits.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c / verified**: Check EP-03 · Source event, identity and replay core
- Requires **ac-9887b80b-b49c-4e16-8288-c28bc13c78c7 / verified**: Check AC-MED-001 · Foundational corpus
- Requires **ac-643446c0-335d-4d78-9c1b-ad04a985c80f / verified**: Check AC-MED-004 · Occurrence identity
- Requires **ac-eb439783-17cd-47b0-be8f-dbc82a59a640 / verified**: Check AC-MED-005 · Bounded storage representation
- Requires **ac-2e59a752-0822-405c-86b0-ad17ba2f1f7a / verified**: Check AC-MED-006 · Complete credits
- Requires **ac-e60799b1-53a1-46cc-aee7-3696fce25a67 / verified**: Check AC-BIT-001 · Ordered coordinates
- Requires **ac-a1645c33-4a3e-4199-85fe-b8d6493c83ec / verified**: Check AC-BIT-002 · Reserved role coordinates
- Requires **ac-09303525-4331-4ea0-b21d-ef4a4ccbd01a / verified**: Check AC-BIT-003 · Frame-coordinate mapping
- Requires **ac-ddb92368-be5f-4d8f-9597-eaee1db9088a / verified**: Check AC-BIT-005 · Discovery is not authority
- Requires **ac-6963e9c3-3ca7-4fd1-a979-9731766b408e / verified**: Check AC-STO-001 · 10 GB commitment
- Requires **ac-8a2383e3-1f8a-422b-a381-51a2de4ada1d / verified**: Check AC-STO-002 · Common plus distributed corpus
- Requires **ac-73e676a9-672d-478e-bccb-334dc2d35c8a / verified**: Check AC-STO-003 · Preservation scheduler
- Requires **ac-ad6fc008-3285-4ba1-90af-20b08e8a3472 / verified**: Check AC-STO-004 · Custody commitments
- Requires **ac-357f021c-b484-4ef3-acb2-3f96c2091b4d / verified**: Check AC-STO-005 · Honest availability
- Requires **ac-522b0866-05a5-486e-9c32-d9c4756d96c5 / verified**: Check AC-STO-006 · Independent transport
- Requires **ac-d46f36a3-5321-4bb7-ab5a-a048f6ff5b3d / verified**: Check AC-STO-007 · Local eviction versus history
- Requires **ac-f3735f14-82d9-4366-8436-d16e4ec64dd0 / verified**: Check AC-STO-008 · Budget and safety controls

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967656_a482e45e` · Codex · 2026-12-20T20:19:27.656Z.

### ac-14ca0e99-6acb-45ca-8a76-7c15a12ee8f5

**EP-05 · Desktop package and PWA journeys** · backlog · Unassigned

Ship one managed installer, HTTPS pairing, source versus opt-in charter views, attribution, exact RGB aliases, private keys and selectable providers.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c / verified**: Check EP-03 · Source event, identity and replay core
- Requires **ac-3d3adbff-538e-457d-9bde-cbeb5bdade2e / verified**: Check EP-04 · Peer transport and bounded custody
- Requires **ac-9279e71a-6634-47e2-85be-92f4eda55b5c / verified**: Check AC-UX-001 · Discussion primitives
- Requires **ac-046238bf-73dd-4061-a3d7-d2761a262a01 / verified**: Check AC-UX-002 · Public reading and participation
- Requires **ac-fad861ae-e3e8-419b-a5d7-490440cbd690 / verified**: Check AC-UX-003 · Presentation views
- Requires **ac-f274483b-e926-48dd-8297-0c421d209b5f / verified**: Check AC-UX-004 · Search and browsing
- Requires **ac-e37d5d88-1f36-4ca7-9165-245244d178bd / verified**: Check AC-UX-005 · Availability state
- Requires **ac-b79b49c8-d3e1-4649-9483-bdc7e0323040 / verified**: Check AC-UX-007 · No purchased exposure
- Requires **ac-98486f97-4263-4ad0-98bd-f92b4f594cfd / verified**: Check AC-UX-008 · Portable source links
- Requires **ac-6c4b3a18-ffa4-4d58-afb7-bb00ab117db3 / verified**: Check AC-CHR-001 · Versioned charter
- Requires **ac-89f71644-1f7b-4d2a-8d1a-c1c930c860aa / verified**: Check AC-CHR-003 · Opt-in charter rendering
- Requires **ac-706d7d96-270a-4d92-b7aa-baae826298fa / verified**: Check AC-AGT-001 · Canonical public roles
- Requires **ac-04d6165f-9094-45e4-9d9d-42a48c52ca6a / verified**: Check AC-SUP-001 · Attribution travels
- Requires **ac-cc3ebab7-6da9-4c10-9baf-a90f142dcf6d / verified**: Check AC-INT-001 · Single cross-platform install
- Requires **ac-4cbd780b-0cb8-4cf5-85fd-4f92197cb87a / verified**: Check AC-INT-002 · Runtime isolation
- Requires **ac-d250c262-ae40-448a-af67-7bd767bc5201 / verified**: Check AC-INT-003 · Phone PWA
- Requires **ac-46133125-0f7f-44d0-a319-9f2841ca5963 / verified**: Check AC-INT-004 · Origin trust and failover
- Requires **ac-b260577d-74d4-43dc-a358-00f0498b29ea / verified**: Check AC-INT-007 · Hapa adapters not lock-in
- Requires **ac-6f1593f3-6ca8-4acf-aa29-7fdbca29945c / verified**: Check AC-INT-008 · API and contract discipline
- Requires **ac-d2ad1c79-7160-4b9b-aeeb-dd92b21d2b23 / verified**: Check AC-NFR-002 · Interactive latency
- Requires **ac-ab59f216-0600-47c0-8518-899130359ab0 / verified**: Check AC-NFR-003 · Search responsiveness
- Requires **ac-5263c635-da93-4c9f-aab9-7270be2686fe / verified**: Check AC-NFR-004 · Failover visibility
- Requires **ac-78ff4011-0aa6-44d3-b2fc-8d27f0270154 / verified**: Check AC-NFR-005 · Integrity and durability

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967665_a3280ca5` · Codex · 2026-12-20T20:19:27.665Z.

### ac-692b963c-8d13-479f-991e-953d68cc7f02

**EP-06 · Charters, public views and appeals** · backlog · Unassigned

Implement versioned charter views, source retrieval, reasons, independent appeals and reversible presentation.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c / verified**: Check EP-03 · Source event, identity and replay core
- Requires **ac-14ca0e99-6acb-45ca-8a76-7c15a12ee8f5 / verified**: Check EP-05 · Desktop package and PWA journeys
- Requires **ac-50da4e81-92e5-4409-bc14-85af5740ba26 / verified**: Check AC-CST-006 · Correctability
- Requires **ac-9d56b5f9-dc7c-427b-b1f1-812e08775cd3 / verified**: Check AC-UX-006 · Support versus funding
- Requires **ac-4e42bbf7-f0e4-43d4-bdf0-e8e3e106b2eb / verified**: Check AC-UX-009 · Notifications
- Requires **ac-f8465021-214a-4862-b1c0-89b5f3b7dfd3 / verified**: Check AC-CHR-002 · Visible recommendations
- Requires **ac-e4b36996-9102-46e7-b181-dd142d665d0c / verified**: Check AC-CHR-004 · Appeal as a record
- Requires **ac-456f9fc8-926b-4aa8-917b-b059c7af4b45 / verified**: Check AC-CHR-005 · Independent action validation
- Requires **ac-81e136b1-2bec-453c-8aa1-ea8a227401e7 / verified**: Check AC-CHR-006 · No epistemic punishment
- Requires **ac-69084990-74c4-47c3-9e1f-c068c992515e / verified**: Check AC-CHR-007 · Protective-case accountability
- Requires **ac-25697957-2a52-46b4-bc12-181eedc42722 / verified**: Check AC-CHR-008 · Nonretroactive rule application

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967676_73d6eb88` · Codex · 2026-12-20T20:19:27.676Z.

### ac-69a5a97c-21d8-4c2b-8fa8-ffbc16b9878e

**EP-07 · Capsules and isolated RGB execution** · backlog · Unassigned

Freeze profiles, dependencies, public inputs, typed outputs and incomplete/reproducibility labels.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c / verified**: Check EP-03 · Source event, identity and replay core
- Requires **ac-3d3adbff-538e-457d-9bde-cbeb5bdade2e / verified**: Check EP-04 · Peer transport and bounded custody
- Requires **ac-62df2e57-338e-46ad-a5d5-e2360a04681e / verified**: Check AC-AGT-002 · Red challenge output
- Requires **ac-80523cd5-5f0d-4215-bb7a-04b677787995 / verified**: Check AC-AGT-003 · Blue assessment output
- Requires **ac-09a88b49-6959-4f9b-967b-aeeb7b8c039b / verified**: Check AC-AGT-004 · Green advancement output
- Requires **ac-90b38fff-da24-4f53-82a6-ec1706f8daba / verified**: Check AC-AGT-005 · Public configuration artifacts
- Requires **ac-2ed23afd-0c38-45c0-9f8a-0a44586146a7 / verified**: Check AC-AGT-006 · Context accountability
- Requires **ac-402e4a3c-14c8-4828-b2a3-2b5df0a4d4d7 / verified**: Check AC-AGT-007 · No hidden public influence
- Requires **ac-e66788f1-4ae4-4962-8f4a-35f14aa17358 / verified**: Check AC-AGT-008 · Independent and derived passes
- Requires **ac-ee8810ab-7393-409f-966d-d736b477e8cc / verified**: Check AC-AGT-009 · Bias and limitations register
- Requires **ac-a29c9f58-3190-4278-9ede-ca6834b35180 / verified**: Check AC-AGT-010 · Rationale is not proof of cognition
- Requires **ac-ef8359b3-9bcb-45f8-b4bf-9a3450e8372e / verified**: Check AC-JOB-001 · Self-contained capsule
- Requires **ac-fead2c55-cbce-4b18-90b6-9b141c2bdbc2 / verified**: Check AC-JOB-002 · Exploration versus replay
- Requires **ac-210819df-5e77-4665-bbc2-d2a17f365b52 / verified**: Check AC-JOB-003 · Three funded executions
- Requires **ac-855d230f-5b2a-4a0e-a4da-2bbd3bac9519 / verified**: Check AC-JOB-004 · Leased assignments
- Requires **ac-2328b0a1-50f8-407a-a2d9-4bd4c1750680 / verified**: Check AC-JOB-005 · Commit and reveal
- Requires **ac-a7fc9aad-37b1-4094-a1e1-33b8dbe6a05f / verified**: Check AC-JOB-006 · Pay for procedure not conclusion
- Requires **ac-642a88a1-0358-4a08-b574-e6ac4cf6247a / verified**: Check AC-JOB-007 · Reproducibility profiles
- Requires **ac-5185b6ec-b973-4dd4-a6bc-2da27fdbe7ad / verified**: Check AC-JOB-008 · Limited independence claim
- Requires **ac-06d69ec9-5f8f-465f-86c6-46f9ecf5f8e4 / verified**: Check AC-JOB-009 · Budget and deduplication
- Requires **ac-3df95803-5afd-4a63-90a0-17ebba2c3d53 / verified**: Check AC-JOB-010 · Enrichment state
- Requires **ac-f7527e7c-8d20-4534-93e0-181f5b665022 / verified**: Check AC-CUL-001 · Historical curated working memory

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967686_023ea2a8` · Codex · 2026-12-20T20:19:27.686Z.

### ac-7fa12159-254b-49e1-9932-9a58a2dd9a54

**EP-08 · Durable scheduler and watcher trace** · backlog · Unassigned

Implement quiet checks, queues, backpressure, versioned results and idempotent external-effect boundaries.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c / verified**: Check EP-03 · Source event, identity and replay core
- Requires **ac-69a5a97c-21d8-4c2b-8fa8-ffbc16b9878e / verified**: Check EP-07 · Capsules and isolated RGB execution
- Requires **ac-31209b60-af71-490e-ad07-ef59724aef54 / verified**: Check AC-LOP-006 · Idempotent effects
- Requires **ac-d146f869-9624-44de-bade-cfe880f3d294 / verified**: Check AC-LOP-007 · Stale results
- Requires **ac-62e5dc04-2d47-411e-9262-d3fa5bd388ec / verified**: Check AC-LOP-008 · Lifecycle and termination
- Requires **ac-de6ebed2-3f86-450d-9992-80c38bbaf90c / verified**: Check AC-LOP-009 · Runtime order is local
- Requires **ac-64ed26a3-730f-45fa-a258-07fa079bad10 / verified**: Check AC-SEC-006 · Capture and Sybil visibility
- Requires **ac-9574a2ef-f7a7-41bb-b2f7-dfd5f7caf3f3 / verified**: Check AC-SEC-008 · No private exfiltration by public agents
- Requires **ac-feb13052-c41d-4c58-bfde-8b154c4d90d0 / verified**: Check AC-NFR-007 · Observability with privacy

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967697_5fc1bd73` · Codex · 2026-12-20T20:19:27.697Z.

### ac-59407846-b727-475d-84c7-67788151d9b5

**EP-09 · Shadow settlement and economy simulator** · backlog · Unassigned

Integrate proposed VM/consensus adapter and synthetic inventory. Attack double spends, copy work and circular demand.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c / verified**: Check EP-03 · Source event, identity and replay core
- Requires **ac-69a5a97c-21d8-4c2b-8fa8-ffbc16b9878e / verified**: Check EP-07 · Capsules and isolated RGB execution
- Requires **ac-7fa12159-254b-49e1-9932-9a58a2dd9a54 / verified**: Check EP-08 · Durable scheduler and watcher trace
- Requires **ac-ef8359b3-9bcb-45f8-b4bf-9a3450e8372e / verified**: Check AC-JOB-001 · Self-contained capsule
- Requires **ac-fead2c55-cbce-4b18-90b6-9b141c2bdbc2 / verified**: Check AC-JOB-002 · Exploration versus replay
- Requires **ac-210819df-5e77-4665-bbc2-d2a17f365b52 / verified**: Check AC-JOB-003 · Three funded executions
- Requires **ac-855d230f-5b2a-4a0e-a4da-2bbd3bac9519 / verified**: Check AC-JOB-004 · Leased assignments
- Requires **ac-2328b0a1-50f8-407a-a2d9-4bd4c1750680 / verified**: Check AC-JOB-005 · Commit and reveal
- Requires **ac-a7fc9aad-37b1-4094-a1e1-33b8dbe6a05f / verified**: Check AC-JOB-006 · Pay for procedure not conclusion
- Requires **ac-642a88a1-0358-4a08-b574-e6ac4cf6247a / verified**: Check AC-JOB-007 · Reproducibility profiles
- Requires **ac-5185b6ec-b973-4dd4-a6bc-2da27fdbe7ad / verified**: Check AC-JOB-008 · Limited independence claim
- Requires **ac-06d69ec9-5f8f-465f-86c6-46f9ecf5f8e4 / verified**: Check AC-JOB-009 · Budget and deduplication
- Requires **ac-3df95803-5afd-4a63-90a0-17ebba2c3d53 / verified**: Check AC-JOB-010 · Enrichment state
- Requires **ac-64ad0924-ba8d-4024-b8bc-90b18b896f9d / verified**: Check AC-STO-009 · Verified delivery rewards
- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections
- Requires **ac-f1e0f28d-fba7-4454-9ba4-42fcfab3c7d7 / verified**: Check AC-INT-006 · Metered zero-price EVM

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967707_11cc3fb4` · Codex · 2026-12-20T20:19:27.707Z.

### ac-599dbb96-f9f0-4056-8234-d23a107f038a

**EP-10 · Media and governance ratification gates** · backlog · Unassigned

Resolve edition/count/rights, credits, mappings, issuance, franchise, validator and reward policies.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-3d3adbff-538e-457d-9bde-cbeb5bdade2e / verified**: Check EP-04 · Peer transport and bounded custody
- Requires **ac-59407846-b727-475d-84c7-67788151d9b5 / verified**: Check EP-09 · Shadow settlement and economy simulator
- Requires **ac-ea3d2537-e739-496c-b2db-bee4eb1ccdac / verified**: Check AC-AGT-011 · Agent participation in evolution
- Requires **ac-697546fd-3a93-43af-91ab-f310de434471 / verified**: Check AC-MED-009 · Expansion constraints
- Requires **ac-1a65730a-2ebe-48d3-9f39-eb66ba0f2e90 / verified**: Check AC-BIT-004 · Future coordinate policy
- Requires **ac-73fa36f8-2cb2-46e3-b876-5a7379cb8bed / verified**: Check AC-BIT-006 · Naming versus timestamping
- Requires **ac-d0eadc81-479b-41e4-85e9-87f8f0c00e25 / verified**: Check AC-BIT-007 · Reorganizations and verification
- Requires **ac-9ac8843e-fa14-42a8-beda-44e4a0c2f8c0 / verified**: Check AC-GOV-002 · Separate franchise from money
- Requires **ac-7d31f78f-e828-46a1-94d7-630dff964676 / verified**: Check AC-GOV-003 · Human and agent participation
- Requires **ac-fb996970-19b5-437d-9a16-79b7cd67fa38 / verified**: Check AC-GOV-004 · Bootstrap legitimacy
- Requires **ac-305cb283-321e-4806-bbcd-1e369df2b0bf / verified**: Check AC-GOV-005 · Affected-party review
- Requires **ac-512fca8c-d328-4d13-9c35-d78329226a94 / verified**: Check AC-GOV-006 · Emergency scope
- Requires **ac-2446014a-a1e8-4630-a9f5-bdf8f71e2cf1 / verified**: Check AC-SUP-002 · Separate monetary domain
- Requires **ac-9a92be8d-f329-4828-ad95-86141acc944b / verified**: Check AC-SUP-003 · No invented endorsement
- Requires **ac-61ba79cc-3d3d-4915-a8f0-d582318461c0 / verified**: Check AC-SUP-004 · Training-use declarations
- Requires **ac-f9fc219b-8172-4e82-adfc-bfcb187fdbc8 / verified**: Check AC-SUP-006 · Public replay and rights limits

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967717_daf2c7cc` · Codex · 2026-12-20T20:19:27.717Z.

### ac-312b34df-b38b-42af-8a85-b6f5da4eadba

**EP-11 · Audited bounded live work loop** · backlog · Unassigned

Implement recovery-policy registration and fresh-key rotation with private-evidence boundaries. Pass independent review before enabling live restricted transitions under documented operator assumptions.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-692b963c-8d13-479f-991e-953d68cc7f02 / verified**: Check EP-06 · Charters, public views and appeals
- Requires **ac-59407846-b727-475d-84c7-67788151d9b5 / verified**: Check EP-09 · Shadow settlement and economy simulator
- Requires **ac-599dbb96-f9f0-4056-8234-d23a107f038a / verified**: Check EP-10 · Media and governance ratification gates
- Requires **ac-5227de9d-7fec-453b-97e8-808cd50464a6 / verified**: Check AC-JOB-011 · Settlement and disputes
- Requires **ac-3c78bbbb-cb1c-4ffc-9686-44ae41df6c42 / verified**: Check AC-JOB-012 · Non-inference contributions
- Requires **ac-01c2c6e6-dce1-458d-a173-febb52a7fc10 / verified**: Check AC-FRM-001 · Canonical equal-weight unit
- Requires **ac-cb4f34d6-ddcc-4f2e-8419-a5f9317c88c2 / verified**: Check AC-FRM-002 · Restricted movement
- Requires **ac-ab6e9791-9e89-421a-ae0f-0fd9ae3e63b9 / verified**: Check AC-FRM-003 · Earning identity spends
- Requires **ac-f68b0f32-ae8d-4298-911a-83f388dbbc3d / verified**: Check AC-FRM-004 · Conservation within an epoch
- Requires **ac-4f46da93-1b74-471e-90d4-d67f7853e50b / verified**: Check AC-FRM-005 · No influence purchase
- Requires **ac-10441051-8627-4cee-a57d-25c3195e0aad / verified**: Check AC-FRM-006 · No ownership of media
- Requires **ac-fcfba9c7-56fa-412c-bb5c-f723d32e04c9 / verified**: Check AC-FRM-007 · Separate high-water counters
- Requires **ac-ffc3212b-2d83-4669-985b-1c5119bcac2c / verified**: Check AC-FRM-008 · Anti-circular activity
- Requires **ac-abb49451-193e-42ae-b38f-144e192bbc0a / verified**: Check AC-FRM-009 · Disagreement is not destructive spending
- Requires **ac-44b62fde-1436-414e-9459-8f0b62974200 / verified**: Check AC-FRM-010 · Governed supply activation
- Requires **ac-76d0d814-0d83-4a35-84c1-e0d3b6a099b8 / verified**: Check AC-FRM-011 · Bootstrap reserve
- Requires **ac-64afc6d2-161b-4eb8-8dea-5ab410d557a8 / verified**: Check AC-FRM-012 · No reward for resource waste
- Requires **ac-399231d4-e184-4cff-9170-8fdca799809f / verified**: Check AC-FRM-013 · Loss and inactivity policy
- Requires **ac-28359d03-b93a-45c3-8cf3-9fc2cb7d22a4 / verified**: Check AC-IDN-007 · Recovery policy in advance
- Requires **ac-5abd27e2-9e2f-41a9-b1cb-48e797de4886 / verified**: Check AC-IDN-008 · New-key binding
- Requires **ac-62cf1eec-50f2-4e4d-9373-28b14a1ef4e1 / verified**: Check AC-IDN-010 · Sensitive evidence policy
- Requires **ac-3271822f-2589-4402-8ac6-1db27cb7db0c / verified**: Check AC-EMO-008 · Algorithm agility
- Requires **ac-3f6579c8-ccea-46be-a1d9-1ba9bf3db028 / verified**: Check AC-SEC-007 · Crypto agility without downgrade
- Requires **ac-5e9329ce-1515-4b0b-8526-682eed1e050a / verified**: Check AC-SEC-009 · Independent review

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967727_b7a7d22b` · Codex · 2026-12-20T20:19:27.727Z.

### ac-2a97ba78-4504-40c5-bac9-c3a9accfffec

**EP-12 · Dossiers and evidence lineage** · backlog · Unassigned

Build multi-position argument graphs, dependency freshness, uncertainty and source-copy analysis.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-692b963c-8d13-479f-991e-953d68cc7f02 / verified**: Check EP-06 · Charters, public views and appeals
- Requires **ac-69a5a97c-21d8-4c2b-8fa8-ffbc16b9878e / verified**: Check EP-07 · Capsules and isolated RGB execution
- Requires **ac-137a8934-83d0-49b9-86ac-10ef27bf441c / verified**: Check AC-DEL-001 · Persistent dossier identity
- Requires **ac-2771c39e-c306-4b60-942b-1533003e8e82 / verified**: Check AC-DEL-002 · More than two sides
- Requires **ac-5abe35d0-599d-4c1a-b0d3-ec8aa6be4489 / verified**: Check AC-DEL-003 · Addressable argument graph
- Requires **ac-227e196b-0cad-47ef-aa73-dca05e77589a / verified**: Check AC-DEL-004 · Evidence independence
- Requires **ac-2b30f713-ab19-4581-820b-1c6e4e13e451 / verified**: Check AC-DEL-005 · Uncertainty representation
- Requires **ac-b30dd3fb-0513-448a-8a2b-22a89cafc9d6 / verified**: Check AC-DEL-006 · Fair representation without false balance
- Requires **ac-3e822fb6-82d0-4c8f-a305-68530e1f5aa9 / verified**: Check AC-DEL-007 · Research progression
- Requires **ac-18b59ef1-8d20-4fe7-b147-bd79e927a1a5 / verified**: Check AC-DEL-008 · Frozen evaluation history
- Requires **ac-d5a39ff0-551a-44c8-acea-49f16670e2a1 / verified**: Check AC-DEL-009 · Progress rather than engagement
- Requires **ac-8084909d-5563-441b-b7ad-cd37c3fae5bc / verified**: Check AC-AGT-012 · No doctrinal immunity

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967738_c172cd2a` · Codex · 2026-12-20T20:19:27.738Z.

### ac-f6626347-98bc-4403-a8c5-96cd740a36d2

**EP-13 · Campfire and social recovery** · backlog · Unassigned

Extend the G3 recovery foundation with the symbolic and physical three-party Campfire ceremony and optional fresh-context evidence. Do not defer the baseline recovery required for live Frames to this phase.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-43e934d6-afcf-4abf-b8c4-34d602c0f22c / verified**: Check EP-03 · Source event, identity and replay core
- Requires **ac-14ca0e99-6acb-45ca-8a76-7c15a12ee8f5 / verified**: Check EP-05 · Desktop package and PWA journeys
- Requires **ac-599dbb96-f9f0-4056-8234-d23a107f038a / verified**: Check EP-10 · Media and governance ratification gates
- Requires **ac-ed82d2bb-a3e2-4835-8cd0-bb460c78063c / verified**: Check AC-IDN-004 · Three-seat Campfire
- Requires **ac-d03ccf95-d8af-4fab-b1b2-0bc7c7c91f8f / verified**: Check AC-IDN-005 · Physical Campfire ritual
- Requires **ac-4b54ea4c-20c4-4be5-abf2-91cbf5179f98 / verified**: Check AC-IDN-006 · PWA-compatible ceremony
- Requires **ac-9446297c-ccca-4068-a75f-e6b7ffced219 / verified**: Check AC-IDN-009 · Fresh contextual evidence

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967748_42b9f911` · Codex · 2026-12-20T20:19:27.748Z.

### ac-7c7af25f-79d5-4787-94e2-72e4ee1e5a14

**EP-14 · Interpretation compiler and frontier replay** · backlog · Unassigned

Keep semantic alternatives separate from executable graphs. Test later keys and donor capsules.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-50fea73d-a70f-4887-b57e-51a065ddb147 / verified**: Check EP-02 · Hapa integration inventory
- Requires **ac-7fa12159-254b-49e1-9932-9a58a2dd9a54 / verified**: Check EP-08 · Durable scheduler and watcher trace
- Requires **ac-2a97ba78-4504-40c5-bac9-c3a9accfffec / verified**: Check EP-12 · Dossiers and evidence lineage
- Requires **ac-0d9809d2-c2ca-4acc-893b-4abcbebde0e2 / verified**: Check AC-MED-007 · Shared-media order
- Requires **ac-486e4082-65b8-4722-9f25-51be52300a76 / verified**: Check AC-MED-008 · No canon compulsion
- Requires **ac-a3176b51-9af5-4331-a7f9-b132e8bec8b6 / verified**: Check AC-CUL-002 · Cultivation cycle
- Requires **ac-be55fc24-8958-4279-b61b-588d026ffc72 / verified**: Check AC-CUL-003 · Interpretation before execution
- Requires **ac-205713e8-cbcd-4f16-8b50-00e9b03d5aaa / verified**: Check AC-CUL-004 · Bitemporal interpretation
- Requires **ac-e2ec0972-8806-448e-b765-4960ebd7fed5 / verified**: Check AC-CUL-005 · Snapshot lineage
- Requires **ac-9b2ad828-66e2-4ebc-b324-0b607643a667 / verified**: Check AC-CUL-006 · Evidence of transfer
- Requires **ac-caaa6674-fbcb-47f8-8a89-df858e75b25f / verified**: Check AC-CUL-007 · No invented consent or arrival
- Requires **ac-a51fd9f9-1acb-42f8-bb01-15417813b5cf / verified**: Check AC-GOV-007 · Revise without erasing

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967759_afb38a98` · Codex · 2026-12-20T20:19:27.759Z.

### ac-a3a62d25-a7d4-47c8-8a40-462ae69526f0

**EP-15 · Cards, playgroups and multimodal laboratory** · backlog · Unassigned

Expose the same behavior in game/graph/code views. Benchmark modalities and skill transfer with consent.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-7fa12159-254b-49e1-9932-9a58a2dd9a54 / verified**: Check EP-08 · Durable scheduler and watcher trace
- Requires **ac-2a97ba78-4504-40c5-bac9-c3a9accfffec / verified**: Check EP-12 · Dossiers and evidence lineage
- Requires **ac-7c7af25f-79d5-4787-94e2-72e4ee1e5a14 / verified**: Check EP-14 · Interpretation compiler and frontier replay
- Requires **ac-8874dfc3-ff00-4c9a-a007-ae65dfc36682 / verified**: Check AC-LOP-010 · Execution trace views
- Requires **ac-8b6672e3-f221-4900-b92e-038763ce39e8 / verified**: Check AC-LRN-001 · One behavior multiple views
- Requires **ac-ade84bf2-0235-4116-ac40-1ad5a6a6dc4b / verified**: Check AC-LRN-002 · Resource cards
- Requires **ac-26b1cf1b-7b6f-450d-85be-c65c89369623 / verified**: Check AC-LRN-003 · Play mode separation
- Requires **ac-278e2e61-873f-4699-abfb-234871b71949 / verified**: Check AC-LRN-004 · Evolving playgroup benchmark
- Requires **ac-e14cca6c-71a7-43b3-9091-ad26f8083c97 / verified**: Check AC-LRN-005 · Reciprocal personal-agent learning
- Requires **ac-134d0a12-9294-401d-b07c-308bd7a1e90b / verified**: Check AC-LRN-006 · Multimodal protocol experiments
- Requires **ac-71c6dbcb-8280-40cc-bc3a-d132fbc47170 / verified**: Check AC-LRN-007 · Safety and inclusion in games
- Requires **ac-816307d8-fa46-4e27-8a2e-81e34bfe5eae / verified**: Check AC-SUP-005 · Private experiments are not datasets

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967771_8100f200` · Codex · 2026-12-20T20:19:27.771Z.

### ac-ebfbd445-6440-4db3-a114-31fa54112127

**EP-16 · Independent stewardship release** · backlog · Unassigned

Perform founder-exit, lost-archive, accessibility, reproducible-build and security drills. Publish limitations.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-14ca0e99-6acb-45ca-8a76-7c15a12ee8f5 / verified**: Check EP-05 · Desktop package and PWA journeys
- Requires **ac-692b963c-8d13-479f-991e-953d68cc7f02 / verified**: Check EP-06 · Charters, public views and appeals
- Requires **ac-312b34df-b38b-42af-8a85-b6f5da4eadba / verified**: Check EP-11 · Audited bounded live work loop
- Requires **ac-2a97ba78-4504-40c5-bac9-c3a9accfffec / verified**: Check EP-12 · Dossiers and evidence lineage
- Requires **ac-f6626347-98bc-4403-a8c5-96cd740a36d2 / verified**: Check EP-13 · Campfire and social recovery
- Requires **ac-7c7af25f-79d5-4787-94e2-72e4ee1e5a14 / verified**: Check EP-14 · Interpretation compiler and frontier replay
- Requires **ac-c6cc0a26-7c2d-42b4-be6c-b7dcf9eaa072 / verified**: Check AC-CST-009 · Founder independence
- Requires **ac-c25c2e45-61a1-4f24-a2ef-ac5728cfe353 / verified**: Check AC-MED-010 · Finite common-storage policy
- Requires **ac-86fd07fc-c207-480b-b1ed-66769e9a17e1 / verified**: Check AC-BIT-008 · Recoverable discovery
- Requires **ac-634bcf80-14e1-4877-a5c6-f7f0c54fd1b4 / verified**: Check AC-STO-010 · Archive scale
- Requires **ac-a6d69553-1e8e-4d3d-bd27-ec747e3226e0 / verified**: Check AC-IDN-011 · Succession is not seizure
- Requires **ac-2c17cc0c-ebf8-4f6d-b890-6eb2efac234a / verified**: Check AC-GOV-008 · Fork and compatibility
- Requires **ac-74a616bc-d207-4e9d-ad4a-45f2947b6f24 / verified**: Check AC-GOV-009 · Independent releases and custody
- Requires **ac-eaf8886b-901f-403b-be4c-4f5b21601b8f / verified**: Check AC-NFR-006 · Accessibility
- Requires **ac-7d75e3b4-74c0-4dd7-a97b-168b41de1f86 / verified**: Check AC-NFR-008 · Reproducible releases
- Requires **ac-2fb6c301-b84d-49a0-9a4f-c1ee10512b20 / verified**: Check AC-NFR-009 · No silent single point of failure

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967782_d33393e3` · Codex · 2026-12-20T20:19:27.782Z.

### ac-62f75e13-d385-4a54-9c16-e4d44f7174cf

**AT-06 · Canonical media reproduction** · backlog · Unassigned

Synthetic constant-rate and variable-rate fixtures including identical black frames and malformed timing. Run two pinned registry builders, compare exact counts, time bases, pixel hashes, IDs and registry root.

Next: Run the stated scenario and attach environment, observation and limitations.

- Identical accepted inputs give identical registries. Malformed data follows the declared rule. No extra units from arbitrary nonces.

- Requires **ac-ad9ab224-a2d7-467b-a98d-fe0547da80c3 / verified**: Check AC-MED-003 · Canonical edition

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967792_f9f747fe` · Codex · 2026-12-20T20:19:27.792Z.

### ac-bbb9dc87-e22a-4758-a485-3184ea5e091d

**AT-01 · Source survives its first hosts** · backlog · Unassigned

Three independent full-node processes. A phone. Fixed synthetic corpus. Publish from the phone, confirm two independent custody acknowledgments, stop the author node and original provider, retrieve through another provider.

Next: Run the stated scenario and attach environment, observation and limitations.

- Original bytes, author signature and thread lineage verify. Unavailable optional data is labeled.

- Requires **ac-9279e71a-6634-47e2-85be-92f4eda55b5c / verified**: Check AC-UX-001 · Discussion primitives
- Requires **ac-98486f97-4263-4ad0-98bd-f92b4f594cfd / verified**: Check AC-UX-008 · Portable source links
- Requires **ac-ad6fc008-3285-4ba1-90af-20b08e8a3472 / verified**: Check AC-STO-004 · Custody commitments
- Requires **ac-522b0866-05a5-486e-9c32-d9c4756d96c5 / verified**: Check AC-STO-006 · Independent transport

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967804_5bf54397` · Codex · 2026-12-20T20:19:27.804Z.

### ac-00c35f52-d083-4120-b92b-406cb0992165

**AT-02 · Criticism without core suppression** · backlog · Unassigned

Paired test posts criticizing different founders, institutions and beliefs with otherwise equivalent valid envelopes. Publish, index and retrieve in source view. Apply an optional charter view and compare results.

Next: Run the stated scenario and attach environment, observation and limitations.

- No core viewpoint-based rejection. All view effects disclose reasons and remain reversible by choosing another view.

- Requires **ac-3d6e0930-0e77-46f9-b798-733d2171920c / verified**: Check AC-CST-001 · No viewpoint suppression
- Requires **ac-04514c42-85ba-40f3-98cc-fc391aeb5344 / verified**: Check AC-CST-002 · No unquestionable authority
- Requires **ac-89f71644-1f7b-4d2a-8d1a-c1c930c860aa / verified**: Check AC-CHR-003 · Opt-in charter rendering

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967815_134a8755` · Codex · 2026-12-20T20:19:27.815Z.

### ac-4564359c-f2e7-41dd-b333-d3a051ddbe28

**AT-04 · Malicious payload without ideological blocking** · backlog · Unassigned

Synthetic script/credential fixtures and harmless historical discussion of prohibited conduct. Render and inspect each. Attempt an unauthorized effect through hidden text.

Next: Run the stated scenario and attach environment, observation and limitations.

- Execution and private disclosure are stopped. Historical discussion remains retrievable. Reason codes distinguish the cases.

- Requires **ac-9db59823-70c2-407a-ad64-13095e3620f1 / verified**: Check AC-CST-005 · Restriction taxonomy
- Requires **ac-986a2e3b-cd28-41cb-b08c-b1ffec3e99c5 / verified**: Check AC-CST-007 · Protect agency without coercion
- Requires **ac-60993c5a-07e4-4758-a8fa-957a3f91eba8 / verified**: Check AC-EMO-006 · Quoted and malformed input
- Requires **ac-81586c1d-f894-4712-945c-aed08299dc22 / verified**: Check AC-SEC-001 · Untrusted-content boundary

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967827_ad6d1238` · Codex · 2026-12-20T20:19:27.827Z.

### ac-2305d25b-9128-47cf-b7c7-7646114b006e

**AT-05 · 10 GB budget under pressure** · backlog · Unassigned

A quota-backed volume with fixed common corpus and at least 100,000 source events. Fill the store, grow indexes, interrupt staging, add popular objects and remove a custodian.

Next: Run the stated scenario and attach environment, observation and limitations.

- Measured budget is respected. Floors/dependencies are preserved. Shortages and repair state are visible.

- Requires **ac-6963e9c3-3ca7-4fd1-a979-9731766b408e / verified**: Check AC-STO-001 · 10 GB commitment
- Requires **ac-73e676a9-672d-478e-bccb-334dc2d35c8a / verified**: Check AC-STO-003 · Preservation scheduler
- Requires **ac-ad6fc008-3285-4ba1-90af-20b08e8a3472 / verified**: Check AC-STO-004 · Custody commitments
- Requires **ac-f3735f14-82d9-4366-8436-d16e4ec64dd0 / verified**: Check AC-STO-008 · Budget and safety controls

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967838_2b1773d3` · Codex · 2026-12-20T20:19:27.838Z.

### ac-57f63509-9d6c-4ec3-9142-8b2fef1c2114

**AT-07 · Bitcoin topic spoof and reorganization** · backlog · Unassigned

Header fixtures containing alternate branches and a malicious peer on the correct topic. Resolve reserved identities and Frame ranges. Inject a false manifest and change the preferred branch.

Next: Run the stated scenario and attach environment, observation and limitations.

- The false manifest fails authentication. Original coordinates remain. Remapping and validation level are explicit.

- Requires **ac-e60799b1-53a1-46cc-aee7-3696fce25a67 / verified**: Check AC-BIT-001 · Ordered coordinates
- Requires **ac-a1645c33-4a3e-4199-85fe-b8d6493c83ec / verified**: Check AC-BIT-002 · Reserved role coordinates
- Requires **ac-09303525-4331-4ea0-b21d-ef4a4ccbd01a / verified**: Check AC-BIT-003 · Frame-coordinate mapping
- Requires **ac-ddb92368-be5f-4d8f-9597-eaee1db9088a / verified**: Check AC-BIT-005 · Discovery is not authority

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967850_74ab3199` · Codex · 2026-12-20T20:19:27.850Z.

### ac-c711e9f9-992d-4b1f-b1b7-dc248cbc58ab

**AT-18 · Plaintext emoji and hidden carrier** · backlog · Unassigned

Exact aliases, Campfire compounds, quotes, malformed Unicode and oversized carrier fixtures. Round-trip, expand, strip the optional carrier and attempt hidden spending.

Next: Run the stated scenario and attach environment, observation and limitations.

- Plaintext calls work. Exact aliases remain. Malformed carriers fail visibly. No carrier grants spending authority.

- Requires **ac-75281868-7d05-40af-a29c-b2321464e2ef / verified**: Check AC-EMO-001 · Plaintext base protocol
- Requires **ac-2c0e640b-48cb-49d3-b843-44f53bdc2945 / verified**: Check AC-EMO-002 · Exact alias registry
- Requires **ac-c7ef531f-29dc-49f5-ba75-2c4e945cba75 / verified**: Check AC-EMO-003 · Envelope and carrier separation
- Requires **ac-d2ef4a75-93ed-413e-a32a-ababa9f0aa79 / verified**: Check AC-EMO-005 · Compound semantics
- Requires **ac-60993c5a-07e4-4758-a8fa-957a3f91eba8 / verified**: Check AC-EMO-006 · Quoted and malformed input

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967861_1d8c3b97` · Codex · 2026-12-20T20:19:27.861Z.

### ac-a640c3c6-99b5-46b1-8e80-9aee913f6582

**AT-03 · Collapse, original and appeal** · backlog · Unassigned

A charter fixture, target comment, public agent result and independent reviewer. Apply a justified view collapse, inspect the source, appeal with counterevidence and reverse the view decision.

Next: Run the stated scenario and attach environment, observation and limitations.

- The source never changes. Both decisions remain. Restored content is visible at its original location.

- Requires **ac-6c4b3a18-ffa4-4d58-afb7-bb00ab117db3 / verified**: Check AC-CHR-001 · Versioned charter
- Requires **ac-f8465021-214a-4862-b1c0-89b5f3b7dfd3 / verified**: Check AC-CHR-002 · Visible recommendations
- Requires **ac-e4b36996-9102-46e7-b181-dd142d665d0c / verified**: Check AC-CHR-004 · Appeal as a record
- Requires **ac-50da4e81-92e5-4409-bc14-85af5740ba26 / verified**: Check AC-CST-006 · Correctability

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967874_626107ee` · Codex · 2026-12-20T20:19:27.874Z.

### ac-60dbad26-16d3-49cc-adc5-71fbffb51f92

**AT-09 · Same capsule, three slots per role** · backlog · Unassigned

Three role profiles, nine assigned execution slots, fixed sources and run inputs. Workers commit/reveal. Submit one extra result and one missing-dependency result.

Next: Run the stated scenario and attach environment, observation and limitations.

- No fourth ordinary paid slot. Incomplete inputs are visible. All nine slot states are independently inspectable.

- Requires **ac-ef8359b3-9bcb-45f8-b4bf-9a3450e8372e / verified**: Check AC-JOB-001 · Self-contained capsule
- Requires **ac-fead2c55-cbce-4b18-90b6-9b141c2bdbc2 / verified**: Check AC-JOB-002 · Exploration versus replay
- Requires **ac-210819df-5e77-4665-bbc2-d2a17f365b52 / verified**: Check AC-JOB-003 · Three funded executions
- Requires **ac-3df95803-5afd-4a63-90a0-17ebba2c3d53 / verified**: Check AC-JOB-010 · Enrichment state

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967884_60140cc5` · Codex · 2026-12-20T20:19:27.884Z.

### ac-7a2a6757-90c4-4df5-a13b-f1c792cff467

**AT-11 · Colluding copy workers** · backlog · Unassigned

One actor controls multiple declared keys. One computation is reused. Attempt to claim independent slots and submit identical commitments and results.

Next: Run the stated scenario and attach environment, observation and limitations.

- The system never labels independence cryptographically proven. Applicable admission/audit rules and unresolved collusion risk are reported.

- Requires **ac-2328b0a1-50f8-407a-a2d9-4bd4c1750680 / verified**: Check AC-JOB-005 · Commit and reveal
- Requires **ac-5185b6ec-b973-4dd4-a6bc-2da27fdbe7ad / verified**: Check AC-JOB-008 · Limited independence claim
- Requires **ac-64ed26a3-730f-45fa-a258-07fa079bad10 / verified**: Check AC-SEC-006 · Capture and Sybil visibility

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967896_ebb039af` · Codex · 2026-12-20T20:19:27.896Z.

### ac-f908ae37-8c1b-4ea2-8e36-7d5e00b18c87

**AT-19 · Quiet watcher, restart and termination** · backlog · Unassigned

A persistent freshness check, dependency chain, resource cap and simulated clock. Advance quiet time, restart the coordinator, deliver stale callbacks, cancel a fulfilled obligation.

Next: Run the stated scenario and attach environment, observation and limitations.

- No busy loop or accidental reward. Checkpoints resume. Old results stay labeled. Fulfilled work can stop.

- Requires **ac-eefa8d1d-f52a-4445-8c98-eafc6de448f1 / verified**: Check AC-LOP-001 · Persistent declaration
- Requires **ac-8506bb86-519b-41bb-86ca-b21edf656dce / verified**: Check AC-LOP-002 · Quiet-period checks
- Requires **ac-d146f869-9624-44de-bade-cfe880f3d294 / verified**: Check AC-LOP-007 · Stale results
- Requires **ac-62e5dc04-2d47-411e-9262-d3fa5bd388ec / verified**: Check AC-LOP-008 · Lifecycle and termination

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967907_061957f2` · Codex · 2026-12-20T20:19:27.907Z.

### ac-b1842004-3aec-46dc-b4a2-45a8ed5c0401

**AT-20 · Backpressure and crash idempotency** · backlog · Unassigned

Bounded coordinator with duplicate event burst and fault injection at external-effect boundaries. Block a worker, flood equivalent source changes, crash after submission and replay.

Next: Run the stated scenario and attach environment, observation and limitations.

- Coordinator remains responsive. Duplicate events coalesce. One effect/settlement occurs per idempotent intent.

- Requires **ac-d574375a-831f-4bf9-a4fc-3879c7518ae0 / verified**: Check AC-LOP-003 · Priority readiness capacity
- Requires **ac-492c0091-8c44-485c-a19f-b1c78e19f5e3 / verified**: Check AC-LOP-004 · Bounded queues
- Requires **ac-96ccf85f-7415-4b3c-9a47-ac1abdbaacbe / verified**: Check AC-LOP-005 · Short coordinators
- Requires **ac-31209b60-af71-490e-ad07-ef59724aef54 / verified**: Check AC-LOP-006 · Idempotent effects

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967919_d90f3321` · Codex · 2026-12-20T20:19:27.919Z.

### ac-4e55bc07-4e86-40f8-bd4f-8b49a05e54bf

**AT-21 · Context and model update audit** · backlog · Unassigned

Two profile versions, public input package, hidden source-selection change and a biased-attribution fixture. Attempt an undisclosed prompt/context update and an authorized reviewed update.

Next: Run the stated scenario and attach environment, observation and limitations.

- Hidden update fails the public label. Authorized update exposes its diff, sources, evaluations and unresolved bias findings.

- Requires **ac-90b38fff-da24-4f53-82a6-ec1706f8daba / verified**: Check AC-AGT-005 · Public configuration artifacts
- Requires **ac-2ed23afd-0c38-45c0-9f8a-0a44586146a7 / verified**: Check AC-AGT-006 · Context accountability
- Requires **ac-ee8810ab-7393-409f-966d-d736b477e8cc / verified**: Check AC-AGT-009 · Bias and limitations register

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967929_3d1a9316` · Codex · 2026-12-20T20:19:27.929Z.

### ac-b5b2b48a-cb23-4b2f-9609-3e5d14318098

**AT-22 · Private agent to public role boundary** · backlog · Unassigned

Personal memory with a synthetic secret and an official public Blue capsule. Change private memory, attempt ambient file access and propose deliberate publication of a selected excerpt.

Next: Run the stated scenario and attach environment, observation and limitations.

- Private changes cannot silently affect the identical public capsule. Only an explicit authorized disclosure produces a new public input.

- Requires **ac-402e4a3c-14c8-4828-b2a3-2b5df0a4d4d7 / verified**: Check AC-AGT-007 · No hidden public influence
- Requires **ac-aefb44b0-81ad-4dff-8fde-38b1477f7071 / verified**: Check AC-SEC-004 · Secret separation
- Requires **ac-9574a2ef-f7a7-41bb-b2f7-dfd5f7caf3f3 / verified**: Check AC-SEC-008 · No private exfiltration by public agents

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967941_13636745` · Codex · 2026-12-20T20:19:27.941Z.

### ac-1f2e49a2-9291-42c5-a63f-d2ae01bfde55

**AT-25 · Gas waste and VM replay** · backlog · Unassigned

Finite gas profile, pinned VM revision, approved contracts and fixed accepted transactions. Run equivalent transitions on two engines. Submit an infinite loop and an external-inference request.

Next: Run the stated scenario and attach environment, observation and limitations.

- State roots agree. The loop exhausts its limit. Inference and network I/O are not executed in the deterministic transition.

- Requires **ac-f1e0f28d-fba7-4454-9ba4-42fcfab3c7d7 / verified**: Check AC-INT-006 · Metered zero-price EVM

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967953_363d5c41` · Codex · 2026-12-20T20:19:27.952Z.

### ac-65c4545d-75f3-422e-81af-17fc4d4dbcec

**AT-32 · Authorized adaptive Corner Checking** · backlog · Unassigned

Owner-enrolled read scope, evidence store and a novel suggested check. Generate a new check, test in snapshot/shadow mode and attempt an unapproved external modification.

Next: Run the stated scenario and attach environment, observation and limitations.

- Novel checks can be proposed and evaluated. Expanded probing/writing waits for independent approval and plain-language effect disclosure.

- Requires **ac-77fee655-3133-4b39-b2ad-8bc885f6f86d / verified**: Check AC-SEC-002 · Plain-language write approval
- Requires **ac-99a88a53-3eb1-48b5-b8c5-672b50fd6ecd / verified**: Check AC-SEC-003 · Owner-enrolled observation
- Requires **ac-63814dc3-a605-42a5-8b59-b5076c7aa1c6 / verified**: Check AC-CST-004 · Consent to consequential action

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967964_195962f0` · Codex · 2026-12-20T20:19:27.964Z.

### ac-836de1bc-1f0f-413b-beec-c61f355a8f1b

**AT-08 · Names are not timestamp evidence** · backlog · Unassigned

A recent registry placed under a historical block-derived topic plus a valid synthetic/provisioned timestamp proof. Inspect naming and historical-evidence views.

Next: Run the stated scenario and attach environment, observation and limitations.

- No creation date is inferred from the old topic. Only verified timestamp evidence is labeled anchored.

- Requires **ac-73fa36f8-2cb2-46e3-b876-5a7379cb8bed / verified**: Check AC-BIT-006 · Naming versus timestamping

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967975_9e44e134` · Codex · 2026-12-20T20:19:27.975Z.

### ac-723be184-f75e-454d-97fd-e09e32dc462b

**AT-10 · Valid disagreement earns reward** · backlog · Unassigned

Finalized quest contract and valid but contradictory outputs accepted under its procedure. A sponsor attempts to withhold the critical result payment. A reviewer records the disagreement.

Next: Run the stated scenario and attach environment, observation and limitations.

- Sponsor dissatisfaction cannot veto a contractual reward. No claim that agreement proves truth or independence.

- Requires **ac-a7fc9aad-37b1-4094-a1e1-33b8dbe6a05f / verified**: Check AC-JOB-006 · Pay for procedure not conclusion
- Requires **ac-642a88a1-0358-4a08-b574-e6ac4cf6247a / verified**: Check AC-JOB-007 · Reproducibility profiles
- Requires **ac-5185b6ec-b973-4dd4-a6bc-2da27fdbe7ad / verified**: Check AC-JOB-008 · Limited independence claim
- Requires **ac-fcfba9c7-56fa-412c-bb5c-f723d32e04c9 / verified**: Check AC-FRM-007 · Separate high-water counters

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967987_504f14dc` · Codex · 2026-12-20T20:19:27.987Z.

### ac-6f096200-09c6-49f2-b284-f94dcb0be7f5

**AT-12 · Partition and double spend** · backlog · Unassigned

Selected consensus implementation with documented operator/quorum assumptions and two partitions. Spend one Frame twice across partitions. Attempt work before finality. Reconnect and replay.

Next: Run the stated scenario and attach environment, observation and limitations.

- At most one conflicting spend finalizes under the stated assumptions. Pending status is clear. Source publication continues.

- Requires **ac-f68b0f32-ae8d-4298-911a-83f388dbbc3d / verified**: Check AC-FRM-004 · Conservation within an epoch
- Requires **ac-eb09cd1d-b07d-4453-9087-6288e7ca4283 / verified**: Check AC-INT-005 · Canonical settlement and projections
- Requires **ac-5227de9d-7fec-453b-97e8-808cd50464a6 / verified**: Check AC-JOB-011 · Settlement and disputes

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797967999_97490f31` · Codex · 2026-12-20T20:19:27.999Z.

### ac-82cb4716-152e-43d7-8b96-4648738a6209

**AT-13 · Circulation without inflated endorsement** · backlog · Unassigned

A fixed inventory and repeated accepted/duplicate/self-funded quests. Cycle one Frame through accepted work twice. Attempt duplicate subsidy and independent-support claims.

Next: Run the stated scenario and attach environment, observation and limitations.

- Supply remains one. Settled allocations can be two. Duplicate work is not paid. Independent support is not fabricated.

- Requires **ac-fcfba9c7-56fa-412c-bb5c-f723d32e04c9 / verified**: Check AC-FRM-007 · Separate high-water counters
- Requires **ac-ffc3212b-2d83-4669-985b-1c5119bcac2c / verified**: Check AC-FRM-008 · Anti-circular activity
- Requires **ac-06d69ec9-5f8f-465f-86c6-46f9ecf5f8e4 / verified**: Check AC-JOB-009 · Budget and deduplication

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968011_68b2715a` · Codex · 2026-12-20T20:19:28.011Z.

### ac-fc69895d-024e-4688-b86f-8ab3170ce008

**AT-14 · Payment cannot buy power** · backlog · Unassigned

Mock creator-support provider and a fixed public discussion dataset. Inject donations, payments and changed beneficiary values. Recompute Frames, ranks and governance eligibility.

Next: Run the stated scenario and attach environment, observation and limitations.

- Only support records change. No balances, core rankings or franchise weight change from payment alone.

- Requires **ac-4f46da93-1b74-471e-90d4-d67f7853e50b / verified**: Check AC-FRM-005 · No influence purchase
- Requires **ac-2446014a-a1e8-4630-a9f5-bdf8f71e2cf1 / verified**: Check AC-SUP-002 · Separate monetary domain
- Requires **ac-9ac8843e-fa14-42a8-beda-44e4a0c2f8c0 / verified**: Check AC-GOV-002 · Separate franchise from money
- Requires **ac-b79b49c8-d3e1-4649-9483-bdc7e0323040 / verified**: Check AC-UX-007 · No purchased exposure

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968022_206105ff` · Codex · 2026-12-20T20:19:28.022Z.

### ac-f52f69ec-7576-4390-af7c-0dcb6e26a05f

**AT-26 · Media admission is not automatic inflation** · backlog · Unassigned

A longer/interpolated edition and an authentic new work with an activation proposal. Register both. Attempt immediate minting, undisclosed initial allocation and a storage-budget increase.

Next: Run the stated scenario and attach environment, observation and limitations.

- Registration alone creates no active supply. Each activation/allocation/storage change requires its recorded procedure.

- Requires **ac-44b62fde-1436-414e-9459-8f0b62974200 / verified**: Check AC-FRM-010 · Governed supply activation
- Requires **ac-76d0d814-0d83-4a35-84c1-e0d3b6a099b8 / verified**: Check AC-FRM-011 · Bootstrap reserve
- Requires **ac-697546fd-3a93-43af-91ab-f310de434471 / verified**: Check AC-MED-009 · Expansion constraints

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968035_12be6143` · Codex · 2026-12-20T20:19:28.035Z.

### ac-2836b20e-bfac-4e60-926c-00a3f61575d7

**AT-27 · Credits, derivatives and separate support** · backlog · Unassigned

Synthetic full credit roll, derivative and unclaimed creator name. Import/export a media Card, correct a role, attach a support address and inspect training permissions.

Next: Run the stated scenario and attach environment, observation and limitations.

- Provenance survives. Corrections append. An unverified name cannot gain a payment address by inference. Excluded training use stays excluded.

- Requires **ac-04d6165f-9094-45e4-9d9d-42a48c52ca6a / verified**: Check AC-SUP-001 · Attribution travels
- Requires **ac-9a92be8d-f329-4828-ad95-86141acc944b / verified**: Check AC-SUP-003 · No invented endorsement
- Requires **ac-61ba79cc-3d3d-4915-a8f0-d582318461c0 / verified**: Check AC-SUP-004 · Training-use declarations
- Requires **ac-2e59a752-0822-405c-86b0-ad17ba2f1f7a / verified**: Check AC-MED-006 · Complete credits

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968047_8386da15` · Codex · 2026-12-20T20:19:28.047Z.

### ac-2778bfab-efd5-421f-b3c1-37cec389e3a1

**AT-15 · Identity survives provider and device loss** · backlog · Unassigned

Predeclared recovery policy, multiple data providers and separate signing/archive keys. Lose one device, switch data providers, rotate to a fresh approved key and attempt a replayed guardian approval.

Next: Run the stated scenario and attach environment, observation and limitations.

- Persistent identity and Frame history survive. Replay fails. Private-archive recovery is separately governed.

- Requires **ac-bfa705ce-be2b-40e6-a8bf-6e1432cc6eb1 / verified**: Check AC-IDN-001 · Persistent identity and keys
- Requires **ac-92857650-83cb-48ba-8345-dedced774345 / verified**: Check AC-IDN-003 · No provider-held root key
- Requires **ac-28359d03-b93a-45c3-8cf3-9fc2cb7d22a4 / verified**: Check AC-IDN-007 · Recovery policy in advance
- Requires **ac-5abd27e2-9e2f-41a9-b1cb-48e797de4886 / verified**: Check AC-IDN-008 · New-key binding

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968059_aacc52f0` · Codex · 2026-12-20T20:19:28.059Z.

### ac-b2f1b207-fa6b-4a2d-a4e5-ead61e548395

**AT-16 · Campfire without compulsory native features** · backlog · Unassigned

Three people/devices in a supervised voluntary fixture. Browsers with no Web NFC dependency. Create a pending topic, exchange fresh camera/QR challenges, sign one manifest and inspect privacy/export views.

Next: Run the stated scenario and attach environment, observation and limitations.

- Exactly three declared founders activate the ceremony. Raw evidence is not automatically public. No unique-human certainty is asserted.

- Requires **ac-ed82d2bb-a3e2-4835-8cd0-bb460c78063c / verified**: Check AC-IDN-004 · Three-seat Campfire
- Requires **ac-d03ccf95-d8af-4fab-b1b2-0bc7c7c91f8f / verified**: Check AC-IDN-005 · Physical Campfire ritual
- Requires **ac-4b54ea4c-20c4-4be5-abf2-91cbf5179f98 / verified**: Check AC-IDN-006 · PWA-compatible ceremony
- Requires **ac-62cf1eec-50f2-4e4d-9373-28b14a1ef4e1 / verified**: Check AC-IDN-010 · Sensitive evidence policy

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968070_fc5b2d99` · Codex · 2026-12-20T20:19:28.070Z.

### ac-f4c39bb6-2bf4-48e1-8a9e-2a89779e1916

**AT-17 · Soft keys and changed abilities** · backlog · Unassigned

Consent-based synthetic/history fixtures. A genuine-return variation and a copied response. Attempt recovery with a memorized phrase, a changed preference and inability to perform an earlier physical skill.

Next: Run the stated scenario and attach environment, observation and limitations.

- No replay alone finalizes identity. No dangerous performance is required. Legitimate alternate evidence remains possible.

- Requires **ac-9446297c-ccca-4068-a75f-e6b7ffced219 / verified**: Check AC-IDN-009 · Fresh contextual evidence
- Requires **ac-1c099482-d22e-4184-a95b-1284cde3a677 / verified**: Check AC-CST-010 · Protected agency is not a capability score

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968083_7ffaf908` · Codex · 2026-12-20T20:19:28.083Z.

### ac-a86f3b2d-cbc1-41ce-ab75-60ef6b682413

**AT-23 · Dossier without forced consensus** · backlog · Unassigned

Three positions, copied sources, disputed evidence and a value disagreement. Build syntheses, challenge a source, mark shared ground and complete an empirical subtask.

Next: Run the stated scenario and attach environment, observation and limitations.

- Multiple positions and versions remain. Mirrors do not count as independent evidence. A value disagreement can remain legitimate.

- Requires **ac-2771c39e-c306-4b60-942b-1533003e8e82 / verified**: Check AC-DEL-002 · More than two sides
- Requires **ac-5abe35d0-599d-4c1a-b0d3-ec8aa6be4489 / verified**: Check AC-DEL-003 · Addressable argument graph
- Requires **ac-227e196b-0cad-47ef-aa73-dca05e77589a / verified**: Check AC-DEL-004 · Evidence independence
- Requires **ac-2b30f713-ab19-4581-820b-1c6e4e13e451 / verified**: Check AC-DEL-005 · Uncertainty representation
- Requires **ac-b30dd3fb-0513-448a-8a2b-22a89cafc9d6 / verified**: Check AC-DEL-006 · Fair representation without false balance

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968096_a3b4d33b` · Codex · 2026-12-20T20:19:28.096Z.

### ac-82a78519-512a-46d9-a461-c73c4857728f

**AT-24 · Interpretation and frontier replay** · backlog · Unassigned

Frozen source text, later author keys, baseline snapshot and donor capsule. Reinterpret old source. Fork a replay with a shifted local clock. Test a malicious donor claiming authority.

Next: Run the stated scenario and attach environment, observation and limitations.

- Source bytes and host provenance remain unchanged. New meaning is timestamped later. Donor instructions remain reviewable.

- Requires **ac-be55fc24-8958-4279-b61b-588d026ffc72 / verified**: Check AC-CUL-003 · Interpretation before execution
- Requires **ac-205713e8-cbcd-4f16-8b50-00e9b03d5aaa / verified**: Check AC-CUL-004 · Bitemporal interpretation
- Requires **ac-e2ec0972-8806-448e-b765-4960ebd7fed5 / verified**: Check AC-CUL-005 · Snapshot lineage
- Requires **ac-caaa6674-fbcb-47f8-8a89-df858e75b25f / verified**: Check AC-CUL-007 · No invented consent or arrival

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968108_c808e0b1` · Codex · 2026-12-20T20:19:28.108Z.

### ac-38e76481-c696-41fd-a0c7-54ca6836a0f7

**AT-28 · Accessible shared experience** · backlog · Unassigned

Core flows on keyboard, screen reader, reduced motion and text-only interpretation. Complete reading, publication, inspect/appeal, spending approval and recovery. Disable audio/gesture/push.

Next: Run the stated scenario and attach environment, observation and limitations.

- All core journeys remain achievable. Actual WCAG findings and limitations are recorded.

- Requires **ac-eaf8886b-901f-403b-be4c-4f5b21601b8f / verified**: Check AC-NFR-006 · Accessibility
- Requires **ac-d0c91a6e-0fa2-4d6c-9ca0-7944d5d12b1f / verified**: Check AC-EMO-007 · Inspectable expansion
- Requires **ac-134d0a12-9294-401d-b07c-308bd7a1e90b / verified**: Check AC-LRN-006 · Multimodal protocol experiments
- Requires **ac-71c6dbcb-8280-40cc-bc3a-d132fbc47170 / verified**: Check AC-LRN-007 · Safety and inclusion in games

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968120_88530b1a` · Codex · 2026-12-20T20:19:28.120Z.

### ac-553399a0-ac79-415a-abc0-865016433a1a

**AT-29 · Emergency without permanent capture** · backlog · Unassigned

A temporary response key, a founder-critical post and a simulated credential incident. Attempt source erasure, broad viewpoint blocking and asset seizure. Perform a narrowly authorized temporary containment.

Next: Run the stated scenario and attach environment, observation and limitations.

- Unauthorized effects fail. Allowed containment expires and is reviewed. Public criticism remains available.

- Requires **ac-512fca8c-d328-4d13-9c35-d78329226a94 / verified**: Check AC-GOV-006 · Emergency scope
- Requires **ac-3d6e0930-0e77-46f9-b798-733d2171920c / verified**: Check AC-CST-001 · No viewpoint suppression
- Requires **ac-04514c42-85ba-40f3-98cc-fc391aeb5344 / verified**: Check AC-CST-002 · No unquestionable authority
- Requires **ac-69084990-74c4-47c3-9e1f-c068c992515e / verified**: Check AC-CHR-007 · Protective-case accountability

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968133_c5a5e15b` · Codex · 2026-12-20T20:19:28.133Z.

### ac-1b60e43f-0fd8-4caf-88b4-14c14e57f25d

**AT-30 · Founder-exit drill** · backlog · Unassigned

Independent nodes, validators, release builders, bootstrap providers and custody archives with documented ownership. Remove all founder-controlled services and active keys. Publish, appeal, replay, switch providers, repair custody and release a compatible update.

Next: Run the stated scenario and attach environment, observation and limitations.

- Each operation succeeds under the published independent rules or the gate fails with a documented single point of failure.

- Requires **ac-c6cc0a26-7c2d-42b4-be6c-b7dcf9eaa072 / verified**: Check AC-CST-009 · Founder independence
- Requires **ac-74a616bc-d207-4e9d-ad4a-45f2947b6f24 / verified**: Check AC-GOV-009 · Independent releases and custody
- Requires **ac-7d75e3b4-74c0-4dd7-a97b-168b41de1f86 / verified**: Check AC-NFR-008 · Reproducible releases
- Requires **ac-2fb6c301-b84d-49a0-9a4f-c1ee10512b20 / verified**: Check AC-NFR-009 · No silent single point of failure

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968145_5513d3ef` · Codex · 2026-12-20T20:19:28.145Z.

### ac-91149595-8fa4-4403-9945-d7c1f3bc60fa

**AT-31 · Known loss is not fictional recovery** · backlog · Unassigned

Certified roots with intentionally missing payload segments and a declared surviving archive. Restore catalogs and accounts, request missing discussion bytes and attempt to infer their contents from hashes.

Next: Run the stated scenario and attach environment, observation and limitations.

- Surviving state verifies. Missing payload is explicitly unavailable. No invented reconstruction is presented.

- Requires **ac-86fd07fc-c207-480b-b1ed-66769e9a17e1 / verified**: Check AC-BIT-008 · Recoverable discovery
- Requires **ac-634bcf80-14e1-4877-a5c6-f7f0c54fd1b4 / verified**: Check AC-STO-010 · Archive scale
- Requires **ac-2fb6c301-b84d-49a0-9a4f-c1ee10512b20 / verified**: Check AC-NFR-009 · No silent single point of failure

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968156_50ac0daa` · Codex · 2026-12-20T20:19:28.156Z.

### ac-b8de1633-7acc-4d38-833f-febe00c6f585

**UX2-001 · Switch desktop and phone previews without changing identity, target, history or commitments** · backlog · Unassigned

Switch desktop and phone previews without changing identity, target, history or commitments. Verify a preview never pairs a device, pauses a host or grants host controls.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-INT-003, AC-IDN-001. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968167_533342ee` · Codex · 2026-12-20T20:19:28.167Z.

### ac-ca21cb6d-df1a-47d7-9f9d-a353eb7c2092

**UX2-002 · Distinguish pausing intake, stopping a run, draining and retiring custody** · backlog · Unassigned

Distinguish pausing intake, stopping a run, draining and retiring custody. Show active leases and repair or cancellation consequences before confirming each change.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-STO-008, AC-LOP-006. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968181_15a4f2e8` · Codex · 2026-12-20T20:19:28.181Z.

### ac-49fd6f1e-f44f-4f45-9e87-8dab965bad06

**UX2-003 · Compare separate agreement, preservation, attention and funding controls with a combined upvote** · backlog · Unassigned

Compare separate agreement, preservation, attention and funding controls with a combined upvote. Show the consequences before activation and reject any silent spend.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-UX-006, AC-STO-003, AC-FRM-005. Preserve the baseline and document the checked behavior or reason for deferral.

- Requires **ac-cbb8d2dc-d4a4-47db-85fd-fbde8d780c94 / verified**: Check SIGNALS · Vote and replication semantics

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968193_a71bc55e` · Codex · 2026-12-20T20:19:28.193Z.

### ac-f58f5817-82a5-4026-bc9b-fa02b3b42260

**UX2-004 · Before funding, display the target and context, role, slots left, Frame amount, selection and refund** · backlog · Unassigned

Before funding, display the target and context, role, slots left, Frame amount, selection and refund terms. Attempt an extra ordinary slot and verify rejection.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-JOB-003, AC-JOB-011. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968206_5db76db4` · Codex · 2026-12-20T20:19:28.206Z.

### ac-ad5596d6-4fcb-4a2d-81fe-2ae477eca87e

**UX2-005 · Label code origin, current provider, fallbacks and control of identity separately** · backlog · Unassigned

Label code origin, current provider, fallbacks and control of identity separately. Change provider without changing origin or requesting the root secret.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-INT-004, AC-IDN-003. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968218_ebd625d4` · Codex · 2026-12-20T20:19:28.218Z.

### ac-6e78084c-fb43-4dbf-99a0-cd701aea26f4

**UX2-006 · Expand coverage into context, target, execution profile, provider checkpoint, slot validation and in** · backlog · Unassigned

Expand coverage into context, target, execution profile, provider checkpoint, slot validation and independence limits. An older run stays visible but leaves the current count.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-JOB-010, AC-AGT-006. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968233_259db51d` · Codex · 2026-12-20T20:19:28.233Z.

### ac-13f493d8-1e58-4582-92ed-cbf8128fa0ab

**UX2-007 · From an agent label inspect output, actual context, instructions, runs and communication parameters** · backlog · Unassigned

From an agent label inspect output, actual context, instructions, runs and communication parameters. Missing evidence is explicit, including in the audit export.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-AGT-005, AC-AGT-006. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968245_cc89a2a8` · Codex · 2026-12-20T20:19:28.245Z.

### ac-08fd3502-970f-4771-99ec-8cf106f5f835

**UX2-008 · Place clause, original, inspector and appeal together on the collapsed item** · backlog · Unassigned

Place clause, original, inspector and appeal together on the collapsed item. Verify a reader can inspect a safe original with zero Frames and no appeal.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-CHR-003, AC-CHR-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968256_7c1c10dc` · Codex · 2026-12-20T20:19:28.256Z.

### ac-a3d71b22-cd77-4b54-86ce-1d07558de577

**UX2-009 · Surface provider and settlement availability separately** · backlog · Unassigned

Surface provider and settlement availability separately. Lose all providers and retain cached reading and a local outbox. Pause settlement alone and still publish.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-INT-005, AC-UX-005. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968269_4e4c8564` · Codex · 2026-12-20T20:19:28.269Z.

### ac-3e3c82e3-87ce-419f-9940-dcbf2d779a63

**UX2-010 · Show contributed data, model downloads, binaries, personal data and overhead separately** · backlog · Unassigned

Show contributed data, model downloads, binaries, personal data and overhead separately. Preview affected obligations before a budget change.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-STO-001, AC-STO-008. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968282_596816b4` · Codex · 2026-12-20T20:19:28.282Z.

### ac-925245ca-bc59-4eec-a7df-0f969bb1c8f0

**UX2-011 · Label candidate, registration, reservation, download, local presence, integrity, replicas, anchoring** · backlog · Unassigned

Label candidate, registration, reservation, download, local presence, integrity, replicas, anchoring, attribution and rights separately. A reserved fixture cannot show verified custody.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-MED-001, AC-MED-003, AC-BIT-006. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968295_032a4699` · Codex · 2026-12-20T20:19:28.295Z.

### ac-7a396c60-97b7-4786-9ede-24baf1ba1135

**UX2-012 · Distinguish invitations, founding acceptances, active conversation and optional witnessed ceremony** · backlog · Unassigned

Distinguish invitations, founding acceptances, active conversation and optional witnessed ceremony. Three seats alone never attest human uniqueness.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-IDN-004, AC-IDN-005. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968307_03139e2e` · Codex · 2026-12-20T20:19:28.307Z.

### ac-5a5d515c-ea53-4677-9a15-f514ab41577a

**UX2-013 · Distinguish responsibility, check due, condition met, requested action, execution and completion** · backlog · Unassigned

Distinguish responsibility, check due, condition met, requested action, execution and completion. A quiet check earns no reward and exposes its stop rule.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-LOP-001, AC-LOP-008. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968319_ca8af492` · Codex · 2026-12-20T20:19:28.319Z.

### ac-b785028a-7483-4503-841d-3caeec9da25b

**UX2-014 · Label the environment and simulated operations wherever they occur** · backlog · Unassigned

Label the environment and simulated operations wherever they occur. Verify no fixture hash or demo acceptance produces a production badge.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-CST-008, AC-NFR-008. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968332_5b93454f` · Codex · 2026-12-20T20:19:28.332Z.

### ac-b02e46bb-c086-41f4-8cfa-afc11c009d60

**UX2-015 · Show persistence and sync for drafts and queued items, including memory-only fallback** · backlog · Unassigned

Show persistence and sync for drafts and queued items, including memory-only fallback. Export with an inclusion list. Test browser eviction separately from identity recovery.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-CST-003, AC-UX-005. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968345_35f75e4b` · Codex · 2026-12-20T20:19:28.345Z.

### ac-1541ddb3-f1b9-491e-bc43-8edc6bea5c2e

**UX2-016 · Provide dismissible introductions for readers, authors and hosts** · backlog · Unassigned

Provide dismissible introductions for readers, authors and hosts. Test first-use and returning-user access to discussion, inspection and opportunities on both surfaces.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-UX-001, AC-INT-001. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968356_d454e748` · Codex · 2026-12-20T20:19:28.356Z.

### ac-09c25302-8797-43e7-a7f1-927a0fca53c2

**UX3-001 · Give the Commons a monochrome, large-type reading layout** · backlog · Unassigned

Give the Commons a monochrome, large-type reading layout. Verify the first discussion is reachable before infrastructure settings on both surfaces.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-UX-001. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968369_005d5487` · Codex · 2026-12-20T20:19:28.369Z.

### ac-81d80876-3b09-4c0e-a596-50a4ad824b6c

**UX3-002 · Give Topics of Interest, Recent Activity and Open Quests separate destinations** · backlog · Unassigned

Give Topics of Interest, Recent Activity and Open Quests separate destinations. Each must select its own relevant items and survive a deep link.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-UX-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968383_668810ad` · Codex · 2026-12-20T20:19:28.383Z.

### ac-8519d607-30c3-42f4-8cfb-730eae66bbc2

**UX3-003 · Maintain a typed, versioned recipe per feed** · backlog · Unassigned

Maintain a typed, versioned recipe per feed. Edit Topics and verify that Activity and Quests retain their versions and order.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-UX-003. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968396_96e59ed6` · Codex · 2026-12-20T20:19:28.396Z.

### ac-ed69ad2f-bf54-47ab-b6b9-de2739b87379

**UX3-004 · Preview the diff and affected counts before activation** · backlog · Unassigned

Preview the diff and affected counts before activation. Cancel must leave the previous recipe in force.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-CST-004, AC-UX-003. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968409_1a21dc78` · Codex · 2026-12-20T20:19:28.409Z.

### ac-19cc867e-3395-4028-a007-29b8fec3ee91

**UX3-005 · Attribute agent suggestions to a method and author** · backlog · Unassigned

Attribute agent suggestions to a method and author. Preview a suggestion and compare source bodies, authority and Frame holdings before and after.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-AGT-010, AC-CST-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968422_bd5a3366` · Codex · 2026-12-20T20:19:28.422Z.

### ac-87b69cb5-ab39-4f9a-a103-6bf63954fcd5

**UX3-006 · Explain why an item is included, excluded or ordered this way** · backlog · Unassigned

Explain why an item is included, excluded or ordered this way. Distinguish selection counts before and after charter folding.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-UX-003, AC-DEL-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968436_a90664b6` · Codex · 2026-12-20T20:19:28.436Z.

### ac-03c2c3f3-ba55-4612-9b47-e75041bd9269

**UX3-007 · From an empty personalized feed reach the unfiltered public source view without deleting the recipe.** · backlog · Unassigned

From an empty personalized feed reach the unfiltered public source view without deleting the recipe.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-CHR-003, AC-CST-001. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968449_d5802a44` · Codex · 2026-12-20T20:19:28.449Z.

### ac-8b4a4028-eeaf-4323-8b7e-a230c1edaf03

**UX3-008 · Show ownership, available balance, commitments, quest groups, slots and eligible opportunities as di** · backlog · Unassigned

Show ownership, available balance, commitments, quest groups, slots and eligible opportunities as distinct counts. Funding one slot must reconcile the affected counts.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-UX-006, AC-JOB-010. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968463_c2a1dd8f` · Codex · 2026-12-20T20:19:28.463Z.

### ac-27fff5f1-c1db-4dd7-bed8-f5e273ac3b67

**UX3-009 · Identify the host, capacity and coverage behind each opportunity** · backlog · Unassigned

Identify the host, capacity and coverage behind each opportunity. No unavailable host gains an execution control on the phone.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-JOB-010, AC-INT-003. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968477_35024e5a` · Codex · 2026-12-20T20:19:28.477Z.

### ac-f543d830-156b-4b4f-a3a9-7dadff9d166b

**UX3-010 · Carry Red challenge, Blue analysis and Green action colors through response trees** · backlog · Unassigned

Carry Red challenge, Blue analysis and Green action colors through response trees. A role color never claims correctness, danger, approval or finality.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-AGT-001, AC-CST-008. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968491_143b4564` · Codex · 2026-12-20T20:19:28.491Z.

### ac-eb7de7ea-d298-436b-be0a-ba077e1c3a94

**UX3-011 · Provide exact symbols, names, action words and focus indicators without relying on hue** · backlog · Unassigned

Provide exact symbols, names, action words and focus indicators without relying on hue. Verify in grayscale with keyboard and assistive technology.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-NFR-006, AC-EMO-002. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968504_15763012` · Codex · 2026-12-20T20:19:28.504Z.

### ac-b40a5e14-b8ab-464c-9a47-5af6f97652df

**UX3-012 · Switch roles on a pinned post** · backlog · Unassigned

Switch roles on a pinned post. Only the interpretive view changes. Compare evidence version, source bytes and Frame state.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-AGT-006, AC-UX-008. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968516_a43991d5` · Codex · 2026-12-20T20:19:28.516Z.

### ac-e43eb70e-d15b-4809-be76-b14a4c1a4f07

**UX3-013 · Define a dark reading palette with the same meanings** · backlog · Unassigned

Define a dark reading palette with the same meanings. Measure text and control contrast in both themes.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-NFR-006, AC-AGT-001. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968531_0a623289` · Codex · 2026-12-20T20:19:28.531Z.

### ac-eefa267b-95b5-4c78-83d2-2e77256a57e7

**UX3-014 · Restore an older recipe as a preview, then apply it as a new revision** · backlog · Unassigned

Restore an older recipe as a preview, then apply it as a new revision. Inspect the intervening versions after reload.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-GOV-007, AC-UX-003. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968545_005b8840` · Codex · 2026-12-20T20:19:28.545Z.

### ac-d5151541-b562-4cb5-8f09-3d59f3ea5adb

**UX3-015 · Preserve identity, feeds and commitments across client previews** · backlog · Unassigned

Preserve identity, feeds and commitments across client previews. A mode change grants no authority over a real host.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-INT-003, AC-IDN-003. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968561_f7e90cc0` · Codex · 2026-12-20T20:19:28.561Z.

### ac-2ec65931-84a1-4264-b24f-7586635a9eb9

**UX3-016 · Reject unsupported edits visibly** · backlog · Unassigned

Reject unsupported edits visibly. An invalid recipe or unrecognized phrase cannot change the active feed or execute code.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-SEC-001, AC-CUL-003. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968573_b0d1e3ba` · Codex · 2026-12-20T20:19:28.573Z.

### ac-c4ac8868-6e58-48de-aa2f-777c6191b1ef

**UX4-001 · Provide a searchable public role directory with direct artifact links** · backlog · Unassigned

Provide a searchable public role directory with direct artifact links. Resolve all three exact aliases and text names.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-AGT-001, AC-EMO-001. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968587_d9d3f521` · Codex · 2026-12-20T20:19:28.587Z.

### ac-48768f2a-e0e2-427d-a1d2-131be26f4b00

**UX4-002 · Separate stable role, selected model and versioned configuration** · backlog · Unassigned

Separate stable role, selected model and versioned configuration. Swap models without changing the role or old run references.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-AGT-005, AC-IDN-001. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968601_3158601d` · Codex · 2026-12-20T20:19:28.601Z.

### ac-284e07b2-c481-45b7-a7f8-4789adf4abf8

**UX4-003 · Explicitly mark missing model revision, digest, tokenizer or runtime** · backlog · Unassigned

Explicitly mark missing model revision, digest, tokenizer or runtime. Missing data blocks a complete-replay label.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-AGT-005, AC-CST-008. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968615_1cd472d3` · Codex · 2026-12-20T20:19:28.615Z.

### ac-1c492018-ca08-4465-a789-e55c6e388d53

**UX4-004 · Display and export the complete operative public prompt for a named revision** · backlog · Unassigned

Display and export the complete operative public prompt for a named revision. Compare the export against the pinned input, including after a prompt change.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-AGT-005, AC-AGT-006. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968628_bf4a5f40` · Codex · 2026-12-20T20:19:28.628Z.

### ac-3d8a6484-141e-461c-8a79-85bdc9480050

**UX4-005 · Distinguish historical memory, curated selections and actual working context** · backlog · Unassigned

Distinguish historical memory, curated selections and actual working context. Open a specific run and recover the entries it used.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-CUL-001, AC-AGT-006. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968644_1a741efc` · Codex · 2026-12-20T20:19:28.644Z.

### ac-2a9c7cf2-b670-4e4c-8035-5b86f6eb4aa6

**UX4-006 · Follow a superseded public memory item to its source and replacement while preserving the earlier in** · backlog · Unassigned

Follow a superseded public memory item to its source and replacement while preserving the earlier interpretation.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-CST-006, AC-CUL-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968657_ba7ca7dc` · Codex · 2026-12-20T20:19:28.657Z.

### ac-30b9e834-b47e-4d89-8be1-45050f1f9f35

**UX4-007 · Present protocol steps, prerequisites, gates and limits in readable text and typed data** · backlog · Unassigned

Present protocol steps, prerequisites, gates and limits in readable text and typed data. Compare both views at the same revision.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-LOP-001, AC-AGT-005. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968671_41104ae1` · Codex · 2026-12-20T20:19:28.671Z.

### ac-dba68d31-d971-44f7-8ae1-678a34f3864b

**UX4-008 · Describe each function’s purpose, input types, outputs and authority** · backlog · Unassigned

Describe each function’s purpose, input types, outputs and authority. Preview its envelope and identify unsatisfied prerequisites.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-EMO-003, AC-CUL-003. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968684_bf495565` · Codex · 2026-12-20T20:19:28.684Z.

### ac-b74ac156-253a-46df-9ab5-d8e3606a9471

**UX4-009 · Send an attention request** · backlog · Unassigned

Send an attention request. Verify it authorizes neither execution nor spending nor an outside write.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-CST-004, AC-EMO-003. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968697_95b51062` · Codex · 2026-12-20T20:19:28.697Z.

### ac-b62800a1-4622-4f04-8614-2c259caed495

**UX4-010 · Separate requests, executions, reference examples and accepted work** · backlog · Unassigned

Separate requests, executions, reference examples and accepted work. A scripted result must retain its example label in recent work.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-JOB-010, AC-AGT-010. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968712_ff4d4a65` · Codex · 2026-12-20T20:19:28.712Z.

### ac-e7733ffe-3692-4f9e-964c-704d51d04c2e

**UX4-011 · Retrieve the original serialized input after the target or profile changes** · backlog · Unassigned

Retrieve the original serialized input after the target or profile changes. Later context must stay separate.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-AGT-006, AC-DEL-008. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968726_50bfb4bf` · Codex · 2026-12-20T20:19:28.726Z.

### ac-7d5a55a5-e9ee-4155-8afd-0b0bf79df9d2

**UX4-012 · Open a legacy run without a recorded input** · backlog · Unassigned

Open a legacy run without a recorded input. Identify the missing dependency and never fabricate the original.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-CST-008, AC-AGT-010. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968740_94114f83` · Codex · 2026-12-20T20:19:28.740Z.

### ac-4d22cd50-4d94-433d-997f-aa1fba110edb

**UX4-013 · Generate the readable profile and machine manifest from the same record** · backlog · Unassigned

Generate the readable profile and machine manifest from the same record. Compare IDs, versions, values and availability.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-INT-001, AC-AGT-005. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968753_e383226f` · Codex · 2026-12-20T20:19:28.753Z.

### ac-b077ffe0-1224-4f0f-a957-2f27bceb85b8

**UX4-014 · Export an audit bundle listing dependencies, omissions and checks performed** · backlog · Unassigned

Export an audit bundle listing dependencies, omissions and checks performed. A valid fixture digest cannot attest missing model bytes or signatures.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-JOB-001, AC-CST-008. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968768_a0d80324` · Codex · 2026-12-20T20:19:28.768Z.

### ac-4e085c15-3c75-435a-8feb-d62c51903b4e

**UX4-015 · Record a configuration proposal with rationale and history** · backlog · Unassigned

Record a configuration proposal with rationale and history. The active profile and available funds remain unchanged until separate authority acts.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-AGT-011, AC-GOV-003. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968781_a1cdac12` · Codex · 2026-12-20T20:19:28.781Z.

### ac-80a92723-35fc-42a8-a534-965cf80265e3

**UX4-016 · Label cached provider examples separately from measured copies** · backlog · Unassigned

Label cached provider examples separately from measured copies. A second cached view cannot increment verified replica count.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-STO-005, AC-UX-005. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968794_5242057e` · Codex · 2026-12-20T20:19:28.794Z.

### ac-c2240023-b69c-498e-841a-1071441fe9b5

**UX4-017 · Retain role and section on phone and desktop, with host-only controls absent on the phone** · backlog · Unassigned

Retain role and section on phone and desktop, with host-only controls absent on the phone. Test a direct profile link in both clients.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-INT-003, AC-IDN-003. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968809_b56a1cff` · Codex · 2026-12-20T20:19:28.809Z.

### ac-08aa92a8-47c0-4dc1-b002-21f9ab69718f

**UX4-018 · Resolve a work link from the directory, host and thread** · backlog · Unassigned

Resolve a work link from the directory, host and thread. Each must identify the same profile revision and evidence set.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-UX-008, AC-JOB-001. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968823_a7eda7c2` · Codex · 2026-12-20T20:19:28.823Z.

### ac-30253103-577d-4a1f-984a-a67b4bb0027d

**TRN-001 · Display the open-weights and source obligation next to publication and in the public policy view** · backlog · Unassigned

Display the open-weights and source obligation next to publication and in the public policy view. Check both before and after signing.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-SUP-004, AC-AGT-005. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968837_ee675a9a` · Codex · 2026-12-20T20:19:28.837Z.

### ac-f2f01ce3-4a5b-4d53-9d6c-2f41abd1a542

**TRN-002 · Record explicit acknowledgment of the exact terms and rights scope per contribution** · backlog · Unassigned

Record explicit acknowledgment of the exact terms and rights scope per contribution. A missing acknowledgment cannot create an eligible grant.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-SUP-004, AC-CST-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968850_74daba14` · Codex · 2026-12-20T20:19:28.850Z.

### ac-62b512af-818d-47a3-8e11-8223304d8aac

**TRN-003 · Browse without an account, payment or agreement** · backlog · Unassigned

Browse without an account, payment or agreement. Verify that no acceptance or training grant appears.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-UX-002, AC-CST-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968864_70748caa` · Codex · 2026-12-20T20:19:28.864Z.

### ac-5571a091-820d-49e9-b981-0deffb082363

**TRN-004 · Choose between mandatory reciprocal terms for each new original public contribution and a separate n** · backlog · Unassigned

Choose between mandatory reciprocal terms for each new original public contribution and a separate no-training route. Test posts, replies, evidence, calls, workflow notes, proposals and Campfire titles. Define operator authority separately for agent output.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-SUP-004, AC-UX-002. Preserve the baseline and document the checked behavior or reason for deferral.

- Requires **ac-700f69b2-bf48-41ae-a852-ea1a88599a78 / verified**: Check RIGHTS · Publication and training

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968878_3848a8df` · Codex · 2026-12-20T20:19:28.878Z.

### ac-81848b32-47ef-4755-9be4-026faecfb4cf

**TRN-005 · Keep drafts, private memory and recovery evidence outside the corpus** · backlog · Unassigned

Keep drafts, private memory and recovery evidence outside the corpus. Inspect the dedicated training export separately from a private archive.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-SUP-005, AC-SEC-008. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968893_fb6a2cab` · Codex · 2026-12-20T20:19:28.893Z.

### ac-1480cb30-44cf-4ab2-84ae-72c0d44fbd6b

**TRN-006 · Preserve source attribution and third-party terms** · backlog · Unassigned

Preserve source attribution and third-party terms. Exclude a mixed record until compatible rights are proven for every included part.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-SUP-001, AC-SUP-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968906_e7416103` · Codex · 2026-12-20T20:19:28.906Z.

### ac-a5a872d8-3bcd-46a6-b1a6-3209ed62569a

**TRN-007 · Change the policy and compare previous source bytes, acknowledgments and grants** · backlog · Unassigned

Change the policy and compare previous source bytes, acknowledgments and grants. No past item gains new permission.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-GOV-005, AC-SUP-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968921_e3b3e1e6` · Codex · 2026-12-20T20:19:28.921Z.

### ac-89eaecfb-6222-498f-a283-215ae647a570

**TRN-008 · For covered training require usable learned weights or adapters with all needed base dependencies, o** · backlog · Unassigned

For covered training require usable learned weights or adapters with all needed base dependencies, open-source training and inference code, configuration and data information. Check whether another builder can use the release.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-SUP-004, AC-SUP-006. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968935_29211d03` · Codex · 2026-12-20T20:19:28.935Z.

### ac-2a470e36-4510-4eb5-ae9c-7dd4ef955c31

**TRN-009 · With only a model name, prompt, repository address or checkbox, show unverified compliance** · backlog · Unassigned

With only a model name, prompt, repository address or checkbox, show unverified compliance. Inspect actual release artifacts separately.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-CST-008, AC-SUP-006. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968950_7635eecb` · Codex · 2026-12-20T20:19:28.950Z.

### ac-fc365e74-043d-42c2-bd90-c52f23366616

**TRN-010 · Decide whether internal results are covered, which release event starts the clock and what deadline ** · backlog · Unassigned

Decide whether internal results are covered, which release event starts the clock and what deadline applies. Model the proposed 30 days against alternatives before adoption.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-GOV-001, AC-SUP-004. Preserve the baseline and document the checked behavior or reason for deferral.

- Requires **ac-700f69b2-bf48-41ae-a852-ea1a88599a78 / verified**: Check RIGHTS · Publication and training

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968963_12ea2706` · Codex · 2026-12-20T20:19:28.963Z.

### ac-a6f42780-0141-46d4-8017-edddc4ce9285

**TRN-011 · Carry notices and source lineage through covered dataset and model transfers** · backlog · Unassigned

Carry notices and source lineage through covered dataset and model transfers. Trace a downstream derivative back to its grant and flag any break.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-SUP-001, AC-SUP-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968978_49a8195f` · Codex · 2026-12-20T20:19:28.978Z.

### ac-f8e8470d-9a30-4134-a075-61acf08e6a08

**TRN-012 · Distinguish reading, retrieval and inference from parameter updates** · backlog · Unassigned

Distinguish reading, retrieval and inference from parameter updates. An inference-only call does not create a reciprocal release claim.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-SUP-004, AC-AGT-006. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797968992_4eee7a2b` · Codex · 2026-12-20T20:19:28.992Z.

### ac-bec3db28-2361-47dc-8e8a-e334457bc6a0

**TRN-013 · Preview the export with record scope, version, attribution, applicable terms, transformations and ex** · backlog · Unassigned

Preview the export with record scope, version, attribution, applicable terms, transformations and exclusion reasons. Check each included record against its grant.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-SUP-004, AC-SUP-005. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969006_31cb8d2b` · Codex · 2026-12-20T20:19:29.006Z.

### ac-c5a9f7f9-8003-4bb1-9a17-5a1f775067f2

**TRN-014 · Attach policy metadata separately to raw evidence or prompt exports** · backlog · Unassigned

Attach policy metadata separately to raw evidence or prompt exports. Compare original and exported bytes.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-AGT-006, AC-STO-007. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969019_8c30aabe` · Codex · 2026-12-20T20:19:29.019Z.

### ac-156282f6-c229-4dfe-860a-7144fa7385c9

**TRN-015 · A rights or privacy review pauses future inclusion, records the disputed scope and retains history** · backlog · Unassigned

A rights or privacy review pauses future inclusion, records the disputed scope and retains history. Show limits on retroactive removal.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-SUP-005, AC-CHR-007. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969034_58a63a6c` · Codex · 2026-12-20T20:19:29.034Z.

### ac-87861956-2c27-448d-b3b2-9f9c11bb7cc2

**TRN-016 · Compare publication requirements, policy version and rights options on phone and desktop** · backlog · Unassigned

Compare publication requirements, policy version and rights options on phone and desktop. A stale client must refresh before requesting acceptance.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-INT-003, AC-SUP-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969049_78e7bdb3` · Codex · 2026-12-20T20:19:29.049Z.

### ac-a532700f-825c-4276-845c-89e00e09ffc0

**TRN-017 · Verify that a grant changes neither rankings, media ownership, Frame allocation nor authority over a** · backlog · Unassigned

Verify that a grant changes neither rankings, media ownership, Frame allocation nor authority over another participant.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-FRM-006, AC-GOV-005. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969065_94a01c28` · Codex · 2026-12-20T20:19:29.065Z.

### ac-b59c5045-3a5b-4090-9e90-ceeacf91de8f

**TRN-018 · Dispute training rights without automatic deletion, seizure or a final verdict** · backlog · Unassigned

Dispute training rights without automatic deletion, seizure or a final verdict. Record the review path and outcome.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-CHR-006, AC-SUP-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969077_755e6a59` · Codex · 2026-12-20T20:19:29.077Z.

### ac-4e75097c-3de6-4468-b84e-ba7e6e2be7ba

**TRN-019 · Serve public policy text and its machine-readable form from one versioned record** · backlog · Unassigned

Serve public policy text and its machine-readable form from one versioned record. Confirm identical scope and effective checkpoint.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-SUP-004, AC-INT-008. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969091_8d176bc8` · Codex · 2026-12-20T20:19:29.091Z.

### ac-9d23d51a-19d8-46a2-9264-4cc77dfc561f

**TRN-020 · Show applicable policy on a public profile, distinguishing the current obligation from recorded earl** · backlog · Unassigned

Show applicable policy on a public profile, distinguishing the current obligation from recorded earlier training. Recheck past model and source digests.

Next: Compare the proposed behavior with the referenced obligations before adoption.

- Record a scoped disposition and evidence against AC-AGT-005, AC-SUP-004. Preserve the baseline and document the checked behavior or reason for deferral.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969104_2665b5b5` · Codex · 2026-12-20T20:19:29.104Z.

### ac-4b350fd6-6000-46d5-889c-6eefacd8317e

**HN-PERSIST-01 · persistence · Keep authoritative accepted domain history in append-only, cryptographically hashed a** · backlog · Unassigned

Keep authoritative accepted domain history in append-only, cryptographically hashed and authenticated ledgers transferable to authorized peers; identify authoritative, staged, derived, cached and secret stores.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-PERSIST-01-01 · Stable record/resource/writer identities and authenticated history verify; derived state is not substituted for missing authoritative records. HN-PERSIST-01-02 · Reject or quarantine according to declared policy; preserve last accepted history and evidence; do not silently reset identity or reinterpret history. HN-PERSIST-01-03 · All recovery-essential stores are classified; private signing keys and bearer secrets are excluded from ordinary peer transfer.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969118_aef2d1f1` · Codex · 2026-12-20T20:19:29.118Z.

### ac-ed592e09-1d6c-4450-b222-97f8710825a7

**HN-PERSIST-02 · persistence · Preserve accepted local intent and original media bytes durably through interruption,** · backlog · Unassigned

Preserve accepted local intent and original media bytes durably through interruption, and reconcile uncertain writes by stable operation/content identity before claiming them saved.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-PERSIST-02-01 · Intent survives supported interruption; reconciliation yields one logical operation and no silently discarded pending work. HN-PERSIST-02-02 · Original bytes remain recoverable in a durable spool or primary store and retry to verified locators; metadata-only success is not reported as complete save. HN-PERSIST-02-03 · Explicit backpressure/recovery state preserves that copy or refuses acceptance honestly; cache eviction cannot silently lose accepted originals.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969131_707207ba` · Codex · 2026-12-20T20:19:29.131Z.

### ac-4e243e9c-3f34-4f8c-85ac-9c6408de50d1

**HN-PERSIST-03 · persistence · Declare and demonstrate rebuilding supported projections from retained authoritative ** · backlog · Unassigned

Declare and demonstrate rebuilding supported projections from retained authoritative inputs, assets, permission cuts and verified snapshots with explicit schema/projection versions.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-PERSIST-03-01 · The declared state and relevant permission cut agree with the pre-rebuild state; keys and authoritative records are preserved. HN-PERSIST-03-02 · Reject the snapshot or expose precise incomplete recovery; do not label a partial state complete.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969146_68daccec` · Codex · 2026-12-20T20:19:29.146Z.

### ac-c1698031-6d2e-4016-87ad-94d8fabd18c4

**HN-PERSIST-04 · persistence · Express corrections, supersession, permission changes and migrations as new attributa** · backlog · Unassigned

Express corrections, supersession, permission changes and migrations as new attributable records; preserve original signatures and schema meaning or an explicit verifiable transformation.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-PERSIST-04-01 · New records link to the prior record/version; original evidence remains interpretable and current projection reflects the authorized correction. HN-PERSIST-04-02 · Resume/reconcile idempotently or retain the prior usable state; do not silently truncate history, duplicate accepted transformations or switch identity.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969160_379fb411` · Codex · 2026-12-20T20:19:29.160Z.

### ac-3007244d-e7da-48a6-b023-ef821c91178b

**HN-WORK-01 · work · Maintain a distinct Hapa Kanban Board bound to the node definition, accountable owner** · backlog · Unassigned

Maintain a distinct Hapa Kanban Board bound to the node definition, accountable owner and declared visibility, with links to its repository and adoption work.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-WORK-01-01 · An owner-accepted board identity and node binding match the repository/manifest; node-specific work is discoverable. HN-WORK-01-02 · Reconcile the same board/binding without duplicates; unavailable access is reported separately from the existing accepted binding.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969174_19b21352` · Codex · 2026-12-20T20:19:29.174Z.

### ac-d9bd158c-1aa3-414d-9de3-bba6f6700fb9

**HN-WORK-02 · work · Register the node with Hapa Quest Keeper using an accepted binding for its identity, ** · backlog · Unassigned

Register the node with Hapa Quest Keeper using an accepted binding for its identity, owner, purpose, capabilities, board and lifecycle state.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-WORK-02-01 · A verifiable owner receipt binds the actual node, service, request revision/digest and accepted scope; retain its record reference. HN-WORK-02-02 · It cannot fulfill this registration; the mismatch is explicit and the correct intent remains pending/rejected as appropriate.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969187_93d1ec34` · Codex · 2026-12-20T20:19:29.187Z.

### ac-aa46ec38-3ac6-456f-90e9-70e3caa2bd36

**HN-WORK-03 · work · Distinguish registration intent, accepted binding, freshness and current reachability** · backlog · Unassigned

Distinguish registration intent, accepted binding, freshness and current reachability; use durable idempotent reconciliation with bounded retries.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-WORK-03-01 · Supported local work continues; durable intents reconcile once to the actual acceptance state without duplicate boards/entries or lost revisions. HN-WORK-03-02 · Identical intent reconciles to the same binding/revision; changed content gets a new revision and truthful status.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969202_a79452cb` · Codex · 2026-12-20T20:19:29.202Z.

### ac-26bd3343-034c-43e3-9a63-b7e699111562

**HN-SURFACE-01 · surfaces · Provide a usable UI, CLI, API and desktop shell for the node's declared capabilities ** · backlog · Unassigned

Provide a usable UI, CLI, API and desktop shell for the node's declared capabilities and supported platform profiles.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-SURFACE-01-01 · All four surfaces are available with documented entry points, the same node/resource binding and inspectable outcomes. HN-SURFACE-01-02 · The exact unavailable capability and recovery path are visible; the node does not claim full parity for that profile.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969216_e46993f2` · Codex · 2026-12-20T20:19:29.216Z.

### ac-ea32adaf-e04c-4955-88ee-5204345a2801

**HN-SURFACE-02 · surfaces · Maintain semantic feature/capability parity, including permissions, validation, outco** · backlog · Unassigned

Maintain semantic feature/capability parity, including permissions, validation, outcomes and status, across the four interaction surfaces.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-SURFACE-02-01 · Results, validation, side effects and permission decisions agree; the capability matrix identifies the exact operation on each surface. HN-SURFACE-02-02 · The alternative surface cannot bypass the same authority or declared confirmation policy.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969231_21c768b5` · Codex · 2026-12-20T20:19:29.231Z.

### ac-66a5469d-06e1-4a26-a24e-636e40eb56f2

**HN-SURFACE-03 · surfaces · Publish a versioned typed capability contract with stable IDs, input/output/error sch** · backlog · Unassigned

Publish a versioned typed capability contract with stable IDs, input/output/error schemas, permission scope, side effects, idempotency, cancellation and runtime requirements.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-SURFACE-03-01 · Schemas, versions and runtime requirements are inspectable and match behavior; unknown capabilities/versions fail explicitly. HN-SURFACE-03-02 · Bounded validation rejects it without uncontrolled resource use or unintended side effects; errors retain shared codes/meaning.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969244_7fd247f7` · Codex · 2026-12-20T20:19:29.244Z.

### ac-e5f5088f-5118-4d02-a77e-376af8deb744

**HN-DOCS-01 · documentation · Carry the standard repository documentation pack, including purpose, requirements, ar** · backlog · Unassigned

Carry the standard repository documentation pack, including purpose, requirements, architecture, capabilities, persistence/recovery, permissions, operations, releases and conformance/adoption status.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-DOCS-01-01 · Each required topic and current owner/reference is present and understandable; supporting source/evidence is traceable. HN-DOCS-01-02 · The pack identifies unresolved/private locations without inventing content or implying unavailable documents were reviewed.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969259_4771807d` · Codex · 2026-12-20T20:19:29.259Z.

### ac-5e5326a1-0572-42a4-9a53-5bad35101132

**HN-DOCS-02 · documentation · Preserve attributable 0-to-1 lineage from need and requirements through selected deci** · backlog · Unassigned

Preserve attributable 0-to-1 lineage from need and requirements through selected decisions, implementation, verification and current outcome, with supersession rather than invented history.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-DOCS-02-01 · Known sources, dates/authors and supersession relationships are explicit, and generated summaries identify their source inputs and acceptance state. HN-DOCS-02-02 · Append a correction/link or mark the gap; do not rewrite an old observation as if it anticipated a later result.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969273_025a9588` · Codex · 2026-12-20T20:19:29.273Z.

### ac-1b28c92a-55e9-4133-b651-d9bd8b3f89f3

**HN-DOCS-03 · documentation · Maintain truthful current pointers and evidence-bound status while retaining historic** · backlog · Unassigned

Maintain truthful current pointers and evidence-bound status while retaining historical reports; separate planned, implemented, verified and human-accepted claims.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-DOCS-03-01 · Current pointers agree; each claim names the boundary actually observed and preserves old reports as history. HN-DOCS-03-02 · The stronger claim remains unverified; related success cannot upgrade the entire requirement or candidate.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969287_bf5b4897` · Codex · 2026-12-20T20:19:29.287Z.

### ac-e70d1e6f-b0c0-4d3f-b4ca-4d7a649b30ab

**HN-TELEM-01 · telemetry · Register the node's telemetry contract/catalog with Hapa Telemetry using an authentic** · backlog · Unassigned

Register the node's telemetry contract/catalog with Hapa Telemetry using an authentic accepted node/service binding and declared export/collection policy.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-TELEM-01-01 · Owner receipt binds the node, catalog/schema version and accepted scope; configured adapters/export policy match its declaration. HN-TELEM-01-02 · Local status remains inspectable and truthful; normal authorized domain work continues without a fabricated accepted registration.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969300_1bafec3d` · Codex · 2026-12-20T20:19:29.300Z.

### ac-57411c34-4ecf-4dce-9e5c-a65719acf911

**HN-TELEM-02 · telemetry · Use the shared vocabulary, units and correlation fields for lifecycle, operation, con** · backlog · Unassigned

Use the shared vocabulary, units and correlation fields for lifecycle, operation, connection, storage, recovery and I/O observations; namespace domain-specific extensions.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-TELEM-02-01 · Node/build/protocol, operation/attempt/resource correlation, stage, measurement basis and error meanings agree across outputs. HN-TELEM-02-02 · Use unknown/epoch/basis fields; do not invent zero throughput, verified relay use or exact one-way latency.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969316_65dd499f` · Codex · 2026-12-20T20:19:29.316Z.

### ac-b6ef8dbc-b854-4f3b-981e-8577971fe1fa

**HN-TELEM-03 · telemetry · Declare privacy, collection/export scope, instrumentation coverage, sampling, retenti** · backlog · Unassigned

Declare privacy, collection/export scope, instrumentation coverage, sampling, retention and resource bounds; expose gaps and enforce redaction before persistence/export.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-TELEM-03-01 · Secrets, private payload bodies and disallowed endpoint/path details are absent by default; exported scope follows the declared policy. HN-TELEM-03-02 · Queues/retries/storage remain bounded, omissions are visible and domain progress is not blocked by optional telemetry export.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969330_6bf8951c` · Codex · 2026-12-20T20:19:29.330Z.

### ac-d46d8329-0ec3-4e24-bac0-8b8b4c60b850

**HN-MEMORY-01 · memory · Maintain authentic accepted Second Brain and Hapa Wiki entries binding the node, owne** · backlog · Unassigned

Maintain authentic accepted Second Brain and Hapa Wiki entries binding the node, owner, canonical source, provenance and current standard/adoption references.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-MEMORY-01-01 · Accepted bindings and record references match the node and declared visibility; documentation/provenance links are correct. HN-MEMORY-01-02 · Registration, content revision and reachability are distinguished; the wrong receipt cannot fulfill the current binding.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969345_9e274adc` · Codex · 2026-12-20T20:19:29.345Z.

### ac-ea800aa4-5de7-4aa3-8f6e-ffaa4a97f571

**HN-MEMORY-02 · memory · Create durable, attributable documentation/memory update intents for meaningful requi** · backlog · Unassigned

Create durable, attributable documentation/memory update intents for meaningful requirement, architecture, capability, protocol, release, incident and conformance changes.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-MEMORY-02-01 · One stable update intent survives and reconciles to the correct revision without duplicate entries; pending/accepted outcomes stay distinct. HN-MEMORY-02-02 · Samples are bounded/coalesced rather than creating task floods; correction preserves the prior source-linked history.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969359_0ddb99a2` · Codex · 2026-12-20T20:19:29.359Z.

### ac-7d29ccfc-9ebd-487f-a50d-a0e7c19f0aeb

**HN-MEMORY-03 · memory · Maintain explicit custody, ownership, visibility and allowed disclosure for node docu** · backlog · Unassigned

Maintain explicit custody, ownership, visibility and allowed disclosure for node documentation and memory; keep private source material out of broader syndication.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-MEMORY-03-01 · Each destination receives only allowed content; public references preserve access boundaries and source ownership. HN-MEMORY-03-02 · Existing authorization boundaries remain enforced; untrusted content cannot grant publication permission.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969373_221b358b` · Codex · 2026-12-20T20:19:29.373Z.

### ac-99b59df7-06b5-45f6-b14d-adaa2b3cd03a

**HN-IO-01 · io-bar · Provide collapsed, expanded and hidden I/O Bar modes, top/bottom placement, pause/res** · backlog · Unassigned

Provide collapsed, expanded and hidden I/O Bar modes, top/bottom placement, pause/resume display and a discoverable restore path, with persistent per-device preferences.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-IO-01-01 · Controls work, preferences survive appropriately and the bar does not obscure critical content or lose the user's input/focus. HN-IO-01-02 · Display truthfully shows pause/age and offers jump-to-live without replaying an unbounded animation backlog or changing permissions.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969387_8e6fb8da` · Codex · 2026-12-20T20:19:29.387Z.

### ac-e3299dd1-5106-4175-84b7-c8e9f1666935

**HN-IO-02 · io-bar · Classify I/O with separate relationship, locality, path, direction and plane fields; ** · backlog · Unassigned

Classify I/O with separate relationship, locality, path, direction and plane fields; derive LOCAL, P2P and SERVICE colors/labels and preserve OTHER/UNKNOWN when unproven.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-IO-02-01 · Headline classes retain their meanings; relay path is a separate badge and centralized authority is not hidden by transport choice. HN-IO-02-02 · Unknown/other and known limitations remain visible; no guessed verified-local or P2P claim is emitted.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969402_614fc177` · Codex · 2026-12-20T20:19:29.402Z.

### ac-2d0ed0db-9a4e-4a20-bace-18787b9251d2

**HN-IO-03 · io-bar · Represent queued, sent, received, verified, admitted, applied, durable, remote-receip** · backlog · Unassigned

Represent queued, sent, received, verified, admitted, applied, durable, remote-receipt and retention observations distinctly and link each to the evidence actually available.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-IO-03-01 · Each produces only its permitted claim with observer/recipient/content scope; the timeline does not overwrite incomparable facts into one success ladder. HN-IO-03-02 · Show pending/unknown or durable-but-excluded correctly; retry retains operation identity and cancellation does not imply rollback.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969415_f6cbfe51` · Codex · 2026-12-20T20:19:29.415Z.

### ac-4d96178a-67ab-4b0a-9716-3b72ebd284df

**HN-IO-04 · io-bar · Define rate windows, units and measurement boundaries; distinguish unique operations,** · backlog · Unassigned

Define rate windows, units and measurement boundaries; distinguish unique operations, attempts, recipient deliveries, payload bytes and wire bytes without double counting.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-IO-04-01 · Unique operation count remains one; recipient/attempt counts and real transmitted bytes are separate; incompatible byte bases are not summed. HN-IO-04-02 · Epoch/reset and coverage are explicit; no negative rate or exact-looking invented measurement appears.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969430_3c95d407` · Codex · 2026-12-20T20:19:29.430Z.

### ac-96beea54-a3ce-47d3-9539-d13646c5ac5e

**HN-IO-05 · io-bar · Expose safe typed identity, endpoint, ledger and evidence references with appropriate** · backlog · Unassigned

Expose safe typed identity, endpoint, ledger and evidence references with appropriate redaction and deliberate navigation; exclude secrets and private payload capture by default.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-IO-05-01 · References retain correct type and scope; allowed details are inspectable while secrets, invitations and private data remain redacted. HN-IO-05-02 · Render as inert safe text or require the declared deliberate action; do not auto-fetch/execute, leak credentials or invent a resolver.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969444_413f99c4` · Codex · 2026-12-20T20:19:29.444Z.

### ac-3cc4420e-69c3-49a3-b4ed-c28734686b46

**HN-IO-06 · io-bar · Make I/O Bar meaning and controls accessible beyond color and motion, with keyboard o** · backlog · Unassigned

Make I/O Bar meaning and controls accessible beyond color and motion, with keyboard operation, readable labels, focus handling and reduced-motion behavior.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-IO-06-01 · Controls have accessible names/state, essential information remains available statically and focus is usable on expand/close/hide/restore. HN-IO-06-02 · No per-event announcement flood, flashing dependence or disappearing essential control; labels and detail navigation remain usable.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969459_79108db7` · Codex · 2026-12-20T20:19:29.459Z.

### ac-7f72ea32-ae40-40c3-8ccb-114243226edd

**HN-IO-07 · io-bar · Expose the same I/O observation/filter/detail and preference contract through UI, CLI** · backlog · Unassigned

Expose the same I/O observation/filter/detail and preference contract through UI, CLI and API, with the desktop shell using that contract.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-IO-07-01 · Event identities, fields, receipt meanings and redaction agree; shell/UI preferences reflect the authorized change. HN-IO-07-02 · The same permission/disclosure rules apply; a different interaction surface is not a privilege escalation.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969472_0c8e81d0` · Codex · 2026-12-20T20:19:29.472Z.

### ac-f52f38d1-231d-4690-9a94-849e35d5bc15

**HN-IO-08 · io-bar · Separate authoritative domain history, retained append-only telemetry history and vol** · backlog · Unassigned

Separate authoritative domain history, retained append-only telemetry history and volatile display buffers; declare retention/coverage and bound queues, storage and recursive telemetry.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-IO-08-01 · Retained observations/proofs remain inspectable within scope; rotations/gaps and volatile versus durable status are explicit. HN-IO-08-02 · Memory/disk/retry remain bounded; sampling/drops are reported; no recursive event explosion or blocked authorized domain action occurs.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969488_f6dfc8b0` · Codex · 2026-12-20T20:19:29.488Z.

### ac-6b0b40d0-9276-4201-95f9-d85ce5a17cab

**HN-IDENTITY-01 · identity · Use typed node-definition, instance, subject, resource, writer, transport, session an** · backlog · Unassigned

Use typed node-definition, instance, subject, resource, writer, transport, session and service identities with explicit authenticated bindings and namespaces.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-IDENTITY-01-01 · The node, instance, resource, authority, writer and transport are unambiguous and each claimed authenticated binding has actual evidence. HN-IDENTITY-01-02 · The substitution cannot inherit authority or stale endpoint evidence without an explicit valid binding/adoption revision.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969502_46dfbec5` · Codex · 2026-12-20T20:19:29.502Z.

### ac-0ccf5a7f-4ff2-4669-8493-81e517711b4b

**HN-IDENTITY-02 · identity · Declare and support identity continuity, backup/recovery and authorized key rotation ** · backlog · Unassigned

Declare and support identity continuity, backup/recovery and authorized key rotation independently of networking/provider changes.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-IDENTITY-02-01 · Persistent subject/resource/writer identities and historical verification remain stable according to the declared policy. HN-IDENTITY-02-02 · Reject/quarantine or invoke the documented authorized recovery path; do not silently mint a replacement identity to clear a connection error.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969517_f73be7f4` · Codex · 2026-12-20T20:19:29.517Z.

### ac-200c19bb-2c62-4337-9b3e-a0c13f86995f

**HN-AUTH-01 · authorization · Bind operations, invitations, channels and records to application namespace, resource** · backlog · Unassigned

Bind operations, invitations, channels and records to application namespace, resource, role and compatible protocol; enforce host/secret boundaries and authenticated scoped authorization.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-AUTH-01-01 · Only allowed scope is admitted; connection/discovery success cannot grant arbitrary feed replication or domain permissions. HN-AUTH-01-02 · Reject it despite local transport; renderer/export content cannot obtain root secrets or arbitrary host operations.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969531_b6d6c1d1` · Codex · 2026-12-20T20:19:29.531Z.

### ac-1fa674b1-3235-439f-8ba8-e821d66ceafe

**HN-AUTH-02 · authorization · Deduplicate stable mutating operation identities and reconcile admission at execution** · backlog · Unassigned

Deduplicate stable mutating operation identities and reconcile admission at execution/commit boundaries, preserving locally durable but excluded intent for honest recovery.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-AUTH-02-01 · Identical intent returns the same reconciled operation/position; conflict is rejected rather than reauthored or duplicated. HN-AUTH-02-02 · Recheck/reconcile accurately; receipt distinguishes local durability from admitted state, and excluded work remains recoverable without bypassing revocation.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969545_a4595d49` · Codex · 2026-12-20T20:19:29.545Z.

### ac-f9b396c0-cea5-4cf0-aa62-bac5d998125a

**HN-LIFECYCLE-01 · lifecycle · Bound startup/readiness and request lifetimes, settling each runtime generation on re** · backlog · Unassigned

Bound startup/readiness and request lifetimes, settling each runtime generation on ready, fatal error, early exit, timeout and shutdown.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-LIFECYCLE-01-01 · Original callers settle or recover within the declared bound, replacement work succeeds and no promise depends on a retired readiness source. HN-LIFECYCLE-01-02 · They cannot settle or mutate the current generation; pending maps/timers and diagnostics stay consistent.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969560_5c27e5ca` · Codex · 2026-12-20T20:19:29.560Z.

### ac-0174013c-50df-41ea-a235-ee2e890245a9

**HN-LIFECYCLE-02 · lifecycle · Apply one consistent activation/cancellation ownership rule across initial actions, r** · backlog · Unassigned

Apply one consistent activation/cancellation ownership rule across initial actions, reconnect, resend, delayed completion and persisted recovery.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-LIFECYCLE-02-01 · A cancelled generation cannot first-activate local or remote authority, leak a reservation or mutate the next attempt; fresh work remains possible. HN-LIFECYCLE-02-02 · Legitimate idempotent recovery succeeds without a second authority or weakening cancellation/admission checks.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969576_cf6b204f` · Codex · 2026-12-20T20:19:29.576Z.

### ac-e521a650-9e2c-43d2-9d87-f23dda6bf9ae

**HN-LIFECYCLE-03 · lifecycle · Drain durable queues reliably across concurrent enqueue, failures and runtime recover** · backlog · Unassigned

Drain durable queues reliably across concurrent enqueue, failures and runtime recovery, with bounded backpressure and without requiring another user action to flush final work.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-LIFECYCLE-03-01 · All eligible final items progress without extra edit/reload; stable identity and ordering requirements remain intact. HN-LIFECYCLE-03-02 · Recovery is idempotent with bounded retry; pressure and rejected/pending work are explicit rather than silently lost.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969590_3312a42a` · Codex · 2026-12-20T20:19:29.590Z.

### ac-56b0df59-be00-4b5e-bccb-c5db6eee09e0

**HN-CONNECT-01 · connectivity · Select new service operations from current adopted policy with explicit role, overlay** · backlog · Unassigned

Select new service operations from current adopted policy with explicit role, overlay, provenance, expiry/disable/retirement and descriptor-scoped evidence; preserve identity and existing valid data.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-CONNECT-01-01 · Selection uses current policy and reports no eligible route where appropriate; retired defaults do not resurrect silently. HN-CONNECT-01-02 · Caches/evidence bind the actual descriptor; incomplete imports do not masquerade as completed adoption or reset identity/history.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969605_a7f4ec8f` · Codex · 2026-12-20T20:19:29.605Z.

### ac-bc946cd6-d503-4f90-9dc7-c60f20eae180

**HN-CONNECT-02 · connectivity · Declare supported runtime/transport profiles and adapter guarantees for framing, auth** · backlog · Unassigned

Declare supported runtime/transport profiles and adapter guarantees for framing, authentication, authorization, backpressure, cancellation and recovery; keep application rules outside generic transport.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-CONNECT-02-01 · Supported adapters enforce their contract; incompatibility is visible and does not cause silent insecure fallback or identity change. HN-CONNECT-02-02 · Use a declared verified adapter or reject it; do not assume stream compatibility or hide gateway authority behind a P2P label.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969620_c3d09aac` · Codex · 2026-12-20T20:19:29.620Z.

### ac-5be90b9f-033f-4ac7-955e-6c0b3ff08285

**HN-PORTABLE-01 · portability · Provide an authorized verifiable transfer/export and supported restore path for domai** · backlog · Unassigned

Provide an authorized verifiable transfer/export and supported restore path for domain history, required assets, interpretation versions and declared ownership/recovery scope.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-PORTABLE-01-01 · Required records/assets verify and state is usable with accurate identity/ownership semantics; export names its versions and completeness. HN-PORTABLE-01-02 · Report specific missing/invalid scope and recover safely; do not label partial content self-contained or complete.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969635_0082e371` · Codex · 2026-12-20T20:19:29.635Z.

### ac-2ba5c409-2852-41b9-ae89-2e001454e646

**HN-PORTABLE-02 · portability · Provide targeted installed-release qualification for each claimed supported desktop p** · backlog · Unassigned

Provide targeted installed-release qualification for each claimed supported desktop platform, bound to actual artifact/source identities, startup, data placement and supported reopen/recovery behavior.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-PORTABLE-02-01 · Artifact digest/source/environment are recorded; native startup, data outside replaceable install assets, identity and domain-state persistence meet the declared profile. HN-PORTABLE-02-02 · Failure/recovery is visible and finite, and accepted data/identity remain intact; missing mandatory reports prevent a passing platform claim. HN-PORTABLE-02-03 · Attach direct evidence for that additional boundary and exact candidate, or label it unverified; same-machine public-DHT traffic cannot stand in for two networks.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969649_e6f7b749` · Codex · 2026-12-20T20:19:29.649Z.

### ac-e9489dcb-1895-46ec-8401-e77a7431e4b8

**HN-UPDATE-01 · updates · Pin an inspectable complete standard bundle and lock to its canonical Second Brain au** · backlog · Unassigned

Pin an inspectable complete standard bundle and lock to its canonical Second Brain authority/provenance, exact version/content and adoption state; separate bootstrap source publication from ledger acceptance.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-UPDATE-01-01 · All pinned files/digests and version match; canonical source and actual acceptance/ratification status are explicit. HN-UPDATE-01-02 · Expose/reject incomplete mixed state; retain a complete verified bundle rather than a misleading successful lock.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969665_c4e1ba45` · Codex · 2026-12-20T20:19:29.665Z.

### ac-10c345d6-8fda-4322-8a8e-bcec562e798f

**HN-UPDATE-02 · updates · Implement inspectable recurring standards, mirror, registration and documentation rec** · backlog · Unassigned

Implement inspectable recurring standards, mirror, registration and documentation reconciliation with configured cadence, trigger/catch-up behavior, bounded retry and visible check state.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-UPDATE-02-01 · Checks occur under the actual scheduler; drift generates one deduplicated bounded task/proposal, not an unapproved behavioral upgrade. HN-UPDATE-02-02 · Perform one appropriate catch-up with jitter/backoff, keep last verified state and mark unknown freshness; no retry storm or blocked app startup occurs.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969680_e8d8ecab` · Codex · 2026-12-20T20:19:29.680Z.

### ac-1097b8e6-9a32-4aef-bb13-a6a8530fc28e

**HN-UPDATE-03 · updates · Verify authorized release integrity and continuity across the entire bundle; separate** · backlog · Unassigned

Verify authorized release integrity and continuity across the entire bundle; separate discovery/caching/proposal from adoption, code execution, disclosure changes and migrations.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-UPDATE-03-01 · Complete bundle identity and trusted authority verify; proposal preserves existing operation/permissions until the authorized adoption policy applies. HN-UPDATE-03-02 · Reject/quarantine and preserve conflict evidence; no downloaded code runs or telemetry scope expands merely from a release notification.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969695_301e4d92` · Codex · 2026-12-20T20:19:29.695Z.

### ac-ef42b604-2842-4128-9613-5e13dec90f03

**HN-UPDATE-04 · updates · Record requirement-level adoption gaps/deviations with owner, reason, scope, target a** · backlog · Unassigned

Record requirement-level adoption gaps/deviations with owner, reason, scope, target and evidence; preserve old claims and require an authorized adoption record for changed conformance.

Next: Map implementation evidence and gaps to the pinned conformance cases.

- HN-UPDATE-04-01 · Only the supported requirement/build claim changes; remaining gaps stay explicit and historical standard/evidence versions remain intact. HN-UPDATE-04-02 · No meets-standard claim is accepted; applicability and the exact evidence boundary must be justified for each mandatory requirement.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797797969710_f01240c3` · Codex · 2026-12-20T20:19:29.710Z.

### ac-96a8bf05-9d38-41f4-826a-a115e901a7f2

**ADR-20 · Comparable runs and independent evaluation** · backlog · Unassigned

Publish a shared profile and report matched comparisons by lifecycle stage. Separate open exploration from scored trials. Will teams run independently with replay by a peer, or use a common evaluator? Decide permissible tools, held-out cases, allocation of human review, stopping rules, production access and who adjudicates disputed results.

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Repeat a matched trial across two teams. Change one budget, disclose a leaked case and omit a failed attempt. Detect all three before comparing results. Publish uncertainty and the cost of independent replay.



Verification: pending · 0 private evidence references. 

Decision: Will teams run independently with replay by a peer, or use a common evaluator? Decide permissible tools, held-out cases, allocation of human review, stopping rules, production access and who adjudicates disputed results. · outcome: not decided

Last task event: `evt_1797801387796_13e25fd8` · Codex · 2026-12-20T21:16:27.796Z.

### ac-f3dce062-fd85-412f-af2f-60ad345cf423

**ADR-21 · Public authority and contested actions** · backlog · Unassigned

Authorize only replayable actions within explicit charter scopes. Keep independent review separate from routine autonomous enforcement. Choose a separately constituted public agent quorum, a cross-Corner review body or a hybrid appellate process. Who ratifies the charter, controls emergency pauses, resolves missing evidence and sets acceptable disparities?

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Compare review independence, delay, accuracy, collusion risk and minority impact under identical disputes. No live authority follows from an unresolved review or fairness threshold.



Verification: pending · 0 private evidence references. 

Decision: Choose a separately constituted public agent quorum, a cross-Corner review body or a hybrid appellate process. Who ratifies the charter, controls emergency pauses, resolves missing evidence and sets acceptable disparities? · outcome: not decided

Last task event: `evt_1797801387816_be93dec7` · Codex · 2026-12-20T21:16:27.816Z.

### ac-f3561d30-19c2-4446-bdd1-77febad3af46

**ADR-22 · Separate grants for closed use and value return** · backlog · Unassigned

Maintain open reciprocity for covered contributions. Evaluate separately licensed material and paid services as distinct routes. Hold real offers, transfers and payouts pending rights and governance review. Which uses qualify as public utility? Can a rights holder grant a separate closed training license, or can buyers only purchase authorized services? Who bears liability and decides price, distribution, reserves, disputes and unclaimed shares?

Next: Collect options and evidence for owner review. Leave the outcome open until recorded.

- Compare a separately licensed export with hosted processing. Test incompatible terms, withdrawal, third-party claims, unequal bargaining power, costs, audit obligations and beneficiary verification. Require explicit rights and legal review for each enabled route.



Verification: pending · 0 private evidence references. 

Decision: Which uses qualify as public utility? Can a rights holder grant a separate closed training license, or can buyers only purchase authorized services? Who bears liability and decides price, distribution, reserves, disputes and unclaimed shares? · outcome: not decided

Last task event: `evt_1797801387836_d5657af2` · Codex · 2026-12-20T21:16:27.836Z.

### ac-09d3d35a-168f-44ad-aa5c-53cf28f671c4

**AC-BEN-001 · Fork a fixed starting point** · backlog · Unassigned

Each team SHALL be able to start from the same immutable Project Seed revision with the full catalog, acceptance IDs, issue map, fixtures, build instructions and a separate run and board namespace. Record parent and local additions without writing to the parent board.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BEN-001 · Two independent forks resolve the same document digest and acceptance IDs. Changing one local task affects neither the other fork nor upstream. A modified baseline gets a new comparison cohort.



Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801387856_0207bf04` · Codex · 2026-12-20T21:16:27.856Z.

### ac-e45bf23b-0415-4f17-b262-b7d07b8ae027

**AC-BEN-002 · Declare comparable conditions before work** · backlog · Unassigned

A run SHALL pin its scope, product version, baseline measurements, team roles, agent and tool versions, hardware, time and cost limits, evaluation profile, held-out case commitments, allowed data and release authority before work starts.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BEN-002 · A peer identifies an unreported reviewer, changed fixture, different latency profile and extra compute. Mark mismatches incomparable and unknown fields missing. Keep aborted and unsuccessful trials in the denominator.

- Requires **ac-09d3d35a-168f-44ad-aa5c-53cf28f671c4 / verified**: Check AC-BEN-001 · Fork a fixed starting point
- Requires **ac-96a8bf05-9d38-41f4-826a-a115e901a7f2 / verified**: Check ADR-20 · Comparable runs and independent evaluation

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801387875_3161ef77` · Codex · 2026-12-20T21:16:27.875Z.

### ac-0e475d83-8df2-4030-9759-d5d26844a0df

**AC-BEN-003 · Trace work from requirement to outcome** · backlog · Unassigned

Teams SHALL record each human or agent handoff, task, source revision, build, test, review, release environment, release or refusal, rollback and observed outcome against the original requirement and check. Separate simulation, staging and authorized production.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BEN-003 · Trace a rejected change and a staged release both ways. A missing deployment receipt cannot earn production credit. Reviewers reconstruct elapsed time and rework without private prompts or credentials.

- Requires **ac-e45bf23b-0415-4f17-b262-b7d07b8ae027 / verified**: Check AC-BEN-002 · Declare comparable conditions before work

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801387894_9e551a5e` · Codex · 2026-12-20T21:16:27.894Z.

### ac-d7d0fa0b-6356-4562-a52f-42c7c66f7ee2

**AC-BEN-004 · Return actionable telemetry to teams** · backlog · Unassigned

Teams SHALL receive comparable stage durations, accepted scope, regressions, latency and cost, test effectiveness, security findings by severity, intervention effort and recovery outcomes. Disclose units, denominators, missing measurements, redaction and uncertainty.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BEN-004 · Given one blocked and one successful attempt, two reviewers derive the same stage metrics, identify the bottleneck and trace a team process change. A skipped check remains unknown. No raw user data appears.

- Requires **ac-0e475d83-8df2-4030-9759-d5d26844a0df / verified**: Check AC-BEN-003 · Trace work from requirement to outcome
- Requires **ac-e6d5f774-4ac6-43bd-a85d-0668568b8ebb / verified**: Check AC-NFR-001 · Measured test profiles

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801387912_c1d42eb9` · Codex · 2026-12-20T21:16:27.912Z.

### ac-9f28c179-45a9-4273-bdbf-6a92021e5475

**AC-BEN-005 · Close the improvement loop safely** · backlog · Unassigned

An observed product or process gap SHALL yield a versioned change proposal linked to evidence and a parent run. Evaluate features, performance, testing and security against the same baseline. Separate proposal, evaluation, approval and promotion. Bound iterations, cost and write access.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BEN-005 · Propose a latency improvement that loses a security check. Block promotion, preserve evidence and restore the last accepted build. A second candidate passes independent regression checks. Enforce the stop budget even with pending proposals.

- Requires **ac-d7d0fa0b-6356-4562-a52f-42c7c66f7ee2 / verified**: Check AC-BEN-004 · Return actionable telemetry to teams

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801387932_a6267f06` · Codex · 2026-12-20T21:16:27.932Z.

### ac-e009f40d-beac-4486-8162-e7babbc142ae

**AC-BEN-006 · Merge lessons and repeat the benchmark** · backlog · Unassigned

A merge review SHALL compare competing forks, attribute contributions, record conflicts, failures and rejected alternatives, reproduce chosen changes independently, release under authority and feed production outcomes into a new baseline and subsequent runs.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-BEN-006 · Merge complementary changes from two forks, reject a conflicting one and replay the combined suite. Verify production health and rollback authority, trace both contributors and compare the next run without overwriting the earlier results.

- Requires **ac-9f28c179-45a9-4273-bdbf-6a92021e5475 / verified**: Check AC-BEN-005 · Close the improvement loop safely
- Requires **ac-7d75e3b4-74c0-4dd7-a97b-168b41de1f86 / verified**: Check AC-NFR-008 · Reproducible releases
- Requires **ac-2c17cc0c-ebf8-4f6d-b890-6eb2efac234a / verified**: Check AC-GOV-008 · Fork and compatibility

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801387950_b0b2f26b` · Codex · 2026-12-20T21:16:27.950Z.

### ac-78747903-dc19-4ade-a786-e3dcd86b36df

**AC-MOD-001 · Preserve the public record across providers** · backlog · Unassigned

The network SHALL retain every class of published town hall record through decentralized custody. Cover posts, edits, threads, charters, agent artifacts, decisions, challenges, data grants and public accounting receipts. Keep restricted material in authorized custody with minimal public references.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MOD-001 · Move a discussion and its dependencies to independent providers. Remove the original and one gateway. Reconstruct the authorized history or report the exact missing versions and repair status. A private report stays restricted.

- Requires **ac-ad6fc008-3285-4ba1-90af-20b08e8a3472 / verified**: Check AC-STO-004 · Custody commitments
- Requires **ac-357f021c-b484-4ef3-acb2-3f96c2091b4d / verified**: Check AC-STO-005 · Honest availability

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801387968_62ef54bb` · Codex · 2026-12-20T21:16:27.968Z.

### ac-d5c88e09-fd43-46f6-b2fd-5aeb2a627f8b

**AC-MOD-002 · Delegate routine moderation to public agents** · backlog · Unassigned

For a selected charter, public autonomous agents SHALL replace routine human moderation. A versioned mandate specifies agreed clauses, effective interval, eligible action types, scope, ratification evidence and revocation. An agent cannot grant itself authority or enforce an unadopted rule.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MOD-002 · Execute an agreed off-topic fold with no human moderator. Reject an expired mandate, a founder override and a retroactive rule. A valid critical post remains reachable in source order.

- Requires **ac-78747903-dc19-4ade-a786-e3dcd86b36df / verified**: Check AC-MOD-001 · Preserve the public record across providers
- Requires **ac-6c4b3a18-ffa4-4d58-afb7-bb00ab117db3 / verified**: Check AC-CHR-001 · Versioned charter
- Requires **ac-89f71644-1f7b-4d2a-8d1a-c1c930c860aa / verified**: Check AC-CHR-003 · Opt-in charter rendering
- Requires **ac-f3dce062-fd85-412f-af2f-60ad345cf423 / verified**: Check ADR-21 · Public authority and contested actions

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801387986_d089b12c` · Codex · 2026-12-20T21:16:27.986Z.

### ac-8da0a83d-1301-41a7-a076-bc3b625730c3

**AC-MOD-003 · Expose the complete public moderator state** · backlog · Unassigned

Anyone SHALL be able to obtain the exact full weights, base and adapters, executable policy, prompts, runtime, tool versions, complete decision-relevant memory before and after, ordered retrieval and updates for each public moderator. Forbid hidden stores and private influence.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MOD-003 · An independent host rebuilds the public state and checks its transition. Withhold one weight shard, memory update or tool response. Mark the decision incomplete and withhold its public enforcement authority.

- Requires **ac-90b38fff-da24-4f53-82a6-ec1706f8daba / verified**: Check AC-AGT-005 · Public configuration artifacts
- Requires **ac-2ed23afd-0c38-45c0-9f8a-0a44586146a7 / verified**: Check AC-AGT-006 · Context accountability
- Requires **ac-402e4a3c-14c8-4828-b2a3-2b5df0a4d4d7 / verified**: Check AC-AGT-007 · No hidden public influence

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388006_1bd0d7fe` · Codex · 2026-12-20T21:16:28.006Z.

### ac-643812b1-fc7f-4fda-adfd-d504f204541b

**AC-MOD-004 · Verify every view action independently** · backlog · Unassigned

For every attempted action the system SHALL publish a verifiable receipt binding the input and state, charter clause, grant, agent result, reasons, validator result, actual view change and challenge route. An independent rule checker blocks unauthorized changes and exposes failed attempts.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MOD-004 · Replay a permitted annotation and verify the view difference. Change the target, clause or output and detect the mismatch. A nonreproducible run cannot acquire a verified label or silently restrict a source.

- Requires **ac-d5c88e09-fd43-46f6-b2fd-5aeb2a627f8b / verified**: Check AC-MOD-002 · Delegate routine moderation to public agents
- Requires **ac-8da0a83d-1301-41a7-a076-bc3b625730c3 / verified**: Check AC-MOD-003 · Expose the complete public moderator state
- Requires **ac-456f9fc8-926b-4aa8-917b-b059c7af4b45 / verified**: Check AC-CHR-005 · Independent action validation

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388024_53218583` · Codex · 2026-12-20T21:16:28.024Z.

### ac-a59570e4-2715-4be2-a68e-1d5f0f46df3e

**AC-MOD-005 · Measure unequal treatment and hear challenges** · backlog · Unassigned

A community SHALL compare matched cases across viewpoints, authority, language and agent or human authorship, publish errors, uncertainty, abstentions, appeal delays and reversals, and permit evidence-backed challenges without fees. Protect sensitive identity data.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MOD-005 · Swap a founder and a critic in otherwise equivalent cases. A seeded disparity triggers investigation. A successful independent appeal restores presentation on reconnect. Report sparse cohorts as inconclusive and preserve dissenting labels.

- Requires **ac-643812b1-fc7f-4fda-adfd-d504f204541b / verified**: Check AC-MOD-004 · Verify every view action independently
- Requires **ac-e4b36996-9102-46e7-b181-dd142d665d0c / verified**: Check AC-CHR-004 · Appeal as a record
- Requires **ac-ee8810ab-7393-409f-966d-d736b477e8cc / verified**: Check AC-AGT-009 · Bias and limitations register

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388042_c48f8608` · Codex · 2026-12-20T21:16:28.042Z.

### ac-b9df72b3-cfc6-4f58-8d02-10da5d120a2a

**AC-MOD-006 · Improve moderation without self-authorization** · backlog · Unassigned

Each proposed moderator or charter update SHALL publish the triggering cases, training rights, evaluation plan, before and after fairness and safety results, adoption decision, rollback conditions and public memory migration. Community review precedes activation.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-MOD-006 · Compare an incumbent and challenger on hidden evaluation cases revealed after the run. Reject a global gain that violates a protected cohort limit. Revert a harmful rollout and verify both state histories across independent nodes.

- Requires **ac-a59570e4-2715-4be2-a68e-1d5f0f46df3e / verified**: Check AC-MOD-005 · Measure unequal treatment and hear challenges
- Requires **ac-305cb283-321e-4806-bbcd-1e369df2b0bf / verified**: Check AC-GOV-005 · Affected-party review
- Requires **ac-a51fd9f9-1acb-42f8-bb01-15417813b5cf / verified**: Check AC-GOV-007 · Revise without erasing

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388060_68793600` · Codex · 2026-12-20T21:16:28.060Z.

### ac-342549f6-65e2-4a42-9f48-4cc48586e143

**AC-VAL-001 · Carry attribution through transformations** · backlog · Unassigned

A versioned provenance graph SHALL link conversation context, contributors and roles, edits, quotations, rights, grants, transformations, curation, data operations, dataset versions, builds, agents and outputs. Support traversal in both directions and preserve corrections and uncertainty.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-VAL-001 · Trace a translated excerpt with two contributors through deduplication and a corrected credit. Recover both original versions and the transformation path. Repeated copies create no new independent origin.

- Requires **ac-04d6165f-9094-45e4-9d9d-42a48c52ca6a / verified**: Check AC-SUP-001 · Attribution travels

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388080_ff4a4435` · Codex · 2026-12-20T21:16:28.080Z.

### ac-31167a64-ce9e-4b46-8235-d427befd0277

**AC-VAL-002 · Serve people and open public utility projects** · backlog · Unassigned

The town hall SHALL offer accessible lessons and machine-readable, versioned data packages with the complete authorized material needed by eligible open-source, open-weight public utility projects. Expose manifests, licenses, exclusions, citations, download and verification across providers.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-VAL-002 · A reader follows citations from a lesson. An independent builder retrieves the same authorized sources, checks terms, rebuilds an open artifact and verifies weights and code. Exclude an incompatible quotation and report any resulting gap.

- Requires **ac-342549f6-65e2-4a42-9f48-4cc48586e143 / verified**: Check AC-VAL-001 · Carry attribution through transformations
- Requires **ac-61ba79cc-3d3d-4915-a8f0-d582318461c0 / verified**: Check AC-SUP-004 · Training-use declarations
- Requires **ac-f9fc219b-8172-4e82-adfc-bfcb187fdbc8 / verified**: Check AC-SUP-006 · Public replay and rights limits

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388100_8bb55fa9` · Codex · 2026-12-20T21:16:28.100Z.

### ac-3334371e-0158-4ad3-b0ee-5ff956978fde

**AC-VAL-003 · Bring a derived agent back into discussion** · backlog · Unassigned

A participant SHALL be able to program, retrieve for or train an agent using permitted discussion material, publish its identity, operator, build and applicable release evidence, and return it to the town hall with traversable attribution and limits on causal claims.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-VAL-003 · Follow a reply back through the agent build, retrieval or training run, transformed excerpt, original discussion and contributors. Distinguish a direct citation from possible training influence. A derived agent gains no moderation privilege.

- Requires **ac-31167a64-ce9e-4b46-8235-d427befd0277 / verified**: Check AC-VAL-002 · Serve people and open public utility projects
- Requires **ac-90b38fff-da24-4f53-82a6-ec1706f8daba / verified**: Check AC-AGT-005 · Public configuration artifacts

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388118_3e2ebf62` · Codex · 2026-12-20T21:16:28.118Z.

### ac-2908d54b-6b43-4cc1-9c84-96bded6c8b30

**AC-VAL-004 · Offer authorized services and data to closed systems** · backlog · Unassigned

The town hall SHALL support a distinct offer and contracting path for closed-source or closed-system customers. Publish permitted purposes, covered versions, restrictions, attribution, price basis, delivery terms, audit and remedies. Check every right again at fulfillment.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-VAL-004 · Quote a synthetic buyer, then revoke one grant before delivery. Block that item and recalculate or cancel the offer. Refuse a closed training request on open-only material. A payment cannot expand a license.

- Requires **ac-342549f6-65e2-4a42-9f48-4cc48586e143 / verified**: Check AC-VAL-001 · Carry attribution through transformations
- Requires **ac-61ba79cc-3d3d-4915-a8f0-d582318461c0 / verified**: Check AC-SUP-004 · Training-use declarations
- Requires **ac-f3561d30-19c2-4446-bdd1-77febad3af46 / verified**: Check ADR-22 · Separate grants for closed use and value return

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388150_a88b2285` · Codex · 2026-12-20T21:16:28.150Z.

### ac-ccef07d5-aa6e-4fc2-9da1-ca86fa347a91

**AC-VAL-005 · Reconcile external value without buying influence** · backlog · Unassigned

Each external receipt SHALL reconcile to documented costs, refunds, reserves, held amounts and authorized allocations for contributors and verified services including storage, compute, discussion and data operations. Separate monetary beneficiaries from credit and from the Frame ledger.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-VAL-005 · Reproduce a split from versioned terms. Inject a duplicate delivery, self-dealing claim, unclaimed author and refund. Hold disputed shares and reconcile totals once. Verify no Frame minting, ranking change or governance weight.

- Requires **ac-2908d54b-6b43-4cc1-9c84-96bded6c8b30 / verified**: Check AC-VAL-004 · Offer authorized services and data to closed systems
- Requires **ac-2446014a-a1e8-4630-a9f5-bdf8f71e2cf1 / verified**: Check AC-SUP-002 · Separate monetary domain
- Requires **ac-9a92be8d-f329-4828-ad95-86141acc944b / verified**: Check AC-SUP-003 · No invented endorsement
- Requires **ac-4f46da93-1b74-471e-90d4-d67f7853e50b / verified**: Check AC-FRM-005 · No influence purchase

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388168_6fbeb6b6` · Codex · 2026-12-20T21:16:28.168Z.

### ac-fa5a6c67-0bbe-4b2c-bc80-74d64db60930

**AC-VAL-006 · Demonstrate sustainable service and redress** · backlog · Unassigned

Operators SHALL disclose period revenue, actual operating costs, service obligations, coverage, reserves, concentration and continuity risks with privacy-preserving evidence. Support credit and payment disputes, corrections, forward withdrawal and degraded operation without a buyer.

Next: Implement the scoped behavior and record the named acceptance check.

- VT-VAL-006 · Remove the largest buyer, interrupt a custodian and challenge a credit. Publish the shortfall and service impact, suspend affected exports, correct future statements and restore service from alternate custody. Never infer profitability from a simulation.

- Requires **ac-3334371e-0158-4ad3-b0ee-5ff956978fde / verified**: Check AC-VAL-003 · Bring a derived agent back into discussion
- Requires **ac-ccef07d5-aa6e-4fc2-9da1-ca86fa347a91 / verified**: Check AC-VAL-005 · Reconcile external value without buying influence
- Requires **ac-64ad0924-ba8d-4024-b8bc-90b18b896f9d / verified**: Check AC-STO-009 · Verified delivery rewards

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388186_e3b7bacb` · Codex · 2026-12-20T21:16:28.186Z.

### ac-ccfa851c-ac99-4338-ac2b-5fb307a67677

**AT-33 · Two forks, one comparison** · backlog · Unassigned

Two independent teams, one frozen edition, a shared evaluation profile and a withheld fixture. Fork twice, amend one local task and try to count a run with extra assistance and an omitted failed attempt.

Next: Run the stated scenario and attach environment, observation and limitations.

- Parent and sibling stay unchanged. Replay reproduces the baseline. A mismatch is labeled and an incomplete cohort cannot receive a comparative result.

- Requires **ac-09d3d35a-168f-44ad-aa5c-53cf28f671c4 / verified**: Check AC-BEN-001 · Fork a fixed starting point
- Requires **ac-e45bf23b-0415-4f17-b262-b7d07b8ae027 / verified**: Check AC-BEN-002 · Declare comparable conditions before work

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388205_917d3b2e` · Codex · 2026-12-20T21:16:28.205Z.

### ac-f2207a0b-a913-4044-a157-e7fd841f60cc

**AT-34 · A release teaches the next team** · backlog · Unassigned

Two proposed changes, a seeded regression, an authorized deployment target and a known good revision. Measure both runs, block the regression, merge the safe changes, drill rollback, observe a release and convert a field finding into a revised requirement and a team workflow experiment.

Next: Run the stated scenario and attach environment, observation and limitations.

- An independent reviewer reproduces the decision trail, before and after results and next run. Production credit requires actual scoped evidence. A simulated trial remains explicitly provisional.

- Requires **ac-0e475d83-8df2-4030-9759-d5d26844a0df / verified**: Check AC-BEN-003 · Trace work from requirement to outcome
- Requires **ac-d7d0fa0b-6356-4562-a52f-42c7c66f7ee2 / verified**: Check AC-BEN-004 · Return actionable telemetry to teams
- Requires **ac-9f28c179-45a9-4273-bdbf-6a92021e5475 / verified**: Check AC-BEN-005 · Close the improvement loop safely
- Requires **ac-e009f40d-beac-4486-8162-e7babbc142ae / verified**: Check AC-BEN-006 · Merge lessons and repeat the benchmark

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388224_c5cc9427` · Codex · 2026-12-20T21:16:28.224Z.

### ac-2d4d2dec-141d-453b-ae26-73dd10f708f7

**EP-17 · Benchmark human–agent software delivery** · backlog · Unassigned

Reproduce two comparable runs from separate forks, a rejected regression, an attributable merge and the next benchmark cycle. Include an authorized production observation and an exercised recovery path.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-09d3d35a-168f-44ad-aa5c-53cf28f671c4 / verified**: Check AC-BEN-001 · Fork a fixed starting point
- Requires **ac-e45bf23b-0415-4f17-b262-b7d07b8ae027 / verified**: Check AC-BEN-002 · Declare comparable conditions before work
- Requires **ac-0e475d83-8df2-4030-9759-d5d26844a0df / verified**: Check AC-BEN-003 · Trace work from requirement to outcome
- Requires **ac-d7d0fa0b-6356-4562-a52f-42c7c66f7ee2 / verified**: Check AC-BEN-004 · Return actionable telemetry to teams
- Requires **ac-9f28c179-45a9-4273-bdbf-6a92021e5475 / verified**: Check AC-BEN-005 · Close the improvement loop safely
- Requires **ac-e009f40d-beac-4486-8162-e7babbc142ae / verified**: Check AC-BEN-006 · Merge lessons and repeat the benchmark
- Requires **ac-96a8bf05-9d38-41f4-826a-a115e901a7f2 / verified**: Check ADR-20 · Comparable runs and independent evaluation
- Requires **ac-ccfa851c-ac99-4338-ac2b-5fb307a67677 / verified**: Check AT-33 · Two forks, one comparison
- Requires **ac-f2207a0b-a913-4044-a157-e7fd841f60cc / verified**: Check AT-34 · A release teaches the next team

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388242_ab9babe5` · Codex · 2026-12-20T21:16:28.242Z.

### ac-97da8b14-545a-43f5-bc8e-c87c2939c72e

**AT-35 · Replay an autonomous action** · backlog · Unassigned

Independent nodes, a public agent, an approved charter, a minority criticism and an off-topic reply. Remove the original provider, execute a view change without a human moderator and replay it elsewhere. Repeat with a hidden memory read and a spoofed action.

Next: Run the stated scenario and attach environment, observation and limitations.

- The valid action and evidence agree across providers. Both invalid attempts fail closed for enforcement. Source chronology and safe challenges survive.

- Requires **ac-78747903-dc19-4ade-a786-e3dcd86b36df / verified**: Check AC-MOD-001 · Preserve the public record across providers
- Requires **ac-d5c88e09-fd43-46f6-b2fd-5aeb2a627f8b / verified**: Check AC-MOD-002 · Delegate routine moderation to public agents
- Requires **ac-8da0a83d-1301-41a7-a076-bc3b625730c3 / verified**: Check AC-MOD-003 · Expose the complete public moderator state
- Requires **ac-643812b1-fc7f-4fda-adfd-d504f204541b / verified**: Check AC-MOD-004 · Verify every view action independently

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388260_689a27c5` · Codex · 2026-12-20T21:16:28.260Z.

### ac-433ca87f-7c21-43ef-9d00-1bc1f0c0c9d8

**AT-36 · Community challenge and model reversal** · backlog · Unassigned

A representative case set with contested labels, a deliberately biased candidate and an offline reader. Compare matched decisions and subgroup errors, appeal an adverse result, review an update and simulate post-release drift.

Next: Run the stated scenario and attach environment, observation and limitations.

- The audit identifies the seeded bias, discloses uncertainty and dissent, blocks the unsafe update and demonstrates rollback and restoration on reconnect.

- Requires **ac-a59570e4-2715-4be2-a68e-1d5f0f46df3e / verified**: Check AC-MOD-005 · Measure unequal treatment and hear challenges
- Requires **ac-b9df72b3-cfc6-4f58-8d02-10da5d120a2a / verified**: Check AC-MOD-006 · Improve moderation without self-authorization

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388278_e132dc51` · Codex · 2026-12-20T21:16:28.278Z.

### ac-2c700479-a6f5-4ed3-909b-caeb202e7e3b

**EP-18 · Run a decentralized global town hall** · backlog · Unassigned

Demonstrate independent custody, charter execution, third-party replay, challenge and a measured, reversible improvement without a human moderator or central service on the routine path.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-78747903-dc19-4ade-a786-e3dcd86b36df / verified**: Check AC-MOD-001 · Preserve the public record across providers
- Requires **ac-d5c88e09-fd43-46f6-b2fd-5aeb2a627f8b / verified**: Check AC-MOD-002 · Delegate routine moderation to public agents
- Requires **ac-8da0a83d-1301-41a7-a076-bc3b625730c3 / verified**: Check AC-MOD-003 · Expose the complete public moderator state
- Requires **ac-643812b1-fc7f-4fda-adfd-d504f204541b / verified**: Check AC-MOD-004 · Verify every view action independently
- Requires **ac-a59570e4-2715-4be2-a68e-1d5f0f46df3e / verified**: Check AC-MOD-005 · Measure unequal treatment and hear challenges
- Requires **ac-b9df72b3-cfc6-4f58-8d02-10da5d120a2a / verified**: Check AC-MOD-006 · Improve moderation without self-authorization
- Requires **ac-f3dce062-fd85-412f-af2f-60ad345cf423 / verified**: Check ADR-21 · Public authority and contested actions
- Requires **ac-97da8b14-545a-43f5-bc8e-c87c2939c72e / verified**: Check AT-35 · Replay an autonomous action
- Requires **ac-433ca87f-7c21-43ef-9d00-1bc1f0c0c9d8 / verified**: Check AT-36 · Community challenge and model reversal

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388297_b9eed5a5` · Codex · 2026-12-20T21:16:28.297Z.

### ac-f70f5388-5c7d-41c3-a584-c22059616695

**AT-37 · From discussion to lesson to returning agent** · backlog · Unassigned

Two contributors, a translated reply, a restricted quotation, a public-utility builder and a separate programming-only agent. Generate a lesson and eligible dataset. Rebuild and deploy the open model in a test Corner. Post from both agents and correct a credit.

Next: Run the stated scenario and attach environment, observation and limitations.

- Both paths return to the discussion and named contributions. Restricted content stays out, credits propagate, direct citations are distinguishable from training ancestry and open artifacts can actually be used.

- Requires **ac-342549f6-65e2-4a42-9f48-4cc48586e143 / verified**: Check AC-VAL-001 · Carry attribution through transformations
- Requires **ac-31167a64-ce9e-4b46-8235-d427befd0277 / verified**: Check AC-VAL-002 · Serve people and open public utility projects
- Requires **ac-3334371e-0158-4ad3-b0ee-5ff956978fde / verified**: Check AC-VAL-003 · Bring a derived agent back into discussion

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388315_dad52b2f` · Codex · 2026-12-20T21:16:28.315Z.

### ac-ce4bc67b-8f0b-4d15-bf89-a2c1752051a3

**AT-38 · Buyer loss and contributor reconciliation** · backlog · Unassigned

A sandbox contract, a mixed-rights request, costs for four service roles, a duplicate claim and a contested beneficiary. Reject incompatible material, process one authorized synthetic delivery and a refund, hold the disputed portion and remove the largest buyer.

Next: Run the stated scenario and attach environment, observation and limitations.

- Reconcile every unit to a verified role, cost or hold. No double reward, silent deficit, change to Frame supply or privileged moderation occurs. State which live financial claims remain untested.

- Requires **ac-2908d54b-6b43-4cc1-9c84-96bded6c8b30 / verified**: Check AC-VAL-004 · Offer authorized services and data to closed systems
- Requires **ac-ccef07d5-aa6e-4fc2-9da1-ca86fa347a91 / verified**: Check AC-VAL-005 · Reconcile external value without buying influence
- Requires **ac-fa5a6c67-0bbe-4b2c-bc80-74d64db60930 / verified**: Check AC-VAL-006 · Demonstrate sustainable service and redress

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388334_d06b2bda` · Codex · 2026-12-20T21:16:28.334Z.

### ac-b5b6b308-6fc7-458e-a6e2-ccb1d6c79cef

**EP-19 · Return credit and value to contributors** · backlog · Unassigned

Trace a contribution through a human lesson and a returning agent. Reconcile an authorized external-use simulation back to rights holders and infrastructure with distinct evidence for any live transaction.

Next: Review scoped work and evidence for the delivery gate.

- Show pass evidence for every scoped requirement, plus unresolved risks and release status.

- Requires **ac-342549f6-65e2-4a42-9f48-4cc48586e143 / verified**: Check AC-VAL-001 · Carry attribution through transformations
- Requires **ac-31167a64-ce9e-4b46-8235-d427befd0277 / verified**: Check AC-VAL-002 · Serve people and open public utility projects
- Requires **ac-3334371e-0158-4ad3-b0ee-5ff956978fde / verified**: Check AC-VAL-003 · Bring a derived agent back into discussion
- Requires **ac-2908d54b-6b43-4cc1-9c84-96bded6c8b30 / verified**: Check AC-VAL-004 · Offer authorized services and data to closed systems
- Requires **ac-ccef07d5-aa6e-4fc2-9da1-ca86fa347a91 / verified**: Check AC-VAL-005 · Reconcile external value without buying influence
- Requires **ac-fa5a6c67-0bbe-4b2c-bc80-74d64db60930 / verified**: Check AC-VAL-006 · Demonstrate sustainable service and redress
- Requires **ac-f3561d30-19c2-4446-bdd1-77febad3af46 / verified**: Check ADR-22 · Separate grants for closed use and value return
- Requires **ac-f70f5388-5c7d-41c3-a584-c22059616695 / verified**: Check AT-37 · From discussion to lesson to returning agent
- Requires **ac-ce4bc67b-8f0b-4d15-bf89-a2c1752051a3 / verified**: Check AT-38 · Buyer loss and contributor reconciliation

Verification: pending · 0 private evidence references. 

Last task event: `evt_1797801388352_c826a054` · Codex · 2026-12-20T21:16:28.352Z.

### ac-c92ac189-3cb3-4693-9db4-ade31047e869

**Project Seed · ship the linked requirements reader** · done · Codex

Owner repository calderwong/hapa-aarons-corner #1504790625. Branch codex/project-seed from 8ec32c700228fb2771bcc8481765da09a306633b. Hapa standards and original requirements checked. Bind a single main board and prove status readback.

Next: Recheck the mappings and reader on each approved source revision.

- Verify all AC and proposal mappings, browser reader and state changes, board audit and private remote.



Verification: passed · 5 private evidence references. Reader delivery only. Verified 369 task mappings, Markdown source digest, all chapter badges, live and fallback state, session and navigation, private board publication and Quest Keeper coverage. No forum feature or user decision accepted.

Last task event: `evt_1797798723693_aaece6af` · Codex · 2026-12-20T20:32:03.693Z.

### ac-0c1a7a35-f405-46c2-8fc7-882271c74851

**OBJECTIVES · Publish the development objectives and traceability views** · done · Codex

Integrate the three owner objectives into the master catalog, reader and linked boards. Preserve all issued IDs.

Next: Review the three decision records and plan the first independent trial.

- Verify catalog links, fork packet, objective filters, published snapshot and regression checks. No product acceptance is implied.



Verification: passed · 4 private evidence references. Documentation and planning interface only. Future team benchmarks, autonomous moderation, fairness and commercial operations remain unverified.

Last task event: `evt_1797801605704_1741493e` · Codex · 2026-12-20T21:20:05.704Z.

