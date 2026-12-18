---
title: "EditorExportPlatform"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorexportplatform.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorexportplatform.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorexportplatform.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 87cd8943a2087bbfc66e54e7a012015729ab5d850d1256957ee6d7c8fadeaa08
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorExportPlatform

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [EditorExportPlatformAndroid](class_editorexportplatformandroid.md), [EditorExportPlatformAppleEmbedded](class_editorexportplatformappleembedded.md), [EditorExportPlatformExtension](class_editorexportplatformextension.md), [EditorExportPlatformMacOS](class_editorexportplatformmacos.md), [EditorExportPlatformPC](class_editorexportplatformpc.md), [EditorExportPlatformWeb](class_editorexportplatformweb.md)

Identifies a supported export platform, and internally provides the functionality of exporting to that platform.

## Description

Base resource that provides the functionality of exporting a release build of a project to a platform, from the editor. Stores platform-specific metadata such as the name and supported features of the platform, and performs the exporting of projects, PCK files, and ZIP files. Uses an export template for the platform provided at the time of project exporting.

Used in scripting by [EditorExportPlugin](class_editorexportplugin.md) to configure platform-specific customization of scenes and resources. See [EditorExportPlugin._begin_customize_scenes()](class_editorexportplugin.md) and [EditorExportPlugin._begin_customize_resources()](class_editorexportplugin.md) for more details.

## Methods

