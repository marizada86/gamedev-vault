---
title: "HiddenSurfaceRemovalAsset"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HiddenSurfaceRemovalAsset.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HiddenSurfaceRemovalAsset.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HiddenSurfaceRemovalAsset
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 246939fa9a5a622666c784a333e6487270e68a8a2373f2e552f3d96d722fb200
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HiddenSurfaceRemovalAsset

Stores the precomputed hidden surface removal (HSR) data for a
layered-clothing wrap, marking the mesh faces that are hidden by higher
clothing layers so the engine can cull them.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

Engine-managed asset; its data is not exposed to scripts. Holds the hidden
surface removal (HSR) data produced by Roblox's layered-clothing deformation
pipeline. HSR identifies the faces of a wrap's mesh that are fully occluded by
clothing layers worn above it, so the engine can strip those faces from the
output geometry before rendering rather than drawing surfaces that will never
be visible.

The asset is stored and fetched by content ID: the engine deserializes it and
decodes its data into the runtime visibility information consumed by the wrap
deformer when solving a [`Class.WrapLayer`](WrapLayer.md) or [`Class.WrapTarget`](WrapTarget.md).
