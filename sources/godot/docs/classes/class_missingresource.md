---
title: "MissingResource"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_missingresource.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_missingresource.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_missingresource.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7807691c80d4d94a18112cb58a8f383695cf05557226701b7d26305ce6499028
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MissingResource

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An internal editor class intended for keeping the data of unrecognized resources.

## Description

This is an internal editor class intended for keeping data of resources of unknown type (most likely this type was supplied by an extension that is no longer loaded). It can't be manually instantiated or placed in a scene.

**Warning:** Ignore missing resources unless you know what you are doing. Existing properties on a missing resource can be freely modified in code, regardless of the type they are intended to be.

## Properties

| [String](class_string.md) | [original_class](class_missingresource.md) |
| --- | --- |
| [bool](class_bool.md) | [recording_properties](class_missingresource.md) |

----

## Property Descriptions

[String](class_string.md) **original_class** [🔗](class_missingresource.md)

- |void| **set_original_class**(value\: [String](class_string.md))
- [String](class_string.md) **get_original_class**()

The name of the class this resource was supposed to be (see [Object.get_class()](class_object.md)).

----

[bool](class_bool.md) **recording_properties** [🔗](class_missingresource.md)

- |void| **set_recording_properties**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_recording_properties**()

If set to `true`, allows new properties to be added on top of the existing ones with [Object.set()](class_object.md).
