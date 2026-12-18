---
title: "OccluderPolygon2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_occluderpolygon2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_occluderpolygon2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_occluderpolygon2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8c46d502261d529478c5fc0deca77cc098473e6b19c1e8956ed052850861bb73
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OccluderPolygon2D

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Defines a 2D polygon for LightOccluder2D.

## Description

Editor facility that helps you draw a 2D polygon used as resource for [LightOccluder2D](class_lightoccluder2d.md).

## Properties

| [bool](class_bool.md) | [closed](class_occluderpolygon2d.md) | `true` |
| --- | --- | --- |
| [CullMode](class_occluderpolygon2d.md) | [cull_mode](class_occluderpolygon2d.md) | `0` |
| [PackedVector2Array](class_packedvector2array.md) | [polygon](class_occluderpolygon2d.md) | `PackedVector2Array()` |

----

## Enumerations

enum **CullMode**: [🔗](class_occluderpolygon2d.md)

[CullMode](class_occluderpolygon2d.md) **CULL_DISABLED** = `0`

Culling is disabled. See [cull_mode](class_occluderpolygon2d.md).

[CullMode](class_occluderpolygon2d.md) **CULL_CLOCKWISE** = `1`

Culling is performed in the clockwise direction. See [cull_mode](class_occluderpolygon2d.md).

[CullMode](class_occluderpolygon2d.md) **CULL_COUNTER_CLOCKWISE** = `2`

Culling is performed in the counterclockwise direction. See [cull_mode](class_occluderpolygon2d.md).

----

## Property Descriptions

[bool](class_bool.md) **closed** = `true` [🔗](class_occluderpolygon2d.md)

- |void| **set_closed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_closed**()

If `true`, closes the polygon. A closed OccluderPolygon2D occludes the light coming from any direction. An opened OccluderPolygon2D occludes the light only at its outline's direction.

----

[CullMode](class_occluderpolygon2d.md) **cull_mode** = `0` [🔗](class_occluderpolygon2d.md)

- |void| **set_cull_mode**(value\: [CullMode](class_occluderpolygon2d.md))
- [CullMode](class_occluderpolygon2d.md) **get_cull_mode**()

The culling mode to use.

----

[PackedVector2Array](class_packedvector2array.md) **polygon** = `PackedVector2Array()` [🔗](class_occluderpolygon2d.md)

- |void| **set_polygon**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_polygon**()

A [Vector2](class_vector2.md) array with the index for polygon's vertices positions.