| \|void\| | [add_message](class_editorexportplatform.md)(type\: [ExportMessageType](class_editorexportplatform.md), category\: [String](class_string.md), message\: [String](class_string.md)) |
| --- | --- |
| \|void\| | [clear_messages](class_editorexportplatform.md)() |
| [EditorExportPreset](class_editorexportpreset.md) | [create_preset](class_editorexportplatform.md)() |
| [Error](class_@globalscope.md) | [export_pack](class_editorexportplatform.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: \|bitfield\|\[[DebugFlags](class_editorexportplatform.md)\] = 0) |
| [Error](class_@globalscope.md) | [export_pack_patch](class_editorexportplatform.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), patches\: [PackedStringArray](class_packedstringarray.md) = PackedStringArray(), flags\: \|bitfield\|\[[DebugFlags](class_editorexportplatform.md)\] = 0) |
| [Error](class_@globalscope.md) | [export_project](class_editorexportplatform.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: \|bitfield\|\[[DebugFlags](class_editorexportplatform.md)\] = 0, notify\: [bool](class_bool.md) = true) |
| [Error](class_@globalscope.md) | [export_project_files](class_editorexportplatform.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), save_cb\: [Callable](class_callable.md), shared_cb\: [Callable](class_callable.md) = Callable()) |
| [Error](class_@globalscope.md) | [export_zip](class_editorexportplatform.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: \|bitfield\|\[[DebugFlags](class_editorexportplatform.md)\] = 0) |
| [Error](class_@globalscope.md) | [export_zip_patch](class_editorexportplatform.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), patches\: [PackedStringArray](class_packedstringarray.md) = PackedStringArray(), flags\: \|bitfield\|\[[DebugFlags](class_editorexportplatform.md)\] = 0) |
| [Dictionary](class_dictionary.md) | [find_export_template](class_editorexportplatform.md)(template_file_name\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [gen_export_flags](class_editorexportplatform.md)(flags\: \|bitfield\|\[[DebugFlags](class_editorexportplatform.md)\]) |
| [Array](class_array.md) | [get_current_presets](class_editorexportplatform.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_forced_export_files](class_editorexportplatform.md)(preset\: [EditorExportPreset](class_editorexportpreset.md) = null) \|static\| |
| [Dictionary](class_dictionary.md) | [get_internal_export_files](class_editorexportplatform.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md)) |
| [String](class_string.md) | [get_message_category](class_editorexportplatform.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_message_count](class_editorexportplatform.md)() \|const\| |
| [String](class_string.md) | [get_message_text](class_editorexportplatform.md)(index\: [int](class_int.md)) \|const\| |
| [ExportMessageType](class_editorexportplatform.md) | [get_message_type](class_editorexportplatform.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_os_name](class_editorexportplatform.md)() \|const\| |
| [ExportMessageType](class_editorexportplatform.md) | [get_worst_message_type](class_editorexportplatform.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [save_pack](class_editorexportplatform.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), embed\: [bool](class_bool.md) = false) |
| [Dictionary](class_dictionary.md) | [save_pack_patch](class_editorexportplatform.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md)) |
| [Dictionary](class_dictionary.md) | [save_zip](class_editorexportplatform.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md)) |
| [Dictionary](class_dictionary.md) | [save_zip_patch](class_editorexportplatform.md)(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [ssh_push_to_remote](class_editorexportplatform.md)(host\: [String](class_string.md), port\: [String](class_string.md), scp_args\: [PackedStringArray](class_packedstringarray.md), src_file\: [String](class_string.md), dst_file\: [String](class_string.md)) \|const\| |
| [Error](class_@globalscope.md) | [ssh_run_on_remote](class_editorexportplatform.md)(host\: [String](class_string.md), port\: [String](class_string.md), ssh_arg\: [PackedStringArray](class_packedstringarray.md), cmd_args\: [String](class_string.md), output\: [Array](class_array.md) = [], port_fwd\: [int](class_int.md) = -1) \|const\| |
| [int](class_int.md) | [ssh_run_on_remote_no_wait](class_editorexportplatform.md)(host\: [String](class_string.md), port\: [String](class_string.md), ssh_args\: [PackedStringArray](class_packedstringarray.md), cmd_args\: [String](class_string.md), port_fwd\: [int](class_int.md) = -1) \|const\| |

----

## Enumerations

enum **ExportMessageType**: [🔗](class_editorexportplatform.md)

[ExportMessageType](class_editorexportplatform.md) **EXPORT_MESSAGE_NONE** = `0`

Invalid message type used as the default value when no type is specified.

[ExportMessageType](class_editorexportplatform.md) **EXPORT_MESSAGE_INFO** = `1`

Message type for informational messages that have no effect on the export.

[ExportMessageType](class_editorexportplatform.md) **EXPORT_MESSAGE_WARNING** = `2`

Message type for warning messages that should be addressed but still allow to complete the export.

[ExportMessageType](class_editorexportplatform.md) **EXPORT_MESSAGE_ERROR** = `3`

Message type for error messages that must be addressed and fail the export.

----

flags **DebugFlags**: [🔗](class_editorexportplatform.md)

[DebugFlags](class_editorexportplatform.md) **DEBUG_FLAG_DUMB_CLIENT** = `1`

Flag is set if the remotely debugged project is expected to use the remote file system. If set, [gen_export_flags()](class_editorexportplatform.md) will append `--remote-fs` and `--remote-fs-password` (if [EditorSettings.filesystem/file_server/password](class_editorsettings.md) is defined) command line arguments to the returned list.

[DebugFlags](class_editorexportplatform.md) **DEBUG_FLAG_REMOTE_DEBUG** = `2`

Flag is set if remote debug is enabled. If set, [gen_export_flags()](class_editorexportplatform.md) will append `--remote-debug` and `--breakpoints` (if breakpoints are selected in the script editor or added by the plugin) command line arguments to the returned list.

[DebugFlags](class_editorexportplatform.md) **DEBUG_FLAG_REMOTE_DEBUG_LOCALHOST** = `4`

Flag is set if remotely debugged project is running on the localhost. If set, [gen_export_flags()](class_editorexportplatform.md) will use `localhost` instead of [EditorSettings.network/debug/remote_host](class_editorsettings.md) as remote debugger host.

[DebugFlags](class_editorexportplatform.md) **DEBUG_FLAG_VIEW_COLLISIONS** = `8`

Flag is set if the "Visible Collision Shapes" remote debug option is enabled. If set, [gen_export_flags()](class_editorexportplatform.md) will append the `--debug-collisions` command line argument to the returned list.

[DebugFlags](class_editorexportplatform.md) **DEBUG_FLAG_VIEW_NAVIGATION** = `16`

Flag is set if the "Visible Navigation" remote debug option is enabled. If set, [gen_export_flags()](class_editorexportplatform.md) will append the `--debug-navigation` command line argument to the returned list.

----

## Method Descriptions

|void| **add_message**(type\: [ExportMessageType](class_editorexportplatform.md), category\: [String](class_string.md), message\: [String](class_string.md)) [🔗](class_editorexportplatform.md)

Adds a message to the export log that will be displayed when exporting ends.

----

|void| **clear_messages**() [🔗](class_editorexportplatform.md)

Clears the export log.

----

[EditorExportPreset](class_editorexportpreset.md) **create_preset**() [🔗](class_editorexportplatform.md)

Create a new preset for this platform.

----

[Error](class_@globalscope.md) **export_pack**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: |bitfield|\[[DebugFlags](class_editorexportplatform.md)\] = 0) [🔗](class_editorexportplatform.md)

