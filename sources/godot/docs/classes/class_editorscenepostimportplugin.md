---
title: "EditorScenePostImportPlugin"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorscenepostimportplugin.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorscenepostimportplugin.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorscenepostimportplugin.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4acd49899958dde44cf214e9da6dafe35a5a8229a5a1bcd4cc3135d7d41a1562
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorScenePostImportPlugin

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Plugin to control and modifying the process of importing a scene.

## Description

This plugin type exists to modify the process of importing scenes, allowing to change the content as well as add importer options at every stage of the process.

## Methods

| \|void\| | [_get_import_options](class_editorscenepostimportplugin.md)(path\: [String](class_string.md)) \|virtual\| |
| --- | --- |
| \|void\| | [_get_internal_import_options](class_editorscenepostimportplugin.md)(category\: [int](class_int.md)) \|virtual\| |
| [Variant](class_variant.md) | [_get_internal_option_update_view_required](class_editorscenepostimportplugin.md)(category\: [int](class_int.md), option\: [String](class_string.md)) \|virtual\| \|const\| |
| [Variant](class_variant.md) | [_get_internal_option_visibility](class_editorscenepostimportplugin.md)(category\: [int](class_int.md), for_animation\: [bool](class_bool.md), option\: [String](class_string.md)) \|virtual\| \|const\| |
| [Variant](class_variant.md) | [_get_option_visibility](class_editorscenepostimportplugin.md)(path\: [String](class_string.md), for_animation\: [bool](class_bool.md), option\: [String](class_string.md)) \|virtual\| \|const\| |
| \|void\| | [_internal_process](class_editorscenepostimportplugin.md)(category\: [int](class_int.md), base_node\: [Node](class_node.md), node\: [Node](class_node.md), resource\: [Resource](class_resource.md)) \|virtual\| |
| \|void\| | [_post_process](class_editorscenepostimportplugin.md)(scene\: [Node](class_node.md)) \|virtual\| |
| \|void\| | [_pre_process](class_editorscenepostimportplugin.md)(scene\: [Node](class_node.md)) \|virtual\| |
| \|void\| | [add_import_option](class_editorscenepostimportplugin.md)(name\: [String](class_string.md), value\: [Variant](class_variant.md)) |
| \|void\| | [add_import_option_advanced](class_editorscenepostimportplugin.md)(type\: [Variant.Type](class_@globalscope.md), name\: [String](class_string.md), default_value\: [Variant](class_variant.md), hint\: [PropertyHint](class_@globalscope.md) = 0, hint_string\: [String](class_string.md) = "", usage_flags\: [int](class_int.md) = 6) |
| [Variant](class_variant.md) | [get_option_value](class_editorscenepostimportplugin.md)(name\: [StringName](class_stringname.md)) \|const\| |

----

## Enumerations

enum **InternalImportCategory**: [🔗](class_editorscenepostimportplugin.md)

[InternalImportCategory](class_editorscenepostimportplugin.md) **INTERNAL_IMPORT_CATEGORY_NODE** = `0`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[InternalImportCategory](class_editorscenepostimportplugin.md) **INTERNAL_IMPORT_CATEGORY_MESH_3D_NODE** = `1`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[InternalImportCategory](class_editorscenepostimportplugin.md) **INTERNAL_IMPORT_CATEGORY_MESH** = `2`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[InternalImportCategory](class_editorscenepostimportplugin.md) **INTERNAL_IMPORT_CATEGORY_MATERIAL** = `3`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[InternalImportCategory](class_editorscenepostimportplugin.md) **INTERNAL_IMPORT_CATEGORY_ANIMATION** = `4`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[InternalImportCategory](class_editorscenepostimportplugin.md) **INTERNAL_IMPORT_CATEGORY_ANIMATION_NODE** = `5`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[InternalImportCategory](class_editorscenepostimportplugin.md) **INTERNAL_IMPORT_CATEGORY_SKELETON_3D_NODE** = `6`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[InternalImportCategory](class_editorscenepostimportplugin.md) **INTERNAL_IMPORT_CATEGORY_MAX** = `7`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

