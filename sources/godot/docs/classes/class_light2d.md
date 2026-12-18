---
title: "Light2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_light2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_light2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_light2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8c972637fabf77333de3abe4cc59d8431742a25fb1f88f19e0b16136ce382805
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Light2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [DirectionalLight2D](class_directionallight2d.md), [PointLight2D](class_pointlight2d.md)

Casts light in a 2D environment.

## Description

Casts light in a 2D environment. A light is defined as a color, an energy value, a mode (see constants), and various other parameters (range and shadows-related).

## Tutorials

- [2D lights and shadows](../tutorials/2d/2d_lights_and_shadows.md)

## Properties

| [BlendMode](class_light2d.md) | [blend_mode](class_light2d.md) | `0` |
| --- | --- | --- |
| [Color](class_color.md) | [color](class_light2d.md) | `Color(1, 1, 1, 1)` |
| [bool](class_bool.md) | [editor_only](class_light2d.md) | `false` |
| [bool](class_bool.md) | [enabled](class_light2d.md) | `true` |
| [float](class_float.md) | [energy](class_light2d.md) | `1.0` |
| [int](class_int.md) | [range_item_cull_mask](class_light2d.md) | `1` |
| [int](class_int.md) | [range_layer_max](class_light2d.md) | `0` |
| [int](class_int.md) | [range_layer_min](class_light2d.md) | `0` |
| [int](class_int.md) | [range_z_max](class_light2d.md) | `1024` |
| [int](class_int.md) | [range_z_min](class_light2d.md) | `-1024` |
| [Color](class_color.md) | [shadow_color](class_light2d.md) | `Color(0, 0, 0, 0)` |
| [bool](class_bool.md) | [shadow_enabled](class_light2d.md) | `false` |
| [ShadowFilter](class_light2d.md) | [shadow_filter](class_light2d.md) | `0` |
| [float](class_float.md) | [shadow_filter_smooth](class_light2d.md) | `0.0` |
| [int](class_int.md) | [shadow_item_cull_mask](class_light2d.md) | `1` |

## Methods

| [float](class_float.md) | [get_height](class_light2d.md)() \|const\| |
| --- | --- |
| \|void\| | [set_height](class_light2d.md)(height\: [float](class_float.md)) |

----

## Enumerations

enum **ShadowFilter**: [🔗](class_light2d.md)

[ShadowFilter](class_light2d.md) **SHADOW_FILTER_NONE** = `0`

No filter applies to the shadow map. This provides hard shadow edges and is the fastest to render. See [shadow_filter](class_light2d.md).

[ShadowFilter](class_light2d.md) **SHADOW_FILTER_PCF5** = `1`

Percentage closer filtering (5 samples) applies to the shadow map. This is slower compared to hard shadow rendering. See [shadow_filter](class_light2d.md).

[ShadowFilter](class_light2d.md) **SHADOW_FILTER_PCF13** = `2`

Percentage closer filtering (13 samples) applies to the shadow map. This is the slowest shadow filtering mode, and should be used sparingly. See [shadow_filter](class_light2d.md).

----

enum **BlendMode**: [🔗](class_light2d.md)

[BlendMode](class_light2d.md) **BLEND_MODE_ADD** = `0`

Adds the value of pixels corresponding to the Light2D to the values of pixels under it. This is the common behavior of a light.

[BlendMode](class_light2d.md) **BLEND_MODE_SUB** = `1`

Subtracts the value of pixels corresponding to the Light2D to the values of pixels under it, resulting in inversed light effect.

[BlendMode](class_light2d.md) **BLEND_MODE_MIX** = `2`

Mix the value of pixels corresponding to the Light2D to the values of pixels under it by linear interpolation.

----

## Property Descriptions

[BlendMode](class_light2d.md) **blend_mode** = `0` [🔗](class_light2d.md)

- |void| **set_blend_mode**(value\: [BlendMode](class_light2d.md))
- [BlendMode](class_light2d.md) **get_blend_mode**()

The Light2D's blend mode.

----