Creates a PCK archive at `path` for the specified `preset`.

----

[Error](class_@globalscope.md) **export_pack_patch**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), patches\: [PackedStringArray](class_packedstringarray.md) = PackedStringArray(), flags\: |bitfield|\[[DebugFlags](class_editorexportplatform.md)\] = 0) [🔗](class_editorexportplatform.md)

Creates a patch PCK archive at `path` for the specified `preset`, containing only the files that have changed since the last patch.

**Note:** `patches` is an optional override of the set of patches defined in the export preset. When empty the patches defined in the export preset will be used instead.

----

[Error](class_@globalscope.md) **export_project**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: |bitfield|\[[DebugFlags](class_editorexportplatform.md)\] = 0, notify\: [bool](class_bool.md) = true) [🔗](class_editorexportplatform.md)

Creates a full project at `path` for the specified `preset`. If `notify` is `true`, plugins using [EditorExportPlugin._export_begin()](class_editorexportplugin.md) will be called during the process.

----

[Error](class_@globalscope.md) **export_project_files**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), save_cb\: [Callable](class_callable.md), shared_cb\: [Callable](class_callable.md) = Callable()) [🔗](class_editorexportplatform.md)

Exports project files for the specified preset. This method can be used to implement custom export format, other than PCK and ZIP. One of the callbacks is called for each exported file.

`save_cb` is called for all exported files and have the following arguments: `info: Dictionary`, `file_data: PackedByteArray`. The `info` dictionary contains the following values: `path: String`, `source_path: String`, `file_index: int`, `file_count: int`.

`shared_cb` is called for exported native shared/static libraries and have the following arguments: `file_path: String`, `tags: PackedStringArray`, `target_folder: String`.

**Note:** `file_index` and `file_count` are intended for progress tracking only and aren't necessarily unique and precise.

**Note:** The signature of `save_cb` changed in Godot 4.8. There is compatibility code to automatically handle the [previous signature](https://docs.godotengine.org/en/4.7/classes/class_editorexportplatform.html#class-editorexportplatform-method-export-project-files) if the passed callable has 7 arguments.

----

[Error](class_@globalscope.md) **export_zip**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: |bitfield|\[[DebugFlags](class_editorexportplatform.md)\] = 0) [🔗](class_editorexportplatform.md)

Create a ZIP archive at `path` for the specified `preset`.

----

[Error](class_@globalscope.md) **export_zip_patch**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), patches\: [PackedStringArray](class_packedstringarray.md) = PackedStringArray(), flags\: |bitfield|\[[DebugFlags](class_editorexportplatform.md)\] = 0) [🔗](class_editorexportplatform.md)

Create a patch ZIP archive at `path` for the specified `preset`, containing only the files that have changed since the last patch.

**Note:** `patches` is an optional override of the set of patches defined in the export preset. When empty the patches defined in the export preset will be used instead.

----

[Dictionary](class_dictionary.md) **find_export_template**(template_file_name\: [String](class_string.md)) |const| [🔗](class_editorexportplatform.md)

Locates export template for the platform, and returns [Dictionary](class_dictionary.md) with the following keys: `path: String` and `error: String`. This method is provided for convenience and custom export platforms aren't required to use it or keep export templates stored in the same way official templates are.

----

[PackedStringArray](class_packedstringarray.md) **gen_export_flags**(flags\: |bitfield|\[[DebugFlags](class_editorexportplatform.md)\]) [🔗](class_editorexportplatform.md)

Generates array of command line arguments for the default export templates for the debug flags and editor settings.

----

[Array](class_array.md) **get_current_presets**() |const| [🔗](class_editorexportplatform.md)

Returns array of [EditorExportPreset](class_editorexportpreset.md)s for this platform.

----

[PackedStringArray](class_packedstringarray.md) **get_forced_export_files**(preset\: [EditorExportPreset](class_editorexportpreset.md) = null) |static| [🔗](class_editorexportplatform.md)

Returns array of core file names that always should be exported regardless of preset config.

----

[Dictionary](class_dictionary.md) **get_internal_export_files**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md)) [🔗](class_editorexportplatform.md)

Returns additional files that should always be exported regardless of preset configuration, and are not part of the project source. The returned [Dictionary](class_dictionary.md) contains filename keys ([String](class_string.md)) and their corresponding raw data ([PackedByteArray](class_packedbytearray.md)).

