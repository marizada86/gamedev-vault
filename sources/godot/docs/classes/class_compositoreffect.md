---
title: "CompositorEffect"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_compositoreffect.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_compositoreffect.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_compositoreffect.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bd917ac1e33cf99d101facf929781c62ef729491e35ebb8109ab1a1a58fe16c8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CompositorEffect

**Experimental:** The implementation may change as more of the rendering internals are exposed over time.

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

This resource allows for creating a custom rendering effect.

## Description

This resource defines a custom rendering effect that can be applied to [Viewport](class_viewport.md)s through the viewports' [Environment](class_environment.md). You can implement a callback that is called during rendering at a given stage of the rendering pipeline and allows you to insert additional passes. Note that this callback happens on the rendering thread. CompositorEffect is an abstract base class and must be extended to implement specific rendering logic.

## Tutorials

- [The Compositor](../tutorials/rendering/compositor.md)

## Properties

| [bool](class_bool.md) | [access_resolved_color](class_compositoreffect.md) |
| --- | --- |
| [bool](class_bool.md) | [access_resolved_depth](class_compositoreffect.md) |
| [EffectCallbackType](class_compositoreffect.md) | [effect_callback_type](class_compositoreffect.md) |
| [bool](class_bool.md) | [enabled](class_compositoreffect.md) |
| [bool](class_bool.md) | [needs_motion_vectors](class_compositoreffect.md) |
| [bool](class_bool.md) | [needs_normal_roughness](class_compositoreffect.md) |
| [bool](class_bool.md) | [needs_separate_specular](class_compositoreffect.md) |

## Methods

| \|void\| | [_render_callback](class_compositoreffect.md)(effect_callback_type\: [int](class_int.md), render_data\: [RenderData](class_renderdata.md)) \|virtual\| |
| --- | --- |

----

## Enumerations

enum **EffectCallbackType**: [🔗](class_compositoreffect.md)

[EffectCallbackType](class_compositoreffect.md) **EFFECT_CALLBACK_TYPE_PRE_OPAQUE** = `0`

The callback is called before our opaque rendering pass, but after depth prepass (if applicable).

[EffectCallbackType](class_compositoreffect.md) **EFFECT_CALLBACK_TYPE_POST_OPAQUE** = `1`

The callback is called after our opaque rendering pass, but before our sky is rendered.

[EffectCallbackType](class_compositoreffect.md) **EFFECT_CALLBACK_TYPE_POST_SKY** = `2`

The callback is called after our sky is rendered, but before our back buffers are created (and if enabled, before subsurface scattering and/or screen space reflections).

[EffectCallbackType](class_compositoreffect.md) **EFFECT_CALLBACK_TYPE_PRE_TRANSPARENT** = `3`

The callback is called before our transparent rendering pass, but after our sky is rendered and we've created our back buffers.

[EffectCallbackType](class_compositoreffect.md) **EFFECT_CALLBACK_TYPE_POST_TRANSPARENT** = `4`

The callback is called after our transparent rendering pass, but before any built-in post-processing effects and output to our render target.

[EffectCallbackType](class_compositoreffect.md) **EFFECT_CALLBACK_TYPE_MAX** = `5`

Represents the size of the [EffectCallbackType](class_compositoreffect.md) enum.

----

## Property Descriptions

[bool](class_bool.md) **access_resolved_color** [🔗](class_compositoreffect.md)

- |void| **set_access_resolved_color**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_access_resolved_color**()

If `true` and MSAA is enabled, this will trigger a color buffer resolve before the effect is run.

**Note:** In [_render_callback()](class_compositoreffect.md), to access the resolved buffer use:

```
var render_scene_buffers = render_data.get_render_scene_buffers()
var color_buffer = render_scene_buffers.get_texture("render_buffers", "color")
```

----

[bool](class_bool.md) **access_resolved_depth** [🔗](class_compositoreffect.md)

- |void| **set_access_resolved_depth**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_access_resolved_depth**()

If `true` and MSAA is enabled, this will trigger a depth buffer resolve before the effect is run.

**Note:** In [_render_callback()](class_compositoreffect.md), to access the resolved buffer use:

```
var render_scene_buffers = render_data.get_render_scene_buffers()
var depth_buffer = render_scene_buffers.get_texture("render_buffers", "depth")
```

----

[EffectCallbackType](class_compositoreffect.md) **effect_callback_type** [🔗](class_compositoreffect.md)

- |void| **set_effect_callback_type**(value\: [EffectCallbackType](class_compositoreffect.md))
- [EffectCallbackType](class_compositoreffect.md) **get_effect_callback_type**()

The type of effect that is implemented, determines at what stage of rendering the callback is called.

----

[bool](class_bool.md) **enabled** [🔗](class_compositoreffect.md)

- |void| **set_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enabled**()

If `true` this rendering effect is applied to any viewport it is added to.

----

[bool](class_bool.md) **needs_motion_vectors** [🔗](class_compositoreffect.md)

- |void| **set_needs_motion_vectors**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_needs_motion_vectors**()

If `true` this triggers motion vectors being calculated during the opaque render state.

**Note:** In [_render_callback()](class_compositoreffect.md), to access the motion vector buffer use:

```
var render_scene_buffers = render_data.get_render_scene_buffers()
var motion_buffer = render_scene_buffers.get_velocity_texture()
```

----

[bool](class_bool.md) **needs_normal_roughness** [🔗](class_compositoreffect.md)

- |void| **set_needs_normal_roughness**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_needs_normal_roughness**()

If `true` this triggers normal and roughness data to be output during our depth pre-pass, only applicable for the Forward+ renderer.

**Note:** In [_render_callback()](class_compositoreffect.md), to access the roughness buffer use:

```
var render_scene_buffers = render_data.get_render_scene_buffers()
var roughness_buffer = render_scene_buffers.get_texture("forward_clustered", "normal_roughness")
```

The raw normal and roughness buffer is stored in an optimized format, different than the one available in Spatial shaders. When sampling the buffer, a conversion function must be applied. Use this function, copied from [here](https://github.com/godotengine/godot/blob/da5f39889f155658cef7f7ec3cc1abb94e17d815/servers/rendering/renderer_rd/shaders/forward_clustered/scene_forward_clustered_inc.glsl#L334-L341):

```
vec4 normal_roughness_compatibility(vec4 p_normal_roughness) {
    float roughness = p_normal_roughness.w;
    if (roughness > 0.5) {
        roughness = 1.0 - roughness;
    }
    roughness /= (127.0 / 255.0);
    return vec4(normalize(p_normal_roughness.xyz * 2.0 - 1.0) * 0.5 + 0.5, roughness);
}
```

----

[bool](class_bool.md) **needs_separate_specular** [🔗](class_compositoreffect.md)

- |void| **set_needs_separate_specular**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_needs_separate_specular**()

If `true` this triggers specular data being rendered to a separate buffer and combined after effects have been applied, only applicable for the Forward+ renderer.

----

## Method Descriptions

|void| **_render_callback**(effect_callback_type\: [int](class_int.md), render_data\: [RenderData](class_renderdata.md)) |virtual| [🔗](class_compositoreffect.md)

Implement this function with your custom rendering code. `effect_callback_type` should always match the effect callback type you've specified in [effect_callback_type](class_compositoreffect.md). `render_data` provides access to the rendering state, it is only valid during rendering and should not be stored.
