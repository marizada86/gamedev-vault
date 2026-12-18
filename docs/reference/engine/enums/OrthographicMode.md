---
title: "OrthographicMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/OrthographicMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/OrthographicMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/OrthographicMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ead90ea6af0893612f906f35c4b0526f2a7285926572b23567223aae3f6f132e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# OrthographicMode

Sets which screen axis [`OrthographicSize`](../classes/Camera.md) is
applied to.

- **Kind:** enum

## Description

Used by [`Camera`](../classes/Camera.md) to set which aspect of the
[`ViewportSize`](../classes/Camera.md) is controlled by
[`OrthographicSize`](../classes/Camera.md).

For example, when this property is set to [`Enum.OrthographicMode.Vertical`](OrthographicMode.md),
the orthographic projection is scaled such that the vertical dimension spans
exactly [`OrthographicSize`](../classes/Camera.md) studs, and the
horizontal dimension spans however many studs are needed to match.

This also controls which axis [`ViewStretch`](../classes/Camera.md) will
stretch for orthographic cameras.

## Items

- **Vertical** (value 0) — The screen's vertical axis will span exactly [`OrthographicSize`](../classes/Camera.md) studs. The [`ViewStretch`](../classes/Camera.md) will apply to the horizontal axis.
- **Horizontal** (value 1) — The screen's horizontal axis will span exactly [`OrthographicSize`](../classes/Camera.md) studs. The [`ViewStretch`](../classes/Camera.md) will apply to the vertical axis.
- **Diagonal** (value 2) — The screen diagonal will span exactly [`OrthographicSize`](../classes/Camera.md) studs. The [`ViewStretch`](../classes/Camera.md) will apply to the horizontal axis. (In the initial beta, a bug makes it apply to both axes in a complex way.)
- **MaxAxis** (value 3) — The screen's longer axis will span exactly [`OrthographicSize`](../classes/Camera.md) studs. The [`ViewStretch`](../classes/Camera.md) will apply to the shorter axis. If both dimensions are identical, it will apply to the horizontal axis.
