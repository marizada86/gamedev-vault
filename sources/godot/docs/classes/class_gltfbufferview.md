---
title: "GLTFBufferView"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfbufferview.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfbufferview.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfbufferview.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f22d770168953cb5a052bb48acad4bff4f79f18c5867d082ea9069745c6bd685
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFBufferView

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a glTF buffer view.

## Description

GLTFBufferView is a data structure representing a glTF `bufferView` that would be found in the `"bufferViews"` array. A buffer is a blob of binary data. A buffer view is a slice of a buffer that can be used to identify and extract data from the buffer.

Most custom uses of buffers only need to use the [buffer](class_gltfbufferview.md), [byte_length](class_gltfbufferview.md), and [byte_offset](class_gltfbufferview.md). The [byte_stride](class_gltfbufferview.md) and [indices](class_gltfbufferview.md) properties are for more advanced use cases such as interleaved mesh data encoded for the GPU.

## Tutorials

- [Buffers, BufferViews, and Accessors in Khronos glTF specification](https://github.com/KhronosGroup/glTF-Tutorials/blob/master/gltfTutorial/gltfTutorial_005_BuffersBufferViewsAccessors.md)

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [int](class_int.md) | [buffer](class_gltfbufferview.md) | `-1` |
| --- | --- | --- |
| [int](class_int.md) | [byte_length](class_gltfbufferview.md) | `0` |
| [int](class_int.md) | [byte_offset](class_gltfbufferview.md) | `0` |
| [int](class_int.md) | [byte_stride](class_gltfbufferview.md) | `-1` |
| [bool](class_bool.md) | [indices](class_gltfbufferview.md) | `false` |
| [bool](class_bool.md) | [vertex_attributes](class_gltfbufferview.md) | `false` |

## Methods

| [GLTFBufferView](class_gltfbufferview.md) | [from_dictionary](class_gltfbufferview.md)(dictionary\: [Dictionary](class_dictionary.md)) \|static\| |
| --- | --- |
| [PackedByteArray](class_packedbytearray.md) | [load_buffer_view_data](class_gltfbufferview.md)(state\: [GLTFState](class_gltfstate.md)) \|const\| |
| [Dictionary](class_dictionary.md) | [to_dictionary](class_gltfbufferview.md)() \|const\| |

----

## Property Descriptions

[int](class_int.md) **buffer** = `-1` [🔗](class_gltfbufferview.md)

- |void| **set_buffer**(value\: [int](class_int.md))
- [int](class_int.md) **get_buffer**()

The index of the buffer this buffer view is referencing. If `-1`, this buffer view is not referencing any buffer.

----

[int](class_int.md) **byte_length** = `0` [🔗](class_gltfbufferview.md)

- |void| **set_byte_length**(value\: [int](class_int.md))
- [int](class_int.md) **get_byte_length**()

The length, in bytes, of this buffer view. If `0`, this buffer view is empty.

----

[int](class_int.md) **byte_offset** = `0` [🔗](class_gltfbufferview.md)

- |void| **set_byte_offset**(value\: [int](class_int.md))
- [int](class_int.md) **get_byte_offset**()

The offset, in bytes, from the start of the buffer to the start of this buffer view.

----

[int](class_int.md) **byte_stride** = `-1` [🔗](class_gltfbufferview.md)

- |void| **set_byte_stride**(value\: [int](class_int.md))
- [int](class_int.md) **get_byte_stride**()

The stride, in bytes, between interleaved data. If `-1`, this buffer view is not interleaved.

----

[bool](class_bool.md) **indices** = `false` [🔗](class_gltfbufferview.md)

- |void| **set_indices**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_indices**()

`true` if the GLTFBufferView's OpenGL GPU buffer type is an `ELEMENT_ARRAY_BUFFER` used for vertex indices (integer constant `34963`). `false` if the buffer type is any other value. See [Buffers, BufferViews, and Accessors](https://github.com/KhronosGroup/glTF-Tutorials/blob/master/gltfTutorial/gltfTutorial_005_BuffersBufferViewsAccessors.md) for possible values. This property is set on import and used on export.

----

[bool](class_bool.md) **vertex_attributes** = `false` [🔗](class_gltfbufferview.md)

- |void| **set_vertex_attributes**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_vertex_attributes**()

`true` if the GLTFBufferView's OpenGL GPU buffer type is an `ARRAY_BUFFER` used for vertex attributes (integer constant `34962`). `false` if the buffer type is any other value. See [Buffers, BufferViews, and Accessors](https://github.com/KhronosGroup/glTF-Tutorials/blob/master/gltfTutorial/gltfTutorial_005_BuffersBufferViewsAccessors.md) for possible values. This property is set on import and used on export.

----

## Method Descriptions

[GLTFBufferView](class_gltfbufferview.md) **from_dictionary**(dictionary\: [Dictionary](class_dictionary.md)) |static| [🔗](class_gltfbufferview.md)

Creates a new GLTFBufferView instance by parsing the given [Dictionary](class_dictionary.md).

----

[PackedByteArray](class_packedbytearray.md) **load_buffer_view_data**(state\: [GLTFState](class_gltfstate.md)) |const| [🔗](class_gltfbufferview.md)

Loads the buffer view data from the buffer referenced by this buffer view in the given [GLTFState](class_gltfstate.md). Interleaved data with a byte stride is not yet supported by this method. The data is returned as a [PackedByteArray](class_packedbytearray.md).

----

[Dictionary](class_dictionary.md) **to_dictionary**() |const| [🔗](class_gltfbufferview.md)

Serializes this GLTFBufferView instance into a [Dictionary](class_dictionary.md).
