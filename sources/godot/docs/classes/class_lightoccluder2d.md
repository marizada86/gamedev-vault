---
title: "LightOccluder2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_lightoccluder2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_lightoccluder2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_lightoccluder2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 230d30e1fac774b98ac02aefe91b8eaa0ff1981ec82acc91de3aceb05f292b8d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# LightOccluder2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Occludes light cast by a Light2D, casting shadows.

## Description

Occludes light cast by a Light2D, casting shadows. The LightOccluder2D must be provided with an [OccluderPolygon2D](class_occluderpolygon2d.md) in order for the shadow to be computed.

## Tutorials

- [2D lights and shadows](../tutorials/2d/2d_lights_and_shadows.md)

## Properties

| [OccluderPolygon2D](class_occluderpolygon2d.md) | [occluder](class_lightoccluder2d.md) |  |
| --- | --- | --- |
| [int](class_int.md) | [occluder_light_mask](class_lightoccluder2d.md) | `1` |
| [bool](class_bool.md) | [sdf_collision](class_lightoccluder2d.md) | `true` |

----

## Property Descriptions

[OccluderPolygon2D](class_occluderpolygon2d.md) **occluder** [🔗](class_lightoccluder2d.md)

- |void| **set_occluder_polygon**(value\: [OccluderPolygon2D](class_occluderpolygon2d.md))
- [OccluderPolygon2D](class_occluderpolygon2d.md) **get_occluder_polygon**()

The [OccluderPolygon2D](class_occluderpolygon2d.md) used to compute the shadow.

----

[int](class_int.md) **occluder_light_mask** = `1` [🔗](class_lightoccluder2d.md)

- |void| **set_occluder_light_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_occluder_light_mask**()

The LightOccluder2D's occluder light mask. The LightOccluder2D will cast shadows only from Light2D(s) that have the same light mask(s).

----

[bool](class_bool.md) **sdf_collision** = `true` [🔗](class_lightoccluder2d.md)

- |void| **set_as_sdf_collision**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_set_as_sdf_collision**()

If enabled, the occluder will be part of a real-time generated signed distance field that can be used in custom shaders.
