---
title: "EncodedObjectAsID"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_encodedobjectasid.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_encodedobjectasid.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_encodedobjectasid.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ded2a73a5c0067967c139405e37553ae3a302693c67b4900c9f0306bc719bf8d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EncodedObjectAsID

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Holds a reference to an [Object](class_object.md)'s instance ID.

## Description

Utility class which holds a reference to the internal identifier of an [Object](class_object.md) instance, as given by [Object.get_instance_id()](class_object.md). This ID can then be used to retrieve the object instance with [@GlobalScope.instance_from_id()](class_@globalscope.md).

This class is used internally by the editor inspector and script debugger, but can also be used in plugins to pass and display objects as their IDs.

## Properties

| [int](class_int.md) | [object_id](class_encodedobjectasid.md) | `0` |
| --- | --- | --- |

----

## Property Descriptions

[int](class_int.md) **object_id** = `0` [🔗](class_encodedobjectasid.md)

- |void| **set_object_id**(value\: [int](class_int.md))
- [int](class_int.md) **get_object_id**()

The [Object](class_object.md) identifier stored in this **EncodedObjectAsID** instance. The object instance can be retrieved with [@GlobalScope.instance_from_id()](class_@globalscope.md).
