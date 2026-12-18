---
title: "CylinderMesh"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CylinderMesh.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CylinderMesh.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CylinderMesh
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b5fda3b95236c787f2a96257ef1d9328fe096be4bb6110b1feefecbc057e87ed
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CylinderMesh

The CylinderMesh object applies a 'cylinder' mesh to the [`Class.BasePart`](BasePart.md) it
is parented to.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** BevelMesh
- **Tags:** Deprecated
- **Deprecated:** This class is deprecated, and [`CylinderMeshes`](CylinderMesh.md) are no
longer supported. Do not use it for new work.
- **Code samples:** CylinderMesh-Instantiation

## Description

The CylinderMesh object applies a 'cylinder' mesh to the [`Class.BasePart`](BasePart.md) it
is parented to.

#### What does a CylinderMesh do?

A CylinderMesh gives the [`Class.BasePart`](BasePart.md) it was applied to a cylinder shaped
mesh.

The mesh applied gives the same appearance as that due to the
[`Class.SpecialMesh.MeshType`](SpecialMesh.md) of a [`Class.SpecialMesh`](SpecialMesh.md) being set to 'Cylinder'
or [`Class.Part.Shape`](Part.md) being set to 'Cylinder'. However, unlike those two
cases, it is orientated so that the height of the cylinder is along the
[`Class.BasePart`](BasePart.md) Y axis.

The dimensions of the mesh scale relative to the [`Class.BasePart.Size`](BasePart.md) of the
[`Class.BasePart`](BasePart.md). This scale is uniformly along the [`Class.BasePart`](BasePart.md) Y axis
and maintaining a 1:1 ratio for the part's X and Z axis, using the lowest
value. This means the [`Class.BasePart`](BasePart.md) can be resized normally, but the cross
section of the cylinder will always remain a circle and cannot be stretched or
compressed.

Note as the CylinderMesh object does not include a texture the
[`Class.DataModelMesh.VertexColor`](DataModelMesh.md) property does not do anything.

#### Why use a CylinderMesh?

The advantage of using a mesh over setting the [`Class.Part.Shape`](Part.md) property of
a part to 'Cylinder' is that the [`Class.DataModelMesh.Scale`](DataModelMesh.md) and
[`Class.DataModelMesh.Offset`](DataModelMesh.md) properties are exposed. These allow the position
and dimensions of the mesh that is displayed to be changed without changing
the [`Class.BasePart.Position`](BasePart.md) or [`Class.BasePart.Size`](BasePart.md) of the [`Class.Part`](Part.md) the
mesh is parented to.

The key difference between a CylinderMesh or a [`Class.SpecialMesh`](SpecialMesh.md) with
[`Class.SpecialMesh.MeshType`](SpecialMesh.md) set to 'Cylinder' is the orientation of the
cylinder mesh. With a CylinderMesh, the height of the cylinder is aligned with
the height (Y axis) of the part. With a [`Class.SpecialMesh`](SpecialMesh.md) (or [`Class.Part`](Part.md)
with [`Class.Part.Shape`](Part.md) set to 'Cylinder'), the height of the cylinder is
aligned with the X axis.
