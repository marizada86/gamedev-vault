---
title: "Lessons: build, test and debug-flag workflow"
tags:
  - roblox
  - roblox/lessons
roles:
  - miyazaki
  - indiano
vault_kind: curated
vault_status: "DRAFT r1"
vault_author: "Atena (unofficial, not Roblox content)"
---
# Lessons: build, test and debug-flag workflow — DRAFT r1

**Origin.** Practice from one solo Roblox project built locally in 2026 (a survivor-style game slice with a server-authoritative
session, saved data and a Game Pass). The project's evidence is private and is not published here. These are *observations of one
workflow*, not Roblox guidance. Where Roblox documents the same point, the link goes to the mirrored page, which wins in a conflict.

Confidence labels: **practiced** = used repeatedly in that project; **measured** = backed by a recorded measurement;
**proposal** = a recommendation that was not run.

| # | Lesson | Confidence |
|---|---|---|
| 1 | Build place files from source with Rojo (the project used 7.7): `rojo build <project>.json --output <file>.rbxlx`. | practiced |
| 2 | Keep several `*.project.json` files over the same `src/`: a normal build, plus separate QA, replay, benchmark and presentation builds that add test or fixture scripts. The **normal build contains no test scripts**. | practiced |
| 3 | Never overwrite a build. Give every build a new name; if the name exists and the bytes differ, stop and keep the candidate. Write a receipt next to it with the SHA-256, build time and `runtimeValidated: false`; flip it to true only after a recorded Studio run. | practiced |
| 4 | A successful build proves the file assembles. It does not prove gameplay or performance; say so in the receipt and the README. | practiced |
| 5 | Check pure rules **outside Studio** with Lune (`lune run tools/run-checks`) using small stand-ins for Roblox types. The project kept the Studio QA run as the reference because stand-ins can drift from real behavior. | practiced |
| 6 | Print result lines from tests with a fixed tag prefix (for example `[PROJECT_QA]`). A small script can then extract them from the Studio log files under `%LOCALAPPDATA%\Roblox\logs`, together with the graphics-adapter lines, and save them as evidence. | practiced |
| 7 | When reading logs, select the file by the run you just made, not by "most recently modified": an editor session left open from an earlier run can have a newer modification time and mix results. | practiced |
| 8 | Studio-only test switches: use attributes on `Workspace` (for example "unlock everything", "free continue", "player cannot die in replay") and honor them **only when `RunService:IsStudio()` is true**. In the published game they must do nothing. | practiced |
| 9 | A tester mode that exists in the published game must be gated **on the server** (owner id plus an allow-list that is empty by default); the client only hides the button. | practiced |
| 10 | Data stores: Studio does not reach them by default, and when enabled Studio uses the **same** stores as the live game. Use a separate test place/experience for save tests. Saving needs a published place. | practiced; documented |
| 11 | Monetization ids (Game Pass, developer product) live in one `Config` module; `0` means "not for sale yet", so the UI can show "coming soon" without code changes. Create the pass/product in the Creator Dashboard first. | practiced |
| 12 | Localization: a `Lang` module chooses Portuguese or English from the player's locale; a `Workspace` attribute (`Language`) forces one for testing. | practiced |

## Related pages

- Studio and data stores: [Data stores — Enable Studio access](../docs/cloud-services/data-stores/index.md), [Map: data and persistence](mapa-dados-e-persistencia.md).
- `IsStudio` and run context: [RunService](../docs/reference/engine/classes/RunService.md), [Script types and locations](../docs/scripting/locations.md).
- Game passes and purchases: [MarketplaceService](../docs/reference/engine/classes/MarketplaceService.md).
- Studio testing modes (not mirrored in this vault): <https://create.roblox.com/docs/studio/testing-modes>.

## Limits

- One project, one author, one machine. Nothing here was reviewed by an independent person.
- Lessons 1–9 and 11–12 describe what was done, not what is best for every team. Lesson 10 matches the mirrored data-stores page.
- The project's user-facing results (fun, difficulty) were judged by the owner, not by these checks.
