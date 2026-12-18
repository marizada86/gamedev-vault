---
title: "SpecialMesh"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SpecialMesh.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SpecialMesh.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SpecialMesh
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 38a5b3338c0982902e1b7b35d3b5b7ebbb7ed1df9017ec675fabb8f851258037
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SpecialMesh

The [`Class.SpecialMesh`](SpecialMesh.md) object applies a mesh to a [`Class.BasePart`](BasePart.md) depending
on the [`MeshType`](SpecialMesh.md) property.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** FileMesh
- **Code samples:** Mesh-Offset-and-Scale, Mesh-VertexColor

## Description

The [`Class.SpecialMesh`](SpecialMesh.md) object applies a mesh to a [`Class.BasePart`](BasePart.md) depending
on the [`MeshType`](SpecialMesh.md) property. A number of options are
available.

- **Brick** - A block shape, equivalent to a [`Class.BlockMesh`](BlockMesh.md)
- **Cylinder** - A cylinder, identical to a [`Class.Part`](Part.md) with a
  [`Class.Part.Shape`](Part.md) of 'Cylinder'
- **FileMesh** - A user uploaded Mesh, equivalent to [`Class.FileMesh`](FileMesh.md) that a
  texture can be applied to using the [`Class.FileMesh.TextureId`](FileMesh.md) property
- **Head** - A character head shape
- **Sphere** - A sphere shape, similar to a [`Class.Part`](Part.md) with a
  [`Class.Part.Shape`](Part.md) of 'Ball' but can be freely resized on all axis
- **Wedge** - A wedge shape, identical to a [`Class.WedgePart`](WedgePart.md)
- **Torso** - A block with sloped sides, due to be deprecated

Note, each [`Class.SpecialMesh.MeshType`](SpecialMesh.md) will scale differently when using
[`Class.DataModelMesh.Scale`](DataModelMesh.md), for more information on this please see the page
on [`Class.DataModelMesh.Scale`](DataModelMesh.md). The SpecialMesh object also exposes the
[`Class.DataModelMesh.Offset`](DataModelMesh.md) property.

It is important to remember that when using a SpecialMesh, only the appearance
of a part changes. The collision model of the part remains the same. For
example, a character will not be able to walk correctly over a mesh as the
mesh geometry is not taken into account.

###### SpecialMesh vs MeshPart

There are currently two ways of using a developer created mesh. They are using
a SpecialMesh with the [`Class.SpecialMesh.FileType`](SpecialMesh.md) set to 'FileMesh', or by
using a [`Class.MeshPart`](MeshPart.md). Although, on the whole, the [`Class.MeshPart`](MeshPart.md) object
has superseded the SpecialMesh there are some differences developers should be
aware of.

- [`Class.BasePart.Material`](BasePart.md) displays correctly on the mesh when using a
  [`Class.MeshPart`](MeshPart.md) and not when using a SpecialMesh
- [`MeshParts`](MeshPart.md) include the [`Class.MeshPart.CollisionFidelity`](MeshPart.md)
  property, meaning the collision model of a [`Class.MeshPart`](MeshPart.md) can be set to
  resemble the geometry of the mesh. The SpecialMesh object by contrast, uses
  the parent [`BaseParts`](BasePart.md) collision model
- The mesh of a [`Class.MeshPart`](MeshPart.md) scales on all axis depending on the
  [`Size`](BasePart.md) property of the [`Class.MeshPart`](MeshPart.md), the mesh of a
  SpecialMesh does not
- The SpecialMesh object includes the [`Offset`](DataModelMesh.md) and
  [`Scale`](DataModelMesh.md) properties whereas
  [`MeshParts`](MeshPart.md) do not
- The [`MeshId`](FileMesh.md) property of a [`Class.SpecialMesh`](SpecialMesh.md) can be
  changed by a [`Class.Script`](Script.md) or [`Class.LocalScript`](LocalScript.md) during runtime. The
  [`MeshId`](MeshPart.md) property of a [`Class.MeshPart`](MeshPart.md) can not.

## Properties

### SpecialMesh.MeshType

Determines the type of mesh that will be applied to the [`Class.BasePart`](BasePart.md)
the [`Class.SpecialMesh`](SpecialMesh.md) is parented to.

The mesh that the [`Class.SpecialMesh`](SpecialMesh.md)object applies to the
[`Class.BasePart`](BasePart.md) depends on the MeshType property. A number of options are
available.

- **Brick** - A block shape, equivalent to a [`Class.BlockMesh`](BlockMesh.md)
- **Cylinder** - A cylinder, identical to a [`Class.Part`](Part.md) with a
  [`Class.Part.Shape`](Part.md) of 'Cylinder'
- **FileMesh** - A user uploaded Mesh, equivalent to [`Class.FileMesh`](FileMesh.md) that
  a texture can be applied to using the [`Class.FileMesh.TextureId`](FileMesh.md)
  property
- **Head** - A character head shape
- **Sphere** - A sphere shape, similar to a [`Class.Part`](Part.md) with a
  [`Class.Part.Shape`](Part.md) of 'Ball' but can be freely resized on all axis
- **Wedge** - A wedge shape, identical to a [`Class.WedgePart`](WedgePart.md)
- **Torso** - A block with sloped sides, due to be deprecated

Note, each MeshType will scale differently when using
[`Class.DataModelMesh.Scale`](DataModelMesh.md), for more information on this please see the
page on [`Class.DataModelMesh.Scale`](DataModelMesh.md).

- **Type:** `MeshType`
- **Code samples:** Mesh-VertexColor
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
