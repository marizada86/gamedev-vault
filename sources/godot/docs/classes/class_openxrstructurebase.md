---
title: "OpenXRStructureBase"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrstructurebase.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrstructurebase.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrstructurebase.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d1245415cb08fdd03c4ebce6c9e064ce90dacd45f60dbaa7dd79cdeee48260d7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRStructureBase

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [OpenXRSpatialContextPersistenceConfig](class_openxrspatialcontextpersistenceconfig.md)

Object for storing OpenXR structure data.

## Description

Object for storing OpenXR structure data that is passed when calling into OpenXR APIs.

## Properties

| [OpenXRStructureBase](class_openxrstructurebase.md) | [next](class_openxrstructurebase.md) |
| --- | --- |

## Methods

| [int](class_int.md) | [_get_header](class_openxrstructurebase.md)(next\: [int](class_int.md)) \|virtual\| |
| --- | --- |
| [int](class_int.md) | [get_header](class_openxrstructurebase.md)(next\: [int](class_int.md)) |
| [int](class_int.md) | [get_structure_type](class_openxrstructurebase.md)() |

----

## Property Descriptions

[OpenXRStructureBase](class_openxrstructurebase.md) **next** [🔗](class_openxrstructurebase.md)

- |void| **set_next**(value\: [OpenXRStructureBase](class_openxrstructurebase.md))
- [OpenXRStructureBase](class_openxrstructurebase.md) **get_next**()

Setting another structure object here chains these structures together to extend the API functionality. Consult the OpenXR documentation for which structures can be used with a given API call.

----

## Method Descriptions

[int](class_int.md) **_get_header**(next\: [int](class_int.md)) |virtual| [🔗](class_openxrstructurebase.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **get_header**(next\: [int](class_int.md)) [🔗](class_openxrstructurebase.md)

Returns the structure pointer (any OpenXR structure that has an `XrStructureType`) used for this structure. The pointer is valid as long as the instance exists.

----

[int](class_int.md) **get_structure_type**() [🔗](class_openxrstructurebase.md)

Returns the structure type (OpenXR `XrStructureType`) used for this structure.
