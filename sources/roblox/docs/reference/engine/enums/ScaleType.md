---
title: "ScaleType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ScaleType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ScaleType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ScaleType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f4eb88185e5e8c565cd740943ef804eaf96ef6fd420edcd882e949276e9c0e5d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScaleType

Determines how an image (of a [`Class.ImageLabel`](../classes/ImageLabel.md) or [`Class.ImageButton`](../classes/ImageButton.md)) is
scaled.

- **Kind:** enum

## Description

Controls the method by which an image is scaled to fill a [`Class.ImageLabel`](../classes/ImageLabel.md),
[`Class.ImageButton`](../classes/ImageButton.md), or [`Class.VideoDisplay`](../classes/VideoDisplay.md) element. When the source image's
dimensions differ from the element's rendered size, each `ScaleType` value
determines whether the image is stretched uniformly to fill, tiled in a
repeating grid, cropped to cover the element, letterboxed to fit without
cropping, or divided into independently scalable 9-slice regions that preserve
border details at any element size.

## Items

- **Stretch** (value 0) — The image is stretched to fit within the element.
- **Slice** (value 1) — 9-Slice scaling: slice the image into 9 regions and apply different scaling rules to each region. The slice boundaries are determined by [`Class.ImageLabel.SliceCenter`](../classes/ImageLabel.md) or [`Class.ImageButton.SliceCenter`](../classes/ImageButton.md). See [UI 9-Slice Design](../../../ui/9-slice.md) for more information.
- **Tile** (value 2) — The image is tiled to fit within the element. For example, if the element is twice the X dimension of the image, the image will appear twice (2 tiles).
- **Fit** (value 3) — The image is scaled fit within the element X or Y dimension (whichever fits first).
- **Crop** (value 4) — The image is cropped to fit within the element.
