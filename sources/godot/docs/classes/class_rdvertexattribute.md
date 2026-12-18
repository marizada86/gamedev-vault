---
title: "RDVertexAttribute"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdvertexattribute.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdvertexattribute.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdvertexattribute.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f5d5cbe44014bae9728c6e08372989b708163e3306433b4555b8eea1b4362760
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDVertexAttribute

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Vertex attribute (used by [RenderingDevice](class_renderingdevice.md)).

## Description

This object is used by [RenderingDevice](class_renderingdevice.md).

## Properties

| [int](class_int.md) | [binding](class_rdvertexattribute.md) | `4294967295` |
| --- | --- | --- |
| [DataFormat](class_renderingdevice.md) | [format](class_rdvertexattribute.md) | `232` |
| [VertexFrequency](class_renderingdevice.md) | [frequency](class_rdvertexattribute.md) | `0` |
| [int](class_int.md) | [location](class_rdvertexattribute.md) | `0` |
| [int](class_int.md) | [offset](class_rdvertexattribute.md) | `0` |
| [int](class_int.md) | [stride](class_rdvertexattribute.md) | `0` |

----

## Property Descriptions

[int](class_int.md) **binding** = `4294967295` [🔗](class_rdvertexattribute.md)

- |void| **set_binding**(value\: [int](class_int.md))
- [int](class_int.md) **get_binding**()

The index of the buffer in the vertex buffer array to bind this vertex attribute. When set to `-1`, it defaults to the index of the attribute.

**Note:** You cannot mix binding explicitly assigned attributes with implicitly assigned ones (i.e. `-1`). Either all attributes must have their binding set to `-1`, or all must have explicit bindings.

----

[DataFormat](class_renderingdevice.md) **format** = `232` [🔗](class_rdvertexattribute.md)

- |void| **set_format**(value\: [DataFormat](class_renderingdevice.md))
- [DataFormat](class_renderingdevice.md) **get_format**()

The way that this attribute's data is interpreted when sent to a shader.

----

[VertexFrequency](class_renderingdevice.md) **frequency** = `0` [🔗](class_rdvertexattribute.md)

- |void| **set_frequency**(value\: [VertexFrequency](class_renderingdevice.md))
- [VertexFrequency](class_renderingdevice.md) **get_frequency**()

The rate at which this attribute is pulled from its vertex buffer.

----

[int](class_int.md) **location** = `0` [🔗](class_rdvertexattribute.md)

- |void| **set_location**(value\: [int](class_int.md))
- [int](class_int.md) **get_location**()

The location in the shader that this attribute is bound to.

----

[int](class_int.md) **offset** = `0` [🔗](class_rdvertexattribute.md)

- |void| **set_offset**(value\: [int](class_int.md))
- [int](class_int.md) **get_offset**()

The number of bytes between the start of the vertex buffer and the first instance of this attribute.

----

[int](class_int.md) **stride** = `0` [🔗](class_rdvertexattribute.md)

- |void| **set_stride**(value\: [int](class_int.md))
- [int](class_int.md) **get_stride**()

The number of bytes between the starts of consecutive instances of this attribute.
