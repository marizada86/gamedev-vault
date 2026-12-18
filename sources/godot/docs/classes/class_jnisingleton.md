---
title: "JNISingleton"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_jnisingleton.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_jnisingleton.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_jnisingleton.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4a1b17be2af83e467f925158873c5c647b6ee918437c2543c4d2d8d775a13889
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# JNISingleton

**Inherits:** [Object](class_object.md)

Singleton that connects the engine with Android plugins to interface with native Android code.

## Description

The JNISingleton is implemented only in the Android export. It's used to call methods and connect signals from an Android plugin written in Java or Kotlin. Methods and signals can be called and connected to the JNISingleton as if it is a Node. See [Java Native Interface - Wikipedia](https://en.wikipedia.org/wiki/Java_Native_Interface) for more information.

## Tutorials

- [Creating Android plugins](../tutorials/platform/android/android_plugin.html#doc-android-plugin)

## Methods

| [bool](class_bool.md) | [has_java_method](class_jnisingleton.md)(method\: [StringName](class_stringname.md)) \|const\| |
| --- | --- |

----

## Method Descriptions

[bool](class_bool.md) **has_java_method**(method\: [StringName](class_stringname.md)) |const| [🔗](class_jnisingleton.md)

Returns `true` if the given `method` name exists in the JNISingleton's Java methods.
