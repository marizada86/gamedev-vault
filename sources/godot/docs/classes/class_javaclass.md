---
title: "JavaClass"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_javaclass.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_javaclass.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_javaclass.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 63baabaee4747fc72ef7159e4d3eab3487afaa2c0843fafbdc92c827a4f35bb2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# JavaClass

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a class from the Java Native Interface.

## Description

Represents a class from the Java Native Interface. It is returned from [JavaClassWrapper.wrap()](class_javaclasswrapper.md).

**Note:** This class only works on Android. On any other platform, this class does nothing.

**Note:** This class is not to be confused with [JavaScriptObject](class_javascriptobject.md).

## Methods

| [String](class_string.md) | [get_java_class_name](class_javaclass.md)() \|const\| |
| --- | --- |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_java_method_list](class_javaclass.md)() \|const\| |
| [JavaClass](class_javaclass.md) | [get_java_parent_class](class_javaclass.md)() \|const\| |
| [bool](class_bool.md) | [has_java_method](class_javaclass.md)(method\: [StringName](class_stringname.md)) \|const\| |

----

## Method Descriptions

[String](class_string.md) **get_java_class_name**() |const| [🔗](class_javaclass.md)

Returns the Java class name.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_java_method_list**() |const| [🔗](class_javaclass.md)

Returns the object's Java methods and their signatures as an [Array](class_array.md) of dictionaries, in the same format as [Object.get_method_list()](class_object.md).

----

[JavaClass](class_javaclass.md) **get_java_parent_class**() |const| [🔗](class_javaclass.md)

Returns a **JavaClass** representing the Java parent class of this class.

----

[bool](class_bool.md) **has_java_method**(method\: [StringName](class_stringname.md)) |const| [🔗](class_javaclass.md)

Returns `true` if the given `method` name exists in the object's Java methods.
