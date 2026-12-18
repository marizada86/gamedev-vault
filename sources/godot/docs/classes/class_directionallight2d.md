---
title: "DirectionalLight2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_directionallight2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_directionallight2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_directionallight2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0bbc7e2cda390472eda0d292dc8ac19e09242e274e9281d4d136bf7160b117b6
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# DirectionalLight2D

**Inherits:** [Light2D](class_light2d.md) **<** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Directional 2D light from a distance.

## Description

A directional light is a type of [Light2D](class_light2d.md) node that models an infinite number of parallel rays covering the entire scene. It is used for lights with strong intensity that are located far away from the scene (for example: to model sunlight or moonlight).

Light is emitted in the +Y direction of the node's global basis. For an unrotated light, this means that the light is emitted downwards. The position of the node is ignored; only the basis is used to determine light direction.

**Note:** **DirectionalLight2D** does not support light cull masks (but it supports shadow cull masks). It will always light up 2D nodes, regardless of the 2D node's [CanvasItem.light_mask](class_canvasitem.md).

## Tutorials

- [2D lights and shadows](../tutorials/2d/2d_lights_and_shadows.md)

## Properties

| [float](class_float.md) | [height](class_directionallight2d.md) | `0.0` |
| --- | --- | --- |
| [float](class_float.md) | [max_distance](class_directionallight2d.md) | `10000.0` |

----

## Property Descriptions

[float](class_float.md) **height** = `0.0` [🔗](class_directionallight2d.md)

- |void| **set_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_height**()

The height of the light. Used with 2D normal mapping. Ranges from 0 (parallel to the plane) to 1 (perpendicular to the plane).

----

[float](class_float.md) **max_distance** = `10000.0` [🔗](class_directionallight2d.md)

- |void| **set_max_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_max_distance**()

The maximum distance from the camera center objects can be before their shadows are culled (in pixels). Decreasing this value can prevent objects located outside the camera from casting shadows (while also improving performance). [Camera2D.zoom](class_camera2d.md) is not taken into account by [max_distance](class_directionallight2d.md), which means that at higher zoom values, shadows will appear to fade out sooner when zooming onto a given point.