----

[String](class_string.md) **get_message_category**(index\: [int](class_int.md)) |const| [🔗](class_editorexportplatform.md)

Returns the message category for the message with the given `index`.

----

[int](class_int.md) **get_message_count**() |const| [🔗](class_editorexportplatform.md)

Returns the number of messages in the export log.

----

[String](class_string.md) **get_message_text**(index\: [int](class_int.md)) |const| [🔗](class_editorexportplatform.md)

Returns the text for the message with the given `index`.

----

[ExportMessageType](class_editorexportplatform.md) **get_message_type**(index\: [int](class_int.md)) |const| [🔗](class_editorexportplatform.md)

Returns the type for the message with the given `index`.

----

[String](class_string.md) **get_os_name**() |const| [🔗](class_editorexportplatform.md)

Returns the name of the export operating system handled by this **EditorExportPlatform** class, as a friendly string. Possible return values are `Windows`, `Linux`, `macOS`, `Android`, `iOS`, and `Web`.

----

[ExportMessageType](class_editorexportplatform.md) **get_worst_message_type**() |const| [🔗](class_editorexportplatform.md)

Returns most severe message type currently present in the export log.

----

[Dictionary](class_dictionary.md) **save_pack**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md), embed\: [bool](class_bool.md) = false) [🔗](class_editorexportplatform.md)

Saves PCK archive and returns [Dictionary](class_dictionary.md) with the following keys: `result: Error`, `so_files: Array` (array of the shared/static objects which contains dictionaries with the following keys: `path: String`, `tags: PackedStringArray`, and `target_folder: String`).

If `embed` is `true`, PCK content is appended to the end of `path` file and return [Dictionary](class_dictionary.md) additionally include following keys: `embedded_start: int` (embedded PCK offset) and `embedded_size: int` (embedded PCK size).

----

[Dictionary](class_dictionary.md) **save_pack_patch**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md)) [🔗](class_editorexportplatform.md)

Saves patch PCK archive and returns [Dictionary](class_dictionary.md) with the following keys: `result: Error`, `so_files: Array` (array of the shared/static objects which contains dictionaries with the following keys: `path: String`, `tags: PackedStringArray`, and `target_folder: String`).

----

[Dictionary](class_dictionary.md) **save_zip**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md)) [🔗](class_editorexportplatform.md)

Saves ZIP archive and returns [Dictionary](class_dictionary.md) with the following keys: `result: Error`, `so_files: Array` (array of the shared/static objects which contains dictionaries with the following keys: `path: String`, `tags: PackedStringArray`, and `target_folder: String`).

----

[Dictionary](class_dictionary.md) **save_zip_patch**(preset\: [EditorExportPreset](class_editorexportpreset.md), debug\: [bool](class_bool.md), path\: [String](class_string.md)) [🔗](class_editorexportplatform.md)

Saves patch ZIP archive and returns [Dictionary](class_dictionary.md) with the following keys: `result: Error`, `so_files: Array` (array of the shared/static objects which contains dictionaries with the following keys: `path: String`, `tags: PackedStringArray`, and `target_folder: String`).

----

[Error](class_@globalscope.md) **ssh_push_to_remote**(host\: [String](class_string.md), port\: [String](class_string.md), scp_args\: [PackedStringArray](class_packedstringarray.md), src_file\: [String](class_string.md), dst_file\: [String](class_string.md)) |const| [🔗](class_editorexportplatform.md)

Uploads specified file over SCP protocol to the remote host.

----

[Error](class_@globalscope.md) **ssh_run_on_remote**(host\: [String](class_string.md), port\: [String](class_string.md), ssh_arg\: [PackedStringArray](class_packedstringarray.md), cmd_args\: [String](class_string.md), output\: [Array](class_array.md) = [], port_fwd\: [int](class_int.md) = -1) |const| [🔗](class_editorexportplatform.md)

Executes specified command on the remote host via SSH protocol and returns command output in the `output`.

----

[int](class_int.md) **ssh_run_on_remote_no_wait**(host\: [String](class_string.md), port\: [String](class_string.md), ssh_args\: [PackedStringArray](class_packedstringarray.md), cmd_args\: [String](class_string.md), port_fwd\: [int](class_int.md) = -1) |const| [🔗](class_editorexportplatform.md)

Executes specified command on the remote host via SSH protocol and returns process ID (on the remote host) without waiting for command to finish.
