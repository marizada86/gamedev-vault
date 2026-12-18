---
title: "PointLight2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_pointlight2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_pointlight2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_pointlight2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 92bcf3751ca3d045c09a273ad84c435baac252843ae1d84ba2bb73b3ca87c306
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PointLight2D

**Inherits:** [Light2D](class_light2d.md) **<** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Positional 2D light source.

## Description

Casts light in a 2D environment. This light's shape is defined by a (usually grayscale) texture.

## Tutorials

- [2D lights and shadows](../tutorials/2d/2d_lights_and_shadows.md)

## Properties

| [float](class_float.md) | [height](class_pointlight2d.md) | `0.0` |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [offset](class_pointlight2d.md) | `Vector2(0, 0)` |
| [Texture2D](class_texture2d.md) | [texture](class_pointlight2d.md) |  |
| [float](class_float.md) | [texture_scale](class_pointlight2d.md) | `1.0` |

----

## Property Descriptions

[float](class_float.md) **height** = `0.0` [🔗](class_pointlight2d.md)

- |void| **set_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_height**()

The height of the light. Used with 2D normal mapping. The units are in pixels, e.g. if the height is 100, then it will illuminate an object 100 pixels away at a 45° angle to the plane.

----

[Vector2](class_vector2.md) **offset** = `Vector2(0, 0)` [🔗](class_pointlight2d.md)

- |void| **set_texture_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_texture_offset**()

The offset of the light's [texture](class_pointlight2d.md).

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_pointlight2d.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

[Texture2D](class_texture2d.md) used for the light's appearance.

----

[float](class_float.md) **texture_scale** = `1.0` [🔗](class_pointlight2d.md)

- |void| **set_texture_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_texture_scale**()

The [texture](class_pointlight2d.md)'s scale factor.
