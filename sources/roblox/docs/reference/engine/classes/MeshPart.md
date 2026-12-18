---
title: "MeshPart"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MeshPart.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MeshPart.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MeshPart
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b8d4dabea775a6de8916eed16d88304fdf4c3bb3225f7548b45eab18d7c71052
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MeshPart

A form of [`Class.BasePart`](BasePart.md) that includes a physically simulated custom mesh.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** TriangleMeshPart

## Description

[`Class.MeshPart`](MeshPart.md) is a form of [`Class.BasePart`](BasePart.md) that includes a physically
simulated custom mesh. Unlike with other mesh classes, such as
[`Class.SpecialMesh`](SpecialMesh.md) and [`Class.BlockMesh`](BlockMesh.md), they are not parented to a
[`Class.BasePart`](BasePart.md) but rather behave as a [`Class.BasePart`](BasePart.md) in their own right.

The mesh and texture of a [`Class.MeshPart`](MeshPart.md) are determined by the
[`MeshId`](MeshPart.md) and [`TextureID`](MeshPart.md)
properties. For more information, see [Meshes](../../../parts/meshes.md).

## Properties

### MeshPart.DoubleSided

Determines whether to render both faces of polygons in the mesh.

This property determines whether to render both faces of polygons in the
mesh. This is useful for meshes that are typically modeled as "cards" such
as a leaf, hair, or cloth.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### MeshPart.HasJointOffset

Deprecated legacy flag associated with the part's
[`JointOffset`](MeshPart.md).

Deprecated legacy property associated with a [`Class.MeshPart`](MeshPart.md)'s internal
[`JointOffset`](MeshPart.md). It is managed by the engine and
cannot be set by scripts. Do not use it in new work.

