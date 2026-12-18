---
title: "ImageFormatLoaderExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_imageformatloaderextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_imageformatloaderextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_imageformatloaderextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5678d2e65bdb001b5e547bd0875e5d31c847cddf968e2809173a9d2b88cf75fe
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ImageFormatLoaderExtension

**Inherits:** [ImageFormatLoader](class_imageformatloader.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Base class for creating [ImageFormatLoader](class_imageformatloader.md) extensions (adding support for extra image formats).

## Description

The engine supports multiple image formats out of the box (PNG, SVG, JPEG, WebP to name a few), but you can choose to implement support for additional image formats by extending this class.

Be sure to respect the documented return types and values. You should create an instance of it, and call [add_format_loader()](class_imageformatloaderextension.md) to register that loader during the initialization phase.

## Methods

| [PackedStringArray](class_packedstringarray.md) | [_get_recognized_extensions](class_imageformatloaderextension.md)() \|virtual\| \|const\| |
| --- | --- |
| [Error](class_@globalscope.md) | [_load_image](class_imageformatloaderextension.md)(image\: [Image](class_image.md), fileaccess\: [FileAccess](class_fileaccess.md), flags\: \|bitfield\|\[[LoaderFlags](class_imageformatloader.md)\], scale\: [float](class_float.md)) \|virtual\| |
| \|void\| | [add_format_loader](class_imageformatloaderextension.md)() |
| \|void\| | [remove_format_loader](class_imageformatloaderextension.md)() |

----

## Method Descriptions

[PackedStringArray](class_packedstringarray.md) **_get_recognized_extensions**() |virtual| |const| [🔗](class_imageformatloaderextension.md)

Returns the list of file extensions for this image format. Files with the given extensions will be treated as image file and loaded using this class.

----

[Error](class_@globalscope.md) **_load_image**(image\: [Image](class_image.md), fileaccess\: [FileAccess](class_fileaccess.md), flags\: |bitfield|\[[LoaderFlags](class_imageformatloader.md)\], scale\: [float](class_float.md)) |virtual| [🔗](class_imageformatloaderextension.md)

Loads the content of `fileaccess` into the provided `image`.

----

|void| **add_format_loader**() [🔗](class_imageformatloaderextension.md)

Add this format loader to the engine, allowing it to recognize the file extensions returned by [_get_recognized_extensions()](class_imageformatloaderextension.md).

----

|void| **remove_format_loader**() [🔗](class_imageformatloaderextension.md)

Remove this format loader from the engine.
