---
title: "WrapLayerDebugMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/WrapLayerDebugMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/WrapLayerDebugMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/WrapLayerDebugMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d37a70f46b8658d98eefb68e95912f1b5d478513864452c826eb4865791d4595
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WrapLayerDebugMode

The Studio-only property for quickly visualizing and debugging meshes with
inner cage and outer cages.

- **Kind:** enum

## Description

The Studio-only property for quickly visualizing and debugging meshes with
inner and outer cages.

This debug visualization only works when the WrapLayer is active and does not
work if WrapLayer is not active or incorrectly configured.

## Items

- **None** (value 0) — This debug rendering mode does nothing. This is the default value.
- **BoundCage** (value 1) — This debug mode visualizes corresponding cage mesh vertices bound to an underlying [`Class.WrapTarget`](../classes/WrapTarget.md). In order to find corresponding vertices between different cages, the Wrap Deformer algorithm uses UV matching. As long as your [`Class.WrapLayer`](../classes/WrapLayer.md) cage mesh share the same UV layout as [`Class.WrapTarget`](../classes/WrapTarget.md), its vertices will be marked as "bound".
- **LayerCage** (value 2) — This debug mode shows the resulting layer mesh as a whole. The deformer will use vertex locations from the previous layer for all unbound vertices.
- **BoundCageAndLinks** (value 3) — The same as BoundCage but also visualizes how bound vertices were moved. You can use this mode to identify where they belong on a previous layer and where they are located on the current layer.
- **Reference** (value 4) — This debug mode shows the original inner cage mesh as it was created.
- **Rbf** (value 5) — This debug mode visualizes the internal RBF solver state. You can estimate the wrap deformer's expected behavior by looking at this state. All renderable mesh vertices move from a "big sphere" to a "small sphere" along a corresponding line connecting two spheres.
- **OuterCage** (value 6) — This debug mode shows the original outer cage mesh as it was created.
- **ReferenceMeshAfterMorph** (value 7) — Renders the layer's outer cage after the morph step that aligns it to the previous layer's outer cage surface, prior to HSR processing.
- **HSROuterDetail** (value 8) — Interactive mode that highlights the render-mesh triangle under the cursor and draws the corresponding outer cage vertices on the layer above using HSR association data.
- **HSROuter** (value 9) — Highlights outer cage vertices that HSR associates with visible render-mesh faces.
- **HSRInner** (value 10) — Highlights inner cage vertices that Hidden Surface Removal (HSR) classifies as occluded by the clothing layer above, drawn at the previous layer's outer-cage positions.
- **HSRInnerReverse** (value 11) — Highlights inner cage vertices that HSR classifies as visible (not occluded), the complement of [`Enum.WrapLayerDebugMode.HSRInner`](WrapLayerDebugMode.md).
- **LayerCageFittedToBase** (value 12) — Renders the layer's outer cage at positions from fitting it to the base body mesh (rest pose), shown as spheres and wireframe edges.
- **LayerCageFittedToPrev** (value 13) — Renders the layer's outer cage at positions from fitting it to the previous layer's deformed shape, shown as spheres and wireframe edges.
- **PreWrapDeformerOuterCage** (value 14) — Draws each outer cage vertex that moved during deformation as a sphere at its pre-deformation position connected by a line to its post-deformation position.
- **SkinningTransfer** (value 15) — Visualizes per-vertex skinning weight transfer for the layer mesh, drawing lines from each mesh vertex to its influencing skeleton joints.
