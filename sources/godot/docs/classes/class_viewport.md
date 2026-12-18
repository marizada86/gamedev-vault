---
title: "Viewport"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_viewport.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_viewport.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_viewport.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ac5ac8222527c12797fd5096a306d44985a7dfd5383ee7d277372c1818f21787
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Viewport

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [SubViewport](class_subviewport.md), [Window](class_window.md)

Abstract base class for viewports. Encapsulates drawing and interaction with a game world.

## Description

A **Viewport** creates a different view into the screen, or a sub-view inside another viewport. Child 2D nodes will display on it, and child Camera3D 3D nodes will render on it too.

Optionally, a viewport can have its own 2D or 3D world, so it doesn't share what it draws with other viewports.

Viewports can also choose to be audio listeners, so they generate positional audio depending on a 2D or 3D camera child of it.

Also, viewports can be assigned to different screens in case the devices have multiple screens.

Finally, viewports can also behave as render targets, in which case they will not be visible unless the associated texture is used to draw.

## Tutorials

- [Using Viewports](../tutorials/rendering/viewports.md)

- [Viewport and canvas transforms](../tutorials/2d/2d_transforms.md)

- [GUI in 3D Viewport Demo](https://store.godotengine.org/asset/godot-foundation/gui-in-3d-demo/)

- [3D in 2D Viewport Demo](https://store.godotengine.org/asset/godot-foundation/viewport-3d-in-2d-demo/)

- [2D in 3D Viewport Demo](https://store.godotengine.org/asset/godot-foundation/viewport-2d-in-3d-demo/)

- [Screen Capture Demo](https://store.godotengine.org/asset/godot-foundation/screen-capture-demo/)

- [Dynamic Split Screen Demo](https://store.godotengine.org/asset/godot-foundation/dynamic-split-screen-demo/)

- [3D Resolution Scaling Demo](https://store.godotengine.org/asset/godot-foundation/viewport-3d-resolution-scaling-demo/)

## Properties

| [AnisotropicFiltering](class_viewport.md) | [anisotropic_filtering_level](class_viewport.md) | `2` |
| --- | --- | --- |
| [bool](class_bool.md) | [audio_listener_enable_2d](class_viewport.md) | `false` |
| [bool](class_bool.md) | [audio_listener_enable_3d](class_viewport.md) | `false` |
| [int](class_int.md) | [canvas_cull_mask](class_viewport.md) | `4294967295` |
| [DefaultCanvasItemTextureFilter](class_viewport.md) | [canvas_item_default_texture_filter](class_viewport.md) | `1` |
| [DefaultCanvasItemTextureRepeat](class_viewport.md) | [canvas_item_default_texture_repeat](class_viewport.md) | `0` |
| [Transform2D](class_transform2d.md) | [canvas_transform](class_viewport.md) |  |
| [DebugDraw](class_viewport.md) | [debug_draw](class_viewport.md) | `0` |
| [bool](class_bool.md) | [disable_3d](class_viewport.md) | `false` |
| [float](class_float.md) | [fsr_sharpness](class_viewport.md) | `0.2` |
| [Transform2D](class_transform2d.md) | [global_canvas_transform](class_viewport.md) |  |
| [bool](class_bool.md) | [gui_disable_input](class_viewport.md) | `false` |
| [int](class_int.md) | [gui_drag_threshold](class_viewport.md) | `10` |
| [bool](class_bool.md) | [gui_embed_subwindows](class_viewport.md) | `false` |
| [bool](class_bool.md) | [gui_snap_controls_to_pixels](class_viewport.md) | `true` |
| [bool](class_bool.md) | [handle_input_locally](class_viewport.md) | `true` |
| [float](class_float.md) | [mesh_lod_threshold](class_viewport.md) | `1.0` |
| [MSAA](class_viewport.md) | [msaa_2d](class_viewport.md) | `0` |
| [MSAA](class_viewport.md) | [msaa_3d](class_viewport.md) | `0` |
| [bool](class_bool.md) | [oversampling](class_viewport.md) | `true` |
| [float](class_float.md) | [oversampling_override](class_viewport.md) | `0.0` |
| [bool](class_bool.md) | [own_world_3d](class_viewport.md) | `false` |
| [PhysicsInterpolationMode](class_node.md) | physics_interpolation_mode | `1` (overrides [Node](class_node.md)) |
| [bool](class_bool.md) | [physics_object_picking](class_viewport.md) | `false` |
| [bool](class_bool.md) | [physics_object_picking_first_only](class_viewport.md) | `false` |
| [bool](class_bool.md) | [physics_object_picking_sort](class_viewport.md) | `false` |
| [bool](class_bool.md) | [positional_shadow_atlas_16_bits](class_viewport.md) | `true` |
| [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) | [positional_shadow_atlas_quad_0](class_viewport.md) | `2` |
| [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) | [positional_shadow_atlas_quad_1](class_viewport.md) | `2` |
| [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) | [positional_shadow_atlas_quad_2](class_viewport.md) | `3` |
| [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) | [positional_shadow_atlas_quad_3](class_viewport.md) | `4` |
| [int](class_int.md) | [positional_shadow_atlas_size](class_viewport.md) | `2048` |
| [Scaling3DMode](class_viewport.md) | [scaling_3d_mode](class_viewport.md) | `0` |
| [float](class_float.md) | [scaling_3d_scale](class_viewport.md) | `1.0` |
| [ScreenSpaceAA](class_viewport.md) | [screen_space_aa](class_viewport.md) | `0` |
| [SDFOversize](class_viewport.md) | [sdf_oversize](class_viewport.md) | `1` |
| [SDFScale](class_viewport.md) | [sdf_scale](class_viewport.md) | `1` |
| [bool](class_bool.md) | [snap_2d_transforms_to_pixel](class_viewport.md) | `false` |
| [bool](class_bool.md) | [snap_2d_vertices_to_pixel](class_viewport.md) | `false` |
| [float](class_float.md) | [texture_mipmap_bias](class_viewport.md) | `0.0` |
| [bool](class_bool.md) | [transparent_bg](class_viewport.md) | `false` |
| [bool](class_bool.md) | [use_debanding](class_viewport.md) | `false` |
| [bool](class_bool.md) | [use_hdr_2d](class_viewport.md) | `false` |
| [bool](class_bool.md) | [use_occlusion_culling](class_viewport.md) | `false` |
| [bool](class_bool.md) | [use_taa](class_viewport.md) | `false` |
| [bool](class_bool.md) | [use_xr](class_viewport.md) | `false` |
| [VRSMode](class_viewport.md) | [vrs_mode](class_viewport.md) | `0` |
| [Texture2D](class_texture2d.md) | [vrs_texture](class_viewport.md) |  |
| [VRSUpdateMode](class_viewport.md) | [vrs_update_mode](class_viewport.md) | `1` |
| [World2D](class_world2d.md) | [world_2d](class_viewport.md) |  |
| [World3D](class_world3d.md) | [world_3d](class_viewport.md) |  |

## Methods

| [World2D](class_world2d.md) | [find_world_2d](class_viewport.md)() \|const\| |
| --- | --- |
| [World3D](class_world3d.md) | [find_world_3d](class_viewport.md)() \|const\| |
| [AudioListener2D](class_audiolistener2d.md) | [get_audio_listener_2d](class_viewport.md)() \|const\| |
| [AudioListener3D](class_audiolistener3d.md) | [get_audio_listener_3d](class_viewport.md)() \|const\| |
| [Camera2D](class_camera2d.md) | [get_camera_2d](class_viewport.md)() \|const\| |
| [Camera3D](class_camera3d.md) | [get_camera_3d](class_viewport.md)() \|const\| |
| [bool](class_bool.md) | [get_canvas_cull_mask_bit](class_viewport.md)(layer\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[Window](class_window.md)\] | [get_embedded_subwindows](class_viewport.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [get_final_transform](class_viewport.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_mouse_position](class_viewport.md)() \|const\| |
| [float](class_float.md) | [get_oversampling](class_viewport.md)() \|const\| |
| [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) | [get_positional_shadow_atlas_quadrant_subdiv](class_viewport.md)(quadrant\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_render_info](class_viewport.md)(type\: [RenderInfoType](class_viewport.md), info\: [RenderInfo](class_viewport.md)) |
| [Transform2D](class_transform2d.md) | [get_screen_transform](class_viewport.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [get_stretch_transform](class_viewport.md)() \|const\| |
| [ViewportTexture](class_viewporttexture.md) | [get_texture](class_viewport.md)() \|const\| |
| [RID](class_rid.md) | [get_viewport_rid](class_viewport.md)() \|const\| |
| [Rect2](class_rect2.md) | [get_visible_rect](class_viewport.md)() \|const\| |
| \|void\| | [gui_cancel_drag](class_viewport.md)() |
| [Variant](class_variant.md) | [gui_get_drag_data](class_viewport.md)() \|const\| |
| [String](class_string.md) | [gui_get_drag_description](class_viewport.md)() \|const\| |
| [Control](class_control.md) | [gui_get_focus_owner](class_viewport.md)() \|const\| |
| [Control](class_control.md) | [gui_get_hovered_control](class_viewport.md)() \|const\| |
| [bool](class_bool.md) | [gui_is_drag_successful](class_viewport.md)() \|const\| |
| [bool](class_bool.md) | [gui_is_dragging](class_viewport.md)() \|const\| |
| \|void\| | [gui_release_focus](class_viewport.md)() |
| \|void\| | [gui_set_drag_description](class_viewport.md)(description\: [String](class_string.md)) |
| [bool](class_bool.md) | [is_input_handled](class_viewport.md)() \|const\| |
| \|void\| | [notify_mouse_entered](class_viewport.md)() |
| \|void\| | [notify_mouse_exited](class_viewport.md)() |
| \|void\| | [push_input](class_viewport.md)(event\: [InputEvent](class_inputevent.md), in_local_coords\: [bool](class_bool.md) = false) |
| \|void\| | [push_text_input](class_viewport.md)(text\: [String](class_string.md)) |
| \|void\| | [push_unhandled_input](class_viewport.md)(event\: [InputEvent](class_inputevent.md), in_local_coords\: [bool](class_bool.md) = false) |
| \|void\| | [set_canvas_cull_mask_bit](class_viewport.md)(layer\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_input_as_handled](class_viewport.md)() |
| \|void\| | [set_positional_shadow_atlas_quadrant_subdiv](class_viewport.md)(quadrant\: [int](class_int.md), subdiv\: [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md)) |
| \|void\| | [update_mouse_cursor_state](class_viewport.md)() |
| \|void\| | [warp_mouse](class_viewport.md)(position\: [Vector2](class_vector2.md)) |

----

## Signals

**gui_focus_changed**(node\: [Control](class_control.md)) [🔗](class_viewport.md)

Emitted when a Control node grabs keyboard focus.

**Note:** A Control node losing focus doesn't cause this signal to be emitted.

----

**size_changed**() [🔗](class_viewport.md)

Emitted when the size of the viewport is changed, whether by resizing of window, or some other means.

----

## Enumerations

enum **PositionalShadowAtlasQuadrantSubdiv**: [🔗](class_viewport.md)

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **SHADOW_ATLAS_QUADRANT_SUBDIV_DISABLED** = `0`

This quadrant will not be used.

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **SHADOW_ATLAS_QUADRANT_SUBDIV_1** = `1`

This quadrant will only be used by one shadow map.

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **SHADOW_ATLAS_QUADRANT_SUBDIV_4** = `2`

This quadrant will be split in 4 and used by up to 4 shadow maps.

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **SHADOW_ATLAS_QUADRANT_SUBDIV_16** = `3`

This quadrant will be split 16 ways and used by up to 16 shadow maps.

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **SHADOW_ATLAS_QUADRANT_SUBDIV_64** = `4`

This quadrant will be split 64 ways and used by up to 64 shadow maps.

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **SHADOW_ATLAS_QUADRANT_SUBDIV_256** = `5`

This quadrant will be split 256 ways and used by up to 256 shadow maps. Unless the [positional_shadow_atlas_size](class_viewport.md) is very high, the shadows in this quadrant will be very low resolution.

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **SHADOW_ATLAS_QUADRANT_SUBDIV_1024** = `6`

This quadrant will be split 1024 ways and used by up to 1024 shadow maps. Unless the [positional_shadow_atlas_size](class_viewport.md) is very high, the shadows in this quadrant will be very low resolution.

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **SHADOW_ATLAS_QUADRANT_SUBDIV_MAX** = `7`

Represents the size of the [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) enum.

----

enum **Scaling3DMode**: [🔗](class_viewport.md)

[Scaling3DMode](class_viewport.md) **SCALING_3D_MODE_BILINEAR** = `0`

Use bilinear scaling for the viewport's 3D buffer. The amount of scaling can be set using [scaling_3d_scale](class_viewport.md). Values less than `1.0` will result in undersampling while values greater than `1.0` will result in supersampling. A value of `1.0` disables scaling.

[Scaling3DMode](class_viewport.md) **SCALING_3D_MODE_FSR** = `1`

Use AMD FidelityFX Super Resolution 1.0 upscaling for the viewport's 3D buffer. The amount of scaling can be set using [scaling_3d_scale](class_viewport.md). Values less than `1.0` will result in the viewport being upscaled using FSR. Values greater than `1.0` are not supported and bilinear downsampling will be used instead. A value of `1.0` disables scaling.

[Scaling3DMode](class_viewport.md) **SCALING_3D_MODE_FSR2** = `2`

Use AMD FidelityFX Super Resolution 2.2 upscaling for the viewport's 3D buffer. The amount of scaling can be set using [scaling_3d_scale](class_viewport.md). Values less than `1.0` will result in the viewport being upscaled using FSR2. Values greater than `1.0` are not supported and bilinear downsampling will be used instead. A value of `1.0` will use FSR2 at native resolution as a TAA solution.

[Scaling3DMode](class_viewport.md) **SCALING_3D_MODE_METALFX_SPATIAL** = `3`

Use the [MetalFX spatial upscaler](https://developer.apple.com/documentation/metalfx/mtlfxspatialscaler#overview) for the viewport's 3D buffer.

The amount of scaling can be set using [scaling_3d_scale](class_viewport.md).

Values less than `1.0` will result in the viewport being upscaled using MetalFX. Values greater than `1.0` are not supported and bilinear downsampling will be used instead. A value of `1.0` disables scaling.

More information: [MetalFX](https://developer.apple.com/documentation/metalfx).

**Note:** Only supported when the Metal rendering driver is in use, which limits this scaling mode to macOS and iOS.

[Scaling3DMode](class_viewport.md) **SCALING_3D_MODE_METALFX_TEMPORAL** = `4`

Use the [MetalFX temporal upscaler](https://developer.apple.com/documentation/metalfx/mtlfxtemporalscaler#overview) for the viewport's 3D buffer.

The amount of scaling can be set using [scaling_3d_scale](class_viewport.md). To determine the minimum input scale, use the [RenderingDevice.limit_get()](class_renderingdevice.md) method with [RenderingDevice.LIMIT_METALFX_TEMPORAL_SCALER_MIN_SCALE](class_renderingdevice.md).

Values less than `1.0` will result in the viewport being upscaled using MetalFX. Values greater than `1.0` are not supported and bilinear downsampling will be used instead. A value of `1.0` will use MetalFX at native resolution as a TAA solution.

More information: [MetalFX](https://developer.apple.com/documentation/metalfx).

**Note:** Only supported when the Metal rendering driver is in use, which limits this scaling mode to macOS and iOS.

[Scaling3DMode](class_viewport.md) **SCALING_3D_MODE_NEAREST** = `5`

Use nearest-neighbor filtering for the viewport's 3D buffer. This looks crisper than [SCALING_3D_MODE_BILINEAR](class_viewport.md) and has no additional rendering cost. The amount of scaling can be set using [scaling_3d_scale](class_viewport.md). Values greater than `1.0` are not supported and bilinear downsampling will be used instead. A value of `1.0` disables scaling.

**Note:** When using the **Nearest** scaling mode, to avoid uneven pixel scaling, it's highly recommended to use a value equal to an integer divisor with a dividend of `1`. For example, it's best to use a scale of `0.5` (1/2), `0.3333` (1/3), `0.25` (1/4), `0.2` (1/5), and so on.

[Scaling3DMode](class_viewport.md) **SCALING_3D_MODE_MAX** = `6`

Represents the size of the [Scaling3DMode](class_viewport.md) enum.

----

enum **MSAA**: [🔗](class_viewport.md)

[MSAA](class_viewport.md) **MSAA_DISABLED** = `0`

Multisample antialiasing mode disabled. This is the default value, and is also the fastest setting.

[MSAA](class_viewport.md) **MSAA_2X** = `1`

Use 2× Multisample Antialiasing. This has a moderate performance cost. It helps reduce aliasing noticeably, but 4× MSAA still looks substantially better.

[MSAA](class_viewport.md) **MSAA_4X** = `2`

Use 4× Multisample Antialiasing. This has a significant performance cost, and is generally a good compromise between performance and quality.

[MSAA](class_viewport.md) **MSAA_8X** = `3`

Use 8× Multisample Antialiasing. This has a very high performance cost. The difference between 4× and 8× MSAA may not always be visible in real gameplay conditions. Likely unsupported on low-end and older hardware.

[MSAA](class_viewport.md) **MSAA_MAX** = `4`

Represents the size of the [MSAA](class_viewport.md) enum.

----

enum **AnisotropicFiltering**: [🔗](class_viewport.md)

[AnisotropicFiltering](class_viewport.md) **ANISOTROPY_DISABLED** = `0`

Anisotropic filtering is disabled.

[AnisotropicFiltering](class_viewport.md) **ANISOTROPY_2X** = `1`

Use 2× anisotropic filtering.

[AnisotropicFiltering](class_viewport.md) **ANISOTROPY_4X** = `2`

Use 4× anisotropic filtering. This is the default value.

[AnisotropicFiltering](class_viewport.md) **ANISOTROPY_8X** = `3`

Use 8× anisotropic filtering.

[AnisotropicFiltering](class_viewport.md) **ANISOTROPY_16X** = `4`

Use 16× anisotropic filtering.

[AnisotropicFiltering](class_viewport.md) **ANISOTROPY_MAX** = `5`

Represents the size of the [AnisotropicFiltering](class_viewport.md) enum.

----

enum **ScreenSpaceAA**: [🔗](class_viewport.md)

[ScreenSpaceAA](class_viewport.md) **SCREEN_SPACE_AA_DISABLED** = `0`

Do not perform any antialiasing in the full screen post-process.

[ScreenSpaceAA](class_viewport.md) **SCREEN_SPACE_AA_FXAA** = `1`

Use fast approximate antialiasing. FXAA is a popular screen-space antialiasing method, which is fast but will make the image look blurry, especially at lower resolutions. It can still work relatively well at large resolutions such as 1440p and 4K.

[ScreenSpaceAA](class_viewport.md) **SCREEN_SPACE_AA_SMAA** = `2`

Use subpixel morphological antialiasing. SMAA may produce clearer results than FXAA, but at a slightly higher performance cost.

[ScreenSpaceAA](class_viewport.md) **SCREEN_SPACE_AA_MAX** = `3`

Represents the size of the [ScreenSpaceAA](class_viewport.md) enum.

----

enum **RenderInfo**: [🔗](class_viewport.md)

[RenderInfo](class_viewport.md) **RENDER_INFO_OBJECTS_IN_FRAME** = `0`

Amount of objects in frame.

[RenderInfo](class_viewport.md) **RENDER_INFO_PRIMITIVES_IN_FRAME** = `1`

Amount of vertices in frame.

[RenderInfo](class_viewport.md) **RENDER_INFO_DRAW_CALLS_IN_FRAME** = `2`

Amount of draw calls in frame.

[RenderInfo](class_viewport.md) **RENDER_INFO_MAX** = `3`

Represents the size of the [RenderInfo](class_viewport.md) enum.

----

enum **RenderInfoType**: [🔗](class_viewport.md)

[RenderInfoType](class_viewport.md) **RENDER_INFO_TYPE_VISIBLE** = `0`

Visible render pass (excluding shadows).

[RenderInfoType](class_viewport.md) **RENDER_INFO_TYPE_SHADOW** = `1`

Shadow render pass. Objects will be rendered several times depending on the number of amounts of lights with shadows and the number of directional shadow splits.

[RenderInfoType](class_viewport.md) **RENDER_INFO_TYPE_CANVAS** = `2`

Canvas item rendering. This includes all 2D rendering.

[RenderInfoType](class_viewport.md) **RENDER_INFO_TYPE_MAX** = `3`

Represents the size of the [RenderInfoType](class_viewport.md) enum.

----

enum **DebugDraw**: [🔗](class_viewport.md)

[DebugDraw](class_viewport.md) **DEBUG_DRAW_DISABLED** = `0`

Objects are displayed normally.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_UNSHADED** = `1`

Objects are displayed without light information.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_LIGHTING** = `2`

Objects are displayed without textures and only with lighting information.

**Note:** When using this debug draw mode, custom shaders are ignored since all materials in the scene temporarily use a debug material. This means the result from custom shader functions (such as vertex displacement) won't be visible anymore when using this debug draw mode.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_OVERDRAW** = `3`

Objects are displayed semi-transparent with additive blending so you can see where they are drawing over top of one another. A higher overdraw means you are wasting performance on drawing pixels that are being hidden behind others.

**Note:** When using this debug draw mode, custom shaders are ignored since all materials in the scene temporarily use a debug material. This means the result from custom shader functions (such as vertex displacement) won't be visible anymore when using this debug draw mode.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_WIREFRAME** = `4`

Objects are displayed as wireframe models.

**Note:** [RenderingServer.set_debug_generate_wireframes()](class_renderingserver.md) must be called before loading any meshes for wireframes to be visible when using the Compatibility renderer.

**Note:** In the Compatibility renderer, backfaces are always visible when using wireframe rendering. In the Forward+ and Mobile renderers, wireframes follow the material's backface culling properties instead.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_NORMAL_BUFFER** = `5`

Objects are displayed without lighting information and their textures replaced by normal mapping.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_VOXEL_GI_ALBEDO** = `6`

Objects are displayed with only the albedo value from [VoxelGI](class_voxelgi.md)s. Requires at least one visible [VoxelGI](class_voxelgi.md) node that has been baked to have a visible effect.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_VOXEL_GI_LIGHTING** = `7`

Objects are displayed with only the lighting value from [VoxelGI](class_voxelgi.md)s. Requires at least one visible [VoxelGI](class_voxelgi.md) node that has been baked to have a visible effect.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_VOXEL_GI_EMISSION** = `8`

Objects are displayed with only the emission color from [VoxelGI](class_voxelgi.md)s. Requires at least one visible [VoxelGI](class_voxelgi.md) node that has been baked to have a visible effect.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_SHADOW_ATLAS** = `9`

Draws the shadow atlas that stores shadows from [OmniLight3D](class_omnilight3d.md)s and [SpotLight3D](class_spotlight3d.md)s in the upper left quadrant of the **Viewport**.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_DIRECTIONAL_SHADOW_ATLAS** = `10`

Draws the shadow atlas that stores shadows from [DirectionalLight3D](class_directionallight3d.md)s in the upper left quadrant of the **Viewport**.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_SCENE_LUMINANCE** = `11`

Draws the scene luminance buffer (if available) in the upper left quadrant of the **Viewport**.

**Note:** Only supported when using the Forward+ or Mobile rendering methods.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_SSAO** = `12`

Draws the screen-space ambient occlusion texture instead of the scene so that you can clearly see how it is affecting objects. In order for this display mode to work, you must have [Environment.ssao_enabled](class_environment.md) set in your [WorldEnvironment](class_worldenvironment.md).

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_SSIL** = `13`

Draws the screen-space indirect lighting texture instead of the scene so that you can clearly see how it is affecting objects. In order for this display mode to work, you must have [Environment.ssil_enabled](class_environment.md) set in your [WorldEnvironment](class_worldenvironment.md).

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_PSSM_SPLITS** = `14`

Colors each PSSM split for the [DirectionalLight3D](class_directionallight3d.md)s in the scene a different color so you can see where the splits are. In order (from closest to furthest from the camera), they are colored red, green, blue, and yellow.

**Note:** When using this debug draw mode, custom shaders are ignored since all materials in the scene temporarily use a debug material. This means the result from custom shader functions (such as vertex displacement) won't be visible anymore when using this debug draw mode.

**Note:** Only supported when using the Forward+ or Mobile rendering methods.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_DECAL_ATLAS** = `15`

Draws the decal atlas used by [Decal](class_decal.md)s and light projector textures in the upper left quadrant of the **Viewport**.

**Note:** Only supported when using the Forward+ or Mobile rendering methods.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_SDFGI** = `16`

Draws the cascades used to render signed distance field global illumination (SDFGI).

Does nothing if the current environment's [Environment.sdfgi_enabled](class_environment.md) is `false`.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_SDFGI_PROBES** = `17`

Draws the probes used for signed distance field global illumination (SDFGI).

When in the editor, left-clicking a probe will display additional bright dots that show its occlusion information. A white dot means the light is not occluded at all at the dot's position, while a red dot means the light is fully occluded. Intermediate values are possible.

Does nothing if the current environment's [Environment.sdfgi_enabled](class_environment.md) is `false`.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_GI_BUFFER** = `18`

Draws the buffer used for global illumination from [VoxelGI](class_voxelgi.md) or SDFGI. Requires [VoxelGI](class_voxelgi.md) (at least one visible baked VoxelGI node) or SDFGI ([Environment.sdfgi_enabled](class_environment.md)) to be enabled to have a visible effect.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_DISABLE_LOD** = `19`

Draws all of the objects at their highest polycount regardless of their distance from the camera. No low level of detail (LOD) is applied.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_CLUSTER_OMNI_LIGHTS** = `20`

Draws the cluster used by [OmniLight3D](class_omnilight3d.md) nodes to optimize light rendering.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_CLUSTER_SPOT_LIGHTS** = `21`

Draws the cluster used by [SpotLight3D](class_spotlight3d.md) nodes to optimize light rendering.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_CLUSTER_DECALS** = `22`

Draws the cluster used by [Decal](class_decal.md) nodes to optimize decal rendering.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_CLUSTER_REFLECTION_PROBES** = `23`

Draws the cluster used by [ReflectionProbe](class_reflectionprobe.md) nodes to optimize reflection probes.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_OCCLUDERS** = `24`

Draws the buffer used for occlusion culling.

**Note:** Only supported when using the Forward+ or Mobile rendering methods.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_MOTION_VECTORS** = `25`

Draws vector lines over the viewport to indicate the movement of pixels between frames.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_INTERNAL_BUFFER** = `26`

Draws the internal resolution buffer of the scene in linear colorspace before tonemapping or post-processing is applied.

**Note:** Only supported when using the Forward+ or Mobile rendering methods.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_CLUSTER_AREA_LIGHTS** = `27`

Draws the cluster used by [AreaLight3D](class_arealight3d.md) nodes to optimize light rendering.

**Note:** Only supported when using the Forward+ rendering method.

[DebugDraw](class_viewport.md) **DEBUG_DRAW_AREA_LIGHT_ATLAS** = `28`

Draws the atlas used by [AreaLight3D](class_arealight3d.md) nodes in the upper left quadrant of the **Viewport**.

**Note:** Only supported when using the Forward+ or Mobile rendering method.

----

enum **DefaultCanvasItemTextureFilter**: [🔗](class_viewport.md)

[DefaultCanvasItemTextureFilter](class_viewport.md) **DEFAULT_CANVAS_ITEM_TEXTURE_FILTER_NEAREST** = `0`

The texture filter reads from the nearest pixel only. This makes the texture look pixelated from up close, and grainy from a distance (due to mipmaps not being sampled).

[DefaultCanvasItemTextureFilter](class_viewport.md) **DEFAULT_CANVAS_ITEM_TEXTURE_FILTER_LINEAR** = `1`

The texture filter blends between the nearest 4 pixels. This makes the texture look smooth from up close, and grainy from a distance (due to mipmaps not being sampled).

[DefaultCanvasItemTextureFilter](class_viewport.md) **DEFAULT_CANVAS_ITEM_TEXTURE_FILTER_LINEAR_WITH_MIPMAPS** = `2`

The texture filter blends between the nearest 4 pixels and between the nearest 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`). This makes the texture look smooth from up close, and smooth from a distance.

Use this for non-pixel art textures that may be viewed at a low scale (e.g. due to [Camera2D](class_camera2d.md) zoom or sprite scaling), as mipmaps are important to smooth out pixels that are smaller than on-screen pixels.

[DefaultCanvasItemTextureFilter](class_viewport.md) **DEFAULT_CANVAS_ITEM_TEXTURE_FILTER_NEAREST_WITH_MIPMAPS** = `3`

The texture filter reads from the nearest pixel and blends between the nearest 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`). This makes the texture look pixelated from up close, and smooth from a distance.

Use this for non-pixel art textures that may be viewed at a low scale (e.g. due to [Camera2D](class_camera2d.md) zoom or sprite scaling), as mipmaps are important to smooth out pixels that are smaller than on-screen pixels.

[DefaultCanvasItemTextureFilter](class_viewport.md) **DEFAULT_CANVAS_ITEM_TEXTURE_FILTER_PARENT_NODE** = `4`

The **Viewport** will inherit the filter from its parent [CanvasItem](class_canvasitem.md) or **Viewport**.

[DefaultCanvasItemTextureFilter](class_viewport.md) **DEFAULT_CANVAS_ITEM_TEXTURE_FILTER_MAX** = `5`

Represents the size of the [DefaultCanvasItemTextureFilter](class_viewport.md) enum.

----

enum **DefaultCanvasItemTextureRepeat**: [🔗](class_viewport.md)

[DefaultCanvasItemTextureRepeat](class_viewport.md) **DEFAULT_CANVAS_ITEM_TEXTURE_REPEAT_DISABLED** = `0`

Disables textures repeating. Instead, when reading UVs outside the 0-1 range, the value will be clamped to the edge of the texture, resulting in a stretched out look at the borders of the texture.

[DefaultCanvasItemTextureRepeat](class_viewport.md) **DEFAULT_CANVAS_ITEM_TEXTURE_REPEAT_ENABLED** = `1`

Enables the texture to repeat when UV coordinates are outside the 0-1 range. If using one of the linear filtering modes, this can result in artifacts at the edges of a texture when the sampler filters across the edges of the texture.

[DefaultCanvasItemTextureRepeat](class_viewport.md) **DEFAULT_CANVAS_ITEM_TEXTURE_REPEAT_MIRROR** = `2`

Flip the texture when repeating so that the edge lines up instead of abruptly changing.

[DefaultCanvasItemTextureRepeat](class_viewport.md) **DEFAULT_CANVAS_ITEM_TEXTURE_REPEAT_PARENT_NODE** = `3`

The **Viewport** will inherit the repeat mode from its parent [CanvasItem](class_canvasitem.md) or **Viewport**.

[DefaultCanvasItemTextureRepeat](class_viewport.md) **DEFAULT_CANVAS_ITEM_TEXTURE_REPEAT_MAX** = `4`

Represents the size of the [DefaultCanvasItemTextureRepeat](class_viewport.md) enum.

----

enum **SDFOversize**: [🔗](class_viewport.md)

[SDFOversize](class_viewport.md) **SDF_OVERSIZE_100_PERCENT** = `0`

The signed distance field only covers the viewport's own rectangle.

[SDFOversize](class_viewport.md) **SDF_OVERSIZE_120_PERCENT** = `1`

The signed distance field is expanded to cover 20% of the viewport's size around the borders.

[SDFOversize](class_viewport.md) **SDF_OVERSIZE_150_PERCENT** = `2`

The signed distance field is expanded to cover 50% of the viewport's size around the borders.

[SDFOversize](class_viewport.md) **SDF_OVERSIZE_200_PERCENT** = `3`

The signed distance field is expanded to cover 100% (double) of the viewport's size around the borders.

[SDFOversize](class_viewport.md) **SDF_OVERSIZE_MAX** = `4`

Represents the size of the [SDFOversize](class_viewport.md) enum.

----

enum **SDFScale**: [🔗](class_viewport.md)

[SDFScale](class_viewport.md) **SDF_SCALE_100_PERCENT** = `0`

The signed distance field is rendered at full resolution.

[SDFScale](class_viewport.md) **SDF_SCALE_50_PERCENT** = `1`

The signed distance field is rendered at half the resolution of this viewport.

[SDFScale](class_viewport.md) **SDF_SCALE_25_PERCENT** = `2`

The signed distance field is rendered at a quarter the resolution of this viewport.

[SDFScale](class_viewport.md) **SDF_SCALE_MAX** = `3`

Represents the size of the [SDFScale](class_viewport.md) enum.

----

enum **VRSMode**: [🔗](class_viewport.md)

[VRSMode](class_viewport.md) **VRS_DISABLED** = `0`

Variable Rate Shading is disabled.

[VRSMode](class_viewport.md) **VRS_TEXTURE** = `1`

Variable Rate Shading uses a texture. Note, for stereoscopic use a texture atlas with a texture for each view.

[VRSMode](class_viewport.md) **VRS_XR** = `2`

Variable Rate Shading's texture is supplied by the primary [XRInterface](class_xrinterface.md).

[VRSMode](class_viewport.md) **VRS_MAX** = `3`

Represents the size of the [VRSMode](class_viewport.md) enum.

----

enum **VRSUpdateMode**: [🔗](class_viewport.md)

[VRSUpdateMode](class_viewport.md) **VRS_UPDATE_DISABLED** = `0`

The input texture for variable rate shading will not be processed.

[VRSUpdateMode](class_viewport.md) **VRS_UPDATE_ONCE** = `1`

The input texture for variable rate shading will be processed once.

[VRSUpdateMode](class_viewport.md) **VRS_UPDATE_ALWAYS** = `2`

The input texture for variable rate shading will be processed each frame.

[VRSUpdateMode](class_viewport.md) **VRS_UPDATE_MAX** = `3`

Represents the size of the [VRSUpdateMode](class_viewport.md) enum.

----

## Property Descriptions

[AnisotropicFiltering](class_viewport.md) **anisotropic_filtering_level** = `2` [🔗](class_viewport.md)

- |void| **set_anisotropic_filtering_level**(value\: [AnisotropicFiltering](class_viewport.md))
- [AnisotropicFiltering](class_viewport.md) **get_anisotropic_filtering_level**()

Sets the maximum number of samples to take when using anisotropic filtering on textures (as a power of two). A higher sample count will result in sharper textures at oblique angles, but is more expensive to compute. A value of `0` forcibly disables anisotropic filtering, even on materials where it is enabled.

The anisotropic filtering level also affects decals and light projectors if they are configured to use anisotropic filtering. See [ProjectSettings.rendering/textures/decals/filter](class_projectsettings.md) and [ProjectSettings.rendering/textures/light_projectors/filter](class_projectsettings.md).

**Note:** In 3D, for this setting to have an effect, set [BaseMaterial3D.texture_filter](class_basematerial3d.md) to [BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC](class_basematerial3d.md) or [BaseMaterial3D.TEXTURE_FILTER_NEAREST_WITH_MIPMAPS_ANISOTROPIC](class_basematerial3d.md) on materials.

**Note:** In 2D, for this setting to have an effect, set [CanvasItem.texture_filter](class_canvasitem.md) to [CanvasItem.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC](class_canvasitem.md) or [CanvasItem.TEXTURE_FILTER_NEAREST_WITH_MIPMAPS_ANISOTROPIC](class_canvasitem.md) on the [CanvasItem](class_canvasitem.md) node displaying the texture (or in [CanvasTexture](class_canvastexture.md)). However, anisotropic filtering is rarely useful in 2D, so only enable it for textures in 2D if it makes a meaningful visual difference.

----

[bool](class_bool.md) **audio_listener_enable_2d** = `false` [🔗](class_viewport.md)

- |void| **set_as_audio_listener_2d**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_audio_listener_2d**()

If `true`, the viewport will process 2D audio streams.

----

[bool](class_bool.md) **audio_listener_enable_3d** = `false` [🔗](class_viewport.md)

- |void| **set_as_audio_listener_3d**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_audio_listener_3d**()

If `true`, the viewport will process 3D audio streams.

----

[int](class_int.md) **canvas_cull_mask** = `4294967295` [🔗](class_viewport.md)

- |void| **set_canvas_cull_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_canvas_cull_mask**()

The rendering layers in which this **Viewport** renders [CanvasItem](class_canvasitem.md) nodes.

**Note:** A [CanvasItem](class_canvasitem.md) does not inherit its parents' visibility layers. See [CanvasItem.visibility_layer](class_canvasitem.md)'s description for details.

----

[DefaultCanvasItemTextureFilter](class_viewport.md) **canvas_item_default_texture_filter** = `1` [🔗](class_viewport.md)

- |void| **set_default_canvas_item_texture_filter**(value\: [DefaultCanvasItemTextureFilter](class_viewport.md))
- [DefaultCanvasItemTextureFilter](class_viewport.md) **get_default_canvas_item_texture_filter**()

The default filter mode used by [CanvasItem](class_canvasitem.md) nodes in this viewport.

----

[DefaultCanvasItemTextureRepeat](class_viewport.md) **canvas_item_default_texture_repeat** = `0` [🔗](class_viewport.md)

- |void| **set_default_canvas_item_texture_repeat**(value\: [DefaultCanvasItemTextureRepeat](class_viewport.md))
- [DefaultCanvasItemTextureRepeat](class_viewport.md) **get_default_canvas_item_texture_repeat**()

The default repeat mode used by [CanvasItem](class_canvasitem.md) nodes in this viewport.

----

[Transform2D](class_transform2d.md) **canvas_transform** [🔗](class_viewport.md)

- |void| **set_canvas_transform**(value\: [Transform2D](class_transform2d.md))
- [Transform2D](class_transform2d.md) **get_canvas_transform**()

The canvas transform of the viewport, useful for changing the on-screen positions of all child [CanvasItem](class_canvasitem.md)s. This is relative to the global canvas transform of the viewport.

----

[DebugDraw](class_viewport.md) **debug_draw** = `0` [🔗](class_viewport.md)

- |void| **set_debug_draw**(value\: [DebugDraw](class_viewport.md))
- [DebugDraw](class_viewport.md) **get_debug_draw**()

The overlay mode for test rendered geometry in debug purposes.

----

[bool](class_bool.md) **disable_3d** = `false` [🔗](class_viewport.md)

- |void| **set_disable_3d**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_3d_disabled**()

Disable 3D rendering (but keep 2D rendering).

----

[float](class_float.md) **fsr_sharpness** = `0.2` [🔗](class_viewport.md)

- |void| **set_fsr_sharpness**(value\: [float](class_float.md))
- [float](class_float.md) **get_fsr_sharpness**()

Determines how sharp the upscaled image will be when using the FSR upscaling mode. Sharpness halves with every whole number. Values go from 0.0 (sharpest) to 2.0. Values above 2.0 won't make a visible difference.

To control this property on the root viewport, set the [ProjectSettings.rendering/scaling_3d/fsr_sharpness](class_projectsettings.md) project setting.

----

[Transform2D](class_transform2d.md) **global_canvas_transform** [🔗](class_viewport.md)

- |void| **set_global_canvas_transform**(value\: [Transform2D](class_transform2d.md))
- [Transform2D](class_transform2d.md) **get_global_canvas_transform**()

The global canvas transform of the viewport. The canvas transform is relative to this.

----

[bool](class_bool.md) **gui_disable_input** = `false` [🔗](class_viewport.md)

- |void| **set_disable_input**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_input_disabled**()

If `true`, the viewport will not receive input events.

----

[int](class_int.md) **gui_drag_threshold** = `10` [🔗](class_viewport.md)

- |void| **set_drag_threshold**(value\: [int](class_int.md))
- [int](class_int.md) **get_drag_threshold**()

The minimum distance the mouse cursor must move while pressed before a drag operation begins.

----

[bool](class_bool.md) **gui_embed_subwindows** = `false` [🔗](class_viewport.md)

- |void| **set_embedding_subwindows**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_embedding_subwindows**()

If `true`, sub-windows (popups and dialogs) will be embedded inside application window as control-like nodes. If `false`, they will appear as separate windows handled by the operating system.

----

[bool](class_bool.md) **gui_snap_controls_to_pixels** = `true` [🔗](class_viewport.md)

- |void| **set_snap_controls_to_pixels**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_snap_controls_to_pixels_enabled**()

If `true`, the GUI controls on the viewport will lay pixel perfectly.

----

[bool](class_bool.md) **handle_input_locally** = `true` [🔗](class_viewport.md)

- |void| **set_handle_input_locally**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_handling_input_locally**()

If `true`, this viewport will mark incoming input events as handled by itself. If `false`, this is instead done by the first parent viewport that is set to handle input locally.

A [SubViewportContainer](class_subviewportcontainer.md) will automatically set this property to `false` for the **Viewport** contained inside of it.

See also [set_input_as_handled()](class_viewport.md) and [is_input_handled()](class_viewport.md).

----

[float](class_float.md) **mesh_lod_threshold** = `1.0` [🔗](class_viewport.md)

- |void| **set_mesh_lod_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_mesh_lod_threshold**()

The automatic LOD bias to use for meshes rendered within the **Viewport** (this is analogous to [ReflectionProbe.mesh_lod_threshold](class_reflectionprobe.md)). Higher values will use less detailed versions of meshes that have LOD variations generated. If set to `0.0`, automatic LOD is disabled. Increase [mesh_lod_threshold](class_viewport.md) to improve performance at the cost of geometry detail.

To control this property on the root viewport, set the [ProjectSettings.rendering/mesh_lod/lod_change/threshold_pixels](class_projectsettings.md) project setting.

**Note:** Depending on the mesh's attributes (vertex colors, blend shapes, ...), a mesh may have fewer levels of LOD generated to avoid visible distortion of the mesh once it is affected by vertex colors or blend shapes. Meshes with a very low vertex count will also not have any LODs generated, which means this setting will not affect them at all. In general, this setting makes the largest impact on static meshes with a high vertex count.

**Note:** [mesh_lod_threshold](class_viewport.md) does not affect [GeometryInstance3D](class_geometryinstance3d.md) visibility ranges (also known as "manual" LOD or hierarchical LOD).

----

[MSAA](class_viewport.md) **msaa_2d** = `0` [🔗](class_viewport.md)

- |void| **set_msaa_2d**(value\: [MSAA](class_viewport.md))
- [MSAA](class_viewport.md) **get_msaa_2d**()

The multisample antialiasing mode for 2D/Canvas rendering. A higher number results in smoother edges at the cost of significantly worse performance. A value of [MSAA_2X](class_viewport.md) or [MSAA_4X](class_viewport.md) is best unless targeting very high-end systems. This has no effect on shader-induced aliasing or texture aliasing.

See also [ProjectSettings.rendering/anti_aliasing/quality/msaa_2d](class_projectsettings.md) and [RenderingServer.viewport_set_msaa_2d()](class_renderingserver.md).

----

[MSAA](class_viewport.md) **msaa_3d** = `0` [🔗](class_viewport.md)

- |void| **set_msaa_3d**(value\: [MSAA](class_viewport.md))
- [MSAA](class_viewport.md) **get_msaa_3d**()

The multisample antialiasing mode for 3D rendering. A higher number results in smoother edges at the cost of significantly worse performance. A value of [MSAA_2X](class_viewport.md) or [MSAA_4X](class_viewport.md) is best unless targeting very high-end systems. See also bilinear scaling 3D [scaling_3d_mode](class_viewport.md) for supersampling, which provides higher quality but is much more expensive. This has no effect on shader-induced aliasing or texture aliasing.

See also [ProjectSettings.rendering/anti_aliasing/quality/msaa_3d](class_projectsettings.md) and [RenderingServer.viewport_set_msaa_3d()](class_renderingserver.md).

----

[bool](class_bool.md) **oversampling** = `true` [🔗](class_viewport.md)

- |void| **set_use_oversampling**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_oversampling**()

If `true` and one of the following conditions are true: [SubViewport.size_2d_override_stretch](class_subviewport.md) and [SubViewport.size_2d_override](class_subviewport.md) are set, [Window.content_scale_factor](class_window.md) is set and scaling is enabled, [oversampling_override](class_viewport.md) is set, font and [DPITexture](class_dpitexture.md) oversampling are enabled.

----

[float](class_float.md) **oversampling_override** = `0.0` [🔗](class_viewport.md)

- |void| **set_oversampling_override**(value\: [float](class_float.md))
- [float](class_float.md) **get_oversampling_override**()

If greater than zero, this value is used as the font oversampling factor, otherwise oversampling is equal to viewport scale.

----

[bool](class_bool.md) **own_world_3d** = `false` [🔗](class_viewport.md)

- |void| **set_use_own_world_3d**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_own_world_3d**()

If `true`, the viewport will use a unique copy of the [World3D](class_world3d.md) defined in [world_3d](class_viewport.md).

----

[bool](class_bool.md) **physics_object_picking** = `false` [🔗](class_viewport.md)

- |void| **set_physics_object_picking**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_physics_object_picking**()

If `true`, the objects rendered by viewport become subjects of mouse picking process.

**Note:** The number of [CanvasItem](class_canvasitem.md)s pickable by a single input is limited to 64 and they are selected in a non-deterministic order. The number of pickable 3D objects is not limited.

----

[bool](class_bool.md) **physics_object_picking_first_only** = `false` [🔗](class_viewport.md)

- |void| **set_physics_object_picking_first_only**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_physics_object_picking_first_only**()

If `true`, the input_event signal will only be sent to one physics object in the mouse picking process. If you want to get the top object only, you must also enable [physics_object_picking_sort](class_viewport.md).

If `false`, an input_event signal will be sent to all physics objects in the mouse picking process.

This applies to [CanvasItem](class_canvasitem.md) picking only.

----

[bool](class_bool.md) **physics_object_picking_sort** = `false` [🔗](class_viewport.md)

- |void| **set_physics_object_picking_sort**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_physics_object_picking_sort**()

If `true`, objects receive mouse picking events sorted primarily by their [CanvasItem.z_index](class_canvasitem.md) and secondarily by their position in the scene tree. If `false`, the order is non-deterministic.

**Note:** This setting is disabled by default because of its potential expensive computational cost.

**Note:** Sorting happens after selecting the pickable objects. If surpassing the maximum of 64 [CanvasItem](class_canvasitem.md)s pickable by a single input, it is not guaranteed that the object with the highest [CanvasItem.z_index](class_canvasitem.md) receives the picking event.

----

[bool](class_bool.md) **positional_shadow_atlas_16_bits** = `true` [🔗](class_viewport.md)

- |void| **set_positional_shadow_atlas_16_bits**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_positional_shadow_atlas_16_bits**()

Use 16 bits for the omni/spot shadow depth map. Enabling this results in shadows having less precision and may result in shadow acne, but can lead to performance improvements on some devices.

----

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **positional_shadow_atlas_quad_0** = `2` [🔗](class_viewport.md)

- |void| **set_positional_shadow_atlas_quadrant_subdiv**(quadrant\: [int](class_int.md), subdiv\: [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md))
- [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **get_positional_shadow_atlas_quadrant_subdiv**(quadrant\: [int](class_int.md)) |const|

The subdivision amount of the first quadrant on the shadow atlas.

----

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **positional_shadow_atlas_quad_1** = `2` [🔗](class_viewport.md)

- |void| **set_positional_shadow_atlas_quadrant_subdiv**(quadrant\: [int](class_int.md), subdiv\: [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md))
- [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **get_positional_shadow_atlas_quadrant_subdiv**(quadrant\: [int](class_int.md)) |const|

The subdivision amount of the second quadrant on the shadow atlas.

----

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **positional_shadow_atlas_quad_2** = `3` [🔗](class_viewport.md)

- |void| **set_positional_shadow_atlas_quadrant_subdiv**(quadrant\: [int](class_int.md), subdiv\: [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md))
- [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **get_positional_shadow_atlas_quadrant_subdiv**(quadrant\: [int](class_int.md)) |const|

The subdivision amount of the third quadrant on the shadow atlas.

----

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **positional_shadow_atlas_quad_3** = `4` [🔗](class_viewport.md)

- |void| **set_positional_shadow_atlas_quadrant_subdiv**(quadrant\: [int](class_int.md), subdiv\: [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md))
- [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **get_positional_shadow_atlas_quadrant_subdiv**(quadrant\: [int](class_int.md)) |const|

The subdivision amount of the fourth quadrant on the shadow atlas.

----

[int](class_int.md) **positional_shadow_atlas_size** = `2048` [🔗](class_viewport.md)

- |void| **set_positional_shadow_atlas_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_positional_shadow_atlas_size**()

The shadow atlas's resolution (used for omni and spot lights). The final value is rounded up to the nearest power of 2.

**Note:** If this is set to `0`, no positional shadows will be visible at all. This can improve performance significantly on low-end systems by reducing both the CPU and GPU load (as fewer draw calls are needed to draw the scene without shadows).

----

[Scaling3DMode](class_viewport.md) **scaling_3d_mode** = `0` [🔗](class_viewport.md)

- |void| **set_scaling_3d_mode**(value\: [Scaling3DMode](class_viewport.md))
- [Scaling3DMode](class_viewport.md) **get_scaling_3d_mode**()

Sets scaling 3D mode. Bilinear scaling renders at different resolution to either undersample or supersample the viewport. FidelityFX Super Resolution 1.0, abbreviated to FSR, is an upscaling technology that produces high quality images at fast framerates by using a spatially aware upscaling algorithm. FSR is slightly more expensive than bilinear, but it produces significantly higher image quality. FSR should be used where possible.

To control this property on the root viewport, set the [ProjectSettings.rendering/scaling_3d/mode](class_projectsettings.md) project setting.

----

[float](class_float.md) **scaling_3d_scale** = `1.0` [🔗](class_viewport.md)

- |void| **set_scaling_3d_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_scaling_3d_scale**()

Scales the 3D render buffer based on the viewport size uses an image filter specified in [ProjectSettings.rendering/scaling_3d/mode](class_projectsettings.md) to scale the output image to the full viewport size. Values lower than `1.0` can be used to speed up 3D rendering at the cost of quality (undersampling). Values greater than `1.0` are only valid for bilinear mode and can be used to improve 3D rendering quality at a high performance cost (supersampling). See also [ProjectSettings.rendering/anti_aliasing/quality/msaa_3d](class_projectsettings.md) for multi-sample antialiasing, which is significantly cheaper but only smooths the edges of polygons.

When using FSR upscaling, AMD recommends exposing the following values as preset options to users "Ultra Quality: 0.77", "Quality: 0.67", "Balanced: 0.59", "Performance: 0.5" instead of exposing the entire scale.

To control this property on the root viewport, set the [ProjectSettings.rendering/scaling_3d/scale](class_projectsettings.md) project setting.

----

[ScreenSpaceAA](class_viewport.md) **screen_space_aa** = `0` [🔗](class_viewport.md)

- |void| **set_screen_space_aa**(value\: [ScreenSpaceAA](class_viewport.md))
- [ScreenSpaceAA](class_viewport.md) **get_screen_space_aa**()

Sets the screen-space antialiasing method used. Screen-space antialiasing works by selectively blurring edges in a post-process shader. It differs from MSAA which takes multiple coverage samples while rendering objects. Screen-space AA methods are typically faster than MSAA and will smooth out specular aliasing, but tend to make scenes appear blurry.

See also [ProjectSettings.rendering/anti_aliasing/quality/screen_space_aa](class_projectsettings.md) and [RenderingServer.viewport_set_screen_space_aa()](class_renderingserver.md).

----

[SDFOversize](class_viewport.md) **sdf_oversize** = `1` [🔗](class_viewport.md)

- |void| **set_sdf_oversize**(value\: [SDFOversize](class_viewport.md))
- [SDFOversize](class_viewport.md) **get_sdf_oversize**()

Controls how much of the original viewport's size should be covered by the 2D signed distance field. This SDF can be sampled in [CanvasItem](class_canvasitem.md) shaders and is also used for [GPUParticles2D](class_gpuparticles2d.md) collision. Higher values allow portions of occluders located outside the viewport to still be taken into account in the generated signed distance field, at the cost of performance. If you notice particles falling through [LightOccluder2D](class_lightoccluder2d.md)s as the occluders leave the viewport, increase this setting.

The percentage is added on each axis and on both sides. For example, with the default [SDF_OVERSIZE_120_PERCENT](class_viewport.md), the signed distance field will cover 20% of the viewport's size outside the viewport on each side (top, right, bottom, left).

----

[SDFScale](class_viewport.md) **sdf_scale** = `1` [🔗](class_viewport.md)

- |void| **set_sdf_scale**(value\: [SDFScale](class_viewport.md))
- [SDFScale](class_viewport.md) **get_sdf_scale**()

The resolution scale to use for the 2D signed distance field. Higher values lead to a more precise and more stable signed distance field as the camera moves, at the cost of performance.

----

[bool](class_bool.md) **snap_2d_transforms_to_pixel** = `false` [🔗](class_viewport.md)

- |void| **set_snap_2d_transforms_to_pixel**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_snap_2d_transforms_to_pixel_enabled**()

If `true`, [CanvasItem](class_canvasitem.md) nodes will internally snap to full pixels. Their position can still be sub-pixel, but the decimals will not have effect. This can lead to a crisper appearance at the cost of less smooth movement, especially when [Camera2D](class_camera2d.md) smoothing is enabled.

----

[bool](class_bool.md) **snap_2d_vertices_to_pixel** = `false` [🔗](class_viewport.md)

- |void| **set_snap_2d_vertices_to_pixel**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_snap_2d_vertices_to_pixel_enabled**()

If `true`, vertices of [CanvasItem](class_canvasitem.md) nodes will snap to full pixels. Only affects the final vertex positions, not the transforms. This can lead to a crisper appearance at the cost of less smooth movement, especially when [Camera2D](class_camera2d.md) smoothing is enabled.

----

[float](class_float.md) **texture_mipmap_bias** = `0.0` [🔗](class_viewport.md)

- |void| **set_texture_mipmap_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_texture_mipmap_bias**()

Affects the final texture sharpness by reading from a lower or higher mipmap (also called "texture LOD bias"). Negative values make mipmapped textures sharper but grainier when viewed at a distance, while positive values make mipmapped textures blurrier (even when up close).

Enabling temporal antialiasing ([use_taa](class_viewport.md)) will automatically apply a `-0.5` offset to this value, while enabling FXAA ([screen_space_aa](class_viewport.md)) will automatically apply a `-0.25` offset to this value. If both TAA and FXAA are enabled at the same time, an offset of `-0.75` is applied to this value.

To control this property on the root viewport, set the [ProjectSettings.rendering/textures/default_filters/texture_mipmap_bias](class_projectsettings.md) project setting.

**Note:** If [scaling_3d_scale](class_viewport.md) is lower than `1.0` (exclusive), [texture_mipmap_bias](class_viewport.md) is used to adjust the automatic mipmap bias which is calculated internally based on the scale factor. The formula for this is `log2(scaling_3d_scale) + mipmap_bias`.

**Note:** This property is only supported in the Forward+ and Mobile renderers, not Compatibility. In Compatibility, this property is always treated as if it was set to `0.0`.

----

[bool](class_bool.md) **transparent_bg** = `false` [🔗](class_viewport.md)

- |void| **set_transparent_background**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_transparent_background**()

If `true`, the viewport should render its background as transparent.

**Note:** Due to technical limitations, certain rendering features are disabled when a viewport has a transparent background. This currently applies to screen-space reflections, subsurface scattering, and depth of field.

----

[bool](class_bool.md) **use_debanding** = `false` [🔗](class_viewport.md)

- |void| **set_use_debanding**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_debanding**()

When using the Mobile or Forward+ renderers, set [use_debanding](class_viewport.md) to enable or disable the debanding feature of this **Viewport**. If [use_hdr_2d](class_viewport.md) is `false`, 2D rendering is *not* affected by debanding unless the [Environment.background_mode](class_environment.md) is [Environment.BG_CANVAS](class_environment.md). If [use_hdr_2d](class_viewport.md) is `true`, debanding will only be applied if this is the root **Viewport** and will affect all 2D and 3D rendering, including canvas items.

[use_debanding](class_viewport.md) has no effect when using the Compatibility rendering method. The Mobile renderer can also use material debanding, which can be set with [RenderingServer.material_set_use_debanding()](class_renderingserver.md) or configured with [ProjectSettings.rendering/anti_aliasing/quality/use_debanding](class_projectsettings.md).

See also [ProjectSettings.rendering/anti_aliasing/quality/use_debanding](class_projectsettings.md), [RenderingServer.material_set_use_debanding()](class_renderingserver.md), and [RenderingServer.viewport_set_use_debanding()](class_renderingserver.md).

----

[bool](class_bool.md) **use_hdr_2d** = `false` [🔗](class_viewport.md)

- |void| **set_use_hdr_2d**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_hdr_2d**()

If `true`, 2D rendering will use a high dynamic range (HDR) `RGBA16` format framebuffer. Additionally, 2D rendering will be performed on linear values and will be converted using the appropriate transfer function immediately before blitting to the screen (if the Viewport is attached to the screen).

Practically speaking, this means that the end result of the Viewport will not be clamped to the `0-1` range and can be used in 3D rendering without color encoding adjustments. This allows 2D rendering to take advantage of effects requiring high dynamic range (e.g. 2D glow) as well as substantially improves the appearance of effects requiring highly detailed gradients.

----

[bool](class_bool.md) **use_occlusion_culling** = `false` [🔗](class_viewport.md)

- |void| **set_use_occlusion_culling**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_occlusion_culling**()

If `true`, [OccluderInstance3D](class_occluderinstance3d.md) nodes will be usable for occlusion culling in 3D for this viewport. For the root viewport, [ProjectSettings.rendering/occlusion_culling/use_occlusion_culling](class_projectsettings.md) must be set to `true` instead.

**Note:** Enabling occlusion culling has a cost on the CPU. Only enable occlusion culling if you actually plan to use it, and think whether your scene can actually benefit from occlusion culling. Large, open scenes with few or no objects blocking the view will generally not benefit much from occlusion culling. Large open scenes generally benefit more from mesh LOD and visibility ranges ([GeometryInstance3D.visibility_range_begin](class_geometryinstance3d.md) and [GeometryInstance3D.visibility_range_end](class_geometryinstance3d.md)) compared to occlusion culling.

**Note:** Due to memory constraints, occlusion culling is not supported by default in Web export templates. It can be enabled by compiling custom Web export templates with `module_raycast_enabled=yes`.

----

[bool](class_bool.md) **use_taa** = `false` [🔗](class_viewport.md)

- |void| **set_use_taa**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_taa**()

Enables temporal antialiasing for this viewport. TAA works by jittering the camera and accumulating the images of the last rendered frames, motion vector rendering is used to account for camera and object motion.

**Note:** The implementation is not complete yet, some visual instances such as particles and skinned meshes may show artifacts.

See also [ProjectSettings.rendering/anti_aliasing/quality/use_taa](class_projectsettings.md) and [RenderingServer.viewport_set_use_taa()](class_renderingserver.md).

----

[bool](class_bool.md) **use_xr** = `false` [🔗](class_viewport.md)

- |void| **set_use_xr**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_xr**()

If `true`, the viewport will use the primary XR interface to render XR output. When applicable this can result in a stereoscopic image and the resulting render being output to a headset.

----

[VRSMode](class_viewport.md) **vrs_mode** = `0` [🔗](class_viewport.md)

- |void| **set_vrs_mode**(value\: [VRSMode](class_viewport.md))
- [VRSMode](class_viewport.md) **get_vrs_mode**()

The Variable Rate Shading (VRS) mode that is used for this viewport. Note, if hardware does not support VRS this property is ignored.

----

[Texture2D](class_texture2d.md) **vrs_texture** [🔗](class_viewport.md)

- |void| **set_vrs_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_vrs_texture**()

Texture to use when [vrs_mode](class_viewport.md) is set to [VRS_TEXTURE](class_viewport.md).

The texture *must* use a lossless compression format so that colors can be matched precisely. The following VRS densities are mapped to various colors, with brighter colors representing a lower level of shading precision:

```text
- 1×1 = rgb(0, 0, 0)     - #000000
- 1×2 = rgb(0, 85, 0)    - #005500
- 2×1 = rgb(85, 0, 0)    - #550000
- 2×2 = rgb(85, 85, 0)   - #555500
- 2×4 = rgb(85, 170, 0)  - #55aa00
- 4×2 = rgb(170, 85, 0)  - #aa5500
- 4×4 = rgb(170, 170, 0) - #aaaa00
- 4×8 = rgb(170, 255, 0) - #aaff00 - Not supported on most hardware
- 8×4 = rgb(255, 170, 0) - #ffaa00 - Not supported on most hardware
- 8×8 = rgb(255, 255, 0) - #ffff00 - Not supported on most hardware
```

----

[VRSUpdateMode](class_viewport.md) **vrs_update_mode** = `1` [🔗](class_viewport.md)

- |void| **set_vrs_update_mode**(value\: [VRSUpdateMode](class_viewport.md))
- [VRSUpdateMode](class_viewport.md) **get_vrs_update_mode**()

Sets the update mode for Variable Rate Shading (VRS) for the viewport. VRS requires the input texture to be converted to the format usable by the VRS method supported by the hardware. The update mode defines how often this happens. If the GPU does not support VRS, or VRS is not enabled, this property is ignored.

----

[World2D](class_world2d.md) **world_2d** [🔗](class_viewport.md)

- |void| **set_world_2d**(value\: [World2D](class_world2d.md))
- [World2D](class_world2d.md) **get_world_2d**()

The custom [World2D](class_world2d.md) which can be used as 2D environment source.

----

[World3D](class_world3d.md) **world_3d** [🔗](class_viewport.md)

- |void| **set_world_3d**(value\: [World3D](class_world3d.md))
- [World3D](class_world3d.md) **get_world_3d**()

The custom [World3D](class_world3d.md) which can be used as 3D environment source.

----

## Method Descriptions

[World2D](class_world2d.md) **find_world_2d**() |const| [🔗](class_viewport.md)

Returns the first valid [World2D](class_world2d.md) for this viewport, searching the [world_2d](class_viewport.md) property of itself and any Viewport ancestor.

----

[World3D](class_world3d.md) **find_world_3d**() |const| [🔗](class_viewport.md)

Returns the first valid [World3D](class_world3d.md) for this viewport, searching the [world_3d](class_viewport.md) property of itself and any Viewport ancestor.

----

[AudioListener2D](class_audiolistener2d.md) **get_audio_listener_2d**() |const| [🔗](class_viewport.md)

Returns the currently active 2D audio listener. Returns `null` if there are no active 2D audio listeners, in which case the active 2D camera will be treated as listener.

----

[AudioListener3D](class_audiolistener3d.md) **get_audio_listener_3d**() |const| [🔗](class_viewport.md)

Returns the currently active 3D audio listener. Returns `null` if there are no active 3D audio listeners, in which case the active 3D camera will be treated as listener.

----

[Camera2D](class_camera2d.md) **get_camera_2d**() |const| [🔗](class_viewport.md)

Returns the currently active 2D camera. Returns `null` if there are no active cameras.

**Note:** If called while the *Camera Override* system is active in editor, this will return the internally managed override camera. It is therefore advised to avoid caching the return value, or to check that the cached value is still a valid instance and is the current camera before use. See [@GlobalScope.is_instance_valid()](class_@globalscope.md) and [Camera2D.is_current()](class_camera2d.md).

----

[Camera3D](class_camera3d.md) **get_camera_3d**() |const| [🔗](class_viewport.md)

Returns the currently active 3D camera. Returns `null` if there are no active cameras.

**Note:** If called while the *Camera Override* system is active in editor, this will return the internally managed override camera. It is therefore advised to avoid caching the return value, or to check that the cached value is a valid instance and is the current camera before use. See [@GlobalScope.is_instance_valid()](class_@globalscope.md) and [Camera3D.current](class_camera3d.md).

----

[bool](class_bool.md) **get_canvas_cull_mask_bit**(layer\: [int](class_int.md)) |const| [🔗](class_viewport.md)

Returns an individual bit on the rendering layer mask.

----

[Array](class_array.md)\[[Window](class_window.md)\] **get_embedded_subwindows**() |const| [🔗](class_viewport.md)

Returns a list of the visible embedded [Window](class_window.md)s inside the viewport.

**Note:** [Window](class_window.md)s inside other viewports will not be listed.

----

[Transform2D](class_transform2d.md) **get_final_transform**() |const| [🔗](class_viewport.md)

Returns the transform from the viewport's coordinate system to the embedder's coordinate system.

----

[Vector2](class_vector2.md) **get_mouse_position**() |const| [🔗](class_viewport.md)

Returns the mouse's position in this **Viewport** using the coordinate system of this **Viewport**.

----

[float](class_float.md) **get_oversampling**() |const| [🔗](class_viewport.md)

Returns viewport oversampling factor.

----

[PositionalShadowAtlasQuadrantSubdiv](class_viewport.md) **get_positional_shadow_atlas_quadrant_subdiv**(quadrant\: [int](class_int.md)) |const| [🔗](class_viewport.md)

Returns the positional shadow atlas quadrant subdivision of the specified quadrant.

----

[int](class_int.md) **get_render_info**(type\: [RenderInfoType](class_viewport.md), info\: [RenderInfo](class_viewport.md)) [🔗](class_viewport.md)

Returns rendering statistics of the given type.

----

[Transform2D](class_transform2d.md) **get_screen_transform**() |const| [🔗](class_viewport.md)

Returns the transform from the Viewport's coordinates to the screen coordinates of the containing window manager window.

----

[Transform2D](class_transform2d.md) **get_stretch_transform**() |const| [🔗](class_viewport.md)

Returns the automatically computed 2D stretch transform, taking the **Viewport**'s stretch settings into account. The final value is multiplied by [Window.content_scale_factor](class_window.md), but only for the root viewport. If this method is called on a [SubViewport](class_subviewport.md) (e.g., in a scene tree with [SubViewportContainer](class_subviewportcontainer.md) and [SubViewport](class_subviewport.md)), the scale factor of the root window will not be applied. Using [Transform2D.get_scale()](class_transform2d.md) on the returned value, this can be used to compensate for scaling when zooming a [Camera2D](class_camera2d.md) node, or to scale down a [TextureRect](class_texturerect.md) to be pixel-perfect regardless of the automatically computed scale factor.

**Note:** Due to how pixel scaling works, the returned transform's X and Y scale may differ slightly, even when [Window.content_scale_aspect](class_window.md) is set to a mode that preserves the pixels' aspect ratio. If [Window.content_scale_aspect](class_window.md) is [Window.CONTENT_SCALE_ASPECT_IGNORE](class_window.md), the X and Y scale may differ *significantly*.

----

[ViewportTexture](class_viewporttexture.md) **get_texture**() |const| [🔗](class_viewport.md)

Returns the viewport's texture.

**Note:** When trying to store the current texture (e.g. in a file), it might be completely black or outdated if used too early, especially when used in e.g. [Node._ready()](class_node.md). To make sure the texture you get is correct, you can await [RenderingServer.frame_post_draw](class_renderingserver.md) signal.

```gdscript
func _ready():
    await RenderingServer.frame_post_draw
    $Viewport.get_texture().get_image().save_png("user://Screenshot.png")
```

```csharp
public async override void _Ready()
{
    await ToSignal(RenderingServer.Singleton, RenderingServer.SignalName.FramePostDraw);
    var viewport = GetNode<Viewport>("Viewport");
    viewport.GetTexture().GetImage().SavePng("user://Screenshot.png");
}
```

**Note:** When [use_hdr_2d](class_viewport.md) is `true` the returned texture will be an HDR image using linear encoding.

----

[RID](class_rid.md) **get_viewport_rid**() |const| [🔗](class_viewport.md)

Returns the viewport's RID from the [RenderingServer](class_renderingserver.md).

----

[Rect2](class_rect2.md) **get_visible_rect**() |const| [🔗](class_viewport.md)

Returns the visible rectangle in global screen coordinates.

----

|void| **gui_cancel_drag**() [🔗](class_viewport.md)

Cancels the drag operation that was previously started through [Control._get_drag_data()](class_control.md) or forced with [Control.force_drag()](class_control.md).

----

[Variant](class_variant.md) **gui_get_drag_data**() |const| [🔗](class_viewport.md)

Returns the drag data from the GUI, that was previously returned by [Control._get_drag_data()](class_control.md).

----

[String](class_string.md) **gui_get_drag_description**() |const| [🔗](class_viewport.md)

Returns the human-readable description of the drag data, used for assistive apps.

----

[Control](class_control.md) **gui_get_focus_owner**() |const| [🔗](class_viewport.md)

Returns the currently focused [Control](class_control.md) within this viewport. If no [Control](class_control.md) is focused, returns `null`.

----

[Control](class_control.md) **gui_get_hovered_control**() |const| [🔗](class_viewport.md)

Returns the [Control](class_control.md) that the mouse is currently hovering over in this viewport. If no [Control](class_control.md) has the cursor, returns `null`.

Typically the leaf [Control](class_control.md) node or deepest level of the subtree which claims hover. This is very useful when used together with [Node.is_ancestor_of()](class_node.md) to find if the mouse is within a control tree.

----

[bool](class_bool.md) **gui_is_drag_successful**() |const| [🔗](class_viewport.md)

Returns `true` if the drag operation is successful.

----

[bool](class_bool.md) **gui_is_dragging**() |const| [🔗](class_viewport.md)

Returns `true` if a drag operation is currently ongoing and where the drop action could happen in this viewport.

Alternative to [Node.NOTIFICATION_DRAG_BEGIN](class_node.md) and [Node.NOTIFICATION_DRAG_END](class_node.md) when you prefer polling the value.

----

|void| **gui_release_focus**() [🔗](class_viewport.md)

Removes the focus from the currently focused [Control](class_control.md) within this viewport. If no [Control](class_control.md) has the focus, does nothing.

----

|void| **gui_set_drag_description**(description\: [String](class_string.md)) [🔗](class_viewport.md)

Sets the human-readable description of the drag data to `description`, used for assistive apps.

----

[bool](class_bool.md) **is_input_handled**() |const| [🔗](class_viewport.md)

Returns whether the current [InputEvent](class_inputevent.md) has been handled. Input events are not handled until [set_input_as_handled()](class_viewport.md) has been called during the lifetime of an [InputEvent](class_inputevent.md).

This is usually done as part of input handling methods like [Node._input()](class_node.md), [Control._gui_input()](class_control.md) or others, as well as in corresponding signal handlers.

If [handle_input_locally](class_viewport.md) is set to `false`, this method will try finding the first parent viewport that is set to handle input locally, and return its value for [is_input_handled()](class_viewport.md) instead.

----

|void| **notify_mouse_entered**() [🔗](class_viewport.md)

Inform the Viewport that the mouse has entered its area. Use this function before sending an [InputEventMouseButton](class_inputeventmousebutton.md) or [InputEventMouseMotion](class_inputeventmousemotion.md) to the **Viewport** with [push_input()](class_viewport.md). See also [notify_mouse_exited()](class_viewport.md).

**Note:** In most cases, it is not necessary to call this function because [SubViewport](class_subviewport.md) nodes that are children of [SubViewportContainer](class_subviewportcontainer.md) are notified automatically. This is only necessary when interacting with viewports in non-default ways, for example as textures in [TextureRect](class_texturerect.md) or with an [Area3D](class_area3d.md) that forwards input events.

----

|void| **notify_mouse_exited**() [🔗](class_viewport.md)

Inform the Viewport that the mouse has left its area. Use this function when the node that displays the viewport notices the mouse has left the area of the displayed viewport. See also [notify_mouse_entered()](class_viewport.md).

**Note:** In most cases, it is not necessary to call this function because [SubViewport](class_subviewport.md) nodes that are children of [SubViewportContainer](class_subviewportcontainer.md) are notified automatically. This is only necessary when interacting with viewports in non-default ways, for example as textures in [TextureRect](class_texturerect.md) or with an [Area3D](class_area3d.md) that forwards input events.

----

|void| **push_input**(event\: [InputEvent](class_inputevent.md), in_local_coords\: [bool](class_bool.md) = false) [🔗](class_viewport.md)

Triggers the given `event` in this **Viewport**. This can be used to pass an [InputEvent](class_inputevent.md) between viewports, or to locally apply inputs that were sent over the network or saved to a file.

If `in_local_coords` is `false`, the event's position is in the embedder's coordinates and will be converted to viewport coordinates. If `in_local_coords` is `true`, the event's position is in viewport coordinates.

While this method serves a similar purpose as [Input.parse_input_event()](class_input.md), it does not remap the specified `event` based on project settings like [ProjectSettings.input_devices/pointing/emulate_touch_from_mouse](class_projectsettings.md).

Calling this method will propagate calls to child nodes for following methods in the given order:

- [Node._input()](class_node.md)

- [Control._gui_input()](class_control.md) for [Control](class_control.md) nodes

- [Node._shortcut_input()](class_node.md)

- [Node._unhandled_key_input()](class_node.md)

- [Node._unhandled_input()](class_node.md)

If an earlier method marks the input as handled via [set_input_as_handled()](class_viewport.md), any later method in this list will not be called.

If none of the methods handle the event and [physics_object_picking](class_viewport.md) is `true`, the event is used for physics object picking.

----

|void| **push_text_input**(text\: [String](class_string.md)) [🔗](class_viewport.md)

Helper method which calls the `set_text()` method on the currently focused [Control](class_control.md), provided that it is defined (e.g. if the focused Control is [Button](class_button.md) or [LineEdit](class_lineedit.md)).

----

|void| **push_unhandled_input**(event\: [InputEvent](class_inputevent.md), in_local_coords\: [bool](class_bool.md) = false) [🔗](class_viewport.md)

**Deprecated:** Use [push_input()](class_viewport.md) instead.

Triggers the given `event` in this **Viewport**. This can be used to pass an [InputEvent](class_inputevent.md) between viewports, or to locally apply inputs that were sent over the network or saved to a file.

If `in_local_coords` is `false`, the event's position is in the embedder's coordinates and will be converted to viewport coordinates. If `in_local_coords` is `true`, the event's position is in viewport coordinates.

Calling this method will propagate calls to child nodes for following methods in the given order:

- [Node._shortcut_input()](class_node.md)

- [Node._unhandled_key_input()](class_node.md)

- [Node._unhandled_input()](class_node.md)

If an earlier method marks the input as handled via [set_input_as_handled()](class_viewport.md), any later method in this list will not be called.

If none of the methods handle the event and [physics_object_picking](class_viewport.md) is `true`, the event is used for physics object picking.

**Note:** This method doesn't propagate input events to embedded [Window](class_window.md)s or [SubViewport](class_subviewport.md)s.

----

|void| **set_canvas_cull_mask_bit**(layer\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_viewport.md)

Set/clear individual bits on the rendering layer mask. This simplifies editing this **Viewport**'s layers.

----

|void| **set_input_as_handled**() [🔗](class_viewport.md)

Stops the input from propagating further up the [SceneTree](class_scenetree.md).

**Note:** This does not affect the methods in [Input](class_input.md), only the way events are propagated.

----

|void| **set_positional_shadow_atlas_quadrant_subdiv**(quadrant\: [int](class_int.md), subdiv\: [PositionalShadowAtlasQuadrantSubdiv](class_viewport.md)) [🔗](class_viewport.md)

Sets the number of subdivisions to use in the specified quadrant. A higher number of subdivisions allows you to have more shadows in the scene at once, but reduces the quality of the shadows. A good practice is to have quadrants with a varying number of subdivisions and to have as few subdivisions as possible.

----

|void| **update_mouse_cursor_state**() [🔗](class_viewport.md)

Force instantly updating the display based on the current mouse cursor position. This includes updating the mouse cursor shape and sending necessary [Control.mouse_entered](class_control.md), [CollisionObject2D.mouse_entered](class_collisionobject2d.md), [CollisionObject3D.mouse_entered](class_collisionobject3d.md) and [Window.mouse_entered](class_window.md) signals and their respective `mouse_exited` counterparts.

----

|void| **warp_mouse**(position\: [Vector2](class_vector2.md)) [🔗](class_viewport.md)

Moves the mouse pointer to the specified position in this **Viewport** using the coordinate system of this **Viewport**.

**Note:** [warp_mouse()](class_viewport.md) is only supported on Windows, macOS and Linux. It has no effect on Android, iOS and Web.
