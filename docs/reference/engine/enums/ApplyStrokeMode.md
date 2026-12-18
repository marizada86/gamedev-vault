---
title: "ApplyStrokeMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ApplyStrokeMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ApplyStrokeMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ApplyStrokeMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cf3e46d43894ba403cae44892b28edf415f500d375aeca427671197995f9392e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ApplyStrokeMode

Used by [`Class.UIStroke.ApplyStrokeMode`](../classes/UIStroke.md) to determine where to apply the
stroke.

- **Kind:** enum

## Description

This enum is used by [`Class.UIStroke.ApplyStrokeMode`](../classes/UIStroke.md) to determine whether to
apply the stroke to the object's border or of the text itself. For a more
detailed walkthrough of the UIStroke object, see Applying Strokes.

## Items

- **Contextual** (value 0) — The stroke is applied to the parent UI element's text.
- **Border** (value 1) — The stroke is applied to the parent UI element's border.
