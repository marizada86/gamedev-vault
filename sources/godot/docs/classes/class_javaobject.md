---
title: "JavaObject"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_javaobject.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_javaobject.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_javaobject.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d0c8a8b447f4256c56f6705990b5ea1381d8e610ab04af0e0ae888d9fa5d5a98
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# JavaObject

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents an object from the Java Native Interface.

## Description

Represents an object from the Java Native Interface. It can be returned from Java methods called on [JavaClass](class_javaclass.md) or other **JavaObject**s. See [JavaClassWrapper](class_javaclasswrapper.md) for an example.

**Note:** This class only works on Android. On any other platform, this class does nothing.

**Note:** This class is not to be confused with [JavaScriptObject](class_javascriptobject.md).

## Methods

| [JavaClass](class_javaclass.md) | [get_java_class](class_javaobject.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [has_java_method](class_javaobject.md)(method\: [StringName](class_stringname.md)) \|const\| |

----

## Method Descriptions

[JavaClass](class_javaclass.md) **get_java_class**() |const| [🔗](class_javaobject.md)

Returns the [JavaClass](class_javaclass.md) that this object is an instance of.

----

[bool](class_bool.md) **has_java_method**(method\: [StringName](class_stringname.md)) |const| [🔗](class_javaobject.md)

Returns `true` if the given `method` name exists in the object's Java methods.
