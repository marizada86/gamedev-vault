---
title: "Trail3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_trail3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_trail3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_trail3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 565a9b3efaca504334eae44a70a53dde7d7130de7825748fd5003c322aa45614
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Trail3D

**Inherits:** [LineBase3D](class_linebase3d.md) **<** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node to draw lines behind moving objects.

## Description

The **Trail3D** node draws a flat line in space, with an optional billboard mode.

**Note:** This node is designed for visual effects. For solid lines, pipes, and tubes, use a [CSGPolygon3D](class_csgpolygon3d.md) node in [CSGPolygon3D.MODE_PATH](class_csgpolygon3d.md) mode.

## Properties

| [Color](class_color.md) | [color](class_trail3d.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [Gradient](class_gradient.md) | [color_gradient](class_trail3d.md) |  |
| [bool](class_bool.md) | [emitting](class_trail3d.md) | `true` |
| [float](class_float.md) | [lifetime](class_trail3d.md) | `0.2` |
| [LimitMode](class_trail3d.md) | [limit_mode](class_trail3d.md) | `0` |
| [ShaderMaterial](class_shadermaterial.md) | [material](class_trail3d.md) |  |
| [MaterialMode](class_linebase3d.md) | [material_mode](class_trail3d.md) | `0` |
| [float](class_float.md) | [max_length](class_trail3d.md) |  |
| [MeshAlignment](class_linebase3d.md) | [mesh_alignment](class_trail3d.md) | `1` |
| [float](class_float.md) | [min_section_length](class_trail3d.md) | `0.2` |
| [bool](class_bool.md) | [pin_uv](class_trail3d.md) | `false` |
| [TilingMode](class_linebase3d.md) | [tiling_mode](class_trail3d.md) | `1` |
| [float](class_float.md) | [tiling_multiplier](class_trail3d.md) | `1.0` |
| [float](class_float.md) | [width](class_trail3d.md) | `0.3` |
| [Curve](class_curve.md) | [width_curve](class_trail3d.md) |  |

## Methods

| \|void\| | [clear](class_trail3d.md)() |
| --- | --- |
| [float](class_float.md) | [get_current_length](class_trail3d.md)() \|const\| |

----

## Enumerations

enum **LimitMode**: [🔗](class_trail3d.md)

[LimitMode](class_trail3d.md) **LIMIT_MODE_LIFETIME** = `0`

Limit the trail length in time.

[LimitMode](class_trail3d.md) **LIMIT_MODE_MAX_LENGTH** = `1`

Limit the trail length in size.

[LimitMode](class_trail3d.md) **LIMIT_MODE_MAX** = `2`

Represents the size of the [LimitMode](class_trail3d.md) enum.

----

## Property Descriptions

[Color](class_color.md) **color** = `Color(1, 1, 1, 1)` [🔗](class_trail3d.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

The color of the trail.

**Note:** Colors with values above `1.0` (overbright) are not supported.

**Note:** To have a visible effect on a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) *must* be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, [color](class_trail3d.md) will have no visible effect.

----

[Gradient](class_gradient.md) **color_gradient** [🔗](class_trail3d.md)

- |void| **set_color_gradient**(value\: [Gradient](class_gradient.md))
- [Gradient](class_gradient.md) **get_color_gradient**()

The color gradient over the trail length.

**Note:** Colors with values above `1.0` (overbright) are not supported.

**Note:** To have a visible effect on a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) *must* be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, [color](class_trail3d.md) will have no visible effect.

----

[bool](class_bool.md) **emitting** = `true` [🔗](class_trail3d.md)

- |void| **set_emitting**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_emitting**()

If `true`, the trail will generate new points from its head.

**Note:** Only one active trail is supported. Setting this property to `true` will cause the existing trail mesh to be cleared.

----

[float](class_float.md) **lifetime** = `0.2` [🔗](class_trail3d.md)

- |void| **set_lifetime**(value\: [float](class_float.md))
- [float](class_float.md) **get_lifetime**()

The lifetime of the trail when [limit_mode](class_trail3d.md) is [LIMIT_MODE_LIFETIME](class_trail3d.md).

----

[LimitMode](class_trail3d.md) **limit_mode** = `0` [🔗](class_trail3d.md)

