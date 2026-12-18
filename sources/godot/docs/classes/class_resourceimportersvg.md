---
title: "ResourceImporterSVG"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimportersvg.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimportersvg.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimportersvg.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 580af05211a66973e473a5ce5024930cb4df3360da44b32944fb29856442b317
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterSVG

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports an SVG file as an automatically scalable texture for use in UI elements and 2D rendering.

## Description

This importer imports [DPITexture](class_dpitexture.md) resources. See also [ResourceImporterTexture](class_resourceimportertexture.md) and [ResourceImporterImage](class_resourceimporterimage.md).

## Properties

| [float](class_float.md) | [base_scale](class_resourceimportersvg.md) | `1.0` |
| --- | --- | --- |
| [Dictionary](class_dictionary.md) | [color_map](class_resourceimportersvg.md) | `{}` |
| [bool](class_bool.md) | [compress](class_resourceimportersvg.md) | `true` |
| [bool](class_bool.md) | [fix_alpha_border](class_resourceimportersvg.md) | `false` |
| [bool](class_bool.md) | [premult_alpha](class_resourceimportersvg.md) | `false` |
| [float](class_float.md) | [saturation](class_resourceimportersvg.md) | `1.0` |

----

## Property Descriptions

[float](class_float.md) **base_scale** = `1.0` [🔗](class_resourceimportersvg.md)

Texture scale. `1.0` is the original SVG size. Higher values result in a larger image.

----

[Dictionary](class_dictionary.md) **color_map** = `{}` [🔗](class_resourceimportersvg.md)

If set, remaps texture colors according to [Color](class_color.md)-[Color](class_color.md) map.

----

[bool](class_bool.md) **compress** = `true` [🔗](class_resourceimportersvg.md)

If `true`, uses lossless compression for the SVG source.

----

[bool](class_bool.md) **fix_alpha_border** = `false` [🔗](class_resourceimportersvg.md)

If `true`, puts pixels of the same surrounding color in transition from transparent to opaque areas. For textures displayed with bilinear filtering, this helps to reduce the outline effect when exporting images from an image editor.

----

[bool](class_bool.md) **premult_alpha** = `false` [🔗](class_resourceimportersvg.md)

An alternative to fixing darkened borders with [fix_alpha_border](class_resourceimportersvg.md) is to use premultiplied alpha. By enabling this option, the texture will be converted to this format. A premultiplied alpha texture requires specific materials to be displayed correctly:

- In 2D, a [CanvasItemMaterial](class_canvasitemmaterial.md) will need to be created and configured to use the [CanvasItemMaterial.BLEND_MODE_PREMULT_ALPHA](class_canvasitemmaterial.md) blend mode on [CanvasItem](class_canvasitem.md)s that use this texture. In custom `canvas_item` shaders, `render_mode blend_premul_alpha;` should be used.

- In 3D, a [BaseMaterial3D](class_basematerial3d.md) will need to be created and configured to use the [BaseMaterial3D.BLEND_MODE_PREMULT_ALPHA](class_basematerial3d.md) blend mode on materials that use this texture. In custom `spatial` shaders, `render_mode blend_premul_alpha;` should be used.

----

[float](class_float.md) **saturation** = `1.0` [🔗](class_resourceimportersvg.md)

Overrides texture saturation.
