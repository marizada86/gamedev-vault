---
title: "BlockMesh"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BlockMesh.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BlockMesh.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BlockMesh
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8977b8748110ac72a7d8ba3da73c347133b27999c5bd4a64bd35c0b4eb18e815
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BlockMesh

The BlockMesh object applies a 'brick' mesh to the [`Class.BasePart`](BasePart.md) it is
parented to. It behaves identically to a [`Class.SpecialMesh`](SpecialMesh.md) with
[`Class.SpecialMesh.MeshType`](SpecialMesh.md) set to 'Brick'.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** BevelMesh
- **Code samples:** BlockMesh-Instantiation

## Description

The BlockMesh object applies a 'brick' mesh to the [`Class.BasePart`](BasePart.md) it is
parented to. It behaves identically to a [`Class.SpecialMesh`](SpecialMesh.md) with
[`Class.SpecialMesh.MeshType`](SpecialMesh.md) set to 'brick'.

#### What does a BlockMesh do?

A BlockMesh gives the [`Class.BasePart`](BasePart.md) it was applied to a brick shaped mesh.
It is identical in appearance to a standard Roblox [`Class.Part`](Part.md).

The dimensions of the mesh will scale linearly in all directions with
[`Class.BasePart.Size`](BasePart.md), this means a part containing a BlockMesh can be resized
the same way as any other part.

The additional functionality a BlockMesh brings however, is the ability to set
the [`Class.DataModelMesh.Scale`](DataModelMesh.md) and [`Class.DataModelMesh.Offset`](DataModelMesh.md) properties.
These allow the position and dimensions of the mesh that is displayed to be
changed without changing the [`Class.BasePart.Position`](BasePart.md) or
[`Class.BasePart.Size`](BasePart.md) of the [`Class.BasePart`](BasePart.md) the mesh is parented to.

Note as the [`Class.BlockMesh`](BlockMesh.md) object does not include a texture the
[`Class.DataModelMesh.VertexColor`](DataModelMesh.md) property does not do anything.