## Method Descriptions

|void| **_get_import_options**(path\: [String](class_string.md)) |virtual| [🔗](class_editorscenepostimportplugin.md)

Override to add general import options. These will appear in the main import dock on the editor. Add options via [add_import_option()](class_editorscenepostimportplugin.md) and [add_import_option_advanced()](class_editorscenepostimportplugin.md).

----

|void| **_get_internal_import_options**(category\: [int](class_int.md)) |virtual| [🔗](class_editorscenepostimportplugin.md)

Override to add internal import options. These will appear in the 3D scene import dialog. Add options via [add_import_option()](class_editorscenepostimportplugin.md) and [add_import_option_advanced()](class_editorscenepostimportplugin.md).

----

[Variant](class_variant.md) **_get_internal_option_update_view_required**(category\: [int](class_int.md), option\: [String](class_string.md)) |virtual| |const| [🔗](class_editorscenepostimportplugin.md)

Should return `true` if the 3D view of the import dialog needs to update when changing the given option.

----

[Variant](class_variant.md) **_get_internal_option_visibility**(category\: [int](class_int.md), for_animation\: [bool](class_bool.md), option\: [String](class_string.md)) |virtual| |const| [🔗](class_editorscenepostimportplugin.md)

Should return `true` to show the given option, `false` to hide the given option, or `null` to ignore.

----

[Variant](class_variant.md) **_get_option_visibility**(path\: [String](class_string.md), for_animation\: [bool](class_bool.md), option\: [String](class_string.md)) |virtual| |const| [🔗](class_editorscenepostimportplugin.md)

Should return `true` to show the given option, `false` to hide the given option, or `null` to ignore.

----

|void| **_internal_process**(category\: [int](class_int.md), base_node\: [Node](class_node.md), node\: [Node](class_node.md), resource\: [Resource](class_resource.md)) |virtual| [🔗](class_editorscenepostimportplugin.md)

Process a specific node or resource for a given category.

----

|void| **_post_process**(scene\: [Node](class_node.md)) |virtual| [🔗](class_editorscenepostimportplugin.md)

Post-process the scene. This function is called after the final scene has been configured.

----

|void| **_pre_process**(scene\: [Node](class_node.md)) |virtual| [🔗](class_editorscenepostimportplugin.md)

Pre-process the scene. This function is called right after the scene format loader loaded the scene and no changes have been made.

Pre-process may be used to adjust internal import options in the `"nodes"`, `"meshes"`, `"animations"` or `"materials"` keys inside `get_option_value("_subresources")`.

----

|void| **add_import_option**(name\: [String](class_string.md), value\: [Variant](class_variant.md)) [🔗](class_editorscenepostimportplugin.md)

Add a specific import option (name and default value only). This function can only be called from [_get_import_options()](class_editorscenepostimportplugin.md) and [_get_internal_import_options()](class_editorscenepostimportplugin.md).

----

|void| **add_import_option_advanced**(type\: [Variant.Type](class_@globalscope.md), name\: [String](class_string.md), default_value\: [Variant](class_variant.md), hint\: [PropertyHint](class_@globalscope.md) = 0, hint_string\: [String](class_string.md) = "", usage_flags\: [int](class_int.md) = 6) [🔗](class_editorscenepostimportplugin.md)

Add a specific import option. This function can only be called from [_get_import_options()](class_editorscenepostimportplugin.md) and [_get_internal_import_options()](class_editorscenepostimportplugin.md).

----

[Variant](class_variant.md) **get_option_value**(name\: [StringName](class_stringname.md)) |const| [🔗](class_editorscenepostimportplugin.md)

Query the value of an option. This function can only be called from those querying visibility, or processing.
