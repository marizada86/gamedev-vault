---
title: "ReservedHighlightId"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ReservedHighlightId.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ReservedHighlightId.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ReservedHighlightId
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c9b2453d13ad29ecab98cb66cf786af92fc4e3685a509aca884858e2ae0c4f38
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ReservedHighlightId

Identifies the built-in reserved role assigned to a [`Class.Highlight`](../classes/Highlight.md) via its
`ReservedId` property.

- **Kind:** enum

## Description

`ReservedHighlightId` enumerates the system-reserved roles used to distinguish
Studio selection, hover, active (last-selected), and CSG visualization
[`Class.Highlight`](../classes/Highlight.md) instances from ordinary developer-created ones. The
`ReservedId` property (accessible only at `RobloxScript` security level and
hidden from the Properties panel) stores this value. Its default is
[`Enum.ReservedHighlightId.Standard`](ReservedHighlightId.md), which marks the instance as a normal,
non-reserved highlight available for general scripted use.

## Items

- **Standard** (value 0) — Marks a [`Class.Highlight`](../classes/Highlight.md) as a standard, non-reserved instance not tied to any built-in system state.
- **Active** (value 131072) — Marks a [`Class.Highlight`](../classes/Highlight.md) as the last-selected object in Studio.
- **Hover** (value 262144) — Marks a [`Class.Highlight`](../classes/Highlight.md) as the hover-state indicator, applied to an object currently under the mouse cursor.
- **Selection** (value 524288) — Marks a [`Class.Highlight`](../classes/Highlight.md) as the selection-state indicator, applied to a selected object in Studio.
- **NegatedPart** (value 1048576) — Marks a [`Class.Highlight`](../classes/Highlight.md) used for CSG negated-part visualization in Roblox Studio.
