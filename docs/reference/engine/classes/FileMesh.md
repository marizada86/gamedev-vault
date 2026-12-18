---
title: "FileMesh"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/FileMesh.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/FileMesh.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/FileMesh
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2d13af74cdcae150851a2e543ba0ea1bcd7fa632d6bbd0d2ebbb8ce12c0a4cd9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FileMesh

The FileMesh object applies a mesh to a [`Class.BasePart`](BasePart.md) when parented to it.
Its properties are inherited by the [`Class.SpecialMesh`](SpecialMesh.md) object.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** DataModelMesh
- **Code samples:** FileMesh-Offset-and-Scale
- **Descendants:** SpecialMesh

## Description

The FileMesh object applies a textured mesh to a [`Class.BasePart`](BasePart.md) when
parented to it. Its properties are inherited by the [`Class.SpecialMesh`](SpecialMesh.md)
object.

#### What is a FileMesh?

FileMeshes allow user uploaded meshes to be applied to a [`Class.BasePart`](BasePart.md). The
mesh that is applied is dependent on the [`Class.FileMesh.MeshId`](FileMesh.md) property. A
texture can also be applied to this mesh using [`Class.FileMesh.TextureId`](FileMesh.md).

Although it is not an abstract class, and can be used by developers, all
[`Class.FileMesh`](FileMesh.md) properties are inherited by the [`Class.SpecialMesh`](SpecialMesh.md) object. A
[`Class.SpecialMesh`](SpecialMesh.md) behaves identically to the FileMesh object when its
[`Class.SpecialMesh.MeshType`](SpecialMesh.md) is set to 'FileMesh'. Although both objects are
functional, the [`Class.SpecialMesh`](SpecialMesh.md) object is the official supported class.

For more information on using meshes, please see the [`Class.SpecialMesh`](SpecialMesh.md) page.

## Properties

### FileMesh.MeshContent

The mesh content applied to the parent [`Class.BasePart`](BasePart.md), supporting asset
URIs and [`Class.EditableMesh`](EditableMesh.md) objects.

The mesh content applied to the parent [`Class.BasePart`](BasePart.md). This property
accepts [`Datatype.Content`](../datatypes/Content.md) values including
[asset URIs](../../../projects/assets/index.md#asset-uris) and
[`Class.EditableMesh`](EditableMesh.md) objects.

MeshContent is the underlying storage for [`Class.FileMesh.MeshId`](FileMesh.md). Setting
[`Class.FileMesh.MeshId`](FileMesh.md) writes through to this property, and reading
[`Class.FileMesh.MeshId`](FileMesh.md) derives its value from this property. When
MeshContent is set to [`Datatype.Content.none`](../datatypes/Content.md), no mesh is displayed.

This property is inherited by [`Class.SpecialMesh`](SpecialMesh.md).

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### FileMesh.MeshId

The MeshId is the content ID of the mesh that is to be displayed.

The MeshId is the content ID of the mesh that is to be displayed.

The content ID for a mesh is generated when a developer uploads a mesh to
Roblox.

- **Type:** `ContentId`
- **Code samples:** Mesh-VertexColor
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### FileMesh.TextureContent

The texture content applied to the mesh, supporting asset URIs and
[`Class.EditableImage`](EditableImage.md) objects.

The texture content applied to the mesh. This property accepts
[`Datatype.Content`](../datatypes/Content.md) values including
[asset URIs](../../../projects/assets/index.md#asset-uris) and
[`Class.EditableImage`](EditableImage.md) objects.

TextureContent is the underlying storage for [`Class.FileMesh.TextureId`](FileMesh.md).
Setting [`Class.FileMesh.TextureId`](FileMesh.md) writes through to this property, and
reading [`Class.FileMesh.TextureId`](FileMesh.md) derives its value from this property.
When TextureContent is set to [`Datatype.Content.none`](../datatypes/Content.md), no texture is
applied to the mesh.

When TextureContent references an [`Class.EditableImage`](EditableImage.md), the texture
live-updates with any edits to that object.

This property is inherited by [`Class.SpecialMesh`](SpecialMesh.md).

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### FileMesh.TextureId

The TextureId is the content ID of the texture that is to be applied to
the mesh.

The TextureId is the content ID of the image that is to be applied to used
for the meshes texture. When the TextureId property is set to an empty
string, no texture will be applied to the mesh.

###### How can I change the texture of a mesh?

Using the TextureId property, the texture of a mesh can be changed without
having to reupload the mesh. To do this, a new image will need to be
uploaded to Roblox with the desired texture. The original texture image
file can be obtained by exporting the mesh using the 'Export Selection'
option in Roblox Studio. The image file will be saved alongside the
exported .obj file.

The new texture can then be re-uploaded to Roblox as a Decal and its
content ID can be applied to the mesh using the TextureId property.

###### How can I make a textured mesh?

A mesh can only be textured if the mesh has been UV mapped. UV mapping
refers to the practice of projecting a texture map onto a mesh. This
cannot be done using Roblox Studio and has to be done using an external 3D
modelling application such as [Blender][1].

[1]: https://www.blender.org/

- **Type:** `ContentId`
- **Code samples:** Mesh-VertexColor
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
