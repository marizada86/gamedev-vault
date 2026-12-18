---
title: "ResourceFormatSaver"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceformatsaver.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceformatsaver.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceformatsaver.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6eec97dd36ff99e8bfe4b1b0cdcb08f0f0a129b8d6787a45db1600026f428643
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceFormatSaver

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Saves a specific resource type to a file.

## Description

The engine can save resources when you do it from the editor, or when you use the [ResourceSaver](class_resourcesaver.md) singleton. This is accomplished thanks to multiple **ResourceFormatSaver**s, each handling its own format and called automatically by the engine.

By default, Godot saves resources as `.tres` (text-based), `.res` (binary) or another built-in format, but you can choose to create your own format by extending this class. Be sure to respect the documented return types and values. You should give it a global class name with `class_name` for it to be registered. Like built-in ResourceFormatSavers, it will be called automatically when saving resources of its recognized type(s). You may also implement a [ResourceFormatLoader](class_resourceformatloader.md).

## Methods

| [PackedStringArray](class_packedstringarray.md) | [_get_recognized_extensions](class_resourceformatsaver.md)(resource\: [Resource](class_resource.md)) \|virtual\| \|const\| |
| --- | --- |
| [bool](class_bool.md) | [_recognize](class_resourceformatsaver.md)(resource\: [Resource](class_resource.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_recognize_path](class_resourceformatsaver.md)(resource\: [Resource](class_resource.md), path\: [String](class_string.md)) \|virtual\| \|const\| |
| [Error](class_@globalscope.md) | [_save](class_resourceformatsaver.md)(resource\: [Resource](class_resource.md), path\: [String](class_string.md), flags\: [int](class_int.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_set_uid](class_resourceformatsaver.md)(path\: [String](class_string.md), uid\: [int](class_int.md)) \|virtual\| |

----

## Method Descriptions

[PackedStringArray](class_packedstringarray.md) **_get_recognized_extensions**(resource\: [Resource](class_resource.md)) |virtual| |const| [🔗](class_resourceformatsaver.md)

Returns the list of extensions available for saving the resource object, provided it is recognized (see [_recognize()](class_resourceformatsaver.md)).

----

[bool](class_bool.md) **_recognize**(resource\: [Resource](class_resource.md)) |virtual| |const| [🔗](class_resourceformatsaver.md)

Returns whether the given resource object can be saved by this saver.

----

[bool](class_bool.md) **_recognize_path**(resource\: [Resource](class_resource.md), path\: [String](class_string.md)) |virtual| |const| [🔗](class_resourceformatsaver.md)

Returns `true` if this saver handles a given save path and `false` otherwise.

If this method is not implemented, the default behavior returns whether the path's extension is within the ones provided by [_get_recognized_extensions()](class_resourceformatsaver.md).

----

[Error](class_@globalscope.md) **_save**(resource\: [Resource](class_resource.md), path\: [String](class_string.md), flags\: [int](class_int.md)) |virtual| [🔗](class_resourceformatsaver.md)

Saves the given resource object to a file at the target `path`. `flags` is a bitmask composed with [SaverFlags](class_resourcesaver.md) constants.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or an [Error](class_@globalscope.md) constant in case of failure.

----

[Error](class_@globalscope.md) **_set_uid**(path\: [String](class_string.md), uid\: [int](class_int.md)) |virtual| [🔗](class_resourceformatsaver.md)

Sets a new UID for the resource at the given `path`. Returns [@GlobalScope.OK](class_@globalscope.md) on success, or an [Error](class_@globalscope.md) constant in case of failure.
