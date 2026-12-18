---
title: "ViewMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ViewMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ViewMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ViewMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9302b74bff1971453fffe6666a824e5cd1f893f60c619330b30f6da2bd1e585e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ViewMode

Controls which debug rendering visualization overlay is displayed in the
Studio viewport via [`Class.RenderSettings.ViewMode`](../classes/RenderSettings.md).

- **Kind:** enum

## Description

Controls which debug rendering visualization overlay is drawn over the Studio
viewport. The visualization highlights overdraw for geometry, transparency, or
decals, or disables the overlay entirely. Assigned through
[`Class.RenderSettings.ViewMode`](../classes/RenderSettings.md), which defaults to [`Enum.ViewMode.None`](ViewMode.md).

## Items

- **None** (value 0) — Disables the debug rendering visualization overlay; the default value of [`Class.RenderSettings.ViewMode`](../classes/RenderSettings.md).
- **GeometryComplexity** (value 1) — Displays an overdraw visualization highlighting geometric complexity across rendered surfaces.
- **Transparent** (value 2) — Displays an overdraw visualization highlighting surfaces rendered with transparency.
- **Decal** (value 3) — Displays an overdraw visualization highlighting surfaces rendered with decals.
