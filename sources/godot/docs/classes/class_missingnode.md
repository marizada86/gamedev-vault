---
title: "MissingNode"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_missingnode.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_missingnode.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_missingnode.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4f7d83c11ce0da29296b90e60a12d5c3aa1c15b938185523a9a4ab75217ed25b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MissingNode

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

An internal editor class intended for keeping the data of unrecognized nodes.

## Description

This is an internal editor class intended for keeping data of nodes of unknown type (most likely this type was supplied by an extension that is no longer loaded). It can't be manually instantiated or placed in a scene.

**Warning:** Ignore missing nodes unless you know what you are doing. Existing properties on a missing node can be freely modified in code, regardless of the type they are intended to be.

## Properties

| [String](class_string.md) | [original_class](class_missingnode.md) |
| --- | --- |
| [String](class_string.md) | [original_scene](class_missingnode.md) |
| [bool](class_bool.md) | [recording_properties](class_missingnode.md) |
| [bool](class_bool.md) | [recording_signals](class_missingnode.md) |

----

## Property Descriptions

[String](class_string.md) **original_class** [🔗](class_missingnode.md)

- |void| **set_original_class**(value\: [String](class_string.md))
- [String](class_string.md) **get_original_class**()

The name of the class this node was supposed to be (see [Object.get_class()](class_object.md)).

----

[String](class_string.md) **original_scene** [🔗](class_missingnode.md)

- |void| **set_original_scene**(value\: [String](class_string.md))
- [String](class_string.md) **get_original_scene**()

Returns the path of the scene this node was instance of originally.

----

[bool](class_bool.md) **recording_properties** [🔗](class_missingnode.md)

- |void| **set_recording_properties**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_recording_properties**()

If `true`, allows new properties to be set along with existing ones. If `false`, only existing properties' values can be set, and new properties cannot be added.

----

[bool](class_bool.md) **recording_signals** [🔗](class_missingnode.md)

- |void| **set_recording_signals**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_recording_signals**()

If `true`, allows new signals to be connected to along with existing ones. If `false`, only existing signals can be connected to, and new signals cannot be added.
