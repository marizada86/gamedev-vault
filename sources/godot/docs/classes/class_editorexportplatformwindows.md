---
title: "EditorExportPlatformWindows"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorexportplatformwindows.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorexportplatformwindows.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorexportplatformwindows.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bda1ef3083eedef882daa6a3d68e522808cc89f7a3e4419f6afdf40094ef6ca2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorExportPlatformWindows

**Inherits:** [EditorExportPlatformPC](class_editorexportplatformpc.md) **<** [EditorExportPlatform](class_editorexportplatform.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Exporter for Windows.

## Description

The Windows exporter customizes how a Windows build is handled. In the editor's "Export" window, it is created when adding a new "Windows" preset.

## Tutorials

- [Exporting for Windows](../tutorials/export/exporting_for_windows.md)

## Properties

| [String](class_string.md) | [application/company_name](class_editorexportplatformwindows.md) |
| --- | --- |
| [String](class_string.md) | [application/console_wrapper_icon](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [application/copyright](class_editorexportplatformwindows.md) |
| [bool](class_bool.md) | [application/d3d12_agility_sdk_multiarch](class_editorexportplatformwindows.md) |
| [int](class_int.md) | [application/export_angle](class_editorexportplatformwindows.md) |
| [int](class_int.md) | [application/export_d3d12](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [application/file_description](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [application/file_version](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [application/icon](class_editorexportplatformwindows.md) |
| [int](class_int.md) | [application/icon_interpolation](class_editorexportplatformwindows.md) |
| [bool](class_bool.md) | [application/modify_resources](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [application/product_name](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [application/product_version](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [application/trademarks](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [binary_format/architecture](class_editorexportplatformwindows.md) |
| [bool](class_bool.md) | [binary_format/embed_pck](class_editorexportplatformwindows.md) |
| [PackedStringArray](class_packedstringarray.md) | [codesign/custom_options](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [codesign/description](class_editorexportplatformwindows.md) |
| [int](class_int.md) | [codesign/digest_algorithm](class_editorexportplatformwindows.md) |
| [bool](class_bool.md) | [codesign/enable](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [codesign/identity](class_editorexportplatformwindows.md) |
| [int](class_int.md) | [codesign/identity_type](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [codesign/password](class_editorexportplatformwindows.md) |
| [bool](class_bool.md) | [codesign/timestamp](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [codesign/timestamp_server_url](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [custom_template/debug](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [custom_template/release](class_editorexportplatformwindows.md) |
| [int](class_int.md) | [debug/export_console_wrapper](class_editorexportplatformwindows.md) |
| [int](class_int.md) | [debug/export_debug_symbols](class_editorexportplatformwindows.md) |
| [bool](class_bool.md) | [shader_baker/enabled](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [ssh_remote_deploy/cleanup_script](class_editorexportplatformwindows.md) |
| [bool](class_bool.md) | [ssh_remote_deploy/enabled](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [ssh_remote_deploy/extra_args_scp](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [ssh_remote_deploy/extra_args_ssh](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [ssh_remote_deploy/host](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [ssh_remote_deploy/port](class_editorexportplatformwindows.md) |
| [String](class_string.md) | [ssh_remote_deploy/run_script](class_editorexportplatformwindows.md) |
| [bool](class_bool.md) | [texture_format/etc2_astc](class_editorexportplatformwindows.md) |
| [bool](class_bool.md) | [texture_format/s3tc_bptc](class_editorexportplatformwindows.md) |

----

## Property Descriptions

[String](class_string.md) **application/company_name** [🔗](class_editorexportplatformwindows.md)

Company that produced the application. Required. See [StringFileInfo](https://learn.microsoft.com/en-us/windows/win32/menurc/stringfileinfo-block).

----

[String](class_string.md) **application/console_wrapper_icon** [🔗](class_editorexportplatformwindows.md)

Console wrapper icon file. If left empty, it will fallback to [application/icon](class_editorexportplatformwindows.md), then to [ProjectSettings.application/config/windows_native_icon](class_projectsettings.md), and lastly, [ProjectSettings.application/config/icon](class_projectsettings.md).

----

[String](class_string.md) **application/copyright** [🔗](class_editorexportplatformwindows.md)

Copyright notice for the bundle visible to the user. Optional. See [StringFileInfo](https://learn.microsoft.com/en-us/windows/win32/menurc/stringfileinfo-block).

----

[bool](class_bool.md) **application/d3d12_agility_sdk_multiarch** [🔗](class_editorexportplatformwindows.md)

If `true`, and [application/export_d3d12](class_editorexportplatformwindows.md) is set, the Agility SDK DLLs will be stored in arch-specific subdirectories.

----

[int](class_int.md) **application/export_angle** [🔗](class_editorexportplatformwindows.md)

If set to `1`, ANGLE libraries are exported with the exported application. If set to `0`, ANGLE libraries are exported only if [ProjectSettings.rendering/gl_compatibility/driver](class_projectsettings.md) is set to `"opengl3_angle"`.

----

[int](class_int.md) **application/export_d3d12** [🔗](class_editorexportplatformwindows.md)

If set to `1`, the Direct3D 12 runtime libraries (Agility SDK, PIX) are exported with the exported application. If set to `0`, Direct3D 12 libraries are exported only if [ProjectSettings.rendering/rendering_device/driver](class_projectsettings.md) is set to `"d3d12"`.

----

[String](class_string.md) **application/file_description** [🔗](class_editorexportplatformwindows.md)

File description to be presented to users. Required. See [StringFileInfo](https://learn.microsoft.com/en-us/windows/win32/menurc/stringfileinfo-block).

----

[String](class_string.md) **application/file_version** [🔗](class_editorexportplatformwindows.md)

Version number of the file. Falls back to [ProjectSettings.application/config/version](class_projectsettings.md) if left empty. See [StringFileInfo](https://learn.microsoft.com/en-us/windows/win32/menurc/stringfileinfo-block).

----

[String](class_string.md) **application/icon** [🔗](class_editorexportplatformwindows.md)

Application icon file. If left empty, it will fallback to [ProjectSettings.application/config/windows_native_icon](class_projectsettings.md), and then to [ProjectSettings.application/config/icon](class_projectsettings.md).

----

[int](class_int.md) **application/icon_interpolation** [🔗](class_editorexportplatformwindows.md)

Interpolation method used to resize application icon.

----

[bool](class_bool.md) **application/modify_resources** [🔗](class_editorexportplatformwindows.md)

If enabled, icon and metadata of the exported executable is set according to the other `application/*` values.

----

[String](class_string.md) **application/product_name** [🔗](class_editorexportplatformwindows.md)

Name of the application. Required. See [StringFileInfo](https://learn.microsoft.com/en-us/windows/win32/menurc/stringfileinfo-block).

----

[String](class_string.md) **application/product_version** [🔗](class_editorexportplatformwindows.md)

Application version visible to the user. Falls back to [ProjectSettings.application/config/version](class_projectsettings.md) if left empty. See [StringFileInfo](https://learn.microsoft.com/en-us/windows/win32/menurc/stringfileinfo-block).

----

[String](class_string.md) **application/trademarks** [🔗](class_editorexportplatformwindows.md)

Trademarks and registered trademarks that apply to the file. Optional. See [StringFileInfo](https://learn.microsoft.com/en-us/windows/win32/menurc/stringfileinfo-block).

----

[String](class_string.md) **binary_format/architecture** [🔗](class_editorexportplatformwindows.md)

Application executable architecture.

Supported architectures: `x86_32`, `x86_64`, and `arm64`.

----

[bool](class_bool.md) **binary_format/embed_pck** [🔗](class_editorexportplatformwindows.md)

If `true`, project resources are embedded into the executable.

----

[PackedStringArray](class_packedstringarray.md) **codesign/custom_options** [🔗](class_editorexportplatformwindows.md)

Array of the additional command line arguments passed to the code signing tool. See [Sign Tool](https://learn.microsoft.com/en-us/dotnet/framework/tools/signtool-exe).

----

[String](class_string.md) **codesign/description** [🔗](class_editorexportplatformwindows.md)

Description of the signed content. See [Sign Tool](https://learn.microsoft.com/en-us/dotnet/framework/tools/signtool-exe).

----

[int](class_int.md) **codesign/digest_algorithm** [🔗](class_editorexportplatformwindows.md)

Digest algorithm to use for creating signature. See [Sign Tool](https://learn.microsoft.com/en-us/dotnet/framework/tools/signtool-exe).

----

[bool](class_bool.md) **codesign/enable** [🔗](class_editorexportplatformwindows.md)

If `true`, executable signing is enabled.

----

[String](class_string.md) **codesign/identity** [🔗](class_editorexportplatformwindows.md)

PKCS #12 certificate file used to sign executable or certificate SHA-1 hash (if [codesign/identity_type](class_editorexportplatformwindows.md) is set to "Use certificate store"). See [Sign Tool](https://learn.microsoft.com/en-us/dotnet/framework/tools/signtool-exe).

Can be overridden with the environment variable `GODOT_WINDOWS_CODESIGN_IDENTITY`.

----

[int](class_int.md) **codesign/identity_type** [🔗](class_editorexportplatformwindows.md)

Type of identity to use. See [Sign Tool](https://learn.microsoft.com/en-us/dotnet/framework/tools/signtool-exe).

Can be overridden with the environment variable `GODOT_WINDOWS_CODESIGN_IDENTITY_TYPE`.

----

[String](class_string.md) **codesign/password** [🔗](class_editorexportplatformwindows.md)

Password for the certificate file used to sign executable. See [Sign Tool](https://learn.microsoft.com/en-us/dotnet/framework/tools/signtool-exe).

Can be overridden with the environment variable `GODOT_WINDOWS_CODESIGN_PASSWORD`.

----

[bool](class_bool.md) **codesign/timestamp** [🔗](class_editorexportplatformwindows.md)

If `true`, time-stamp is added to the signature. See [Sign Tool](https://learn.microsoft.com/en-us/dotnet/framework/tools/signtool-exe).

----

[String](class_string.md) **codesign/timestamp_server_url** [🔗](class_editorexportplatformwindows.md)

URL of the time stamp server. If left empty, the default server is used. See [Sign Tool](https://learn.microsoft.com/en-us/dotnet/framework/tools/signtool-exe).

----

[String](class_string.md) **custom_template/debug** [🔗](class_editorexportplatformwindows.md)

Path to the custom export template. If left empty, default template is used.

----

[String](class_string.md) **custom_template/release** [🔗](class_editorexportplatformwindows.md)

Path to the custom export template. If left empty, default template is used.

----

[int](class_int.md) **debug/export_console_wrapper** [🔗](class_editorexportplatformwindows.md)

If `true`, a console wrapper executable is exported alongside the main executable, which allows running the project with enabled console output.

----

[int](class_int.md) **debug/export_debug_symbols** [🔗](class_editorexportplatformwindows.md)

If `true`, a debug symbol file (`.debugsymbols`) is exported alongside the main executable.

**Note:** This requires a separate debug symbols file. This file must have the same name as the export template binary and an additional `.debugsymbols` extension, and must be present in the same directory as the export template binary, or in a ZIP archive with a `.debugsymbols.zip` extension.

**Note:** If debug symbols are embedded in the export template binary, they will remain embedded in the exported project binary regardless of this option, so it should be disabled in that case.

----

[bool](class_bool.md) **shader_baker/enabled** [🔗](class_editorexportplatformwindows.md)

If `true`, shaders will be compiled and embedded in the application. This option is only supported when using the Forward+ and Mobile renderers.

**Note:** When exporting as a dedicated server, the shader baker is always disabled since no rendering is performed.

----

[String](class_string.md) **ssh_remote_deploy/cleanup_script** [🔗](class_editorexportplatformwindows.md)

Script code to execute on the remote host when app is finished.

The following variables can be used in the script:

- `{temp_dir}` - Path of temporary folder on the remote, used to upload app and scripts to.

- `{archive_name}` - Name of the ZIP containing uploaded application.

- `{exe_name}` - Name of application executable.

- `{cmd_args}` - Array of the command line argument for the application.

----

[bool](class_bool.md) **ssh_remote_deploy/enabled** [🔗](class_editorexportplatformwindows.md)

Enables remote deploy using SSH/SCP.

----

[String](class_string.md) **ssh_remote_deploy/extra_args_scp** [🔗](class_editorexportplatformwindows.md)

Array of the additional command line arguments passed to the SCP.

----

[String](class_string.md) **ssh_remote_deploy/extra_args_ssh** [🔗](class_editorexportplatformwindows.md)

Array of the additional command line arguments passed to the SSH.

----

[String](class_string.md) **ssh_remote_deploy/host** [🔗](class_editorexportplatformwindows.md)

Remote host SSH user name and address, in `user@address` format.

----

[String](class_string.md) **ssh_remote_deploy/port** [🔗](class_editorexportplatformwindows.md)

Remote host SSH port number.

----

[String](class_string.md) **ssh_remote_deploy/run_script** [🔗](class_editorexportplatformwindows.md)

Script code to execute on the remote host when running the app.

The following variables can be used in the script:

- `{temp_dir}` - Path of temporary folder on the remote, used to upload app and scripts to.

- `{archive_name}` - Name of the ZIP containing uploaded application.

- `{exe_name}` - Name of application executable.

- `{cmd_args}` - Array of the command line argument for the application.

----

[bool](class_bool.md) **texture_format/etc2_astc** [🔗](class_editorexportplatformwindows.md)

If `true`, project textures are exported in the ETC2/ASTC format.

----

[bool](class_bool.md) **texture_format/s3tc_bptc** [🔗](class_editorexportplatformwindows.md)

If `true`, project textures are exported in the S3TC/BPTC format.
