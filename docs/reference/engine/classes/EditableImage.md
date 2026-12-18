---
title: "EditableImage"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/EditableImage.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/EditableImage.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/EditableImage
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: baabe070f12217475edbb267d3af490bbdf01eef5ad107f17b06128975bf8baf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# EditableImage

Object which allows for the runtime creation and manipulation of images.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable

## Description

`EditableImage` allows for the runtime creation and manipulation of images.

To create a blank `EditableImage`, use
[`Class.AssetService:CreateEditableImage()`](AssetService.md). To create an `EditableImage` from
an existing image, use [`Class.AssetService:CreateEditableImageAsync()`](AssetService.md).

`EditableImage` can be used in any [`Datatype.Content`](../datatypes/Content.md) property which takes an
image, such as [`Class.ImageLabel.ImageContent`](ImageLabel.md) or
[`Class.MeshPart.TextureContent`](MeshPart.md). This is done by setting the content property
to [`Datatype.Content.fromObject(editableImage)`](../datatypes/Content.md).

The `EditableImage` coordinate system is relative to the top left of the
image:

- Top-left: `(0, 0)`
- Bottom-right: `(Size.X - 1, Size.Y - 1)`

When you use [`Class.AssetService:PromptCreatePlatformContentAsync()`](AssetService.md) to
publish an object that has a [`Datatype.Content`](../datatypes/Content.md) property which references an
`EditableImage`, the editable image is published as an image and the property
is set to a new asset ID.

###### Update Limitations

Only a single `EditableImage` can be updated per frame on the display side.
For example, if you update three `EditableImage` objects which are currently
being displayed, it will take three frames for all of them to be updated.

###### Enabling for Published Experiences

