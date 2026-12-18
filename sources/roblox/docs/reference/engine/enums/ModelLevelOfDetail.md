---
title: "ModelLevelOfDetail"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ModelLevelOfDetail.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ModelLevelOfDetail.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ModelLevelOfDetail
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 44689824791ef2786f72c92aff98d64901d7ab27166752e9b62ff5cc90d7cb97
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ModelLevelOfDetail

Controls the level of detail for [`Models`](../classes/Model.md) in experiences with
instance streaming enabled.

- **Kind:** enum

## Description

Controls the level of detail for [`Models`](../classes/Model.md) in experiences with
instance [streaming](../../../workspace/streaming/index.md) enabled. Composite
or imposter meshes do not support physics, collision detection, or raycasting.

<table>
<tbody>
<tr>
<td>
<figure>
*[image not included]*
<figcaption>Original model</figcaption>
</figure>
</td>
<td>
<figure>
*[image not included]*
<figcaption>Lightweight SLIM mesh</figcaption>
</figure>
</td>
<td>
<figure>
*[image not included]*
<figcaption>Low-res "imposter" mesh</figcaption>
</figure>
</td>
</tr>
</tbody>
</table>

## Items

- **Automatic** (value 0) — Default behavior, currently equivalent to `Disabled`.
- **StreamingMesh** (value 1) — A lower resolution "imposter" mesh (colored, coarse mesh that wraps around all child parts of the model) renders outside the streaming radius. Does not support textures.
- **Disabled** (value 2) — A lower resolution mesh will not be displayed.
- **SLIM** (value 4) — A **SLIM** model (Scalable Lightweight Interactive Model) renders a composite of all child parts at progressively lower resolutions at distances based on the streaming radius. Greatly improves visual quality over `StreamingMesh`.
