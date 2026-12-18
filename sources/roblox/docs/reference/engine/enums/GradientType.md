---
title: "GradientType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/GradientType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/GradientType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/GradientType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7431bb0c17859995544dd5c850db65b53751e1aa9a7d58f954b124eb5dd22df0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GradientType

Used alongside [`Class.UIGradient.Type`](../classes/UIGradient.md) to set the shape of the gradient.

- **Kind:** enum

## Description

Used alongside [`Class.UIGradient.Type`](../classes/UIGradient.md) to set the shape of the gradient as
linear, radial, elliptical, or conical.

## Items

- **Linear** (value 0) — The color/transparency sequence transitions in a straight line across the element. The direction is controlled by [`Rotation`](../classes/UIGradient.md) and the position by [`Offset`](../classes/UIGradient.md).
- **Radial** (value 1) — The color/transparency sequence radiates outward from the element's center, optionally shifted by [`Offset`](../classes/UIGradient.md). The radius is defined by the average of the element's width and height divided by two, effectively `(width+height)/4`. [`Rotation`](../classes/UIGradient.md) has no effect on a radial gradient.
- **Conical** (value 2) — The color/transparency sequence sweeps clockwise around the center of the element, optionally shifted by [`Offset`](../classes/UIGradient.md). [`Rotation`](../classes/UIGradient.md) controls the starting angle of the sweep.
- **Elliptical** (value 3) — The color/transparency sequence radiates outward from the element's center in an ellipse, optionally shifted by [`Offset`](../classes/UIGradient.md). The ellipse's horizontal and vertical radii are half the element's width and height, respectively, so the ellipse fits the element's bounds. [`Rotation`](../classes/UIGradient.md) rotates the ellipse's axes.
