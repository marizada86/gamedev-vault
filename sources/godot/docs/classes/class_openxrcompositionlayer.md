---
title: "OpenXRCompositionLayer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrcompositionlayer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrcompositionlayer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrcompositionlayer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 15aee4b2b77ccaa10a9f1c84a85a050df59877d98613f7a3594f696efd77ace9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRCompositionLayer

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [OpenXRCompositionLayerCylinder](class_openxrcompositionlayercylinder.md), [OpenXRCompositionLayerEquirect](class_openxrcompositionlayerequirect.md), [OpenXRCompositionLayerQuad](class_openxrcompositionlayerquad.md)

The parent class of all OpenXR composition layer nodes.

## Description

Composition layers allow 2D viewports to be displayed inside of the headset by the XR compositor through special projections that retain their quality. This allows for rendering clear text while keeping the layer at a native resolution.

**Note:** If the OpenXR runtime doesn't support the given composition layer type, a fallback mesh can be generated with a [ViewportTexture](class_viewporttexture.md), in order to emulate the composition layer.

## Properties

| [bool](class_bool.md) | [alpha_blend](class_openxrcompositionlayer.md) | `false` |
| --- | --- | --- |
| [Vector2i](class_vector2i.md) | [android_surface_size](class_openxrcompositionlayer.md) | `Vector2i(1024, 1024)` |
| [bool](class_bool.md) | [enable_hole_punch](class_openxrcompositionlayer.md) | `false` |
| [EyeVisibility](class_openxrcompositionlayer.md) | [eye_visibility](class_openxrcompositionlayer.md) | `0` |
| [SubViewport](class_subviewport.md) | [layer_viewport](class_openxrcompositionlayer.md) |  |
| [bool](class_bool.md) | [protected_content](class_openxrcompositionlayer.md) | `false` |
| [int](class_int.md) | [sort_order](class_openxrcompositionlayer.md) | `1` |
| [Swizzle](class_openxrcompositionlayer.md) | [swapchain_state_alpha_swizzle](class_openxrcompositionlayer.md) | `3` |
| [Swizzle](class_openxrcompositionlayer.md) | [swapchain_state_blue_swizzle](class_openxrcompositionlayer.md) | `2` |
| [Color](class_color.md) | [swapchain_state_border_color](class_openxrcompositionlayer.md) | `Color(0, 0, 0, 0)` |
| [Swizzle](class_openxrcompositionlayer.md) | [swapchain_state_green_swizzle](class_openxrcompositionlayer.md) | `1` |
| [Wrap](class_openxrcompositionlayer.md) | [swapchain_state_horizontal_wrap](class_openxrcompositionlayer.md) | `0` |
| [Filter](class_openxrcompositionlayer.md) | [swapchain_state_mag_filter](class_openxrcompositionlayer.md) | `1` |
| [float](class_float.md) | [swapchain_state_max_anisotropy](class_openxrcompositionlayer.md) | `1.0` |
| [Filter](class_openxrcompositionlayer.md) | [swapchain_state_min_filter](class_openxrcompositionlayer.md) | `1` |
| [MipmapMode](class_openxrcompositionlayer.md) | [swapchain_state_mipmap_mode](class_openxrcompositionlayer.md) | `2` |
| [Swizzle](class_openxrcompositionlayer.md) | [swapchain_state_red_swizzle](class_openxrcompositionlayer.md) | `0` |
| [Wrap](class_openxrcompositionlayer.md) | [swapchain_state_vertical_wrap](class_openxrcompositionlayer.md) | `0` |
| [bool](class_bool.md) | [use_android_surface](class_openxrcompositionlayer.md) | `false` |

## Methods

| [JavaObject](class_javaobject.md) | [get_android_surface](class_openxrcompositionlayer.md)() |
| --- | --- |
| [Vector2](class_vector2.md) | [intersects_ray](class_openxrcompositionlayer.md)(origin\: [Vector3](class_vector3.md), direction\: [Vector3](class_vector3.md)) \|const\| |
| [bool](class_bool.md) | [is_natively_supported](class_openxrcompositionlayer.md)() \|const\| |

----

## Enumerations

enum **Filter**: [🔗](class_openxrcompositionlayer.md)

[Filter](class_openxrcompositionlayer.md) **FILTER_NEAREST** = `0`

Perform nearest-neighbor filtering when sampling the texture.

[Filter](class_openxrcompositionlayer.md) **FILTER_LINEAR** = `1`

Perform linear filtering when sampling the texture.

