---
title: "RDPipelineSpecializationConstant"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdpipelinespecializationconstant.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdpipelinespecializationconstant.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdpipelinespecializationconstant.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1b6c37449a18449ce3c3da4435f5c8f8358328f9281e6ebab9bec70ffa829820
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDPipelineSpecializationConstant

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Pipeline specialization constant (used by [RenderingDevice](class_renderingdevice.md)).

## Description

A *specialization constant* is a way to create additional variants of shaders without actually increasing the number of shader versions that are compiled. This allows improving performance by reducing the number of shader versions and reducing `if` branching, while still allowing shaders to be flexible for different use cases.

This object is used by [RenderingDevice](class_renderingdevice.md).

## Properties

| [int](class_int.md) | [constant_id](class_rdpipelinespecializationconstant.md) | `0` |
| --- | --- | --- |
| [Variant](class_variant.md) | [value](class_rdpipelinespecializationconstant.md) |  |

----

## Property Descriptions

[int](class_int.md) **constant_id** = `0` [🔗](class_rdpipelinespecializationconstant.md)

- |void| **set_constant_id**(value\: [int](class_int.md))
- [int](class_int.md) **get_constant_id**()

The identifier of the specialization constant. This is a value starting from `0` and that increments for every different specialization constant for a given shader.

----

[Variant](class_variant.md) **value** [🔗](class_rdpipelinespecializationconstant.md)

- |void| **set_value**(value\: [Variant](class_variant.md))
- [Variant](class_variant.md) **get_value**()

The specialization constant's value. Only [bool](class_bool.md), [int](class_int.md) and [float](class_float.md) types are valid for specialization constants.
