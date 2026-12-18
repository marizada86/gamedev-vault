---
title: "RenderSceneBuffersRD"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_renderscenebuffersrd.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_renderscenebuffersrd.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_renderscenebuffersrd.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3c9521089ee70d40cc0b2c01b875630863714d62fed36c6ac74d502b2aa1ecd0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RenderSceneBuffersRD

**Inherits:** [RenderSceneBuffers](class_renderscenebuffers.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Render scene buffer implementation for the RenderingDevice based renderers.

## Description

This object manages all 3D rendering buffers for the rendering device based renderers. An instance of this object is created for every viewport that has 3D rendering enabled. See also [RenderSceneBuffers](class_renderscenebuffers.md).

All buffers are organized in **contexts**. The default context is called **render_buffers** and can contain amongst others the color buffer, depth buffer, velocity buffers, VRS density map and MSAA variants of these buffers.

Buffers are only guaranteed to exist during rendering of the viewport.

**Note:** This is an internal rendering server object. Do not instantiate this class from a script.

## Methods

| \|void\| | [clear_context](class_renderscenebuffersrd.md)(context\: [StringName](class_stringname.md)) |
| --- | --- |
| [RID](class_rid.md) | [create_texture](class_renderscenebuffersrd.md)(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), data_format\: [DataFormat](class_renderingdevice.md), usage_bits\: [int](class_int.md), texture_samples\: [TextureSamples](class_renderingdevice.md), size\: [Vector2i](class_vector2i.md), layers\: [int](class_int.md), mipmaps\: [int](class_int.md), unique\: [bool](class_bool.md), discardable\: [bool](class_bool.md)) |
| [RID](class_rid.md) | [create_texture_from_format](class_renderscenebuffersrd.md)(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), format\: [RDTextureFormat](class_rdtextureformat.md), view\: [RDTextureView](class_rdtextureview.md), unique\: [bool](class_bool.md)) |
| [RID](class_rid.md) | [create_texture_view](class_renderscenebuffersrd.md)(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), view_name\: [StringName](class_stringname.md), view\: [RDTextureView](class_rdtextureview.md)) |
| [RID](class_rid.md) | [get_color_layer](class_renderscenebuffersrd.md)(layer\: [int](class_int.md), msaa\: [bool](class_bool.md) = false) |
| [RID](class_rid.md) | [get_color_texture](class_renderscenebuffersrd.md)(msaa\: [bool](class_bool.md) = false) |
| [RID](class_rid.md) | [get_depth_layer](class_renderscenebuffersrd.md)(layer\: [int](class_int.md), msaa\: [bool](class_bool.md) = false) |
| [RID](class_rid.md) | [get_depth_texture](class_renderscenebuffersrd.md)(msaa\: [bool](class_bool.md) = false) |
| [float](class_float.md) | [get_fsr_sharpness](class_renderscenebuffersrd.md)() \|const\| |
| [Vector2i](class_vector2i.md) | [get_internal_size](class_renderscenebuffersrd.md)() \|const\| |
| [ViewportMSAA](class_renderingserver.md) | [get_msaa_3d](class_renderscenebuffersrd.md)() \|const\| |
| [RID](class_rid.md) | [get_render_target](class_renderscenebuffersrd.md)() \|const\| |
| [ViewportScaling3DMode](class_renderingserver.md) | [get_scaling_3d_mode](class_renderscenebuffersrd.md)() \|const\| |
| [ViewportScreenSpaceAA](class_renderingserver.md) | [get_screen_space_aa](class_renderscenebuffersrd.md)() \|const\| |
| [Vector2i](class_vector2i.md) | [get_target_size](class_renderscenebuffersrd.md)() \|const\| |
| [RID](class_rid.md) | [get_texture](class_renderscenebuffersrd.md)(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md)) \|const\| |
| [RDTextureFormat](class_rdtextureformat.md) | [get_texture_format](class_renderscenebuffersrd.md)(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md)) \|const\| |
| [TextureSamples](class_renderingdevice.md) | [get_texture_samples](class_renderscenebuffersrd.md)() \|const\| |
| [RID](class_rid.md) | [get_texture_slice](class_renderscenebuffersrd.md)(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), layer\: [int](class_int.md), mipmap\: [int](class_int.md), layers\: [int](class_int.md), mipmaps\: [int](class_int.md)) |
| [Vector2i](class_vector2i.md) | [get_texture_slice_size](class_renderscenebuffersrd.md)(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), mipmap\: [int](class_int.md)) |
| [RID](class_rid.md) | [get_texture_slice_view](class_renderscenebuffersrd.md)(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), layer\: [int](class_int.md), mipmap\: [int](class_int.md), layers\: [int](class_int.md), mipmaps\: [int](class_int.md), view\: [RDTextureView](class_rdtextureview.md)) |
| [bool](class_bool.md) | [get_use_debanding](class_renderscenebuffersrd.md)() \|const\| |
| [bool](class_bool.md) | [get_use_taa](class_renderscenebuffersrd.md)() \|const\| |
| [RID](class_rid.md) | [get_velocity_layer](class_renderscenebuffersrd.md)(layer\: [int](class_int.md), msaa\: [bool](class_bool.md) = false) |
| [RID](class_rid.md) | [get_velocity_texture](class_renderscenebuffersrd.md)(msaa\: [bool](class_bool.md) = false) |
| [int](class_int.md) | [get_view_count](class_renderscenebuffersrd.md)() \|const\| |
| [bool](class_bool.md) | [has_texture](class_renderscenebuffersrd.md)(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md)) \|const\| |

