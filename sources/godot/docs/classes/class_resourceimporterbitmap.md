---
title: "ResourceImporterBitMap"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimporterbitmap.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimporterbitmap.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimporterbitmap.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e32c294abc4ad22af9cf81414a58353617dcd855974d35b38b34d1f45209dd75
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterBitMap

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports a [BitMap](class_bitmap.md) resource (2D array of boolean values).

## Description

[BitMap](class_bitmap.md) resources are typically used as click masks in [TextureButton](class_texturebutton.md) and [TouchScreenButton](class_touchscreenbutton.md).

## Tutorials

- [Importing images](../tutorials/assets_pipeline/importing_images.md)

## Properties

| [int](class_int.md) | [create_from](class_resourceimporterbitmap.md) | `0` |
| --- | --- | --- |
| [float](class_float.md) | [threshold](class_resourceimporterbitmap.md) | `0.5` |

----

## Property Descriptions

[int](class_int.md) **create_from** = `0` [🔗](class_resourceimporterbitmap.md)

The data source to use for generating the bitmap.

**Black & White:** Pixels whose HSV value is greater than the [threshold](class_resourceimporterbitmap.md) will be considered as "enabled" (bit is `true`). If the pixel is lower than or equal to the threshold, it will be considered as "disabled" (bit is `false`).

**Alpha:** Pixels whose alpha value is greater than the [threshold](class_resourceimporterbitmap.md) will be considered as "enabled" (bit is `true`). If the pixel is lower than or equal to the threshold, it will be considered as "disabled" (bit is `false`).

----

[float](class_float.md) **threshold** = `0.5` [🔗](class_resourceimporterbitmap.md)

The threshold to use to determine which bits should be considered enabled or disabled. See also [create_from](class_resourceimporterbitmap.md).
