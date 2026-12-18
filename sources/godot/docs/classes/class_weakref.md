---
title: "WeakRef"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_weakref.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_weakref.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_weakref.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f8cfe26513c7360c5b19f7aba9f9e0a9f8c9c67832da7738cc00522d72448d01
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# WeakRef

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Holds an [Object](class_object.md). If the object is [RefCounted](class_refcounted.md), it doesn't update the reference count.

## Description

A weakref can hold a [RefCounted](class_refcounted.md) without contributing to the reference counter. A weakref can be created from an [Object](class_object.md) using [@GlobalScope.weakref()](class_@globalscope.md). If this object is not a reference, weakref still works, however, it does not have any effect on the object. Weakrefs are useful in cases where multiple classes have variables that refer to each other. Without weakrefs, using these classes could lead to memory leaks, since both references keep each other from being released. Making part of the variables a weakref can prevent this cyclic dependency, and allows the references to be released.

## Methods

| [Variant](class_variant.md) | [get_ref](class_weakref.md)() \|const\| |
| --- | --- |

----

## Method Descriptions

[Variant](class_variant.md) **get_ref**() |const| [🔗](class_weakref.md)

Returns the [Object](class_object.md) this weakref is referring to. Returns `null` if that object no longer exists.
