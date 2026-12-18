---
title: "CanvasGroup"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_canvasgroup.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_canvasgroup.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_canvasgroup.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 14731be2eb797e9693e729164716f047b401b101b23cf8e7633f8d9007891229
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CanvasGroup

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Merges several 2D nodes into a single draw operation.

## Description

Child [CanvasItem](class_canvasitem.md) nodes of a **CanvasGroup** are drawn as a single object. It allows to e.g. draw overlapping translucent 2D nodes without causing the overlapping sections to be more opaque than intended (set the [CanvasItem.self_modulate](class_canvasitem.md) property on the **CanvasGroup** to achieve this effect).

**Note:** The **CanvasGroup** uses a custom shader to read from the backbuffer to draw its children. Assigning a [Material](class_material.md) to the **CanvasGroup** overrides the built-in shader. To duplicate the behavior of the built-in shader in a custom [Shader](class_shader.md), use the following:

```
shader_type canvas_item;
render_mode unshaded;

uniform sampler2D screen_texture : hint_screen_texture, repeat_disable, filter_nearest;

void fragment() {
    vec4 c = textureLod(screen_texture, SCREEN_UV, 0.0);

    if (c.a > 0.0001) {
        c.rgb /= c.a;
    }

    COLOR *= c;
}
```

**Note:** Since **CanvasGroup** and [CanvasItem.clip_children](class_canvasitem.md) both utilize the backbuffer, children of a **CanvasGroup** who have their [CanvasItem.clip_children](class_canvasitem.md) set to anything other than [CanvasItem.CLIP_CHILDREN_DISABLED](class_canvasitem.md) will not function correctly.

## Properties

| [float](class_float.md) | [clear_margin](class_canvasgroup.md) | `10.0` |
| --- | --- | --- |
| [float](class_float.md) | [fit_margin](class_canvasgroup.md) | `10.0` |
| [bool](class_bool.md) | [use_mipmaps](class_canvasgroup.md) | `false` |

----

## Property Descriptions

[float](class_float.md) **clear_margin** = `10.0` [🔗](class_canvasgroup.md)

- |void| **set_clear_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_clear_margin**()

Sets the size of the margin used to expand the clearing rect of this **CanvasGroup**. This expands the area of the backbuffer that will be used by the **CanvasGroup**. A smaller margin will reduce the area of the backbuffer used which can increase performance, however if [use_mipmaps](class_canvasgroup.md) is enabled, a small margin may result in mipmap errors at the edge of the **CanvasGroup**. Accordingly, this should be left as small as possible, but should be increased if artifacts appear along the edges of the canvas group.

----

[float](class_float.md) **fit_margin** = `10.0` [🔗](class_canvasgroup.md)

- |void| **set_fit_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_fit_margin**()

Sets the size of a margin used to expand the drawable rect of this **CanvasGroup**. The size of the **CanvasGroup** is determined by fitting a rect around its children then expanding that rect by [fit_margin](class_canvasgroup.md). This increases both the backbuffer area used and the area covered by the **CanvasGroup** both of which can reduce performance. This should be kept as small as possible and should only be expanded when an increased size is needed (e.g. for custom shader effects).

----

[bool](class_bool.md) **use_mipmaps** = `false` [🔗](class_canvasgroup.md)

- |void| **set_use_mipmaps**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_mipmaps**()

If `true`, calculates mipmaps for the backbuffer before drawing the **CanvasGroup** so that mipmaps can be used in a custom [ShaderMaterial](class_shadermaterial.md) attached to the **CanvasGroup**. Generating mipmaps has a performance cost so this should not be enabled unless required.
