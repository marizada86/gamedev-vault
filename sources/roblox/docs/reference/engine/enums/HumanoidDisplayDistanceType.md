---
title: "HumanoidDisplayDistanceType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/HumanoidDisplayDistanceType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/HumanoidDisplayDistanceType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/HumanoidDisplayDistanceType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: df13d873009c625265ac1b265df7e65bc56814ae91c5e7b6c6f93d2ee2dd4afa
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HumanoidDisplayDistanceType

HumanoidDisplayDistanceType determines how
[`Class.Humanoid.HealthDisplayDistance`](../classes/Humanoid.md), and
[`Class.Humanoid.NameDisplayDistance`](../classes/Humanoid.md) are used in determining whether a
players's name and health are visible to other players.

- **Kind:** enum

## Description

HumanoidDisplayDistanceType determines how
[`Class.Humanoid.HealthDisplayDistance`](../classes/Humanoid.md), and
[`Class.Humanoid.NameDisplayDistance`](../classes/Humanoid.md) are used in determining whether a
players's name and health are visible to other players.

## Items

- **Viewer** (value 0) — A player selecting `Viewer` on their [`Class.Humanoid`](../classes/Humanoid.md) will see the Name and healthbar of other players if those other players are within the distance settings set in the [`Class.Humanoid`](../classes/Humanoid.md) selecting `Viewer` (this can be thought of as the lowest priority, and will not be taken into account if other players are selecting 'Subject' or 'None').
- **Subject** (value 1) — A player selecting `Subject` on their [`Class.Humanoid`](../classes/Humanoid.md) will allow other players to see their Name and healthbar if those other players are within the distance settings set in the [`Class.Humanoid`](../classes/Humanoid.md) selecting `Subject` (this can be thought of as the second highest priority).
- **None** (value 2) — A player selecting `None` on their [`Class.Humanoid`](../classes/Humanoid.md) will not have their Name and healthbar displayed to other players under any circumstance (this can be thought of as the highest priority).
