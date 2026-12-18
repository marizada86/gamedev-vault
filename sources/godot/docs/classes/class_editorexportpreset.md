---
title: "EditorExportPreset"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorexportpreset.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorexportpreset.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorexportpreset.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b3429ed8bdf0816394c75d7deef0348e2813c4b43118e3fae5436ae0f4b6499c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorExportPreset

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Export preset configuration.

## Description

Represents the configuration of an export preset, as created by the editor's export dialog. An **EditorExportPreset** instance is intended to be used a read-only configuration passed to the [EditorExportPlatform](class_editorexportplatform.md) methods when exporting the project.

## Methods

| [bool](class_bool.md) | [are_advanced_options_enabled](class_editorexportpreset.md)() \|const\| |
| --- | --- |
| [String](class_string.md) | [get_custom_features](class_editorexportpreset.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [get_customized_files](class_editorexportpreset.md)() \|const\| |
| [int](class_int.md) | [get_customized_files_count](class_editorexportpreset.md)() \|const\| |
| [bool](class_bool.md) | [get_encrypt_directory](class_editorexportpreset.md)() \|const\| |
| [bool](class_bool.md) | [get_encrypt_pck](class_editorexportpreset.md)() \|const\| |
| [String](class_string.md) | [get_encryption_ex_filter](class_editorexportpreset.md)() \|const\| |
| [String](class_string.md) | [get_encryption_in_filter](class_editorexportpreset.md)() \|const\| |
| [String](class_string.md) | [get_encryption_key](class_editorexportpreset.md)() \|const\| |
| [String](class_string.md) | [get_exclude_filter](class_editorexportpreset.md)() \|const\| |
| [ExportFilter](class_editorexportpreset.md) | [get_export_filter](class_editorexportpreset.md)() \|const\| |
| [String](class_string.md) | [get_export_path](class_editorexportpreset.md)() \|const\| |
| [FileExportMode](class_editorexportpreset.md) | [get_file_export_mode](class_editorexportpreset.md)(path\: [String](class_string.md), default\: [FileExportMode](class_editorexportpreset.md) = 0) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_files_to_export](class_editorexportpreset.md)() \|const\| |
| [String](class_string.md) | [get_include_filter](class_editorexportpreset.md)() \|const\| |
| [Variant](class_variant.md) | [get_or_env](class_editorexportpreset.md)(name\: [StringName](class_stringname.md), env_var\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_patches](class_editorexportpreset.md)() \|const\| |
| [String](class_string.md) | [get_preset_name](class_editorexportpreset.md)() \|const\| |
| [Variant](class_variant.md) | [get_project_setting](class_editorexportpreset.md)(name\: [StringName](class_stringname.md)) |
| [ScriptExportMode](class_editorexportpreset.md) | [get_script_export_mode](class_editorexportpreset.md)() \|const\| |
| [String](class_string.md) | [get_version](class_editorexportpreset.md)(name\: [StringName](class_stringname.md), windows_version\: [bool](class_bool.md)) \|const\| |
| [bool](class_bool.md) | [has](class_editorexportpreset.md)(property\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_export_file](class_editorexportpreset.md)(path\: [String](class_string.md)) |
| [bool](class_bool.md) | [is_dedicated_server](class_editorexportpreset.md)() \|const\| |
| [bool](class_bool.md) | [is_runnable](class_editorexportpreset.md)() \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [resolve_encryption_key](class_editorexportpreset.md)() |

----

## Enumerations

enum **ExportFilter**: [🔗](class_editorexportpreset.md)

[ExportFilter](class_editorexportpreset.md) **EXPORT_ALL_RESOURCES** = `0`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[ExportFilter](class_editorexportpreset.md) **EXPORT_SELECTED_SCENES** = `1`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[ExportFilter](class_editorexportpreset.md) **EXPORT_SELECTED_RESOURCES** = `2`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[ExportFilter](class_editorexportpreset.md) **EXCLUDE_SELECTED_RESOURCES** = `3`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[ExportFilter](class_editorexportpreset.md) **EXPORT_CUSTOMIZED** = `4`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

enum **FileExportMode**: [🔗](class_editorexportpreset.md)

[FileExportMode](class_editorexportpreset.md) **MODE_FILE_NOT_CUSTOMIZED** = `0`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[FileExportMode](class_editorexportpreset.md) **MODE_FILE_STRIP** = `1`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[FileExportMode](class_editorexportpreset.md) **MODE_FILE_KEEP** = `2`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[FileExportMode](class_editorexportpreset.md) **MODE_FILE_REMOVE** = `3`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

enum **ScriptExportMode**: [🔗](class_editorexportpreset.md)

[ScriptExportMode](class_editorexportpreset.md) **MODE_SCRIPT_TEXT** = `0`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[ScriptExportMode](class_editorexportpreset.md) **MODE_SCRIPT_BINARY_TOKENS** = `1`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[ScriptExportMode](class_editorexportpreset.md) **MODE_SCRIPT_BINARY_TOKENS_COMPRESSED** = `2`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

## Method Descriptions

[bool](class_bool.md) **are_advanced_options_enabled**() |const| [🔗](class_editorexportpreset.md)

Returns `true` if the "Advanced" toggle is enabled in the export dialog.

----

[String](class_string.md) **get_custom_features**() |const| [🔗](class_editorexportpreset.md)

