---
title: "EditorFileSystem"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorfilesystem.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorfilesystem.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorfilesystem.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 42c79d556db4ea38a838f1391570ee1c4f2a6b95638aaff9aac3cc7907afadb2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorFileSystem

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

Resource filesystem, as the editor sees it.

## Description

This object holds information of all resources in the filesystem, their types, etc.

**Note:** This class shouldn't be instantiated directly. Instead, access the singleton using [EditorInterface.get_resource_filesystem()](class_editorinterface.md).

## Methods

| [String](class_string.md) | [get_file_type](class_editorfilesystem.md)(path\: [String](class_string.md)) \|const\| |
| --- | --- |
| [EditorFileSystemDirectory](class_editorfilesystemdirectory.md) | [get_filesystem](class_editorfilesystem.md)() |
| [EditorFileSystemDirectory](class_editorfilesystemdirectory.md) | [get_filesystem_path](class_editorfilesystem.md)(path\: [String](class_string.md)) |
| [float](class_float.md) | [get_scanning_progress](class_editorfilesystem.md)() \|const\| |
| [bool](class_bool.md) | [is_importing](class_editorfilesystem.md)() \|const\| |
| [bool](class_bool.md) | [is_scanning](class_editorfilesystem.md)() \|const\| |
| \|void\| | [reimport_files](class_editorfilesystem.md)(files\: [PackedStringArray](class_packedstringarray.md)) |
| \|void\| | [scan](class_editorfilesystem.md)() |
| \|void\| | [scan_sources](class_editorfilesystem.md)() |
| \|void\| | [update_file](class_editorfilesystem.md)(path\: [String](class_string.md)) |

----

## Signals

**filesystem_changed**() [🔗](class_editorfilesystem.md)

Emitted if the filesystem changed.

----

**resources_reimported**(resources\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_editorfilesystem.md)

Emitted if a resource is reimported.

----

**resources_reimporting**(resources\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_editorfilesystem.md)

Emitted before a resource is reimported.

----

**resources_reload**(resources\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_editorfilesystem.md)

Emitted if at least one resource is reloaded when the filesystem is scanned.

----

**script_classes_updated**() [🔗](class_editorfilesystem.md)

Emitted when the list of global script classes gets updated.

----

**sources_changed**(exist\: [bool](class_bool.md)) [🔗](class_editorfilesystem.md)

Emitted if the source of any imported file changed.

----

## Method Descriptions

[String](class_string.md) **get_file_type**(path\: [String](class_string.md)) |const| [🔗](class_editorfilesystem.md)

Returns the resource type of the file, given the full path. This returns a string such as `"Resource"` or `"GDScript"`, *not* a file extension such as `".gd"`.

----

[EditorFileSystemDirectory](class_editorfilesystemdirectory.md) **get_filesystem**() [🔗](class_editorfilesystem.md)

Gets the root directory object.

----

[EditorFileSystemDirectory](class_editorfilesystemdirectory.md) **get_filesystem_path**(path\: [String](class_string.md)) [🔗](class_editorfilesystem.md)

Returns a view into the filesystem at `path`.

----

[float](class_float.md) **get_scanning_progress**() |const| [🔗](class_editorfilesystem.md)

Returns the scan progress for 0 to 1 if the FS is being scanned.

----

[bool](class_bool.md) **is_importing**() |const| [🔗](class_editorfilesystem.md)

Returns `true` if resources are currently being imported.

----

[bool](class_bool.md) **is_scanning**() |const| [🔗](class_editorfilesystem.md)

Returns `true` if the filesystem is being scanned.

----

|void| **reimport_files**(files\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_editorfilesystem.md)

Reimports a set of files. Call this if these files or their `.import` files were directly edited by script or an external program.

If the file type changed or the file was newly created, use [update_file()](class_editorfilesystem.md) or [scan()](class_editorfilesystem.md).

**Note:** This function blocks until the import is finished. However, the main loop iteration, including timers and [Node._process()](class_node.md), will occur during the import process due to progress bar updates. Avoid calls to [reimport_files()](class_editorfilesystem.md) or [scan()](class_editorfilesystem.md) while an import is in progress.

----

|void| **scan**() [🔗](class_editorfilesystem.md)

Scan the filesystem for changes.

----

|void| **scan_sources**() [🔗](class_editorfilesystem.md)

Check if the source of any imported resource changed.

----

|void| **update_file**(path\: [String](class_string.md)) [🔗](class_editorfilesystem.md)

Add a file in an existing directory, or schedule file information to be updated on editor restart. Can be used to update text files saved by an external program.

This will not import the file. To reimport, call [reimport_files()](class_editorfilesystem.md) or [scan()](class_editorfilesystem.md) methods.
