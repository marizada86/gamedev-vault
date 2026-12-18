---
title: "GLTFSpecGloss"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfspecgloss.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfspecgloss.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfspecgloss.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e11f10411b7c3745a7a0f2b07cae301bc6b4436220acca0da08f0c6e245086ee
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFSpecGloss

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Archived glTF extension for specular/glossy materials.

## Description

KHR_materials_pbrSpecularGlossiness is an archived glTF extension. This means that it is deprecated and not recommended for new files. However, it is still supported for loading old files.

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

- [KHR_materials_pbrSpecularGlossiness glTF extension spec](https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Archived/KHR_materials_pbrSpecularGlossiness)

## Properties

| [Color](class_color.md) | [diffuse_factor](class_gltfspecgloss.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [Image](class_image.md) | [diffuse_img](class_gltfspecgloss.md) |  |
| [float](class_float.md) | [gloss_factor](class_gltfspecgloss.md) | `1.0` |
| [Image](class_image.md) | [spec_gloss_img](class_gltfspecgloss.md) |  |
| [Color](class_color.md) | [specular_factor](class_gltfspecgloss.md) | `Color(1, 1, 1, 1)` |

----

## Property Descriptions

[Color](class_color.md) **diffuse_factor** = `Color(1, 1, 1, 1)` [🔗](class_gltfspecgloss.md)

- |void| **set_diffuse_factor**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_diffuse_factor**()

The reflected diffuse factor of the material.

----

[Image](class_image.md) **diffuse_img** [🔗](class_gltfspecgloss.md)

- |void| **set_diffuse_img**(value\: [Image](class_image.md))
- [Image](class_image.md) **get_diffuse_img**()

The diffuse texture.

----

[float](class_float.md) **gloss_factor** = `1.0` [🔗](class_gltfspecgloss.md)

- |void| **set_gloss_factor**(value\: [float](class_float.md))
- [float](class_float.md) **get_gloss_factor**()

The glossiness or smoothness of the material.

----

[Image](class_image.md) **spec_gloss_img** [🔗](class_gltfspecgloss.md)

- |void| **set_spec_gloss_img**(value\: [Image](class_image.md))
- [Image](class_image.md) **get_spec_gloss_img**()

The specular-glossiness texture.

----

[Color](class_color.md) **specular_factor** = `Color(1, 1, 1, 1)` [🔗](class_gltfspecgloss.md)

- |void| **set_specular_factor**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_specular_factor**()

The specular RGB color of the material. The alpha channel is unused.
