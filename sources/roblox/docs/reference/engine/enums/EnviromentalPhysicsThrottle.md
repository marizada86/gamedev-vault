---
title: "EnviromentalPhysicsThrottle"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/EnviromentalPhysicsThrottle.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/EnviromentalPhysicsThrottle.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/EnviromentalPhysicsThrottle
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 74e3513cda90e6c1176b69b3e89e4a78a8853fa345f3fbc3b1df888966320910
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# EnviromentalPhysicsThrottle

Used to control the throttle rate of Roblox's physics engine.

- **Kind:** enum

## Description

The `EnviromentalPhysicsThrottle` enum is used with
[`Class.PhysicsSettings.PhysicsEnvironmentalThrottle`](../classes/PhysicsSettings.md), controlling how
aggressively the engine skips physics simulation steps to reduce CPU load.

## Items

- **DefaultAuto** (value 0) — Automatically adjusts throttle level based on performance.
- **Disabled** (value 1) — No throttling; every physics step runs.
- **Always** (value 2) — Maximum throttling; physics is effectively frozen.
- **Skip2** (value 3) — Runs 1 out of every 2 steps (50% reduction). If [`Class.Workspace.PhysicsSteppingMethod`](../classes/Workspace.md) is set to [`Adaptive`](PhysicsSteppingMethod.md), skipping is based on groups of 4 steps instead of individual steps.
- **Skip4** (value 4) — Runs 1 out of every 4 steps (75% reduction). If [`Class.Workspace.PhysicsSteppingMethod`](../classes/Workspace.md) is set to [`Adaptive`](PhysicsSteppingMethod.md), skipping is based on groups of 4 steps instead of individual steps.
- **Skip8** (value 5) — Runs 1 out of every 8 steps (87.5% reduction). If [`Class.Workspace.PhysicsSteppingMethod`](../classes/Workspace.md) is set to [`Adaptive`](PhysicsSteppingMethod.md), skipping is based on groups of 4 steps instead of individual steps.
- **Skip16** (value 6) — Runs 1 out of every 16 steps (93.75% reduction). If [`Class.Workspace.PhysicsSteppingMethod`](../classes/Workspace.md) is set to [`Adaptive`](PhysicsSteppingMethod.md), skipping is based on groups of 4 steps instead of individual steps.