- |void| **set_limit_mode**(value\: [LimitMode](class_trail3d.md))
- [LimitMode](class_trail3d.md) **get_limit_mode**()

Whether to limit the trail by lifetime or length.

----

[ShaderMaterial](class_shadermaterial.md) **material** [🔗](class_trail3d.md)

- |void| **set_material**(value\: [ShaderMaterial](class_shadermaterial.md))
- [ShaderMaterial](class_shadermaterial.md) **get_material**()

The material to assign to the trail mesh when [material_mode](class_trail3d.md) is [LineBase3D.MATERIAL_MODE_CUSTOM](class_linebase3d.md).

**Tip:** To preserve billboarding, use the following shader as a base:

```
shader_type spatial;
render_mode blend_mix, depth_draw_never, unshaded, skip_vertex_transform, cull_disabled;

void vertex() {
    // Billboarding code for trails
    // CUSTOM0 contains the tangent of the trail and the width.
    if (dot(CUSTOM0.xyz, CUSTOM0.xyz) > 0.0) {
        vec3 p = (inverse(MODELVIEW_MATRIX) * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        p = VERTEX - p;
        vec3 t = CUSTOM0.xyz;
        vec3 binormal = normalize(cross(p, t));
        vec3 normal = normalize(cross(t, binormal));
        vec3 tangent = normalize(cross(binormal, normal));
        VERTEX += CUSTOM0.w * binormal;
        NORMAL = normal;
        TANGENT = tangent;
        BINORMAL = binormal;
    }
}

void fragment() {
    ALBEDO = COLOR.rgb;
    ALPHA = COLOR.a;
}
```

----

[MaterialMode](class_linebase3d.md) **material_mode** = `0` [🔗](class_trail3d.md)

- |void| **set_material_mode**(value\: [MaterialMode](class_linebase3d.md))
- [MaterialMode](class_linebase3d.md) **get_material_mode**()

The material mode for the trail.

----

[float](class_float.md) **max_length** [🔗](class_trail3d.md)

- |void| **set_max_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_max_length**()

The maximum length of the trail when [limit_mode](class_trail3d.md) is [LIMIT_MODE_MAX_LENGTH](class_trail3d.md).

----

[MeshAlignment](class_linebase3d.md) **mesh_alignment** = `1` [🔗](class_trail3d.md)

- |void| **set_mesh_alignment**(value\: [MeshAlignment](class_linebase3d.md))
- [MeshAlignment](class_linebase3d.md) **get_mesh_alignment**()

Alignment of the trail. Possible options are [LineBase3D.MESH_ALIGNMENT_LOCAL](class_linebase3d.md) for a 3D line, and [LineBase3D.MESH_ALIGNMENT_BILLBOARD](class_linebase3d.md) for a billboarded line.

----

[float](class_float.md) **min_section_length** = `0.2` [🔗](class_trail3d.md)

- |void| **set_min_section_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_min_section_length**()

Minimum required distance before adding a new section.

----

[bool](class_bool.md) **pin_uv** = `false` [🔗](class_trail3d.md)

- |void| **set_pin_uv**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_pin_uv**()

If `true`, pins the UVs to their positions in space.

----

[TilingMode](class_linebase3d.md) **tiling_mode** = `1` [🔗](class_trail3d.md)

- |void| **set_tiling_mode**(value\: [TilingMode](class_linebase3d.md))
- [TilingMode](class_linebase3d.md) **get_tiling_mode**()

How to tile the UVs across the length of the trail.

----

[float](class_float.md) **tiling_multiplier** = `1.0` [🔗](class_trail3d.md)

- |void| **set_tiling_multiplier**(value\: [float](class_float.md))
- [float](class_float.md) **get_tiling_multiplier**()

UV multiplier across the length of the trail.

----

[float](class_float.md) **width** = `0.3` [🔗](class_trail3d.md)

- |void| **set_width**(value\: [float](class_float.md))
- [float](class_float.md) **get_width**()

Width of the trail.

----

[Curve](class_curve.md) **width_curve** [🔗](class_trail3d.md)

- |void| **set_width_curve**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_width_curve**()

Width across the length of the trail.

----

## Method Descriptions

|void| **clear**() [🔗](class_trail3d.md)

Clears the trail.

----

[float](class_float.md) **get_current_length**() |const| [🔗](class_trail3d.md)

Returns the current length of the trail.
