---
title: "Variant class"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/architecture/variant_class.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/architecture/variant_class.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/architecture/variant_class.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 551e37f3b35971359fa1a87d4d539c57f2f595d9ee2f159601ab5f17730ad87a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Variant class

## About

Variant is the most important datatype in Godot. A Variant takes up only 24
bytes on 64-bit platforms (20 bytes on 32-bit platforms) and can store almost
any engine datatype inside of it. Variants are rarely used to hold information
for long periods of time, instead they are used mainly for communication,
editing, serialization and generally moving data around.

A Variant can:

-  Store almost any datatype.
-  Perform operations between many variants (GDScript uses Variant as
   its atomic/native datatype).
-  Be hashed, so it can be compared quickly to other variants.
-  Be used to convert safely between datatypes.
-  Be used to abstract calling methods and their arguments (Godot
   exports all its functions through variants).
-  Be used to defer calls or move data between threads.
-  Be serialized as binary and stored to disk, or transferred via
   network.
-  Be serialized to text and use it for printing values and editable
   settings.
-  Work as an exported property, so the editor can edit it universally.
-  Be used for dictionaries, arrays, parsers, etc.

Basically, thanks to the Variant class, writing Godot itself was a much,
much easier task, as it allows for highly dynamic constructs not common
of C++ with little effort. Become a friend of Variant today.

> **Note**
> All types within Variant except Nil and Object **cannot** be `null` and
> must always store a valid value. These types within Variant are therefore
> called *non-nullable* types.
>
> One of the Variant types is *Nil* which can only store the value `null`.
> Therefore, it is possible for a Variant to contain the value `null`, even
> though all Variant types excluding Nil and Object are non-nullable.

### References

-  [core/variant/variant.h](https://github.com/godotengine/godot/blob/master/core/variant/variant.h)

## List of variant types

These types are available in Variant:

| Type | Notes |
| --- | --- |
| Nil (can only store `null`) | Nullable type |
| [bool](../../classes/class_bool.md) |  |
| [int](../../classes/class_int.md) |  |
| [float](../../classes/class_float.md) |  |
| [String](../../classes/class_string.md) |  |
| [Vector2](../../classes/class_vector2.md) |  |
| [Vector2i](../../classes/class_vector2i.md) |  |
| [Rect2](../../classes/class_rect2.md) | 2D counterpart of AABB |
| [Rect2i](../../classes/class_rect2i.md) |  |
| [Vector3](../../classes/class_vector3.md) |  |
| [Vector3i](../../classes/class_vector3i.md) |  |
| [Transform2D](../../classes/class_transform2d.md) |  |
| [Vector4](../../classes/class_vector4.md) |  |
| [Vector4i](../../classes/class_vector4i.md) |  |
| [Plane](../../classes/class_plane.md) |  |
| [Quaternion](../../classes/class_quaternion.md) |  |
| [AABB](../../classes/class_aabb.md) | 3D counterpart of Rect2 |
| [Basis](../../classes/class_basis.md) |  |
| [Transform3D](../../classes/class_transform3d.md) |  |
| [Projection](../../classes/class_projection.md) |  |
| [Color](../../classes/class_color.md) |  |
| [StringName](../../classes/class_stringname.md) |  |
| [NodePath](../../classes/class_nodepath.md) |  |
| [RID](../../classes/class_rid.md) |  |
| [Object](../../classes/class_object.md) | Nullable type |
| [Callable](../../classes/class_callable.md) |  |
| [Signal](../../classes/class_signal.md) |  |
| [Dictionary](../../classes/class_dictionary.md) |  |
| [Array](../../classes/class_array.md) |  |
| [PackedByteArray](../../classes/class_packedbytearray.md) |  |
| [PackedInt32Array](../../classes/class_packedint32array.md) |  |
| [PackedInt64Array](../../classes/class_packedint64array.md) |  |
| [PackedFloat32Array](../../classes/class_packedfloat32array.md) |  |
| [PackedFloat64Array](../../classes/class_packedfloat64array.md) |  |
| [PackedStringArray](../../classes/class_packedstringarray.md) |  |
| [PackedVector2Array](../../classes/class_packedvector2array.md) |  |
| [PackedVector3Array](../../classes/class_packedvector3array.md) |  |
| [PackedColorArray](../../classes/class_packedcolorarray.md) |  |
| [PackedVector4Array](../../classes/class_packedvector4array.md) |  |

## Containers: Array and Dictionary

Both [Array](../../classes/class_array.md) and [Dictionary](../../classes/class_dictionary.md) are implemented using
variants. A Dictionary can match any datatype used as key to any other datatype.
An Array just holds an array of Variants. Of course, a Variant can also hold a
Dictionary or an Array inside, making it even more flexible.

Modifications to a container will modify all references to
it. A [Mutex](core_types.md) should be created to lock it if
[multi-threaded access](../../tutorials/performance/using_multiple_threads.md) is desired.

### References

-  [core/variant/dictionary.h](https://github.com/godotengine/godot/blob/master/core/variant/dictionary.h)
-  [core/variant/array.h](https://github.com/godotengine/godot/blob/master/core/variant/array.h)
