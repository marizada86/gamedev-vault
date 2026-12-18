---
title: "ImageFormatLoader"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_imageformatloader.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_imageformatloader.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_imageformatloader.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 57a1c9d650ae18fecb186f8280d298e8cbe2a75a779bbbbdcfb45b5f76b64632
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ImageFormatLoader

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [ImageFormatLoaderExtension](class_imageformatloaderextension.md)

Base class to add support for specific image formats.

## Description

The engine supports multiple image formats out of the box (PNG, SVG, JPEG, WebP to name a few), but you can choose to implement support for additional image formats by extending [ImageFormatLoaderExtension](class_imageformatloaderextension.md).

----

## Enumerations

flags **LoaderFlags**: [🔗](class_imageformatloader.md)

[LoaderFlags](class_imageformatloader.md) **FLAG_NONE** = `0`

Default loading behavior. No processing is applied to the image.

[LoaderFlags](class_imageformatloader.md) **FLAG_FORCE_LINEAR** = `1`

If set, the image is converted from sRGB to linear encoding.

[LoaderFlags](class_imageformatloader.md) **FLAG_CONVERT_COLORS** = `2`

If set, a predefined color map is applied to the image. Used when [ResourceImporterTexture.editor/convert_colors_with_editor_theme](class_resourceimportertexture.md) is `true`.
