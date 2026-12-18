---
title: "EditorExportPlatformExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorexportplatformextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorexportplatformextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorexportplatformextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4979947f0f2bef2c5450b6f0a209c6c01bd703941252407fb665e959e42f6c8e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorExportPlatformExtension

**Inherits:** [EditorExportPlatform](class_editorexportplatform.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Base class for custom [EditorExportPlatform](class_editorexportplatform.md) implementations (plugins).

## Description

External [EditorExportPlatform](class_editorexportplatform.md) implementations should inherit from this class.

To use [EditorExportPlatform](class_editorexportplatform.md), register it using the [EditorPlugin.add_export_platform()](class_editorplugin.md) method first.

## Methods

| [bool](class_bool.md) | [_can_export](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md)) \|virtual\| \|const\| |
| --- | --- |
| \|void\| | [_cleanup](class_editorexportplatformextension.md)() \|virtual\| |
| [Error](class_@globalscope.md) | [_export_pack](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: \|bitfield\|\[[DebugFlags](class_editorexportplatform.md)\]) \|virtual\| |
| [Error](class_@globalscope.md) | [_export_pack_patch](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), patches\: [PackedStringArray](class_packedstringarray.md), flags\: \|bitfield\|\[[DebugFlags](class_editorexportplatform.md)\]) \|virtual\| |
| [Error](class_@globalscope.md) | [_export_project](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: \|bitfield\|\[[DebugFlags](class_editorexportplatform.md)\]) \|virtual\| \|required\| |
| [Error](class_@globalscope.md) | [_export_zip](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: \|bitfield\|\[[DebugFlags](class_editorexportplatform.md)\]) \|virtual\| |
| [Error](class_@globalscope.md) | [_export_zip_patch](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), patches\: [PackedStringArray](class_packedstringarray.md), flags\: \|bitfield\|\[[DebugFlags](class_editorexportplatform.md)\]) \|virtual\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_binary_extensions](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md)) \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_get_debug_protocol](class_editorexportplatformextension.md)() \|virtual\| \|const\| |
| [String](class_string.md) | [_get_device_architecture](class_editorexportplatformextension.md)(device\: [int](class_int.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_get_export_option_visibility](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), option\: [String](class_string.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_get_export_option_warning](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), option\: [StringName](class_stringname.md)) \|virtual\| \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_export_options](class_editorexportplatformextension.md)() \|virtual\| \|const\| |
| [Texture2D](class_texture2d.md) | [_get_logo](class_editorexportplatformextension.md)() \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_get_name](class_editorexportplatformextension.md)() \|virtual\| \|required\| \|const\| |
| [Texture2D](class_texture2d.md) | [_get_option_icon](class_editorexportplatformextension.md)(device\: [int](class_int.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_get_option_label](class_editorexportplatformextension.md)(device\: [int](class_int.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_get_option_tooltip](class_editorexportplatformextension.md)(device\: [int](class_int.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_get_options_count](class_editorexportplatformextension.md)() \|virtual\| \|const\| |
| [String](class_string.md) | [_get_options_tooltip](class_editorexportplatformextension.md)() \|virtual\| \|const\| |
| [String](class_string.md) | [_get_os_name](class_editorexportplatformextension.md)() \|virtual\| \|required\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_platform_features](class_editorexportplatformextension.md)() \|virtual\| \|required\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_preset_features](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md)) \|virtual\| \|required\| \|const\| |
| [Texture2D](class_texture2d.md) | [_get_run_icon](class_editorexportplatformextension.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_has_valid_export_configuration](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_has_valid_project_configuration](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_initialize](class_editorexportplatformextension.md)() \|virtual\| |
| [bool](class_bool.md) | [_is_executable](class_editorexportplatformextension.md)(path\: [String](class_string.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_poll_export](class_editorexportplatformextension.md)() \|virtual\| |
| [Error](class_@globalscope.md) | [_run](class_editorexportplatformextension.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), device\: [int](class_int.md), debug_flags\: \|bitfield\|\[[DebugFlags](class_editorexportplatform.md)\]) \|virtual\| |
| [bool](class_bool.md) | [_should_update_export_options](class_editorexportplatformextension.md)() \|virtual\| |
| [String](class_string.md) | [get_config_error](class_editorexportplatformextension.md)() \|const\| |
| [bool](class_bool.md) | [get_config_missing_templates](class_editorexportplatformextension.md)() \|const\| |
| \|void\| | [set_config_error](class_editorexportplatformextension.md)(error_text\: [String](class_string.md)) \|const\| |
| \|void\| | [set_config_missing_templates](class_editorexportplatformextension.md)(missing_templates\: [bool](class_bool.md)) \|const\| |

