---
title: "HandlesStyle"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/HandlesStyle.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/HandlesStyle.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/HandlesStyle
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 776bcd21e558a642896b246a8e1497745201382431e9cd2524457920180b459a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HandlesStyle

Determines the visual style of [`Class.Handles`](../classes/Handles.md) object handles.

- **Kind:** enum

## Description

Determines the visual style of [`Class.Handles`](../classes/Handles.md) object handles. Setting
[`Class.Handles.Style`](../classes/Handles.md) to a value from this enum controls whether the handles
rendered on each face of the adornee appear as spheres
([`Enum.HandlesStyle.Resize`](HandlesStyle.md)) or as directional arrows
([`Enum.HandlesStyle.Movement`](HandlesStyle.md)). The default value of [`Class.Handles.Style`](../classes/Handles.md) is
[`Enum.HandlesStyle.Resize`](HandlesStyle.md).

## Items

- **Resize** (value 0) — Renders [`Class.Handles`](../classes/Handles.md) as sphere shapes for resizing an adornee along its face axes (the default style).
- **Movement** (value 1) — Renders [`Class.Handles`](../classes/Handles.md) as directional arrow shapes for translating an adornee along its face axes.