[Color](class_color.md) **color** = `Color(1, 1, 1, 1)` [🔗](class_light2d.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

The Light2D's [Color](class_color.md).

----

[bool](class_bool.md) **editor_only** = `false` [🔗](class_light2d.md)

- |void| **set_editor_only**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editor_only**()

If `true`, Light2D will only appear when editing the scene.

----

[bool](class_bool.md) **enabled** = `true` [🔗](class_light2d.md)

- |void| **set_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_enabled**()

If `true`, Light2D will emit light.

----

[float](class_float.md) **energy** = `1.0` [🔗](class_light2d.md)

- |void| **set_energy**(value\: [float](class_float.md))
- [float](class_float.md) **get_energy**()

The Light2D's energy value. The larger the value, the stronger the light.

----

[int](class_int.md) **range_item_cull_mask** = `1` [🔗](class_light2d.md)

- |void| **set_item_cull_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_item_cull_mask**()

The layer mask. Only objects with a matching [CanvasItem.light_mask](class_canvasitem.md) will be affected by the Light2D. See also [shadow_item_cull_mask](class_light2d.md), which affects which objects can cast shadows.

**Note:** [range_item_cull_mask](class_light2d.md) is ignored by [DirectionalLight2D](class_directionallight2d.md), which will always light a 2D node regardless of the 2D node's [CanvasItem.light_mask](class_canvasitem.md).

----

[int](class_int.md) **range_layer_max** = `0` [🔗](class_light2d.md)

- |void| **set_layer_range_max**(value\: [int](class_int.md))
- [int](class_int.md) **get_layer_range_max**()

Maximum layer value of objects that are affected by the Light2D.

----

[int](class_int.md) **range_layer_min** = `0` [🔗](class_light2d.md)

- |void| **set_layer_range_min**(value\: [int](class_int.md))
- [int](class_int.md) **get_layer_range_min**()

Minimum layer value of objects that are affected by the Light2D.

----

[int](class_int.md) **range_z_max** = `1024` [🔗](class_light2d.md)

- |void| **set_z_range_max**(value\: [int](class_int.md))
- [int](class_int.md) **get_z_range_max**()

Maximum `z` value of objects that are affected by the Light2D.

----

[int](class_int.md) **range_z_min** = `-1024` [🔗](class_light2d.md)

- |void| **set_z_range_min**(value\: [int](class_int.md))
- [int](class_int.md) **get_z_range_min**()

Minimum `z` value of objects that are affected by the Light2D.

----

[Color](class_color.md) **shadow_color** = `Color(0, 0, 0, 0)` [🔗](class_light2d.md)

- |void| **set_shadow_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_shadow_color**()

[Color](class_color.md) of shadows cast by the Light2D.

----

[bool](class_bool.md) **shadow_enabled** = `false` [🔗](class_light2d.md)

- |void| **set_shadow_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_shadow_enabled**()

If `true`, the Light2D will cast shadows.

----

[ShadowFilter](class_light2d.md) **shadow_filter** = `0` [🔗](class_light2d.md)

- |void| **set_shadow_filter**(value\: [ShadowFilter](class_light2d.md))
- [ShadowFilter](class_light2d.md) **get_shadow_filter**()

Shadow filter type.

----

[float](class_float.md) **shadow_filter_smooth** = `0.0` [🔗](class_light2d.md)

- |void| **set_shadow_smooth**(value\: [float](class_float.md))
- [float](class_float.md) **get_shadow_smooth**()

Smoothing value for shadows. Higher values will result in softer shadows, at the cost of visible streaks that can appear in shadow rendering. [shadow_filter_smooth](class_light2d.md) only has an effect if [shadow_filter](class_light2d.md) is [SHADOW_FILTER_PCF5](class_light2d.md) or [SHADOW_FILTER_PCF13](class_light2d.md).

----

[int](class_int.md) **shadow_item_cull_mask** = `1` [🔗](class_light2d.md)

- |void| **set_item_shadow_cull_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_item_shadow_cull_mask**()

The shadow mask. Used with [LightOccluder2D](class_lightoccluder2d.md) to cast shadows. Only occluders with a matching [CanvasItem.light_mask](class_canvasitem.md) will cast shadows. See also [range_item_cull_mask](class_light2d.md), which affects which objects can *receive* the light.

----

## Method Descriptions

[float](class_float.md) **get_height**() |const| [🔗](class_light2d.md)

Returns the light's height, which is used in 2D normal mapping. See [PointLight2D.height](class_pointlight2d.md) and [DirectionalLight2D.height](class_directionallight2d.md).

----

|void| **set_height**(height\: [float](class_float.md)) [🔗](class_light2d.md)

Sets the light's height, which is used in 2D normal mapping. See [PointLight2D.height](class_pointlight2d.md) and [DirectionalLight2D.height](class_directionallight2d.md).
