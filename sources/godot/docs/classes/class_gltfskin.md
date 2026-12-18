---
title: "GLTFSkin"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfskin.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfskin.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfskin.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0065febbeaeb842d6528a9f15406b4a1557aac5f2b139161c33cc3a9f932ed34
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFSkin

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

contribute

There is currently no description for this class. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [Skin](class_skin.md) | [godot_skin](class_gltfskin.md) |  |
| --- | --- | --- |
| [PackedInt32Array](class_packedint32array.md) | [joints](class_gltfskin.md) | `PackedInt32Array()` |
| [PackedInt32Array](class_packedint32array.md) | [joints_original](class_gltfskin.md) | `PackedInt32Array()` |
| [PackedInt32Array](class_packedint32array.md) | [non_joints](class_gltfskin.md) | `PackedInt32Array()` |
| [PackedInt32Array](class_packedint32array.md) | [roots](class_gltfskin.md) | `PackedInt32Array()` |
| [int](class_int.md) | [skeleton](class_gltfskin.md) | `-1` |
| [int](class_int.md) | [skin_root](class_gltfskin.md) | `-1` |

## Methods

| [Array](class_array.md)\[[Transform3D](class_transform3d.md)\] | [get_inverse_binds](class_gltfskin.md)() |
| --- | --- |
| [Dictionary](class_dictionary.md) | [get_joint_i_to_bone_i](class_gltfskin.md)() |
| [Dictionary](class_dictionary.md) | [get_joint_i_to_name](class_gltfskin.md)() |
| \|void\| | [set_inverse_binds](class_gltfskin.md)(inverse_binds\: [Array](class_array.md)\[[Transform3D](class_transform3d.md)\]) |
| \|void\| | [set_joint_i_to_bone_i](class_gltfskin.md)(joint_i_to_bone_i\: [Dictionary](class_dictionary.md)) |
| \|void\| | [set_joint_i_to_name](class_gltfskin.md)(joint_i_to_name\: [Dictionary](class_dictionary.md)) |

----

## Property Descriptions

[Skin](class_skin.md) **godot_skin** [🔗](class_gltfskin.md)

- |void| **set_godot_skin**(value\: [Skin](class_skin.md))
- [Skin](class_skin.md) **get_godot_skin**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedInt32Array](class_packedint32array.md) **joints** = `PackedInt32Array()` [🔗](class_gltfskin.md)

- |void| **set_joints**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_joints**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedInt32Array](class_packedint32array.md) **joints_original** = `PackedInt32Array()` [🔗](class_gltfskin.md)

- |void| **set_joints_original**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_joints_original**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedInt32Array](class_packedint32array.md) **non_joints** = `PackedInt32Array()` [🔗](class_gltfskin.md)

- |void| **set_non_joints**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_non_joints**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedInt32Array](class_packedint32array.md) **roots** = `PackedInt32Array()` [🔗](class_gltfskin.md)

- |void| **set_roots**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_roots**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **skeleton** = `-1` [🔗](class_gltfskin.md)

- |void| **set_skeleton**(value\: [int](class_int.md))
- [int](class_int.md) **get_skeleton**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **skin_root** = `-1` [🔗](class_gltfskin.md)

- |void| **set_skin_root**(value\: [int](class_int.md))
- [int](class_int.md) **get_skin_root**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

## Method Descriptions

[Array](class_array.md)\[[Transform3D](class_transform3d.md)\] **get_inverse_binds**() [🔗](class_gltfskin.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **get_joint_i_to_bone_i**() [🔗](class_gltfskin.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **get_joint_i_to_name**() [🔗](class_gltfskin.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_inverse_binds**(inverse_binds\: [Array](class_array.md)\[[Transform3D](class_transform3d.md)\]) [🔗](class_gltfskin.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_joint_i_to_bone_i**(joint_i_to_bone_i\: [Dictionary](class_dictionary.md)) [🔗](class_gltfskin.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_joint_i_to_name**(joint_i_to_name\: [Dictionary](class_dictionary.md)) [🔗](class_gltfskin.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