----

## Method Descriptions

|void| **clear_context**(context\: [StringName](class_stringname.md)) [🔗](class_renderscenebuffersrd.md)

Frees all buffers related to this context.

----

[RID](class_rid.md) **create_texture**(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), data_format\: [DataFormat](class_renderingdevice.md), usage_bits\: [int](class_int.md), texture_samples\: [TextureSamples](class_renderingdevice.md), size\: [Vector2i](class_vector2i.md), layers\: [int](class_int.md), mipmaps\: [int](class_int.md), unique\: [bool](class_bool.md), discardable\: [bool](class_bool.md)) [🔗](class_renderscenebuffersrd.md)

Create a new texture with the given definition and cache this under the given name. Will return the existing texture if it already exists.

----

[RID](class_rid.md) **create_texture_from_format**(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), format\: [RDTextureFormat](class_rdtextureformat.md), view\: [RDTextureView](class_rdtextureview.md), unique\: [bool](class_bool.md)) [🔗](class_renderscenebuffersrd.md)

Create a new texture using the given format and view and cache this under the given name. Will return the existing texture if it already exists.

----

[RID](class_rid.md) **create_texture_view**(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), view_name\: [StringName](class_stringname.md), view\: [RDTextureView](class_rdtextureview.md)) [🔗](class_renderscenebuffersrd.md)

Create a new texture view for an existing texture and cache this under the given `view_name`. Will return the existing texture view if it already exists. Will error if the source texture doesn't exist.

----

[RID](class_rid.md) **get_color_layer**(layer\: [int](class_int.md), msaa\: [bool](class_bool.md) = false) [🔗](class_renderscenebuffersrd.md)

Returns the specified layer from the color texture we are rendering 3D content to.

If `msaa` is `true` and MSAA is enabled, this returns the MSAA variant of the buffer.

----

[RID](class_rid.md) **get_color_texture**(msaa\: [bool](class_bool.md) = false) [🔗](class_renderscenebuffersrd.md)

Returns the color texture we are rendering 3D content to. If multiview is used this will be a texture array with all views.

If `msaa` is `true` and MSAA is enabled, this returns the MSAA variant of the buffer.

----

[RID](class_rid.md) **get_depth_layer**(layer\: [int](class_int.md), msaa\: [bool](class_bool.md) = false) [🔗](class_renderscenebuffersrd.md)

Returns the specified layer from the depth texture we are rendering 3D content to.

If `msaa` is `true` and MSAA is enabled, this returns the MSAA variant of the buffer.

----

[RID](class_rid.md) **get_depth_texture**(msaa\: [bool](class_bool.md) = false) [🔗](class_renderscenebuffersrd.md)

Returns the depth texture we are rendering 3D content to. If multiview is used this will be a texture array with all views.

