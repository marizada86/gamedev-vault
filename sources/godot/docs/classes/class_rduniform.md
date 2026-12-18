---
title: "RDUniform"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rduniform.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rduniform.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rduniform.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 25a981db0820ea8a553ecca54969dfe3b340d7f14749890c71ca8bed2a801a37
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDUniform

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Shader uniform (used by [RenderingDevice](class_renderingdevice.md)).

## Description

This object is used by [RenderingDevice](class_renderingdevice.md).

## Properties

| [int](class_int.md) | [binding](class_rduniform.md) | `0` |
| --- | --- | --- |
| [UniformType](class_renderingdevice.md) | [uniform_type](class_rduniform.md) | `3` |

## Methods

| \|void\| | [add_id](class_rduniform.md)(id\: [RID](class_rid.md)) |
| --- | --- |
| \|void\| | [clear_ids](class_rduniform.md)() |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [get_ids](class_rduniform.md)() \|const\| |

----

## Property Descriptions

[int](class_int.md) **binding** = `0` [🔗](class_rduniform.md)

- |void| **set_binding**(value\: [int](class_int.md))
- [int](class_int.md) **get_binding**()

The uniform's binding.

----

[UniformType](class_renderingdevice.md) **uniform_type** = `3` [🔗](class_rduniform.md)

- |void| **set_uniform_type**(value\: [UniformType](class_renderingdevice.md))
- [UniformType](class_renderingdevice.md) **get_uniform_type**()

The uniform's data type.

----

## Method Descriptions

|void| **add_id**(id\: [RID](class_rid.md)) [🔗](class_rduniform.md)

Binds the given id to the uniform. The data associated with the id is then used when the uniform is passed to a shader.

----

|void| **clear_ids**() [🔗](class_rduniform.md)

Unbinds all ids currently bound to the uniform.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **get_ids**() |const| [🔗](class_rduniform.md)

Returns an array of all ids currently bound to the uniform.
