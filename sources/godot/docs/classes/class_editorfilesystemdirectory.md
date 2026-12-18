---
title: "EditorFileSystemDirectory"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorfilesystemdirectory.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorfilesystemdirectory.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorfilesystemdirectory.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 30ddc267aa39b1ff1b8b552af3b1598c2e8e27e5d006876d808f4cd88a135e32
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorFileSystemDirectory

**Inherits:** [Object](class_object.md)

A directory for the resource filesystem.

## Description

A more generalized, low-level variation of the directory concept.

## Methods

| [int](class_int.md) | [find_dir_index](class_editorfilesystemdirectory.md)(name\: [String](class_string.md)) \|const\| |
| --- | --- |
| [int](class_int.md) | [find_file_index](class_editorfilesystemdirectory.md)(name\: [String](class_string.md)) \|const\| |
| [String](class_string.md) | [get_file](class_editorfilesystemdirectory.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_file_count](class_editorfilesystemdirectory.md)() \|const\| |
| [bool](class_bool.md) | [get_file_import_is_valid](class_editorfilesystemdirectory.md)(idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_file_path](class_editorfilesystemdirectory.md)(idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_file_script_class_extends](class_editorfilesystemdirectory.md)(idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_file_script_class_name](class_editorfilesystemdirectory.md)(idx\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_file_type](class_editorfilesystemdirectory.md)(idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_name](class_editorfilesystemdirectory.md)() |
| [EditorFileSystemDirectory](class_editorfilesystemdirectory.md) | [get_parent](class_editorfilesystemdirectory.md)() |
| [String](class_string.md) | [get_path](class_editorfilesystemdirectory.md)() \|const\| |
| [EditorFileSystemDirectory](class_editorfilesystemdirectory.md) | [get_subdir](class_editorfilesystemdirectory.md)(idx\: [int](class_int.md)) |
| [int](class_int.md) | [get_subdir_count](class_editorfilesystemdirectory.md)() \|const\| |

----

## Method Descriptions

[int](class_int.md) **find_dir_index**(name\: [String](class_string.md)) |const| [🔗](class_editorfilesystemdirectory.md)

Returns the index of the directory with name `name` or `-1` if not found.

----

[int](class_int.md) **find_file_index**(name\: [String](class_string.md)) |const| [🔗](class_editorfilesystemdirectory.md)

Returns the index of the file with name `name` or `-1` if not found.

----

[String](class_string.md) **get_file**(idx\: [int](class_int.md)) |const| [🔗](class_editorfilesystemdirectory.md)

Returns the name of the file at index `idx`.

----

[int](class_int.md) **get_file_count**() |const| [🔗](class_editorfilesystemdirectory.md)

Returns the number of files in this directory.

----

[bool](class_bool.md) **get_file_import_is_valid**(idx\: [int](class_int.md)) |const| [🔗](class_editorfilesystemdirectory.md)

Returns `true` if the file at index `idx` imported properly.

----

[String](class_string.md) **get_file_path**(idx\: [int](class_int.md)) |const| [🔗](class_editorfilesystemdirectory.md)

Returns the path to the file at index `idx`.

----

[String](class_string.md) **get_file_script_class_extends**(idx\: [int](class_int.md)) |const| [🔗](class_editorfilesystemdirectory.md)

Returns the base class of the script class defined in the file at index `idx`. If the file doesn't define a script class using the `class_name` syntax, this will return an empty string.

----

[String](class_string.md) **get_file_script_class_name**(idx\: [int](class_int.md)) |const| [🔗](class_editorfilesystemdirectory.md)

Returns the name of the script class defined in the file at index `idx`. If the file doesn't define a script class using the `class_name` syntax, this will return an empty string.

----

[StringName](class_stringname.md) **get_file_type**(idx\: [int](class_int.md)) |const| [🔗](class_editorfilesystemdirectory.md)

Returns the resource type of the file at index `idx`. This returns a string such as `"Resource"` or `"GDScript"`, *not* a file extension such as `".gd"`.

----

[String](class_string.md) **get_name**() [🔗](class_editorfilesystemdirectory.md)

Returns the name of this directory.

----

[EditorFileSystemDirectory](class_editorfilesystemdirectory.md) **get_parent**() [🔗](class_editorfilesystemdirectory.md)

Returns the parent directory for this directory or `null` if called on a directory at `res://` or `user://`.

----

[String](class_string.md) **get_path**() |const| [🔗](class_editorfilesystemdirectory.md)

Returns the path to this directory.

----

[EditorFileSystemDirectory](class_editorfilesystemdirectory.md) **get_subdir**(idx\: [int](class_int.md)) [🔗](class_editorfilesystemdirectory.md)

Returns the subdirectory at index `idx`.

----

[int](class_int.md) **get_subdir_count**() |const| [🔗](class_editorfilesystemdirectory.md)

Returns the number of subdirectories in this directory.
