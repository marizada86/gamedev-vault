---
title: "ResourceSaver"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourcesaver.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourcesaver.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourcesaver.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 99708fd805cd2e279fb957941cef1060b4075cdac1d069b60f423b5202bdc040
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceSaver

**Inherits:** [Object](class_object.md)

A singleton for saving [Resource](class_resource.md)s to the filesystem.

## Description

A singleton for saving resource types to the filesystem.

It uses the many [ResourceFormatSaver](class_resourceformatsaver.md) classes registered in the engine (either built-in or from a plugin) to save resource data to text-based (e.g. `.tres` or `.tscn`) or binary files (e.g. `.res` or `.scn`).

## Methods

| \|void\| | [add_resource_format_saver](class_resourcesaver.md)(format_saver\: [ResourceFormatSaver](class_resourceformatsaver.md), at_front\: [bool](class_bool.md) = false) |
| --- | --- |
| [PackedStringArray](class_packedstringarray.md) | [get_recognized_extensions](class_resourcesaver.md)(type\: [Resource](class_resource.md)) |
| [int](class_int.md) | [get_resource_id_for_path](class_resourcesaver.md)(path\: [String](class_string.md), generate\: [bool](class_bool.md) = false) |
| \|void\| | [remove_resource_format_saver](class_resourcesaver.md)(format_saver\: [ResourceFormatSaver](class_resourceformatsaver.md)) |
| [Error](class_@globalscope.md) | [save](class_resourcesaver.md)(resource\: [Resource](class_resource.md), path\: [String](class_string.md) = "", flags\: \|bitfield\|\[[SaverFlags](class_resourcesaver.md)\] = 0) |
| [Error](class_@globalscope.md) | [set_uid](class_resourcesaver.md)(resource\: [String](class_string.md), uid\: [int](class_int.md)) |

----

## Enumerations

flags **SaverFlags**: [🔗](class_resourcesaver.md)

[SaverFlags](class_resourcesaver.md) **FLAG_NONE** = `0`

No resource saving option.

[SaverFlags](class_resourcesaver.md) **FLAG_RELATIVE_PATHS** = `1`

Save the resource with a path relative to the scene which uses it.

[SaverFlags](class_resourcesaver.md) **FLAG_BUNDLE_RESOURCES** = `2`

Bundles external resources.

[SaverFlags](class_resourcesaver.md) **FLAG_CHANGE_PATH** = `4`

Changes the [Resource.resource_path](class_resource.md) of the saved resource to match its new location.

[SaverFlags](class_resourcesaver.md) **FLAG_OMIT_EDITOR_PROPERTIES** = `8`

Do not save editor-specific metadata (identified by their `__editor` prefix).

[SaverFlags](class_resourcesaver.md) **FLAG_SAVE_BIG_ENDIAN** = `16`

Save as big endian (see [FileAccess.big_endian](class_fileaccess.md)).

[SaverFlags](class_resourcesaver.md) **FLAG_COMPRESS** = `32`

Compress the resource on save using [FileAccess.COMPRESSION_ZSTD](class_fileaccess.md). Only available for binary resource types.

[SaverFlags](class_resourcesaver.md) **FLAG_REPLACE_SUBRESOURCE_PATHS** = `64`

Take over the paths of the saved subresources (see [Resource.take_over_path()](class_resource.md)).

----

## Method Descriptions

|void| **add_resource_format_saver**(format_saver\: [ResourceFormatSaver](class_resourceformatsaver.md), at_front\: [bool](class_bool.md) = false) [🔗](class_resourcesaver.md)

Registers a new [ResourceFormatSaver](class_resourceformatsaver.md). The ResourceSaver will use the ResourceFormatSaver as described in [save()](class_resourcesaver.md).

This method is performed implicitly for ResourceFormatSavers written in GDScript (see [ResourceFormatSaver](class_resourceformatsaver.md) for more information).

----

[PackedStringArray](class_packedstringarray.md) **get_recognized_extensions**(type\: [Resource](class_resource.md)) [🔗](class_resourcesaver.md)

Returns the list of extensions available for saving a resource of a given type.

----

[int](class_int.md) **get_resource_id_for_path**(path\: [String](class_string.md), generate\: [bool](class_bool.md) = false) [🔗](class_resourcesaver.md)

Returns the resource ID for the given path. If `generate` is `true`, a new resource ID will be generated if one for the path is not found. If `generate` is `false` and the path is not found, [ResourceUID.INVALID_ID](class_resourceuid.md) is returned.

----

|void| **remove_resource_format_saver**(format_saver\: [ResourceFormatSaver](class_resourceformatsaver.md)) [🔗](class_resourcesaver.md)

Unregisters the given [ResourceFormatSaver](class_resourceformatsaver.md).

----

[Error](class_@globalscope.md) **save**(resource\: [Resource](class_resource.md), path\: [String](class_string.md) = "", flags\: |bitfield|\[[SaverFlags](class_resourcesaver.md)\] = 0) [🔗](class_resourcesaver.md)

Saves a resource to disk to the given path, using a [ResourceFormatSaver](class_resourceformatsaver.md) that recognizes the resource object. If `path` is empty, **ResourceSaver** will try to use [Resource.resource_path](class_resource.md).

The `flags` bitmask can be specified to customize the save behavior.

Returns [@GlobalScope.OK](class_@globalscope.md) on success.

**Note:** When the project is running, any generated UID associated with the resource will not be saved as the required code is only executed in editor mode.

----

[Error](class_@globalscope.md) **set_uid**(resource\: [String](class_string.md), uid\: [int](class_int.md)) [🔗](class_resourcesaver.md)

Sets the UID of the given `resource` path to `uid`. You can generate a new UID using [ResourceUID.create_id()](class_resourceuid.md).

Since resources will normally get a UID automatically, this method is only useful in very specific cases.
