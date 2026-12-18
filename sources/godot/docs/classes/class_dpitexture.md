---
title: "DPITexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_dpitexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_dpitexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_dpitexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ebe58ba123edf2721517c3d23b906ebdfe6b9bb53cf50c203e3b05cee42138c1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# DPITexture

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An automatically scalable [Texture2D](class_texture2d.md) based on an SVG image.

## Description

An automatically scalable [Texture2D](class_texture2d.md) based on an SVG image. **DPITexture**s are used to automatically re-rasterize icons and other texture based UI theme elements to match viewport scale and font oversampling. See also [ProjectSettings.display/window/stretch/mode](class_projectsettings.md) ("canvas_items" mode) and [Viewport.oversampling_override](class_viewport.md).

## Properties

| [float](class_float.md) | [base_scale](class_dpitexture.md) | `1.0` |
| --- | --- | --- |
| [Dictionary](class_dictionary.md) | [color_map](class_dpitexture.md) | `{}` |
| [bool](class_bool.md) | [fix_alpha_border](class_dpitexture.md) | `false` |
| [bool](class_bool.md) | [premult_alpha](class_dpitexture.md) | `false` |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| [float](class_float.md) | [saturation](class_dpitexture.md) | `1.0` |

## Methods

| [DPITexture](class_dpitexture.md) | [create_from_string](class_dpitexture.md)(source\: [String](class_string.md), scale\: [float](class_float.md) = 1.0, saturation\: [float](class_float.md) = 1.0, color_map\: [Dictionary](class_dictionary.md) = {}) \|static\| |
| --- | --- |
| [RID](class_rid.md) | [get_scaled_rid](class_dpitexture.md)() \|const\| |
| [String](class_string.md) | [get_source](class_dpitexture.md)() \|const\| |
| \|void\| | [set_size_override](class_dpitexture.md)(size\: [Vector2i](class_vector2i.md)) |
| \|void\| | [set_source](class_dpitexture.md)(source\: [String](class_string.md)) |

----

## Property Descriptions

[float](class_float.md) **base_scale** = `1.0` [🔗](class_dpitexture.md)

- |void| **set_base_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_base_scale**()

Texture scale. `1.0` is the original SVG size. Higher values result in a larger image.

----

[Dictionary](class_dictionary.md) **color_map** = `{}` [🔗](class_dpitexture.md)

- |void| **set_color_map**(value\: [Dictionary](class_dictionary.md))
- [Dictionary](class_dictionary.md) **get_color_map**()

If set, remaps texture colors according to [Color](class_color.md)-[Color](class_color.md) map.

----

[bool](class_bool.md) **fix_alpha_border** = `false` [🔗](class_dpitexture.md)

- |void| **set_fix_alpha_border**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_fix_alpha_border**()

If `true`, puts pixels of the same surrounding color in transition from transparent to opaque areas. For textures displayed with bilinear filtering, this helps to reduce the outline effect when exporting images from an image editor.

----

[bool](class_bool.md) **premult_alpha** = `false` [🔗](class_dpitexture.md)

- |void| **set_premult_alpha**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_premult_alpha**()

An alternative to fixing darkened borders with [fix_alpha_border](class_dpitexture.md) is to use premultiplied alpha. By enabling this option, the texture will be converted to this format. A premultiplied alpha texture requires specific materials to be displayed correctly:

- In 2D, a [CanvasItemMaterial](class_canvasitemmaterial.md) will need to be created and configured to use the [CanvasItemMaterial.BLEND_MODE_PREMULT_ALPHA](class_canvasitemmaterial.md) blend mode on [CanvasItem](class_canvasitem.md)s that use this texture. In custom `canvas_item` shaders, `render_mode blend_premul_alpha;` should be used.

- In 3D, a [BaseMaterial3D](class_basematerial3d.md) will need to be created and configured to use the [BaseMaterial3D.BLEND_MODE_PREMULT_ALPHA](class_basematerial3d.md) blend mode on materials that use this texture. In custom `spatial` shaders, `render_mode blend_premul_alpha;` should be used.

----

[float](class_float.md) **saturation** = `1.0` [🔗](class_dpitexture.md)

- |void| **set_saturation**(value\: [float](class_float.md))
- [float](class_float.md) **get_saturation**()

Overrides texture saturation.

----

## Method Descriptions

[DPITexture](class_dpitexture.md) **create_from_string**(source\: [String](class_string.md), scale\: [float](class_float.md) = 1.0, saturation\: [float](class_float.md) = 1.0, color_map\: [Dictionary](class_dictionary.md) = {}) |static| [🔗](class_dpitexture.md)

Creates a new **DPITexture** and initializes it by allocating and setting the SVG data to `source`.

----

[RID](class_rid.md) **get_scaled_rid**() |const| [🔗](class_dpitexture.md)

Returns the [RID](class_rid.md) of the texture rasterized to match the oversampling of the currently drawn canvas item.

----

[String](class_string.md) **get_source**() |const| [🔗](class_dpitexture.md)

Returns this SVG texture's source code.

----

|void| **set_size_override**(size\: [Vector2i](class_vector2i.md)) [🔗](class_dpitexture.md)

Resizes the texture to the specified dimensions.

----

|void| **set_source**(source\: [String](class_string.md)) [🔗](class_dpitexture.md)

Sets this SVG texture's source code.
