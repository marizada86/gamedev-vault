---
title: "WrapTextureTransfer"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/WrapTextureTransfer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/WrapTextureTransfer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/WrapTextureTransfer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5c4dc3c59155879f5aa910800097f9acb99a211db1d5720cb607cf06e6586f93
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WrapTextureTransfer

[`Class.WrapTextureTransfer`](WrapTextureTransfer.md) allows a parent [`Class.Decal`](Decal.md) to be wrapped around
its parent [`Class.MeshPart`](MeshPart.md) based on the cage of its [`Class.WrapTarget`](WrapTarget.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

WrapTextureTransfer provides an alternative projection mode for [`Class.Decal`](Decal.md)
where this [`Class.Decal`](Decal.md) is fit to the parent [`Class.MeshPart`](MeshPart.md) based on it's
CageMesh provided in [`Class.WrapTarget`](WrapTarget.md).

This is useful as it allows fitting of Decals to a wide variety of differently
shaped MeshParts that share a similar WrapTarget CageMesh topology. By
authoring textures that are in the WrapTarget UV space, these textures can be
reused across many different MeshParts with different texture layouts.

- DataModel Structure
  - [`Class.MeshPart`](MeshPart.md)
    - [`Class.WrapTarget`](WrapTarget.md)
    - [`Class.Decal`](Decal.md)
      - [`Class.WrapTextureTransfer`](WrapTextureTransfer.md)

A way to visualize how this works is to imagine the Decals textures on the
WrapTarget CageMesh, which is wrapped around the MeshPart. These textures are
then projected from the CageMesh onto the MeshPart surface. Geometry that is
internal to the MeshPart, or that is not covered by the CageMesh, will not
receive any projected decal textures. Segmented regions of the target
[`Class.MeshPart`](MeshPart.md) are used to improve projection quality near holes or
boundaries in the CageMesh.

## Properties

### WrapTextureTransfer.ReferenceCageMeshContent

An optional reference mesh used for pruning and validating the target
cage.

The reference cage mesh is the cage mesh that the texture was authored
for. This target cage mesh defined in [`Class.WrapTarget`](WrapTarget.md) is pruned against
this `ReferenceCageMeshContent`. If the target cage mesh contains vertices
or faces that are not present in the reference cage mesh, these vertices
and faces are removed from the target cage mesh before performing the
texture transfer. If there are no shared UVs between
`ReferenceCageMeshContent` and cage mesh defined in [`Class.WrapTarget`](WrapTarget.md),
the texture transfer fails.

When not defined, the cage in [`Class.WrapTarget`](WrapTarget.md) in ancestor
[`Class.MeshPart`](MeshPart.md) is used for transfer without any pruning or validation.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapTextureTransfer.UVMaxBound

Determines the maximum bound of the UV space to include in the transfer.

Determines the maximum bound of the UV space to include in the transfer.
Areas of the cage mesh with UV values greater than the maximum bound
aren't included when applying the texture.

The Decal textures apply to the parent [`Class.MeshPart`](MeshPart.md) with the textures
scaling linearly between UVMinBound and UVMaxBound.

When set to default -inf, the maximum UV value is used from WrapTarget's
cage.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### WrapTextureTransfer.UVMinBound

Determines the minimum bound of the UV space to include in the transfer.

Determines the minimum bound of the UV space to include in the transfer.
Areas of the cage mesh with UV values smaller than the minimum bound
aren't included when applying the texture.

The Decal textures apply to the parent [`Class.MeshPart`](MeshPart.md) with the textures
scaling linearly between UVMinBound and UVMaxBound.

When set to default inf, uses the minimum UV value from WrapTarget's cage.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

## Methods

### WrapTextureTransfer:PrepareProjectionMeshDataAsync

Prepares and caches projection data for using this
[`Class.WrapTextureTransfer`](WrapTextureTransfer.md) with projected [`Class.EditableImage`](EditableImage.md)
operations.

Prepares this [`Class.WrapTextureTransfer`](WrapTextureTransfer.md) for use as the
`projectionSource` in [`Class.EditableImage:DrawImageProjected()`](EditableImage.md) and
[`Class.EditableImage:SampleImageProjected()`](EditableImage.md). This method takes no
parameters, yields until preparation completes, and returns no value.

This allows projected texture editing, such as painting makeup on a
player's current head, without creating an [`Class.EditableMesh`](EditableMesh.md) from the
target asset or requiring permission to create one. The prepared data is
cached internally; it is not returned to scripts and cannot be inspected,
converted to [`Datatype.Content`](../datatypes/Content.md), or published.

The [`Class.WrapTextureTransfer`](WrapTextureTransfer.md) must be parented to a [`Class.Decal`](Decal.md) whose
parent is a [`Class.MeshPart`](MeshPart.md) with mesh content and a valid
[`Class.WrapTarget`](WrapTarget.md) child. This hierarchy must be in the data model.
Configure [`Class.WrapTextureTransfer.ReferenceCageMeshContent`](WrapTextureTransfer.md),
[`Class.WrapTextureTransfer.UVMinBound`](WrapTextureTransfer.md), and
[`Class.WrapTextureTransfer.UVMaxBound`](WrapTextureTransfer.md) as needed before calling this
method.

The prepared data combines the target mesh's positions, normals, and
triangle connectivity within the region covered by the transfer with the
transferred UVs computed from the current cage configuration and UV
bounds. The geometry is scaled to match the target [`Class.MeshPart`](MeshPart.md)'s
current [`Class.BasePart.Size`](BasePart.md). Projection positions and directions use the
target MeshPart's local space.

Preparation is reused across projected image operations while the data
remains valid. Changes to the target mesh or its size, cage configuration,
UV bounds, or hierarchy invalidate the cached data. Call this method again
after such a change. Both projection methods raise an error if preparation
has not completed successfully or the cached data has been invalidated.
Passing an [`Class.EditableMesh`](EditableMesh.md) to those methods does not require this
preparation.

Use `pcall()` to handle preparation errors, including invalid hierarchy,
unavailable mesh or cage data, failed UV transfer, or inputs changing
during preparation. Only perform projected image operations after the call
succeeds.

For example, with the head, decal, images, reference cage content, UV
bounds, and brush configurations already defined:

```lua
local projectionTransfer = Instance.new("WrapTextureTransfer")
projectionTransfer.ReferenceCageMeshContent = referenceCageContent
projectionTransfer.UVMinBound = makeupUVMin
projectionTransfer.UVMaxBound = makeupUVMax
projectionTransfer.Parent = makeupDecal
makeupDecal.Parent = playerHead

local success, errorMessage = pcall(function()
    projectionTransfer:PrepareProjectionMeshDataAsync()
end)

if not success then
    warn("Failed to prepare makeup projection: " .. tostring(errorMessage))
    return
end

makeupTexture:DrawImageProjected(projectionTransfer, projection, brushConfig)
sampledBrush:SampleImageProjected(
    projectionTransfer,
    makeupTexture,
    projection,
    sampleBrushConfig
)
```

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, DynamicGeneration

**Returns**

- `()`