[Filter](class_openxrcompositionlayer.md) **FILTER_CUBIC** = `2`

Perform cubic filtering when sampling the texture.

----

enum **MipmapMode**: [🔗](class_openxrcompositionlayer.md)

[MipmapMode](class_openxrcompositionlayer.md) **MIPMAP_MODE_DISABLED** = `0`

Disable mipmapping.

**Note:** Mipmapping can only be disabled in the Compatibility renderer.

[MipmapMode](class_openxrcompositionlayer.md) **MIPMAP_MODE_NEAREST** = `1`

Use the mipmap of the nearest resolution.

[MipmapMode](class_openxrcompositionlayer.md) **MIPMAP_MODE_LINEAR** = `2`

Use linear interpolation of the two mipmaps of the nearest resolution.

----

enum **Wrap**: [🔗](class_openxrcompositionlayer.md)

[Wrap](class_openxrcompositionlayer.md) **WRAP_CLAMP_TO_BORDER** = `0`

Clamp the texture to its specified border color.

[Wrap](class_openxrcompositionlayer.md) **WRAP_CLAMP_TO_EDGE** = `1`

Clamp the texture to its edge color.

[Wrap](class_openxrcompositionlayer.md) **WRAP_REPEAT** = `2`

Repeat the texture infinitely.

[Wrap](class_openxrcompositionlayer.md) **WRAP_MIRRORED_REPEAT** = `3`

Repeat the texture infinitely, mirroring it on each repeat.

[Wrap](class_openxrcompositionlayer.md) **WRAP_MIRROR_CLAMP_TO_EDGE** = `4`

Mirror the texture once and then clamp the texture to its edge color.

**Note:** This wrap mode is not available in the Compatibility renderer.

----

enum **Swizzle**: [🔗](class_openxrcompositionlayer.md)

[Swizzle](class_openxrcompositionlayer.md) **SWIZZLE_RED** = `0`

Maps a color channel to the value of the red channel.

[Swizzle](class_openxrcompositionlayer.md) **SWIZZLE_GREEN** = `1`

Maps a color channel to the value of the green channel.

[Swizzle](class_openxrcompositionlayer.md) **SWIZZLE_BLUE** = `2`

Maps a color channel to the value of the blue channel.

[Swizzle](class_openxrcompositionlayer.md) **SWIZZLE_ALPHA** = `3`

Maps a color channel to the value of the alpha channel.

[Swizzle](class_openxrcompositionlayer.md) **SWIZZLE_ZERO** = `4`

Maps a color channel to the value of zero.

[Swizzle](class_openxrcompositionlayer.md) **SWIZZLE_ONE** = `5`

Maps a color channel to the value of one.

----

enum **EyeVisibility**: [🔗](class_openxrcompositionlayer.md)

[EyeVisibility](class_openxrcompositionlayer.md) **EYE_VISIBILITY_BOTH** = `0`

The layer is visible to both the left and right eyes.

[EyeVisibility](class_openxrcompositionlayer.md) **EYE_VISIBILITY_LEFT** = `1`

The layer is visible only to the left eye.

[EyeVisibility](class_openxrcompositionlayer.md) **EYE_VISIBILITY_RIGHT** = `2`

The layer is visible only to the right eye.

----

## Property Descriptions

[bool](class_bool.md) **alpha_blend** = `false` [🔗](class_openxrcompositionlayer.md)

- |void| **set_alpha_blend**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_alpha_blend**()

Enables the blending the layer using its alpha channel.

Can be combined with [Viewport.transparent_bg](class_viewport.md) to give the layer a transparent background.

----

[Vector2i](class_vector2i.md) **android_surface_size** = `Vector2i(1024, 1024)` [🔗](class_openxrcompositionlayer.md)

- |void| **set_android_surface_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_android_surface_size**()

The size of the Android surface to create if [use_android_surface](class_openxrcompositionlayer.md) is enabled.

----

[bool](class_bool.md) **enable_hole_punch** = `false` [🔗](class_openxrcompositionlayer.md)

- |void| **set_enable_hole_punch**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_hole_punch**()

Enables a technique called "hole punching", which allows putting the composition layer behind the main projection layer (i.e. setting [sort_order](class_openxrcompositionlayer.md) to a negative value) while "punching a hole" through everything rendered by Godot so that the layer is still visible.

This can be used to create the illusion that the composition layer exists in the same 3D space as everything rendered by Godot, allowing objects to appear to pass both behind or in front of the composition layer.

----

