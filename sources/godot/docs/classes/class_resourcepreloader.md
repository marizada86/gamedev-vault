---
title: "ResourcePreloader"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourcepreloader.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourcepreloader.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourcepreloader.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8553fb1955c6bf2b3165acd8eed23f898b496ea3a51291eee28d3757b3d816dc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourcePreloader

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

A node used to preload sub-resources inside a scene.

## Description

This node is used to preload sub-resources inside a scene, so when the scene is loaded, all the resources are ready to use and can be retrieved from the preloader. You can add the resources using the ResourcePreloader tab when the node is selected.

GDScript has a simplified [@GDScript.preload()](class_@gdscript.md) built-in method which can be used in most situations, leaving the use of **ResourcePreloader** for more advanced scenarios.

## Methods

| \|void\| | [add_resource](class_resourcepreloader.md)(name\: [StringName](class_stringname.md), resource\: [Resource](class_resource.md)) |
| --- | --- |
| [Resource](class_resource.md) | [get_resource](class_resourcepreloader.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_resource_list](class_resourcepreloader.md)() \|const\| |
| [bool](class_bool.md) | [has_resource](class_resourcepreloader.md)(name\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [remove_resource](class_resourcepreloader.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [rename_resource](class_resourcepreloader.md)(name\: [StringName](class_stringname.md), newname\: [StringName](class_stringname.md)) |

----

## Method Descriptions

|void| **add_resource**(name\: [StringName](class_stringname.md), resource\: [Resource](class_resource.md)) [🔗](class_resourcepreloader.md)

Adds a resource to the preloader with the given `name`. If a resource with the given `name` already exists, the new resource will be renamed to "`name` N" where N is an incrementing number starting from 2.

----

[Resource](class_resource.md) **get_resource**(name\: [StringName](class_stringname.md)) |const| [🔗](class_resourcepreloader.md)

Returns the resource associated to `name`.

----

[PackedStringArray](class_packedstringarray.md) **get_resource_list**() |const| [🔗](class_resourcepreloader.md)

Returns the list of resources inside the preloader.

----

[bool](class_bool.md) **has_resource**(name\: [StringName](class_stringname.md)) |const| [🔗](class_resourcepreloader.md)

Returns `true` if the preloader contains a resource associated to `name`.

----

|void| **remove_resource**(name\: [StringName](class_stringname.md)) [🔗](class_resourcepreloader.md)

Removes the resource associated to `name` from the preloader.

----

|void| **rename_resource**(name\: [StringName](class_stringname.md), newname\: [StringName](class_stringname.md)) [🔗](class_resourcepreloader.md)

Renames a resource inside the preloader from `name` to `newname`.
