---
title: "DataModelMesh"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataModelMesh.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataModelMesh.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataModelMesh
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c8e1268f5fe0c2ab139959c827e6b394210b221ef2153583cfd78343569a4468
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataModelMesh

The DataModelMesh is an abstract class from which mesh classes descend.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotBrowsable
- **Descendants:** BevelMesh, FileMesh

## Description

The DataModelMesh is an abstract class from which mesh classes descend.

Mesh classes are objects that, when parented to [`BaseParts`](BasePart.md)
alter the appearance of the part to that of a predefined mesh. Note, they only
alter the appearance of the part and not the physics/collision boundaries of
the part. Developers looking to apply a mesh to a part that alters the part's
collision should use [`MeshParts`](MeshPart.md).

Note the [`Class.MeshPart`](MeshPart.md) and [`Class.CharacterMesh`](CharacterMesh.md) classes do not descend
from DataModelMesh.

## Properties

### DataModelMesh.Offset

The Offset of a mesh determines the relative position from the
[`Class.BasePart.Position`](BasePart.md) of a [`Class.BasePart`](BasePart.md) that the mesh will be
displayed at.

The Offset of a mesh determines the distance from the
[`Class.BasePart.Position`](BasePart.md) of a [`Class.BasePart`](BasePart.md) that the mesh will be
displayed.

###### How to use mesh offset

The Offset property changes the relative position the mesh will be
rendered at. For example, an offset of 0, 5, 0 will cause the mesh to be
displayed 5 studs above the position of the [`Class.BasePart`](BasePart.md).

The position of the [`Class.BasePart`](BasePart.md) remains unchanged, meaning the
physics collision box of the part will remain in the same location. This
is demonstrated in the image below where the green outline (a
[`Class.SelectionBox`](SelectionBox.md)) shows the extents of the [`Class.BasePart`](BasePart.md).

###### Other uses for mesh offset

There are a number of interesting uses for the mesh offset property.

- Offset and [`Class.DataModelMesh.Scale`](DataModelMesh.md) can be animated using
  [`Class.TweenService`](TweenService.md) relatively inexpensively as the engine does not
  need to make any physics/collision calculations as the [`Class.BasePart`](BasePart.md)
  is not moved.
- Changing the relationship between the mesh and its collision extents
  (determined by the [`Class.BasePart`](BasePart.md))

- **Type:** `Vector3`
- **Code samples:** Mesh-Offset-and-Scale
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### DataModelMesh.Scale

The Scale of a mesh determines the size of the mesh relative to its
original dimensions.

The Scale of a mesh determines the size of the mesh relative to its
original dimensions.

###### How to use mesh scale

The scale property works slightly differently depending on the type of
mesh being used. Note the size of the [`Class.BasePart`](BasePart.md) remains unchanged,
meaning the physics collision box of the part will remain the same.

- [`Class.SpecialMesh`](SpecialMesh.md) objects with [`Class.SpecialMesh.FileType`](SpecialMesh.md) set to
  'FileMesh' scale relative to the original dimensions of the mesh when it
  was uploaded to Roblox
- [`Class.BlockMesh`](BlockMesh.md) objects or [`Class.SpecialMesh`](SpecialMesh.md) objects with
  [`Class.SpecialMesh.FileType`](SpecialMesh.md) set to 'Brick', 'Wedge' or 'Sphere' scale
  uniformly relative to the [`Class.BasePart.Size`](BasePart.md) of their parent
- [`Class.CylinderMesh`](CylinderMesh.md) objects or [`Class.SpecialMesh`](SpecialMesh.md) objects with
  [`Class.SpecialMesh.FileType`](SpecialMesh.md) set to 'Cylinder' scale relative to the
  [`Class.BasePart.Size`](BasePart.md) of their parent. Uniformly for the cylinders
  height axis and maintaining a 1:1 ratio for the length and width of the
  cylinder, using the lowest value.
- [`Class.SpecialMesh`](SpecialMesh.md) objects with [`Class.SpecialMesh.FileType`](SpecialMesh.md) set to
  'Head' currently scale in a non standard manner. Developers should not
  rely on this as there are plans to change this behavior.
- [`Class.SpecialMesh`](SpecialMesh.md) objects with [`Class.SpecialMesh.FileType`](SpecialMesh.md) set to
  'Torso' scale in a non standard manner. Developers should not rely on
  this as there are plans to deprecate this mesh type.

###### Mesh scale demonstration

The above behavior can be seen in the following demonstration images.

Linear scaling relative to part size for 'Brick', 'Wedge' and 'Sphere'
meshes.

Linear scaling relative to original uploaded mesh for 'FileMesh' meshes

Non-uniform constrained scaling for 'Cylinder' meshes

###### Other uses for mesh scale

There are a number of interesting uses for the mesh offset property.

- [`Class.DataModelMesh.Offset`](DataModelMesh.md) and Scale can be animated using
  [`Class.TweenService`](TweenService.md) relatively inexpensively as the engine does not
  need to make any physics/collision calculations as the [`Class.BasePart`](BasePart.md)
  is not changed.
- Changing the relationship between the mesh and its collision extents
  (determined by the [`Class.BasePart`](BasePart.md))

- **Type:** `Vector3`
- **Code samples:** Mesh-Offset-and-Scale
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### DataModelMesh.VertexColor

Changes the hue of a mesh's texture, used with [`Class.FileMesh.TextureId`](FileMesh.md).

**VertexColor** determines the hue change of the
[`Texture`](FileMesh.md) of a [`Class.FileMesh`](FileMesh.md). Note that this
property is a [`Datatype.Vector3`](../datatypes/Vector3.md) rather than a [`Datatype.Color3`](../datatypes/Color3.md); to
convert, use the [`Datatype.Color3.R`](../datatypes/Color3.md), [`Datatype.Color3.G`](../datatypes/Color3.md), and
[`Datatype.Color3.B`](../datatypes/Color3.md) properties.

Although this property allows basic modification of a texture, changing a
texture entirely provides more control. See [`Class.MeshPart`](MeshPart.md) for more
details.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
