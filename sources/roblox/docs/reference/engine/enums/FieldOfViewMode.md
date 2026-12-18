---
title: "FieldOfViewMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FieldOfViewMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FieldOfViewMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FieldOfViewMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1eedc48be60a005b76d3d0f56e29374f3156f4bc4bfcf2dab51b20aade34b6c2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FieldOfViewMode

Determines which field-of-view angle a [`Class.Camera`](../classes/Camera.md) holds constant when the
viewport is resized.

- **Kind:** enum

## Description

[`Enum.FieldOfViewMode`](FieldOfViewMode.md) controls which field-of-view (FOV) measurement the
[`Class.Camera`](../classes/Camera.md) treats as invariant when the viewport dimensions change. When
the viewport is resized, the engine recalculates the other FOV values to keep
the chosen axis constant. Used by
[`FieldOfViewMode`](../classes/Camera.md), which defaults to
[`Enum.FieldOfViewMode.Vertical`](FieldOfViewMode.md).

This also controls which axis [`ViewStretch`](../classes/Camera.md) will
stretch for perspective cameras (which is currently always the horizontal
axis).

## Items

- **Vertical** (value 0) — The camera holds its vertical field of view constant when the viewport is resized. The [`ViewStretch`](../classes/Camera.md) will apply to the horizontal axis.
- **Diagonal** (value 1) — The camera holds its diagonal field of view constant when the viewport is resized. The [`ViewStretch`](../classes/Camera.md) will apply to the horizontal axis.
- **MaxAxis** (value 2) — The camera holds the field of view along the longer viewport axis constant when the viewport is resized. The [`ViewStretch`](../classes/Camera.md) will apply to the horizontal axis.