Returns a comma-separated list of custom features added to this preset, as a string. See [Feature tags](../tutorials/export/feature_tags.md) in the documentation for more information.

----

[Dictionary](class_dictionary.md) **get_customized_files**() |const| [🔗](class_editorexportpreset.md)

Returns a dictionary of files selected in the "Resources" tab of the export dialog. The dictionary's keys are file paths, and its values are the corresponding export modes: `"strip"`, `"keep"`, or `"remove"`. See also [get_file_export_mode()](class_editorexportpreset.md).

----

[int](class_int.md) **get_customized_files_count**() |const| [🔗](class_editorexportpreset.md)

Returns the number of files selected in the "Resources" tab of the export dialog.

----

[bool](class_bool.md) **get_encrypt_directory**() |const| [🔗](class_editorexportpreset.md)

Returns `true` if PCK directory encryption is enabled in the export dialog.

----

[bool](class_bool.md) **get_encrypt_pck**() |const| [🔗](class_editorexportpreset.md)

Returns `true` if PCK encryption is enabled in the export dialog.

----

[String](class_string.md) **get_encryption_ex_filter**() |const| [🔗](class_editorexportpreset.md)

Returns file filters to exclude during PCK encryption.

----

[String](class_string.md) **get_encryption_in_filter**() |const| [🔗](class_editorexportpreset.md)

Returns file filters to include during PCK encryption.

----

[String](class_string.md) **get_encryption_key**() |const| [🔗](class_editorexportpreset.md)

Returns PCK encryption key. This will only return the value set in the export preset and not the value of the `GODOT_SCRIPT_ENCRYPTION_KEY` environment variable. See also [resolve_encryption_key()](class_editorexportpreset.md).

----

[String](class_string.md) **get_exclude_filter**() |const| [🔗](class_editorexportpreset.md)

Returns file filters to exclude during export.

----

[ExportFilter](class_editorexportpreset.md) **get_export_filter**() |const| [🔗](class_editorexportpreset.md)

Returns export file filter mode selected in the "Resources" tab of the export dialog.

----

[String](class_string.md) **get_export_path**() |const| [🔗](class_editorexportpreset.md)

Returns export target path.

----

[FileExportMode](class_editorexportpreset.md) **get_file_export_mode**(path\: [String](class_string.md), default\: [FileExportMode](class_editorexportpreset.md) = 0) |const| [🔗](class_editorexportpreset.md)

Returns file export mode for the specified file.

----

[PackedStringArray](class_packedstringarray.md) **get_files_to_export**() |const| [🔗](class_editorexportpreset.md)

Returns array of files to export.

----

[String](class_string.md) **get_include_filter**() |const| [🔗](class_editorexportpreset.md)

Returns file filters to include during export.

----

[Variant](class_variant.md) **get_or_env**(name\: [StringName](class_stringname.md), env_var\: [String](class_string.md)) |const| [🔗](class_editorexportpreset.md)

Returns export option value or value of environment variable if it is set.

----

[PackedStringArray](class_packedstringarray.md) **get_patches**() |const| [🔗](class_editorexportpreset.md)

Returns the list of packs on which to base a patch export on.

----

[String](class_string.md) **get_preset_name**() |const| [🔗](class_editorexportpreset.md)

Returns this export preset's name.

----

[Variant](class_variant.md) **get_project_setting**(name\: [StringName](class_stringname.md)) [🔗](class_editorexportpreset.md)

Returns the value of the setting identified by `name` using export preset feature tag overrides instead of current OS features.

----

[ScriptExportMode](class_editorexportpreset.md) **get_script_export_mode**() |const| [🔗](class_editorexportpreset.md)

Returns the export mode used by GDScript files. `0` for "Text", `1` for "Binary tokens", and `2` for "Compressed binary tokens (smaller files)".

----

[String](class_string.md) **get_version**(name\: [StringName](class_stringname.md), windows_version\: [bool](class_bool.md)) |const| [🔗](class_editorexportpreset.md)

Returns the preset's version number, or fall back to the [ProjectSettings.application/config/version](class_projectsettings.md) project setting if set to an empty string.

If `windows_version` is `true`, formats the returned version number to be compatible with Windows executable metadata.

----

[bool](class_bool.md) **has**(property\: [StringName](class_stringname.md)) |const| [🔗](class_editorexportpreset.md)

Returns `true` if the preset has the property named `property`.

----

[bool](class_bool.md) **has_export_file**(path\: [String](class_string.md)) [🔗](class_editorexportpreset.md)

Returns `true` if the file at the specified `path` will be exported.

----

[bool](class_bool.md) **is_dedicated_server**() |const| [🔗](class_editorexportpreset.md)

Returns `true` if the dedicated server export mode is selected in the export dialog.

----

[bool](class_bool.md) **is_runnable**() |const| [🔗](class_editorexportpreset.md)

Returns `true` if the "Runnable" toggle is enabled in the export dialog.

----

[PackedByteArray](class_packedbytearray.md) **resolve_encryption_key**() [🔗](class_editorexportpreset.md)

Returns PCK encryption key as a [PackedByteArray](class_packedbytearray.md). If the `GODOT_SCRIPT_ENCRYPTION_KEY` environment variable is set, this will return that key instead of the key set in the export preset. See also [get_encryption_key()](class_editorexportpreset.md).