For security purposes, using `EditableImage` fails by default in published
games. To enable it, open the
[Creator Dashboard](https://create.roblox.com/dashboard/creations), go to the
game's **Configure**&nbsp;⟩ **Settings**, and toggle on **Enable Mesh / Image
APIs**. Alternatively, in Studio, open **Experience Settings** and toggle on
**Allow Mesh / Image APIs** under **Security**. Remember to review the
[Terms of Use](https://en.help.roblox.com/hc/en-us/articles/115004647846-Roblox-Terms-of-Use#creators-restrictions-on-use)
before enabling the toggle.

###### Permissions

To prevent misuse, [`Class.AssetService:CreateEditableImageAsync()`](AssetService.md) only allows
you to load and edit image assets if any of the following is true:

- Owned by or explicitly shared with the experience owner.
- Owned by or explicitly shared with the logged in Studio user.
- Owned by or explicitly shared with the logged in player if the
  `EditableImage` is on the client side.
- Owned by a group where the experience owner, Studio user, or player has a
  role with permission to edit the group's assets. See
  [Roles and permissions](../../../projects/groups.md#roles-and-permissions)
  for more information.

See [Grant permissions](../../../projects/assets/privacy.md#grant-permissions)
to learn how to share assets with users or groups.

The APIs throw an error if they are used to load an asset that does not meet
the criteria above.

###### Memory Limits

Editable assets are currently expensive for memory usage. To minimize its
impact on client performance, `EditableImage` has strict client-side memory
budgets, although the server, Studio, and plugins operate with unlimited
memory. Linking one [`Class.EditableImage`](EditableImage.md) to multiple image-related
[`Datatype.Content`](../datatypes/Content.md) data types (multi-referencing) can help with memory
optimization.

If an `EditableImage` no longer changes, you can save a significant amount of
memory budget by converting it to [`Opaque`](../enums/ContentSourceType.md) content with
[`Class.AssetService:CreateDataModelContentAsync()`](AssetService.md). Use the returned
[`Datatype.Content`](../datatypes/Content.md) in place of the `EditableImage`, then call
[`Destroy()`](EditableImage.md) to release the editable copy. To
edit the image again, pass the opaque content to
[`Class.AssetService:CreateEditableImageAsync()`](AssetService.md).

## Properties

### EditableImage.Size

Size of the `EditableImage` in pixels.

Size of the `EditableImage` in pixels. The maximum size is
1024&times;1024. An `EditableImage` cannot be resized; this property is
read-only. In order to resize or crop an image, create a new
`EditableImage` and use
[`DrawImageTransformed()`](EditableImage.md) to
transfer the contents; then call
[`Destroy()`](EditableImage.md).

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DynamicGeneration

## Methods

### EditableImage:Destroy

Destroys the image contents and immediately reclaims the memory they use.

Destroys the contents of the image, immediately reclaiming used memory.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Returns**

- `()`

### EditableImage:DrawCircle

Draws a circle at the specified point.

Draws a circle at the specified point on the `EditableImage`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `center` (`Vector2`) — Center of the circle, relative to the top-left corner of the `EditableImage`. Positions outside the canvas bounds are allowed.
- `radius` (`int`) — Radius of the circle in pixels.
- `color` (`Color3`) — Color of the circle.
- `transparency` (`float`, default `0`) — Transparency of the circle with 0 being fully opaque and 1 being fully transparent. Default is `0`.
- `combineType` (`ImageCombineType`, default `Overwrite`) — How the drawn pixels (source) are combined with the existing pixels of this image (destination). Default is [`Enum.ImageCombineType.Overwrite`](../enums/ImageCombineType.md).
- `antiAliasing` (`AntiAliasing`, default `Enabled`) — Determines whether anti-aliasing is applied to the circle. When set to [`Enum.AntiAliasing.Enabled`](../enums/AntiAliasing.md), circle edges are soft. When set to [`Enum.AntiAliasing.Disabled`](../enums/AntiAliasing.md), circle edges are hard.
- `alphaBlendType` (`ImageAlphaType`, default `Default`) — Determines how this draw will blend alpha values.

**Returns**

- `()`

### EditableImage:DrawImage

Draws another `EditableImage` into this `EditableImage` at the given
position.

Draws another `EditableImage` into this `EditableImage` at the given
position. Positions outside the canvas bounds are allowed such that only
part of the new image is drawn.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `position` (`Vector2`) — Position at which the top-left corner of the source image will be drawn.
- `image` (`EditableImage`) — The source `EditableImage` to draw into this `EditableImage`.
- `combineType` (`ImageCombineType`, default `AlphaBlend`) — How the pixels of the source image are combined with the existing pixels of this image (destination). Default is [`Enum.ImageCombineType.AlphaBlend`](../enums/ImageCombineType.md).
- `alphaBlendType` (`ImageAlphaType`, default `Default`) — Determines how this draw will blend alpha values.

**Returns**

- `()`

### EditableImage:DrawImageProjected

Projects another `EditableImage` onto a surface using an
[`Class.EditableMesh`](EditableMesh.md) or prepared [`Class.WrapTextureTransfer`](WrapTextureTransfer.md) and stores
the result on this `EditableImage`.

Projects another `EditableImage` onto the surface defined by
`projectionSource` and stores the result on this `EditableImage` using the
source's UV mapping and the specified projection and brush configuration.
`projectionSource` accepts an [`Class.EditableMesh`](EditableMesh.md) or a
[`Class.WrapTextureTransfer`](WrapTextureTransfer.md).

When passing a [`Class.WrapTextureTransfer`](WrapTextureTransfer.md), first call
[`Class.WrapTextureTransfer:PrepareProjectionMeshDataAsync()`](WrapTextureTransfer.md) and wait for
it to complete successfully.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `projectionSource` (`EditableMesh | WrapTextureTransfer`) — The [`Class.EditableMesh`](EditableMesh.md) or prepared [`Class.WrapTextureTransfer`](WrapTextureTransfer.md) that provides the geometry and UV mapping for projection.
- `projection` (`ProjectionParams`) — Projection configuration dictionary including the following key-value pairs: - `Direction` ([`Datatype.Vector3`](../datatypes/Vector3.md)) where the projector is facing. - `Position` ([`Datatype.Vector3`](../datatypes/Vector3.md)) as the position in local space with   respect to the mesh. - `Size` ([`Datatype.Vector3`](../datatypes/Vector3.md)) as the size of the projector. - `Up` ([`Datatype.Vector3`](../datatypes/Vector3.md)) as the up vector of the projector in local   space with respect to the mesh.
- `brushConfig` (`BrushConfig`) — Brush configuration dictionary including the following key-value pairs: - `AlphaBlendType` ([`Enum.ImageAlphaType`](../enums/ImageAlphaType.md)) which determines how this   projection will blend alpha values. Default is   [`Enum.ImageAlphaType.Default`](../enums/ImageAlphaType.md). - `ColorBlendType` ([`Enum.ImageCombineType`](../enums/ImageCombineType.md)) which determines how this   projection will blend color values. Default is   [`Enum.ImageCombineType.AlphaBlend`](../enums/ImageCombineType.md). - `Decal` (`EditableImage`) as the image used for projection. - `FadeAngle` (number) as the angle in degrees for the projection   edges to start to fall off. The projection will be fully faded out   at 90 degrees. An angle of 0 means fading starts immediately at 0   degrees and an angle of 90 means no fading but instead a hard edge   at 90 degrees. An angle of 70 degrees would mean the projection   starts to fade at 70 degrees and is fully faded out at 90 degrees. - `BlendIntensity` (number) as the value between `0` and `1` which   controls how much of the projection is blended into the resulting   image.

**Returns**

- `()`

### EditableImage:SampleImageProjected

Projects pixels from a texture into this `EditableImage` using an
[`Class.EditableMesh`](EditableMesh.md) or prepared [`Class.WrapTextureTransfer`](WrapTextureTransfer.md).

Projects the pixels in `sourceTexture`, using the geometry and UV mapping
of `projectionSource`, onto this `EditableImage`. `projectionSource`
accepts an [`Class.EditableMesh`](EditableMesh.md) or a [`Class.WrapTextureTransfer`](WrapTextureTransfer.md). This is
the inverse of
[`DrawImageProjected()`](EditableImage.md): it reads
from the mesh texture and writes the sampled pixels into this image in
place.

Only mesh surfaces facing the projector and within the projection volume
are sampled. When multiple mesh surfaces project to the same destination
pixel, the closest surface is used. This makes the method suitable for
sampling a brush-sized region, modifying it in place, and then using
[`DrawImageProjected()`](EditableImage.md) to write
it back onto a texture.

When passing a [`Class.WrapTextureTransfer`](WrapTextureTransfer.md), first call
[`Class.WrapTextureTransfer:PrepareProjectionMeshDataAsync()`](WrapTextureTransfer.md) and wait for
it to complete successfully.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `projectionSource` (`EditableMesh | WrapTextureTransfer`) — The [`Class.EditableMesh`](EditableMesh.md) or prepared [`Class.WrapTextureTransfer`](WrapTextureTransfer.md) that maps `sourceTexture` onto the surface being sampled.
- `sourceTexture` (`EditableImage`) — The `EditableImage` from which pixels are sampled.
- `projectionConfig` (`ProjectionParams`) — Projection configuration dictionary containing the following key-value pairs: - `Direction` ([`Datatype.Vector3`](../datatypes/Vector3.md)) where the projector is facing. - `Position` ([`Datatype.Vector3`](../datatypes/Vector3.md)) as the projector position in local   space with respect to the mesh. - `Size` ([`Datatype.Vector3`](../datatypes/Vector3.md)) as the size of the projector. The **X**   and **Y** components specify its dimensions, while the **Z**   component specifies the projection depth. - `Up` ([`Datatype.Vector3`](../datatypes/Vector3.md)) as the up vector of the projector in local   space with respect to the mesh.
- `brushConfig` (`SampleImageProjectedBrushConfig`) — Brush configuration dictionary containing the following key-value pairs: - `AlphaBlendType` ([`Enum.ImageAlphaType`](../enums/ImageAlphaType.md)) which determines how the   sampled alpha values are blended. - `ColorBlendType` ([`Enum.ImageCombineType`](../enums/ImageCombineType.md)) which determines how the   sampled color values are blended. - `FadeAngle` (number) as the angle in degrees at which the projection   begins to fade based on the surface normal. A value of `180` applies   no normal-angle fade.

**Returns**

- `()`

### EditableImage:DrawImageTransformed

Draws an image into this `EditableImage` with transformations including
scaling and rotation, placing it at the specified position.

This method lets you draw an `EditableImage` into this `EditableImage`
with transformations applied, such as scaling and rotation. The position
parameter specifies where the pivot point of the source image will be
placed on this image after transformations. Positions outside the canvas
bounds are allowed such that only part of the new image is drawn.

- **Code samples:** EditableImage-DrawImageTransformed, EditableImage-DrawImageTransformed-Crop
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `position` (`Vector2`) — Position in pixels where the pivot point of the source image will be placed on this image.
- `scale` (`Vector2`) — Scaling factors for the source image along the X and Y axes.
- `rotation` (`float`) — The rotation angle in degrees, applied around the pivot point of the source image.
- `image` (`EditableImage`) — The source `EditableImage` to be drawn into this image.
- `options` (`Dictionary?`) — Optional dictionary for additional configuration: - `CombineType`: Specifies how the pixels of the source image blend   with those of the destination. Default is   [`Enum.ImageCombineType.AlphaBlend`](../enums/ImageCombineType.md). - `SamplingMode`: Specifies the sampling method (e.g. `Default` for   bilinear or `Pixelated` for nearest neighbor). Default is   [`Enum.ResamplerMode.Default`](../enums/ResamplerMode.md). - `PivotPoint`: Specifies the pivot point within the source image for   scaling and rotation. Default is the center of the source image   (i.e. `Image.Size / 2`). - `AlphaBlendType`: Determines how this draw will blend alpha values.   Default is [`Enum.ImageAlphaType.Default`](../enums/ImageAlphaType.md).

**Returns**

- `()`

### EditableImage:DrawLine

Draws a line between two provided points.

Draws a line on the `EditableImage` one pixel thick between the two
provided points.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `p1` (`Vector2`) — Start point of the line.
- `p2` (`Vector2`) — End point of the line.
- `color` (`Color3`) — Color of the line.
- `transparency` (`float`, default `0`) — Transparency of the line. Default is `0`.
- `combineType` (`ImageCombineType`, default `Overwrite`) — How the drawn pixels (source) are combined with the existing pixels of this image (destination). Default is [`Enum.ImageCombineType.Overwrite`](../enums/ImageCombineType.md).
- `antiAliasing` (`AntiAliasing`, default `Enabled`) — Determines whether anti-aliasing is applied to the line. When set to [`Enum.AntiAliasing.Enabled`](../enums/AntiAliasing.md), line edges are soft. When set to [`Enum.AntiAliasing.Disabled`](../enums/AntiAliasing.md), line edges are hard.
- `alphaBlendType` (`ImageAlphaType`, default `Default`) — Determines how this draw will blend alpha values.

**Returns**

- `()`

### EditableImage:DrawRectangle

Draws a rectangle of the given size at the given top-left position.

Draws a rectangle on the `EditableImage` of the given size at the given
top-left position.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `position` (`Vector2`) — Position of the top-left of the rectangle. Unlike other drawing methods, this cannot be outside the canvas bounds of the `EditableImage`.
- `size` (`Vector2`) — Size of the rectangle to draw, in pixels.
- `color` (`Color3`) — Color of the rectangle.
- `transparency` (`float`, default `0`) — Transparency of the rectangle. Default is `0`.
- `combineType` (`ImageCombineType`, default `Overwrite`) — How the drawn pixels (source) are combined with the existing pixels of this image (destination). Default is [`Enum.ImageCombineType.Overwrite`](../enums/ImageCombineType.md).
- `alphaBlendType` (`ImageAlphaType`, default `Default`) — Determines how this draw will blend alpha values.

**Returns**

- `()`

### EditableImage:ReadPixelsBuffer

Reads a rectangular region of pixels into a buffer.

Reads a rectangular region of pixels from an `EditableImage` and returns
it as a buffer. Each number in the buffer is a single byte, with pixels
stored in a sequence of four bytes (red, green, blue, and alpha).

Note that this method uses alpha instead of transparency, unlike the
`EditableImage` drawing methods.

- **Tags:** CustomLuaState
- **Code samples:** EditableImage-ReadPixels1
- **security:** None
- **thread_safety:** Safe
- **capabilities:** DynamicGeneration

**Parameters**

- `position` (`Vector2`) — Top-left corner of the rectangular region of pixels to read.
- `size` (`Vector2`) — Size of the rectangular region of pixels to read.

**Returns**

- `buffer` — Buffer where each pixel is represented by four bytes (red, green, blue and alpha respectively). The length of the buffer can be calculated as `Size.X * Size.Y * 4` bytes.

### EditableImage:WritePixelsBuffer

Writes a rectangular region of pixels into the image.

Writes a rectangular region of pixels to an `EditableImage` from a buffer.
Each number in the buffer is a single byte, with pixels stored in a
sequence of four bytes (red, green, blue, and alpha).

Note that this method uses alpha instead of transparency, unlike the
`EditableImage` drawing methods.

- **Tags:** CustomLuaState
- **Code samples:** EditableImage-ReadPixelsWritePixels1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `position` (`Vector2`) — Top-left corner of the rectangular region to draw the pixels into.
- `size` (`Vector2`) — Size of the rectangular region of pixels to write.
- `buffer` (`buffer`) — A buffer where each pixel is represented by four bytes (red, green, blue, and alpha respectively). The length of the buffer should be `Size.X * Size.Y * 4` bytes.

**Returns**

- `()`