----

## Method Descriptions

[bool](class_bool.md) **_can_export**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editorexportplatformextension.md)

Returns `true` if the specified `preset` is valid and can be exported. Use [set_config_error()](class_editorexportplatformextension.md) and [set_config_missing_templates()](class_editorexportplatformextension.md) to set error details.

Usual implementations call [_has_valid_export_configuration()](class_editorexportplatformextension.md) and [_has_valid_project_configuration()](class_editorexportplatformextension.md) to determine if exporting is possible.

----

|void| **_cleanup**() |virtual| [🔗](class_editorexportplatformextension.md)

Called by the editor before platform is unregistered.

----

[Error](class_@globalscope.md) **_export_pack**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: |bitfield|\[[DebugFlags](class_editorexportplatform.md)\]) |virtual| [🔗](class_editorexportplatformextension.md)

Creates a PCK archive at `path` for the specified `preset`.

This method is called when "Export PCK/ZIP" button is pressed in the export dialog, with "Export as Patch" disabled, and PCK is selected as a file type.

----

[Error](class_@globalscope.md) **_export_pack_patch**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), patches\: [PackedStringArray](class_packedstringarray.md), flags\: |bitfield|\[[DebugFlags](class_editorexportplatform.md)\]) |virtual| [🔗](class_editorexportplatformextension.md)

Creates a patch PCK archive at `path` for the specified `preset`, containing only the files that have changed since the last patch.

This method is called when "Export PCK/ZIP" button is pressed in the export dialog, with "Export as Patch" enabled, and PCK is selected as a file type.

**Note:** The patches provided in `patches` have already been loaded when this method is called and are merely provided as context. When empty the patches defined in the export preset have been loaded instead.

----

[Error](class_@globalscope.md) **_export_project**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: |bitfield|\[[DebugFlags](class_editorexportplatform.md)\]) |virtual| |required| [🔗](class_editorexportplatformextension.md)

Creates a full project at `path` for the specified `preset`.

This method is called when "Export" button is pressed in the export dialog.

This method implementation can call [EditorExportPlatform.save_pack()](class_editorexportplatform.md) or [EditorExportPlatform.save_zip()](class_editorexportplatform.md) to use default PCK/ZIP export process, or calls [EditorExportPlatform.export_project_files()](class_editorexportplatform.md) and implement custom callback for processing each exported file.

----

[Error](class_@globalscope.md) **_export_zip**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: |bitfield|\[[DebugFlags](class_editorexportplatform.md)\]) |virtual| [🔗](class_editorexportplatformextension.md)

Create a ZIP archive at `path` for the specified `preset`.

This method is called when "Export PCK/ZIP" button is pressed in the export dialog, with "Export as Patch" disabled, and ZIP is selected as a file type.

----

[Error](class_@globalscope.md) **_export_zip_patch**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), patches\: [PackedStringArray](class_packedstringarray.md), flags\: |bitfield|\[[DebugFlags](class_editorexportplatform.md)\]) |virtual| [🔗](class_editorexportplatformextension.md)

Create a ZIP archive at `path` for the specified `preset`, containing only the files that have changed since the last patch.

This method is called when "Export PCK/ZIP" button is pressed in the export dialog, with "Export as Patch" enabled, and ZIP is selected as a file type.

**Note:** The patches provided in `patches` have already been loaded when this method is called and are merely provided as context. When empty the patches defined in the export preset have been loaded instead.

