---
title: "OutputLayoutMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/OutputLayoutMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/OutputLayoutMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/OutputLayoutMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1207c1b51288471900497c42a034e0e7e0b8214c2e92a533f96545a5436164ee
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# OutputLayoutMode

Specifies the orientation of the Output panel in Roblox Studio.

- **Kind:** enum

## Description

`OutputLayoutMode` controls how the Output panel is oriented and docked within
the Roblox Studio window. The selected value is exposed through the
`Output Layout Mode` property on the [`Class.Studio`](../classes/Studio.md) settings object. Defaults
to [`Enum.OutputLayoutMode.Vertical`](OutputLayoutMode.md).

## Items

- **Horizontal** (value 0) — Docks the Output panel horizontally along the top or bottom edge of the Studio window.
- **Vertical** (value 1) — Docks the Output panel vertically along the left or right edge of the Studio window.