- **Type:** `boolean`
- **Tags:** Hidden, Deprecated
- **Deprecated:** This property is deprecated and should not be used in new work.
- **security:** `{"read":"None","write":"NotAccessibleSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### MeshPart.HasSkinnedMesh

Indicates whether the mesh currently applied to the [`Class.MeshPart`](MeshPart.md)
contains skinning (bone and joint) data.

Indicates whether the mesh currently applied to the [`Class.MeshPart`](MeshPart.md)
contains skinning (bone and joint) data, such as a mesh authored with an
armature for skeletal deformation.

Defaults to `false`. The engine sets this automatically when a mesh is
loaded (`true` when the mesh data includes joints), so scripts cannot set
it.

- **Type:** `boolean`
- **Tags:** Hidden
- **security:** `{"read":"None","write":"NotAccessibleSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### MeshPart.JointOffset

Deprecated. An offset once used to position a skinned mesh's joints.

Deprecated. A [`Datatype.Vector3`](../datatypes/Vector3.md) offset once used to position a skinned
mesh's joints. Defaults to `0, 0, 0` and is reset whenever a new mesh is
applied to the part. Cannot be set by scripts; do not use it in new work.

- **Type:** `Vector3`
- **Tags:** Hidden, Deprecated
- **Deprecated:** This property is deprecated and should not be used in new work.
- **security:** `{"read":"None","write":"NotAccessibleSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### MeshPart.MeshContent

The mesh that is displayed on the [`Class.MeshPart`](MeshPart.md). Supports
[asset URIs](../../../projects/assets/index.md#asset-uris) and
[`Class.EditableMesh`](EditableMesh.md) objects.

The mesh that is displayed on the [`Class.MeshPart`](MeshPart.md). Supports
[asset URIs](../../../projects/assets/index.md#asset-uris) and
[`Class.EditableMesh`](EditableMesh.md) objects.

Note that this property cannot be changed directly by scripts, as the
collision geometry of the mesh cannot be recomputed in real time. See
[`Class.AssetService:CreateMeshPartAsync()`](AssetService.md) as a method to create a new
[`Class.MeshPart`](MeshPart.md) from a given [`Datatype.Content`](../datatypes/Content.md) with a specified
[`CollisionFidelity`](MeshPart.md).
[`Class.MeshPart:ApplyMesh()`](MeshPart.md) can be used to overwrite the
[`MeshContent`](MeshPart.md),
[`TextureContent`](MeshPart.md), and collision geometry of
an existing [`Class.MeshPart`](MeshPart.md).

- **Type:** `Content`
- **security:** `{"read":"None","write":"NotAccessibleSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### MeshPart.MeshId

The [asset URIs](../../../projects/assets/index.md#asset-uris) of the mesh
that is displayed on the [`Class.MeshPart`](MeshPart.md). Reads and writes to
[`MeshContent`](MeshPart.md).

The [asset URIs](../../../projects/assets/index.md#asset-uris) of the mesh
that is displayed on the [`Class.MeshPart`](MeshPart.md). Reads and writes to
[`MeshContent`](MeshPart.md).

Note that this property cannot be changed directly by scripts, as the
collision geometry of the mesh cannot be recomputed in real time. See
[`Class.AssetService:CreateMeshPartAsync()`](AssetService.md) as a method to create a new
[`Class.MeshPart`](MeshPart.md) from a given [`Datatype.Content`](../datatypes/Content.md) with a specified
[`CollisionFidelity`](MeshPart.md).
[`Class.MeshPart:ApplyMesh()`](MeshPart.md) can be used to overwrite the
[`MeshContent`](MeshPart.md),
[`TextureContent`](MeshPart.md), and collision geometry of
an existing [`Class.MeshPart`](MeshPart.md).

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"NotAccessibleSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### MeshPart.RenderFidelity

The level of detail used to render the [`Class.MeshPart`](MeshPart.md).

This property determines the level of detail that the [`Class.MeshPart`](MeshPart.md)
will be shown in. It can be set to the possible values of the
[`Enum.RenderFidelity`](../enums/RenderFidelity.md) enum.

The default value is [`Automatic`](../enums/RenderFidelity.md), meaning
the mesh's detail is based on its distance from the camera as outlined in
the following table.

<table>
    <thead>
        <tr>
            <th>Distance From Camera</th>
            <th>Render Fidelity</th>
            <th>Example</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Less than 250 studs</td>
            <td>Highest</td>
            <td>*[image not included]*</td>
        </tr>
        <tr>
            <td>250-500 studs</td>
            <td>Medium</td>
            <td>*[image not included]*</td>
        </tr>
        <tr>
            <td>500 or more studs</td>
            <td>Lowest</td>
            <td>*[image not included]*</td>
        </tr>
    </tbody>
</table>

- **Type:** `RenderFidelity`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### MeshPart.TextureContent

The texture applied to the [`Class.MeshPart`](MeshPart.md). Supports
[asset URIs](../../../projects/assets/index.md#asset-uris) and
[`Class.EditableImage`](EditableImage.md) objects.

The texture applied to the [`Class.MeshPart`](MeshPart.md). Supports
[asset URIs](../../../projects/assets/index.md#asset-uris) and
[`Class.EditableImage`](EditableImage.md) objects.

When this property is set to [`Datatype.Content.none`](../datatypes/Content.md), no texture will be
applied to the mesh.

```
local Workspace = game:GetService("Workspace")

local meshPart = Workspace.MeshPart
meshPart.TextureContent = Content.none  -- No texture
```

Note that the [`MeshContent`](MeshPart.md) property cannot be
directly changed during runtime but the texture can.

###### Changing a Mesh Texture

Using the [`TextureContent`](MeshPart.md) property, the
texture of a mesh can be changed without having to re-upload the mesh. To
do this, a new image can be uploaded to Roblox with the desired texture.
The original texture image file can be obtained by exporting the mesh
using the **Export Selection** option in Studio. The image file will be
saved alongside the exported `.obj` file.

The new texture can then be uploaded to Roblox as a decal and its
[asset URI](../../../projects/assets/index.md#asset-uris) can be applied
to the mesh using the [`TextureContent`](MeshPart.md) or
[`TextureID`](MeshPart.md) property.

[`TextureContent`](MeshPart.md) can also be set to
reference an [`Class.EditableImage`](EditableImage.md) that has not been published yet.

```
local AssetService = game:GetService("AssetService")
local Workspace = game:GetService("Workspace")

local meshPart = Workspace.MeshPart

local editableImage = AssetService:CreateEditableImageAsync(meshPart.TextureContent)
meshPart.TextureContent = Content.fromObject(editableImage)  -- Live updates
```

When [`TextureContent`](MeshPart.md) references an
[`Class.EditableImage`](EditableImage.md), the texture will live update with any edits to the
[`Class.EditableImage`](EditableImage.md) object.

###### Making a Textured Mesh

A mesh can only be textured if the mesh has been UV mapped, referring to
the practice of projecting a texture map onto a mesh. This cannot be done
using Roblox Studio and must be done using an external 3D modeling
application such as [Blender](https://www.blender.org/).

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### MeshPart.TextureID

The texture applied to the [`Class.MeshPart`](MeshPart.md). Reads and writes to
[`TextureContent`](MeshPart.md).

The texture applied to the [`Class.MeshPart`](MeshPart.md). Reads and writes to
[`TextureContent`](MeshPart.md).

When this property is set to an empty string, no texture will be applied
to the mesh.

```
local Workspace = game:GetService("Workspace")

local meshPart = Workspace.MeshPart
meshPart.TextureID = ""  -- No texture
```

Note that the [`Class.MeshPart.MeshId`](MeshPart.md) property cannot be changed during
runtime but the texture can. See
[`TextureContent`](MeshPart.md) for details.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

## Methods

### MeshPart:ApplyMesh

Overwrites the [`MeshContent`](MeshPart.md),
[`TextureContent`](MeshPart.md), and collision geometry
properties of this [`Class.MeshPart`](MeshPart.md) from the given source `meshPart`.

Overwrites the [`MeshContent`](MeshPart.md),
[`TextureContent`](MeshPart.md), and collision geometry
properties of this [`Class.MeshPart`](MeshPart.md) from the given source `meshPart`.

Most of these properties are read-only and cannot be changed during
runtime on their own directly. To keep
[`MeshContent`](MeshPart.md) and physics data in sync, they
must be updated together.

Copies the following properties:

- [`Class.MeshPart.MeshContent`](MeshPart.md) (implicitly updates
  [`MeshId`](MeshPart.md))
- [`Class.MeshPart.TextureContent`](MeshPart.md) (implicitly updates
  [`TextureID`](MeshPart.md))
- [`Class.MeshPart.RenderFidelity`](MeshPart.md)
- [`Class.MeshPart.CollisionFidelity`](MeshPart.md) (with any internal collision
  geometry)
- [`Class.MeshPart.FluidFidelity`](MeshPart.md) (with any internal aero geometry)
- [`Class.MeshPart.MeshSize`](MeshPart.md)

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `meshPart` (`Instance`) — The source [`Class.MeshPart`](MeshPart.md) whose [`MeshContent`](MeshPart.md), [`TextureContent`](MeshPart.md), and collision geometry (along with [`RenderFidelity`](MeshPart.md), [`CollisionFidelity`](MeshPart.md), [`FluidFidelity`](MeshPart.md), and [`MeshSize`](MeshPart.md)) are copied onto this part. The object must be a [`Class.MeshPart`](MeshPart.md), otherwise the call throws an error.

**Returns**

- `()`
