---
title: "RDPipelineRasterizationState"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdpipelinerasterizationstate.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdpipelinerasterizationstate.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdpipelinerasterizationstate.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 157fa0f22ce885681c69620a806d904744c4c24a8f78198bca1db64d61107c69
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDPipelineRasterizationState

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Pipeline rasterization state (used by [RenderingDevice](class_renderingdevice.md)).

## Description

This object is used by [RenderingDevice](class_renderingdevice.md).

## Properties

| [PolygonCullMode](class_renderingdevice.md) | [cull_mode](class_rdpipelinerasterizationstate.md) | `0` |
| --- | --- | --- |
| [float](class_float.md) | [depth_bias_clamp](class_rdpipelinerasterizationstate.md) | `0.0` |
| [float](class_float.md) | [depth_bias_constant_factor](class_rdpipelinerasterizationstate.md) | `0.0` |
| [bool](class_bool.md) | [depth_bias_enabled](class_rdpipelinerasterizationstate.md) | `false` |
| [float](class_float.md) | [depth_bias_slope_factor](class_rdpipelinerasterizationstate.md) | `0.0` |
| [bool](class_bool.md) | [discard_primitives](class_rdpipelinerasterizationstate.md) | `false` |
| [bool](class_bool.md) | [enable_depth_clamp](class_rdpipelinerasterizationstate.md) | `false` |
| [PolygonFrontFace](class_renderingdevice.md) | [front_face](class_rdpipelinerasterizationstate.md) | `0` |
| [float](class_float.md) | [line_width](class_rdpipelinerasterizationstate.md) | `1.0` |
| [int](class_int.md) | [patch_control_points](class_rdpipelinerasterizationstate.md) | `1` |
| [bool](class_bool.md) | [wireframe](class_rdpipelinerasterizationstate.md) | `false` |

----

## Property Descriptions

[PolygonCullMode](class_renderingdevice.md) **cull_mode** = `0` [🔗](class_rdpipelinerasterizationstate.md)

- |void| **set_cull_mode**(value\: [PolygonCullMode](class_renderingdevice.md))
- [PolygonCullMode](class_renderingdevice.md) **get_cull_mode**()

The cull mode to use when drawing polygons, which determines whether front faces or backfaces are hidden.

----

[float](class_float.md) **depth_bias_clamp** = `0.0` [🔗](class_rdpipelinerasterizationstate.md)

- |void| **set_depth_bias_clamp**(value\: [float](class_float.md))
- [float](class_float.md) **get_depth_bias_clamp**()

A limit for how much each depth value can be offset. If negative, it serves as a minimum value, but if positive, it serves as a maximum value.

----

[float](class_float.md) **depth_bias_constant_factor** = `0.0` [🔗](class_rdpipelinerasterizationstate.md)

- |void| **set_depth_bias_constant_factor**(value\: [float](class_float.md))
- [float](class_float.md) **get_depth_bias_constant_factor**()

A constant offset added to each depth value. Applied after [depth_bias_slope_factor](class_rdpipelinerasterizationstate.md).

----

[bool](class_bool.md) **depth_bias_enabled** = `false` [🔗](class_rdpipelinerasterizationstate.md)

- |void| **set_depth_bias_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_depth_bias_enabled**()

If `true`, each generated depth value will by offset by some amount. The specific amount is generated per polygon based on the values of [depth_bias_slope_factor](class_rdpipelinerasterizationstate.md) and [depth_bias_constant_factor](class_rdpipelinerasterizationstate.md).

----

[float](class_float.md) **depth_bias_slope_factor** = `0.0` [🔗](class_rdpipelinerasterizationstate.md)

- |void| **set_depth_bias_slope_factor**(value\: [float](class_float.md))
- [float](class_float.md) **get_depth_bias_slope_factor**()

A constant scale applied to the slope of each polygon's depth. Applied before [depth_bias_constant_factor](class_rdpipelinerasterizationstate.md).

----

[bool](class_bool.md) **discard_primitives** = `false` [🔗](class_rdpipelinerasterizationstate.md)

- |void| **set_discard_primitives**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_discard_primitives**()

If `true`, primitives are discarded immediately before the rasterization stage.

----

[bool](class_bool.md) **enable_depth_clamp** = `false` [🔗](class_rdpipelinerasterizationstate.md)

- |void| **set_enable_depth_clamp**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_depth_clamp**()

If `true`, clamps depth values according to the minimum and maximum depth of the associated viewport.

----

[PolygonFrontFace](class_renderingdevice.md) **front_face** = `0` [🔗](class_rdpipelinerasterizationstate.md)

- |void| **set_front_face**(value\: [PolygonFrontFace](class_renderingdevice.md))
- [PolygonFrontFace](class_renderingdevice.md) **get_front_face**()

The winding order to use to determine which face of a triangle is considered its front face.

----

[float](class_float.md) **line_width** = `1.0` [🔗](class_rdpipelinerasterizationstate.md)

- |void| **set_line_width**(value\: [float](class_float.md))
- [float](class_float.md) **get_line_width**()

The line width to use when drawing lines (in pixels). Thick lines may not be supported on all hardware.

----

[int](class_int.md) **patch_control_points** = `1` [🔗](class_rdpipelinerasterizationstate.md)

- |void| **set_patch_control_points**(value\: [int](class_int.md))
- [int](class_int.md) **get_patch_control_points**()

The number of control points to use when drawing a patch with tessellation enabled. Higher values result in higher quality at the cost of performance.

----

[bool](class_bool.md) **wireframe** = `false` [🔗](class_rdpipelinerasterizationstate.md)

- |void| **set_wireframe**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_wireframe**()

If `true`, performs wireframe rendering for triangles instead of flat or textured rendering.