[EyeVisibility](class_openxrcompositionlayer.md) **eye_visibility** = `0` [🔗](class_openxrcompositionlayer.md)

- |void| **set_eye_visibility**(value\: [EyeVisibility](class_openxrcompositionlayer.md))
- [EyeVisibility](class_openxrcompositionlayer.md) **get_eye_visibility**()

The eye(s) the composition layer is visible to.

**Note:** Not all composition layer types or runtimes support restricting visibility to a single eye.

----

[SubViewport](class_subviewport.md) **layer_viewport** [🔗](class_openxrcompositionlayer.md)

- |void| **set_layer_viewport**(value\: [SubViewport](class_subviewport.md))
- [SubViewport](class_subviewport.md) **get_layer_viewport**()

The [SubViewport](class_subviewport.md) to render on the composition layer.

----

[bool](class_bool.md) **protected_content** = `false` [🔗](class_openxrcompositionlayer.md)

- |void| **set_protected_content**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_protected_content**()

If enabled, the OpenXR swapchain will be created with the `XR_SWAPCHAIN_CREATE_PROTECTED_CONTENT_BIT` flag, which will protect its contents from CPU access.

When used with an Android Surface, this may allow DRM content to be presented, and will only take effect when the Surface is first created; later changes to this property will have no effect.

----

[int](class_int.md) **sort_order** = `1` [🔗](class_openxrcompositionlayer.md)

- |void| **set_sort_order**(value\: [int](class_int.md))
- [int](class_int.md) **get_sort_order**()

The sort order for this composition layer. Higher numbers will be shown in front of lower numbers.

**Note:** This will have no effect if a fallback mesh is being used.

----

[Swizzle](class_openxrcompositionlayer.md) **swapchain_state_alpha_swizzle** = `3` [🔗](class_openxrcompositionlayer.md)

- |void| **set_alpha_swizzle**(value\: [Swizzle](class_openxrcompositionlayer.md))
- [Swizzle](class_openxrcompositionlayer.md) **get_alpha_swizzle**()

The swizzle value for the alpha channel of the swapchain state.

**Note:** This property only has an effect on devices that support the OpenXR XR_FB_swapchain_update_state OpenGLES/Vulkan extensions.

----

[Swizzle](class_openxrcompositionlayer.md) **swapchain_state_blue_swizzle** = `2` [🔗](class_openxrcompositionlayer.md)

- |void| **set_blue_swizzle**(value\: [Swizzle](class_openxrcompositionlayer.md))
- [Swizzle](class_openxrcompositionlayer.md) **get_blue_swizzle**()

The swizzle value for the blue channel of the swapchain state.

**Note:** This property only has an effect on devices that support the OpenXR XR_FB_swapchain_update_state OpenGLES/Vulkan extensions.

----

[Color](class_color.md) **swapchain_state_border_color** = `Color(0, 0, 0, 0)` [🔗](class_openxrcompositionlayer.md)

- |void| **set_border_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_border_color**()

The border color of the swapchain state that is used when the wrap mode clamps to the border.

**Note:** This property only has an effect on devices that support the OpenXR XR_FB_swapchain_update_state OpenGLES/Vulkan extensions.

----

[Swizzle](class_openxrcompositionlayer.md) **swapchain_state_green_swizzle** = `1` [🔗](class_openxrcompositionlayer.md)

- |void| **set_green_swizzle**(value\: [Swizzle](class_openxrcompositionlayer.md))
- [Swizzle](class_openxrcompositionlayer.md) **get_green_swizzle**()

The swizzle value for the green channel of the swapchain state.

**Note:** This property only has an effect on devices that support the OpenXR XR_FB_swapchain_update_state OpenGLES/Vulkan extensions.

----

[Wrap](class_openxrcompositionlayer.md) **swapchain_state_horizontal_wrap** = `0` [🔗](class_openxrcompositionlayer.md)

- |void| **set_horizontal_wrap**(value\: [Wrap](class_openxrcompositionlayer.md))
- [Wrap](class_openxrcompositionlayer.md) **get_horizontal_wrap**()

The horizontal wrap mode of the swapchain state.

**Note:** This property only has an effect on devices that support the OpenXR XR_FB_swapchain_update_state OpenGLES/Vulkan extensions.

----

[Filter](class_openxrcompositionlayer.md) **swapchain_state_mag_filter** = `1` [🔗](class_openxrcompositionlayer.md)

- |void| **set_mag_filter**(value\: [Filter](class_openxrcompositionlayer.md))
- [Filter](class_openxrcompositionlayer.md) **get_mag_filter**()