----

[PackedStringArray](class_packedstringarray.md) **_get_binary_extensions**(preset\: [EditorExportPreset](class_editorexportpreset.md)) |virtual| |required| |const| [🔗](class_editorexportplatformextension.md)

Returns array of supported binary extensions for the full project export.

----

[String](class_string.md) **_get_debug_protocol**() |virtual| |const| [🔗](class_editorexportplatformextension.md)

Returns protocol used for remote debugging. Default implementation return `tcp://`.

----

[String](class_string.md) **_get_device_architecture**(device\: [int](class_int.md)) |virtual| |const| [🔗](class_editorexportplatformextension.md)

Returns device architecture for remote deploy.

----

[bool](class_bool.md) **_get_export_option_visibility**(preset\: [EditorExportPreset](class_editorexportpreset.md), option\: [String](class_string.md)) |virtual| |const| [🔗](class_editorexportplatformextension.md)

Validates `option` and returns visibility for the specified `preset`. Default implementation return `true` for all options.

----

[String](class_string.md) **_get_export_option_warning**(preset\: [EditorExportPreset](class_editorexportpreset.md), option\: [StringName](class_stringname.md)) |virtual| |const| [🔗](class_editorexportplatformextension.md)

Validates `option` and returns warning message for the specified `preset`. Default implementation return empty string for all options.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_export_options**() |virtual| |const| [🔗](class_editorexportplatformextension.md)

Returns a property list, as an [Array](class_array.md) of dictionaries. Each [Dictionary](class_dictionary.md) must at least contain the `name: StringName` and `type: Variant.Type` entries.

Additionally, the following keys are supported:

- `hint: PropertyHint`

- `hint_string: String`

- `usage: PropertyUsageFlags`

- `class_name: StringName`

- `default_value: Variant`, default value of the property.

- `update_visibility: bool`, if set to `true`, [_get_export_option_visibility()](class_editorexportplatformextension.md) is called for each property when this property is changed.

- `required: bool`, if set to `true`, this property warnings are critical, and should be resolved to make export possible. This value is a hint for the [_has_valid_export_configuration()](class_editorexportplatformextension.md) implementation, and not used by the engine directly.

See also [Object._get_property_list()](class_object.md).

----

[Texture2D](class_texture2d.md) **_get_logo**() |virtual| |required| |const| [🔗](class_editorexportplatformextension.md)

Returns the platform logo displayed in the export dialog. The logo should be 32×32 pixels, adjusted for the current editor scale (see [EditorInterface.get_editor_scale()](class_editorinterface.md)).

----

[String](class_string.md) **_get_name**() |virtual| |required| |const| [🔗](class_editorexportplatformextension.md)

Returns export platform name.

----

[Texture2D](class_texture2d.md) **_get_option_icon**(device\: [int](class_int.md)) |virtual| |const| [🔗](class_editorexportplatformextension.md)

Returns the item icon for the specified `device` in the remote deploy menu. The icon should be 16×16 pixels, adjusted for the current editor scale (see [EditorInterface.get_editor_scale()](class_editorinterface.md)).

----

[String](class_string.md) **_get_option_label**(device\: [int](class_int.md)) |virtual| |const| [🔗](class_editorexportplatformextension.md)

Returns remote deploy menu item label for the specified `device`.

----

[String](class_string.md) **_get_option_tooltip**(device\: [int](class_int.md)) |virtual| |const| [🔗](class_editorexportplatformextension.md)

Returns remote deploy menu item tooltip for the specified `device`.

----

[int](class_int.md) **_get_options_count**() |virtual| |const| [🔗](class_editorexportplatformextension.md)

Returns the number of devices (or other options) available in the remote deploy menu.

----

[String](class_string.md) **_get_options_tooltip**() |virtual| |const| [🔗](class_editorexportplatformextension.md)

Returns tooltip of the remote deploy menu button.

----

[String](class_string.md) **_get_os_name**() |virtual| |required| |const| [🔗](class_editorexportplatformextension.md)

Returns target OS name.

