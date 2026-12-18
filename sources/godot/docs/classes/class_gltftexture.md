---
title: "GLTFTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltftexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltftexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltftexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: af37fbbf8640b00136b00470d3250cd97c4b5caca380b4d2f949b6c220d0318d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFTexture

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

GLTFTexture represents a texture in a glTF file.

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [int](class_int.md) | [sampler](class_gltftexture.md) | `-1` |
| --- | --- | --- |
| [int](class_int.md) | [src_image](class_gltftexture.md) | `-1` |

----

## Property Descriptions

[int](class_int.md) **sampler** = `-1` [🔗](class_gltftexture.md)

- |void| **set_sampler**(value\: [int](class_int.md))
- [int](class_int.md) **get_sampler**()

ID of the texture sampler to use when sampling the image. If -1, then the default texture sampler is used (linear filtering, and repeat wrapping in both axes).

----

[int](class_int.md) **src_image** = `-1` [🔗](class_gltftexture.md)

- |void| **set_src_image**(value\: [int](class_int.md))
- [int](class_int.md) **get_src_image**()

The index of the image associated with this texture, see [GLTFState.get_images()](class_gltfstate.md). If -1, then this texture does not have an image assigned.
