---
title: "AdTeleportMethod"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AdTeleportMethod.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AdTeleportMethod.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AdTeleportMethod
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ce13de7a7d5566b9c95d59d82607d5de97d5c75c42abe5ea8724d7cc3e4da4ea
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AdTeleportMethod

Describes the method by which a player teleports during an immersive ad portal
flow.

- **Kind:** enum

## Description

Describes the user-initiated method by which a player teleports during an
immersive ad portal flow, distinguishing forward travel to the advertiser's
experience from a return to the publisher's experience.

## Items

- **Undefined** (value 0) — Default uninitialized sentinel value indicating that no teleport method has been determined yet.
- **PortalForward** (value 1) — The player teleported forward to the advertiser's destination experience by walking into an [`Class.AdPortal`](../classes/AdPortal.md).
- **InGameMenuBackButton** (value 2) — The player initiated a return teleport to the publisher's experience by pressing the back button in the in-game menu.
- **UIBackButton** (value 3) — The player initiated a return teleport to the publisher's experience by pressing a back button rendered in the ad destination's UI overlay.