If `msaa` is `true` and MSAA is enabled, this returns the MSAA variant of the buffer.

----

[float](class_float.md) **get_fsr_sharpness**() |const| [🔗](class_renderscenebuffersrd.md)

Returns the FSR sharpness value used while rendering the 3D content (if [get_scaling_3d_mode()](class_renderscenebuffersrd.md) is an FSR mode).

----

[Vector2i](class_vector2i.md) **get_internal_size**() |const| [🔗](class_renderscenebuffersrd.md)

Returns the internal size of the render buffer (size before upscaling) with which textures are created by default.

----

[ViewportMSAA](class_renderingserver.md) **get_msaa_3d**() |const| [🔗](class_renderscenebuffersrd.md)

Returns the applied 3D MSAA mode for this viewport.

----

[RID](class_rid.md) **get_render_target**() |const| [🔗](class_renderscenebuffersrd.md)

Returns the render target associated with this buffers object.

----

[ViewportScaling3DMode](class_renderingserver.md) **get_scaling_3d_mode**() |const| [🔗](class_renderscenebuffersrd.md)

Returns the scaling mode used for upscaling.

----

[ViewportScreenSpaceAA](class_renderingserver.md) **get_screen_space_aa**() |const| [🔗](class_renderscenebuffersrd.md)

Returns the screen-space antialiasing method applied.

----

[Vector2i](class_vector2i.md) **get_target_size**() |const| [🔗](class_renderscenebuffersrd.md)

Returns the target size of the render buffer (size after upscaling).

----

[RID](class_rid.md) **get_texture**(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md)) |const| [🔗](class_renderscenebuffersrd.md)

Returns a cached texture with this name.

----

[RDTextureFormat](class_rdtextureformat.md) **get_texture_format**(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md)) |const| [🔗](class_renderscenebuffersrd.md)

Returns the texture format information with which a cached texture was created.

----

[TextureSamples](class_renderingdevice.md) **get_texture_samples**() |const| [🔗](class_renderscenebuffersrd.md)

Returns the number of MSAA samples used.

----

[RID](class_rid.md) **get_texture_slice**(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), layer\: [int](class_int.md), mipmap\: [int](class_int.md), layers\: [int](class_int.md), mipmaps\: [int](class_int.md)) [🔗](class_renderscenebuffersrd.md)

Returns a specific slice (layer or mipmap) for a cached texture.

----

[Vector2i](class_vector2i.md) **get_texture_slice_size**(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), mipmap\: [int](class_int.md)) [🔗](class_renderscenebuffersrd.md)

Returns the texture size of a given slice of a cached texture.

----

[RID](class_rid.md) **get_texture_slice_view**(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), layer\: [int](class_int.md), mipmap\: [int](class_int.md), layers\: [int](class_int.md), mipmaps\: [int](class_int.md), view\: [RDTextureView](class_rdtextureview.md)) [🔗](class_renderscenebuffersrd.md)

Returns a specific view of a slice (layer or mipmap) for a cached texture.

----

[bool](class_bool.md) **get_use_debanding**() |const| [🔗](class_renderscenebuffersrd.md)

Returns `true` if debanding is enabled.

----

[bool](class_bool.md) **get_use_taa**() |const| [🔗](class_renderscenebuffersrd.md)

Returns `true` if TAA is enabled.

----

[RID](class_rid.md) **get_velocity_layer**(layer\: [int](class_int.md), msaa\: [bool](class_bool.md) = false) [🔗](class_renderscenebuffersrd.md)

Returns the specified layer from the velocity texture we are rendering 3D content to.

----

[RID](class_rid.md) **get_velocity_texture**(msaa\: [bool](class_bool.md) = false) [🔗](class_renderscenebuffersrd.md)

Returns the velocity texture we are rendering 3D content to. If multiview is used this will be a texture array with all views.

If `msaa` is **true** and MSAA is enabled, this returns the MSAA variant of the buffer.

----

[int](class_int.md) **get_view_count**() |const| [🔗](class_renderscenebuffersrd.md)

Returns the view count for the associated viewport.

----

[bool](class_bool.md) **has_texture**(context\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md)) |const| [🔗](class_renderscenebuffersrd.md)

Returns `true` if a cached texture exists for this name.
