---
title: "ResourceImporterImage"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimporterimage.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimporterimage.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimporterimage.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8b587ba72c5907a37b4a948d755782dee2a69fd58c49ed4a45e64a011d91167d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterImage

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports an image for use in scripting, with no rendering capabilities.

## Description

This importer imports [Image](class_image.md) resources, as opposed to [CompressedTexture2D](class_compressedtexture2d.md). If you need to render the image in 2D or 3D, use [ResourceImporterTexture](class_resourceimportertexture.md) instead.

## Tutorials

- [Importing images](../tutorials/assets_pipeline/importing_images.md)
