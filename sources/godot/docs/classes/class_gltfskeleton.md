---
title: "GLTFSkeleton"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfskeleton.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfskeleton.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfskeleton.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2915b04456a8589c1bde1bd778e29b9d45e279a39d4731c42eebe642b1627aa7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFSkeleton

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

contribute

There is currently no description for this class. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [PackedInt32Array](class_packedint32array.md) | [joints](class_gltfskeleton.md) | `PackedInt32Array()` |
| --- | --- | --- |
| [PackedInt32Array](class_packedint32array.md) | [roots](class_gltfskeleton.md) | `PackedInt32Array()` |

## Methods

| [BoneAttachment3D](class_boneattachment3d.md) | [get_bone_attachment](class_gltfskeleton.md)(idx\: [int](class_int.md)) |
| --- | --- |
| [int](class_int.md) | [get_bone_attachment_count](class_gltfskeleton.md)() |
| [Dictionary](class_dictionary.md) | [get_godot_bone_node](class_gltfskeleton.md)() |
| [Skeleton3D](class_skeleton3d.md) | [get_godot_skeleton](class_gltfskeleton.md)() |
| [Array](class_array.md)\[[String](class_string.md)\] | [get_unique_names](class_gltfskeleton.md)() |
| \|void\| | [set_godot_bone_node](class_gltfskeleton.md)(godot_bone_node\: [Dictionary](class_dictionary.md)) |
| \|void\| | [set_unique_names](class_gltfskeleton.md)(unique_names\: [Array](class_array.md)\[[String](class_string.md)\]) |

----

## Property Descriptions

[PackedInt32Array](class_packedint32array.md) **joints** = `PackedInt32Array()` [🔗](class_gltfskeleton.md)

- |void| **set_joints**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_joints**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedInt32Array](class_packedint32array.md) **roots** = `PackedInt32Array()` [🔗](class_gltfskeleton.md)

- |void| **set_roots**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_roots**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

## Method Descriptions

[BoneAttachment3D](class_boneattachment3d.md) **get_bone_attachment**(idx\: [int](class_int.md)) [🔗](class_gltfskeleton.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **get_bone_attachment_count**() [🔗](class_gltfskeleton.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **get_godot_bone_node**() [🔗](class_gltfskeleton.md)

Returns a [Dictionary](class_dictionary.md) that maps skeleton bone indices to the indices of glTF nodes. This property is unused during import, and only set during export. In a glTF file, a bone is a node, so Godot converts skeleton bones to glTF nodes.

----

[Skeleton3D](class_skeleton3d.md) **get_godot_skeleton**() [🔗](class_gltfskeleton.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[String](class_string.md)\] **get_unique_names**() [🔗](class_gltfskeleton.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_godot_bone_node**(godot_bone_node\: [Dictionary](class_dictionary.md)) [🔗](class_gltfskeleton.md)

Sets a [Dictionary](class_dictionary.md) that maps skeleton bone indices to the indices of glTF nodes. This property is unused during import, and only set during export. In a glTF file, a bone is a node, so Godot converts skeleton bones to glTF nodes.

----

|void| **set_unique_names**(unique_names\: [Array](class_array.md)\[[String](class_string.md)\]) [🔗](class_gltfskeleton.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
