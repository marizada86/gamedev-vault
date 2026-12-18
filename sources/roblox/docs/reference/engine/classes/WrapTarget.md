---
title: "WrapTarget"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/WrapTarget.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/WrapTarget.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/WrapTarget
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 23040b0f01d700744efb2755de7aa8bd2628cc732e5ae226c9b76c59a2b746f3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WrapTarget

The WrapTarget object defines a target. A target is the 3D body with only an
outer surface, or an Outer Cage.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BaseWrap

## Description

The WrapTarget object defines a target. A target is the 3D body with only an
outer surface, or an Outer Cage.

This target, often an Avatar, is what 3D accessories (using WrapLayer) will be
applied to, allowing multiple accessories items to naturally layer over the
source target.

## Properties

### WrapTarget.Color

Sets color used for the debug rendering. See [`Class.WrapTarget.DebugMode`](WrapTarget.md).

Sets color used for the debug rendering. See [`Class.WrapTarget.DebugMode`](WrapTarget.md)

- **Type:** `Color3`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### WrapTarget.DebugMode

Allows switching between different debugging visualization modes for cage
meshes.

Allows switching between different debugging visualization modes for cage
meshes.

- **Type:** `WrapTargetDebugMode`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### WrapTarget.Stiffness

Defines how much the body mesh can be compressed by clothing.

Defines how much the body mesh can be compressed by clothing. Super tight
clothing may lead to an intersection between the clothing mesh and body
mesh. To solve this visual artifact, the deformer can compress the body
mesh slightly to solve possible intersections.

Valid range is 0 to 1. A value of 0 will compress the body mesh as much as
necessary to ensure that the intersections are eliminated (visible body
parts might look a little bit deformed). A value of 1 will prevent the
body mesh from being compressed (may lead to visible intersections or
Z-fighting). A value of 0.9 (default) is a reasonable default that solves
most of the intersections without introducing any significant body
deformation.

- **Type:** `float`
- **Tags:** Deprecated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

## Methods

### WrapTarget:CreateTextureInCageSpaceAsync

Creates a new [`Class.EditableImage`](EditableImage.md) in cage UV space from a texture in the
parent [`Class.MeshPart`](MeshPart.md)'s UV space.

Creates a new [`Class.EditableImage`](EditableImage.md) by transferring `texture` from the UV
space of this [`Class.WrapTarget`](WrapTarget.md)'s parent [`Class.MeshPart`](MeshPart.md) into the UV
space of the WrapTarget's cage. This method yields until the transfer is
complete and does not modify the input image.

For example, after a player paints makeup onto a head mesh in an
in-experience creation tool, use this method to transfer the texture into
cage UV space before uploading it for use with
[`Class.WrapTextureTransfer`](WrapTextureTransfer.md). This method also supports cage-space texture
transfers unrelated to makeup. To transfer a texture in the opposite
direction, use [`Class.WrapTarget:CreateTextureInTargetSpaceAsync()`](WrapTarget.md).

Use `options` to specify a region of cage UV space. Each supplied bound
must be a finite [`Datatype.Vector2`](../datatypes/Vector2.md). If both bounds are supplied,
`MaxUVBounds` must be greater than `MinUVBounds` on both axes.
Unrecognized option keys raise an error.

This method requires the WrapTarget to be parented to a [`Class.MeshPart`](MeshPart.md)
with valid mesh and cage data. It raises an error if the input or options
are invalid, required mesh data cannot be loaded, or the transfer fails.
If the device-specific editable memory budget is exhausted, it returns
`nil`. See [`Class.EditableImage`](EditableImage.md) for additional usage requirements.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, DynamicGeneration

**Parameters**

- `texture` (`EditableImage`) — The [`Class.EditableImage`](EditableImage.md) in the UV space of this [`Class.WrapTarget`](WrapTarget.md)'s parent [`Class.MeshPart`](MeshPart.md).
- `options` (`Dictionary?`) — Optional dictionary containing controls for the transfer: - `MinUVBounds` – A [`Datatype.Vector2`](../datatypes/Vector2.md) specifying the minimum cage UV   bound. - `MaxUVBounds` – A [`Datatype.Vector2`](../datatypes/Vector2.md) specifying the maximum cage UV   bound. Each omitted bound is calculated from the cage mesh. If neither is specified, the bounds include the entire cage.

**Returns**

- `EditableImage` — A new [`Class.EditableImage`](EditableImage.md) in cage UV space, or `nil` if the device-specific editable memory budget is exhausted.

### WrapTarget:CreateTextureInTargetSpaceAsync

Creates a new [`Class.EditableImage`](EditableImage.md) in the parent [`Class.MeshPart`](MeshPart.md)'s UV
space from a texture in cage UV space.

Creates a new [`Class.EditableImage`](EditableImage.md) by transferring `texture` from cage UV
space into the UV space of this [`Class.WrapTarget`](WrapTarget.md)'s parent
[`Class.MeshPart`](MeshPart.md). This method yields until the transfer is complete and
does not modify the input image.

The `wrapTextureTransfer` supplies the optional reference cage through
[`Class.WrapTextureTransfer.ReferenceCageMeshContent`](WrapTextureTransfer.md) and the cage UV
bounds through [`Class.WrapTextureTransfer.UVMinBound`](WrapTextureTransfer.md) and
[`Class.WrapTextureTransfer.UVMaxBound`](WrapTextureTransfer.md). Use a WrapTextureTransfer under a
[`Class.Decal`](Decal.md) on the same MeshPart as the WrapTarget.

For example, use this method to transfer a makeup texture you own into a
head mesh's UV space so players can edit it directly on the head in an
in-experience creation tool. This method also supports target-space
texture transfers unrelated to makeup. To transfer the edited texture back
into cage UV space, use
[`Class.WrapTarget:CreateTextureInCageSpaceAsync()`](WrapTarget.md).

This method requires the WrapTarget to be parented to a [`Class.MeshPart`](MeshPart.md)
with valid mesh and cage data. It raises an error if either input is
invalid, required mesh data cannot be loaded, or the transfer fails. If
the device-specific editable memory budget is exhausted, it returns `nil`.
See [`Class.EditableImage`](EditableImage.md) for additional usage requirements.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance, DynamicGeneration

**Parameters**

- `texture` (`EditableImage`) — The [`Class.EditableImage`](EditableImage.md) in cage UV space.
- `wrapTextureTransfer` (`WrapTextureTransfer`) — The [`Class.WrapTextureTransfer`](WrapTextureTransfer.md) associated with the same parent [`Class.MeshPart`](MeshPart.md) as this [`Class.WrapTarget`](WrapTarget.md).

**Returns**

- `EditableImage` — A new [`Class.EditableImage`](EditableImage.md) in the parent [`Class.MeshPart`](MeshPart.md)'s UV space, or `nil` if the device-specific editable memory budget is exhausted.
