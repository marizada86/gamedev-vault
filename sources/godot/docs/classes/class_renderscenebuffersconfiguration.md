---
title: "RenderSceneBuffersConfiguration"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_renderscenebuffersconfiguration.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_renderscenebuffersconfiguration.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_renderscenebuffersconfiguration.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 30ccd31358c894baa8c85181a054c7521fe5318179c1575eb83db0ed3539fab4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RenderSceneBuffersConfiguration

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Configuration object used to setup a [RenderSceneBuffers](class_renderscenebuffers.md) object.

## Description

This configuration object is created and populated by the render engine on a viewport change and used to (re)configure a [RenderSceneBuffers](class_renderscenebuffers.md) object.

## Properties

| [ViewportAnisotropicFiltering](class_renderingserver.md) | [anisotropic_filtering_level](class_renderscenebuffersconfiguration.md) | `2` |
| --- | --- | --- |
| [float](class_float.md) | [fsr_sharpness](class_renderscenebuffersconfiguration.md) | `0.0` |
| [Vector2i](class_vector2i.md) | [internal_size](class_renderscenebuffersconfiguration.md) | `Vector2i(0, 0)` |
| [ViewportMSAA](class_renderingserver.md) | [msaa_3d](class_renderscenebuffersconfiguration.md) | `0` |
| [RID](class_rid.md) | [render_target](class_renderscenebuffersconfiguration.md) | `RID()` |
| [ViewportScaling3DMode](class_renderingserver.md) | [scaling_3d_mode](class_renderscenebuffersconfiguration.md) | `255` |
| [ViewportScreenSpaceAA](class_renderingserver.md) | [screen_space_aa](class_renderscenebuffersconfiguration.md) | `0` |
| [Vector2i](class_vector2i.md) | [target_size](class_renderscenebuffersconfiguration.md) | `Vector2i(0, 0)` |
| [float](class_float.md) | [texture_mipmap_bias](class_renderscenebuffersconfiguration.md) | `0.0` |
| [int](class_int.md) | [view_count](class_renderscenebuffersconfiguration.md) | `1` |

----

## Property Descriptions

[ViewportAnisotropicFiltering](class_renderingserver.md) **anisotropic_filtering_level** = `2` [🔗](class_renderscenebuffersconfiguration.md)

- |void| **set_anisotropic_filtering_level**(value\: [ViewportAnisotropicFiltering](class_renderingserver.md))
- [ViewportAnisotropicFiltering](class_renderingserver.md) **get_anisotropic_filtering_level**()

Level of the anisotropic filter.

----

[float](class_float.md) **fsr_sharpness** = `0.0` [🔗](class_renderscenebuffersconfiguration.md)

- |void| **set_fsr_sharpness**(value\: [float](class_float.md))
- [float](class_float.md) **get_fsr_sharpness**()

FSR Sharpness applicable if FSR upscaling is used.

----

[Vector2i](class_vector2i.md) **internal_size** = `Vector2i(0, 0)` [🔗](class_renderscenebuffersconfiguration.md)

- |void| **set_internal_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_internal_size**()

The size of the 3D render buffer used for rendering.

----

[ViewportMSAA](class_renderingserver.md) **msaa_3d** = `0` [🔗](class_renderscenebuffersconfiguration.md)

- |void| **set_msaa_3d**(value\: [ViewportMSAA](class_renderingserver.md))
- [ViewportMSAA](class_renderingserver.md) **get_msaa_3d**()

The MSAA mode we're using for 3D rendering.

----

[RID](class_rid.md) **render_target** = `RID()` [🔗](class_renderscenebuffersconfiguration.md)

- |void| **set_render_target**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_render_target**()

The render target associated with these buffer.

----

[ViewportScaling3DMode](class_renderingserver.md) **scaling_3d_mode** = `255` [🔗](class_renderscenebuffersconfiguration.md)

- |void| **set_scaling_3d_mode**(value\: [ViewportScaling3DMode](class_renderingserver.md))
- [ViewportScaling3DMode](class_renderingserver.md) **get_scaling_3d_mode**()

The requested scaling mode with which we upscale/downscale if [internal_size](class_renderscenebuffersconfiguration.md) and [target_size](class_renderscenebuffersconfiguration.md) are not equal.

----

[ViewportScreenSpaceAA](class_renderingserver.md) **screen_space_aa** = `0` [🔗](class_renderscenebuffersconfiguration.md)

- |void| **set_screen_space_aa**(value\: [ViewportScreenSpaceAA](class_renderingserver.md))
- [ViewportScreenSpaceAA](class_renderingserver.md) **get_screen_space_aa**()

The requested screen space AA applied in post processing.

----

[Vector2i](class_vector2i.md) **target_size** = `Vector2i(0, 0)` [🔗](class_renderscenebuffersconfiguration.md)

- |void| **set_target_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_target_size**()

The target (upscale) size if scaling is used.

----

[float](class_float.md) **texture_mipmap_bias** = `0.0` [🔗](class_renderscenebuffersconfiguration.md)

- |void| **set_texture_mipmap_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_texture_mipmap_bias**()

Bias applied to mipmaps.

**Note:** This property is only supported in the Forward+ and Mobile renderers, not Compatibility. In Compatibility, this property is always treated as if it was set to `0.0`.

----

[int](class_int.md) **view_count** = `1` [🔗](class_renderscenebuffersconfiguration.md)

- |void| **set_view_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_view_count**()

The number of views we're rendering.
