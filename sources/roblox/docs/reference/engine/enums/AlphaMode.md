---
title: "AlphaMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AlphaMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AlphaMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AlphaMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 729a3327302ed4f03ad4cce721f847708260f3fbead71e7540676093fdc18d2d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AlphaMode

Used by [`Class.SurfaceAppearance.AlphaMode`](../classes/SurfaceAppearance.md) to determine how the alpha channel
of the [`Class.SurfaceAppearance.ColorMap`](../classes/SurfaceAppearance.md) of a [`Class.SurfaceAppearance`](../classes/SurfaceAppearance.md) is
used.

- **Kind:** enum

## Description

Used by [`Class.SurfaceAppearance.AlphaMode`](../classes/SurfaceAppearance.md) to determine how the alpha channel
of the [`Class.SurfaceAppearance.ColorMap`](../classes/SurfaceAppearance.md) of a [`Class.SurfaceAppearance`](../classes/SurfaceAppearance.md) is
used.

## Items

### Overlay

Overlays the [`ColorMap`](../classes/SurfaceAppearance.md) on top of the
underlying part color based on the map's alpha channel.

- **Value:** 0

### Transparency

Uses the [`ColorMap`](../classes/SurfaceAppearance.md) alpha channel to
control the transparency of the surface.

- **Value:** 1

### TintMask

Uses the [`ColorMap`](../classes/SurfaceAppearance.md) alpha channel to
control the amount of [`Class.SurfaceAppearance.Color`](../classes/SurfaceAppearance.md) tinting.

- **Value:** 2

### Opaque

Ignores the [`ColorMap`](../classes/SurfaceAppearance.md) alpha channel and
assumes an opacity value of 1 everywhere.

- **Value:** 3
- **Tags:** NotBrowsable
