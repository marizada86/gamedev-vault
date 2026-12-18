---
title: "GLTFAnimation"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfanimation.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfanimation.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfanimation.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a594e3826f4ebd2d0ec2db14c80363b0c1b0679469434b688a2ea544ae3d14d2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFAnimation

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

contribute

There is currently no description for this class. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [bool](class_bool.md) | [loop](class_gltfanimation.md) | `false` |
| --- | --- | --- |
| [String](class_string.md) | [original_name](class_gltfanimation.md) | `""` |

## Methods

| [Variant](class_variant.md) | [get_additional_data](class_gltfanimation.md)(extension_name\: [StringName](class_stringname.md)) |
| --- | --- |
| \|void\| | [set_additional_data](class_gltfanimation.md)(extension_name\: [StringName](class_stringname.md), additional_data\: [Variant](class_variant.md)) |

----

## Property Descriptions

[bool](class_bool.md) **loop** = `false` [🔗](class_gltfanimation.md)

- |void| **set_loop**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_loop**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **original_name** = `""` [🔗](class_gltfanimation.md)

- |void| **set_original_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_original_name**()

The original name of the animation.

----

## Method Descriptions

[Variant](class_variant.md) **get_additional_data**(extension_name\: [StringName](class_stringname.md)) [🔗](class_gltfanimation.md)

Gets additional arbitrary data in this **GLTFAnimation** instance. This can be used to keep per-node state data in [GLTFDocumentExtension](class_gltfdocumentextension.md) classes, which is important because they are stateless.

The argument should be the [GLTFDocumentExtension](class_gltfdocumentextension.md) name (does not have to match the extension name in the glTF file), and the return value can be anything you set. If nothing was set, the return value is `null`.

----

|void| **set_additional_data**(extension_name\: [StringName](class_stringname.md), additional_data\: [Variant](class_variant.md)) [🔗](class_gltfanimation.md)

Sets additional arbitrary data in this **GLTFAnimation** instance. This can be used to keep per-node state data in [GLTFDocumentExtension](class_gltfdocumentextension.md) classes, which is important because they are stateless.

The first argument should be the [GLTFDocumentExtension](class_gltfdocumentextension.md) name (does not have to match the extension name in the glTF file), and the second argument can be anything you want.