----

[PackedStringArray](class_packedstringarray.md) **_get_platform_features**() |virtual| |required| |const| [🔗](class_editorexportplatformextension.md)

Returns array of platform specific features.

----

[PackedStringArray](class_packedstringarray.md) **_get_preset_features**(preset\: [EditorExportPreset](class_editorexportpreset.md)) |virtual| |required| |const| [🔗](class_editorexportplatformextension.md)

Returns array of platform specific features for the specified `preset`.

----

[Texture2D](class_texture2d.md) **_get_run_icon**() |virtual| |const| [🔗](class_editorexportplatformextension.md)

Returns the icon of the remote deploy menu button. The icon should be 16×16 pixels, adjusted for the current editor scale (see [EditorInterface.get_editor_scale()](class_editorinterface.md)).

----

[bool](class_bool.md) **_has_valid_export_configuration**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md)) |virtual| |required| |const| [🔗](class_editorexportplatformextension.md)

Returns `true` if export configuration is valid.

----

[bool](class_bool.md) **_has_valid_project_configuration**(preset\: [EditorExportPreset](class_editorexportpreset.md)) |virtual| |required| |const| [🔗](class_editorexportplatformextension.md)

Returns `true` if project configuration is valid.

----

|void| **_initialize**() |virtual| [🔗](class_editorexportplatformextension.md)

Initializes the plugin. Called by the editor when platform is registered.

----

[bool](class_bool.md) **_is_executable**(path\: [String](class_string.md)) |virtual| |const| [🔗](class_editorexportplatformextension.md)

Returns `true` if specified file is a valid executable (native executable or script) for the target platform.

----

[bool](class_bool.md) **_poll_export**() |virtual| [🔗](class_editorexportplatformextension.md)

Returns `true` if remote deploy options are changed and editor interface should be updated.

----

[Error](class_@globalscope.md) **_run**(preset\: [EditorExportPreset](class_editorexportpreset.md), device\: [int](class_int.md), debug_flags\: |bitfield|\[[DebugFlags](class_editorexportplatform.md)\]) |virtual| [🔗](class_editorexportplatformextension.md)

This method is called when `device` remote deploy menu option is selected.

Implementation should export project to a temporary location, upload and run it on the specific `device`, or perform another action associated with the menu item.

----

[bool](class_bool.md) **_should_update_export_options**() |virtual| [🔗](class_editorexportplatformextension.md)

Returns `true` if export options list is changed and presets should be updated.

----

[String](class_string.md) **get_config_error**() |const| [🔗](class_editorexportplatformextension.md)

Returns current configuration error message text. This method should be called only from the [_can_export()](class_editorexportplatformextension.md), [_has_valid_export_configuration()](class_editorexportplatformextension.md), or [_has_valid_project_configuration()](class_editorexportplatformextension.md) implementations.

----

[bool](class_bool.md) **get_config_missing_templates**() |const| [🔗](class_editorexportplatformextension.md)

Returns `true` is export templates are missing from the current configuration. This method should be called only from the [_can_export()](class_editorexportplatformextension.md), [_has_valid_export_configuration()](class_editorexportplatformextension.md), or [_has_valid_project_configuration()](class_editorexportplatformextension.md) implementations.

----

|void| **set_config_error**(error_text\: [String](class_string.md)) |const| [🔗](class_editorexportplatformextension.md)

Sets current configuration error message text. This method should be called only from the [_can_export()](class_editorexportplatformextension.md), [_has_valid_export_configuration()](class_editorexportplatformextension.md), or [_has_valid_project_configuration()](class_editorexportplatformextension.md) implementations.

----

|void| **set_config_missing_templates**(missing_templates\: [bool](class_bool.md)) |const| [🔗](class_editorexportplatformextension.md)

Set to `true` is export templates are missing from the current configuration. This method should be called only from the [_can_export()](class_editorexportplatformextension.md), [_has_valid_export_configuration()](class_editorexportplatformextension.md), or [_has_valid_project_configuration()](class_editorexportplatformextension.md) implementations.
