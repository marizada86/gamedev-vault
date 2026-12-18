---
title: "EditorExportPlatformLinuxBSD"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorexportplatformlinuxbsd.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorexportplatformlinuxbsd.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorexportplatformlinuxbsd.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0d7ed4fb49a147e680aabce4caa6da378b6b242a977607d1efd491d403641377
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorExportPlatformLinuxBSD

**Inherits:** [EditorExportPlatformPC](class_editorexportplatformpc.md) **<** [EditorExportPlatform](class_editorexportplatform.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Exporter for Linux/BSD.

## Tutorials

- [Exporting for Linux](../tutorials/export/exporting_for_linux.md)

## Properties

| [String](class_string.md) | [binary_format/architecture](class_editorexportplatformlinuxbsd.md) |
| --- | --- |
| [bool](class_bool.md) | [binary_format/embed_pck](class_editorexportplatformlinuxbsd.md) |
| [String](class_string.md) | [custom_template/debug](class_editorexportplatformlinuxbsd.md) |
| [String](class_string.md) | [custom_template/release](class_editorexportplatformlinuxbsd.md) |
| [int](class_int.md) | [debug/export_console_wrapper](class_editorexportplatformlinuxbsd.md) |
| [int](class_int.md) | [debug/export_debug_symbols](class_editorexportplatformlinuxbsd.md) |
| [bool](class_bool.md) | [shader_baker/enabled](class_editorexportplatformlinuxbsd.md) |
| [String](class_string.md) | [ssh_remote_deploy/cleanup_script](class_editorexportplatformlinuxbsd.md) |
| [bool](class_bool.md) | [ssh_remote_deploy/enabled](class_editorexportplatformlinuxbsd.md) |
| [String](class_string.md) | [ssh_remote_deploy/extra_args_scp](class_editorexportplatformlinuxbsd.md) |
| [String](class_string.md) | [ssh_remote_deploy/extra_args_ssh](class_editorexportplatformlinuxbsd.md) |
| [String](class_string.md) | [ssh_remote_deploy/host](class_editorexportplatformlinuxbsd.md) |
| [String](class_string.md) | [ssh_remote_deploy/port](class_editorexportplatformlinuxbsd.md) |
| [String](class_string.md) | [ssh_remote_deploy/run_script](class_editorexportplatformlinuxbsd.md) |
| [bool](class_bool.md) | [texture_format/etc2_astc](class_editorexportplatformlinuxbsd.md) |
| [bool](class_bool.md) | [texture_format/s3tc_bptc](class_editorexportplatformlinuxbsd.md) |

----

## Property Descriptions

[String](class_string.md) **binary_format/architecture** [🔗](class_editorexportplatformlinuxbsd.md)

Application executable architecture.

Supported architectures: `x86_32`, `x86_64`, `arm64`, `arm32`, `rv64`, `ppc64`, and `loongarch64`.

Official export templates include `x86_32`, `x86_64`, `arm32`, and `arm64` binaries only.

----

[bool](class_bool.md) **binary_format/embed_pck** [🔗](class_editorexportplatformlinuxbsd.md)

If `true`, project resources are embedded into the executable.

----

[String](class_string.md) **custom_template/debug** [🔗](class_editorexportplatformlinuxbsd.md)

Path to the custom export template. If left empty, default template is used.

----

[String](class_string.md) **custom_template/release** [🔗](class_editorexportplatformlinuxbsd.md)

Path to the custom export template. If left empty, default template is used.

----

[int](class_int.md) **debug/export_console_wrapper** [🔗](class_editorexportplatformlinuxbsd.md)

If `true`, a console wrapper is exported alongside the main executable, which allows running the project with enabled console output.

----

[int](class_int.md) **debug/export_debug_symbols** [🔗](class_editorexportplatformlinuxbsd.md)

If `true`, a debug symbol file (`.debugsymbols`) is exported alongside the main executable.

**Note:** This requires a separate debug symbols file. This file must have the same name as the export template binary and an additional `.debugsymbols` extension, and must be present in the same directory as the export template binary, or in a ZIP archive with a `.debugsymbols.zip` extension.

**Note:** If debug symbols are embedded in the export template binary, they will remain embedded in the exported project binary regardless of this option, so it should be disabled in that case.

----

[bool](class_bool.md) **shader_baker/enabled** [🔗](class_editorexportplatformlinuxbsd.md)

If `true`, shaders will be compiled and embedded in the application. This option is only supported when using the Forward+ or Mobile renderers.

**Note:** When exporting as a dedicated server, the shader baker is always disabled since no rendering is performed.

----

[String](class_string.md) **ssh_remote_deploy/cleanup_script** [🔗](class_editorexportplatformlinuxbsd.md)

Script code to execute on the remote host when app is finished.

The following variables can be used in the script:

- `{temp_dir}` - Path of temporary folder on the remote, used to upload app and scripts to.

- `{archive_name}` - Name of the ZIP containing uploaded application.

- `{exe_name}` - Name of application executable.

- `{cmd_args}` - Array of the command line argument for the application.

----

[bool](class_bool.md) **ssh_remote_deploy/enabled** [🔗](class_editorexportplatformlinuxbsd.md)

Enables remote deploy using SSH/SCP.

----

[String](class_string.md) **ssh_remote_deploy/extra_args_scp** [🔗](class_editorexportplatformlinuxbsd.md)

Array of the additional command line arguments passed to the SCP.

----

[String](class_string.md) **ssh_remote_deploy/extra_args_ssh** [🔗](class_editorexportplatformlinuxbsd.md)

Array of the additional command line arguments passed to the SSH.

----

[String](class_string.md) **ssh_remote_deploy/host** [🔗](class_editorexportplatformlinuxbsd.md)

Remote host SSH user name and address, in `user@address` format.

----

[String](class_string.md) **ssh_remote_deploy/port** [🔗](class_editorexportplatformlinuxbsd.md)

Remote host SSH port number.

----

[String](class_string.md) **ssh_remote_deploy/run_script** [🔗](class_editorexportplatformlinuxbsd.md)

Script code to execute on the remote host when running the app.

The following variables can be used in the script:

- `{temp_dir}` - Path of temporary folder on the remote, used to upload app and scripts to.

- `{archive_name}` - Name of the ZIP containing uploaded application.

- `{exe_name}` - Name of application executable.

- `{cmd_args}` - Array of the command line argument for the application.

----

[bool](class_bool.md) **texture_format/etc2_astc** [🔗](class_editorexportplatformlinuxbsd.md)

If `true`, project textures are exported in the ETC2/ASTC format.

----

[bool](class_bool.md) **texture_format/s3tc_bptc** [🔗](class_editorexportplatformlinuxbsd.md)

If `true`, project textures are exported in the S3TC/BPTC format.