The magnification filter of the swapchain state.

**Note:** This property only has an effect on devices that support the OpenXR XR_FB_swapchain_update_state OpenGLES/Vulkan extensions.

----

[float](class_float.md) **swapchain_state_max_anisotropy** = `1.0` [🔗](class_openxrcompositionlayer.md)

- |void| **set_max_anisotropy**(value\: [float](class_float.md))
- [float](class_float.md) **get_max_anisotropy**()

The max anisotropy of the swapchain state.

**Note:** This property only has an effect on devices that support the OpenXR XR_FB_swapchain_update_state OpenGLES/Vulkan extensions.

----

[Filter](class_openxrcompositionlayer.md) **swapchain_state_min_filter** = `1` [🔗](class_openxrcompositionlayer.md)

- |void| **set_min_filter**(value\: [Filter](class_openxrcompositionlayer.md))
- [Filter](class_openxrcompositionlayer.md) **get_min_filter**()

The minification filter of the swapchain state.

**Note:** This property only has an effect on devices that support the OpenXR XR_FB_swapchain_update_state OpenGLES/Vulkan extensions.

----

[MipmapMode](class_openxrcompositionlayer.md) **swapchain_state_mipmap_mode** = `2` [🔗](class_openxrcompositionlayer.md)

- |void| **set_mipmap_mode**(value\: [MipmapMode](class_openxrcompositionlayer.md))
- [MipmapMode](class_openxrcompositionlayer.md) **get_mipmap_mode**()

The mipmap mode of the swapchain state.

**Note:** This property only has an effect on devices that support the OpenXR XR_FB_swapchain_update_state OpenGLES/Vulkan extensions.

----

[Swizzle](class_openxrcompositionlayer.md) **swapchain_state_red_swizzle** = `0` [🔗](class_openxrcompositionlayer.md)

- |void| **set_red_swizzle**(value\: [Swizzle](class_openxrcompositionlayer.md))
- [Swizzle](class_openxrcompositionlayer.md) **get_red_swizzle**()

The swizzle value for the red channel of the swapchain state.

**Note:** This property only has an effect on devices that support the OpenXR XR_FB_swapchain_update_state OpenGLES/Vulkan extensions.

----

[Wrap](class_openxrcompositionlayer.md) **swapchain_state_vertical_wrap** = `0` [🔗](class_openxrcompositionlayer.md)

- |void| **set_vertical_wrap**(value\: [Wrap](class_openxrcompositionlayer.md))
- [Wrap](class_openxrcompositionlayer.md) **get_vertical_wrap**()

The vertical wrap mode of the swapchain state.

**Note:** This property only has an effect on devices that support the OpenXR XR_FB_swapchain_update_state OpenGLES/Vulkan extensions.

----

[bool](class_bool.md) **use_android_surface** = `false` [🔗](class_openxrcompositionlayer.md)

- |void| **set_use_android_surface**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_android_surface**()

If enabled, an Android surface will be created (with the dimensions from [android_surface_size](class_openxrcompositionlayer.md)) which will provide the 2D content for the composition layer, rather than using [layer_viewport](class_openxrcompositionlayer.md).

See [get_android_surface()](class_openxrcompositionlayer.md) for information about how to get the surface so that your application can draw to it.

**Note:** This will only work in Android builds.

----

## Method Descriptions

[JavaObject](class_javaobject.md) **get_android_surface**() [🔗](class_openxrcompositionlayer.md)

Returns a [JavaObject](class_javaobject.md) representing an `android.view.Surface` if [use_android_surface](class_openxrcompositionlayer.md) is enabled and OpenXR has created the surface. Otherwise, this will return `null`.

**Note:** The surface can only be created during an active OpenXR session. So, if [use_android_surface](class_openxrcompositionlayer.md) is enabled outside of an OpenXR session, it won't be created until a new session fully starts.

----

[Vector2](class_vector2.md) **intersects_ray**(origin\: [Vector3](class_vector3.md), direction\: [Vector3](class_vector3.md)) |const| [🔗](class_openxrcompositionlayer.md)

Returns UV coordinates where the given ray intersects with the composition layer. `origin` and `direction` must be in global space.

Returns `Vector2(-1.0, -1.0)` if the ray doesn't intersect.

----

[bool](class_bool.md) **is_natively_supported**() |const| [🔗](class_openxrcompositionlayer.md)

Returns `true` if the OpenXR runtime natively supports this composition layer type.

**Note:** This will only return an accurate result after the OpenXR session has started.
