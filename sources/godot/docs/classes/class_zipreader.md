---
title: "ZIPReader"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_zipreader.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_zipreader.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_zipreader.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 37f2d7996c927d58aa025ded46feb86ae7e5f75775ccca0b571b0054315b7244
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ZIPReader

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Allows reading the content of a ZIP file.

## Description

This class implements a reader that can extract the content of individual files inside a ZIP archive. See also [ZIPPacker](class_zippacker.md).

```
# Read a single file from a ZIP archive.
func read_zip_file():
    var reader = ZIPReader.new()
    var err = reader.open("user://archive.zip")
    if err != OK:
        return PackedByteArray()
    var res = reader.read_file("hello.txt")
    reader.close()
    return res

# Extract all files from a ZIP archive, preserving the directories within.
# This acts like the "Extract all" functionality from most archive managers.
func extract_all_from_zip():
    var reader = ZIPReader.new()
    reader.open("res://archive.zip")

    # Destination directory for the extracted files (this folder must exist before extraction).
    # Not all ZIP archives put everything in a single root folder,
    # which means several files/folders may be created in `root_dir` after extraction.
    var root_dir = DirAccess.open("user://")

    var files = reader.get_files()
    for file_path in files:
        # If the current entry is a directory.
        if file_path.ends_with("/"):
            root_dir.make_dir_recursive(file_path)
            continue

        # Write file contents, creating folders automatically when needed.
        # Not all ZIP archives are strictly ordered, so we need to do this in case
        # the file entry comes before the folder entry.
        root_dir.make_dir_recursive(root_dir.get_current_dir().path_join(file_path).get_base_dir())
        var file = FileAccess.open(root_dir.get_current_dir().path_join(file_path), FileAccess.WRITE)
        var buffer = reader.read_file(file_path)
        file.store_buffer(buffer)
```

## Methods

| [Error](class_@globalscope.md) | [close](class_zipreader.md)() |
| --- | --- |
| [bool](class_bool.md) | [file_exists](class_zipreader.md)(path\: [String](class_string.md), case_sensitive\: [bool](class_bool.md) = true) |
| [int](class_int.md) | [get_compression_level](class_zipreader.md)(path\: [String](class_string.md), case_sensitive\: [bool](class_bool.md) = true) |
| [PackedStringArray](class_packedstringarray.md) | [get_files](class_zipreader.md)() |
| [Error](class_@globalscope.md) | [open](class_zipreader.md)(path\: [String](class_string.md)) |
| [PackedByteArray](class_packedbytearray.md) | [read_file](class_zipreader.md)(path\: [String](class_string.md), case_sensitive\: [bool](class_bool.md) = true) |

----

## Method Descriptions

[Error](class_@globalscope.md) **close**() [🔗](class_zipreader.md)

Closes the underlying resources used by this instance.

----

[bool](class_bool.md) **file_exists**(path\: [String](class_string.md), case_sensitive\: [bool](class_bool.md) = true) [🔗](class_zipreader.md)

Returns `true` if the file exists in the loaded zip archive.

Must be called after [open()](class_zipreader.md).

----

[int](class_int.md) **get_compression_level**(path\: [String](class_string.md), case_sensitive\: [bool](class_bool.md) = true) [🔗](class_zipreader.md)

Returns the compression level of the file in the loaded zip archive. Returns `-1` if the file doesn't exist or any other error occurs. Must be called after [open()](class_zipreader.md).

----

[PackedStringArray](class_packedstringarray.md) **get_files**() [🔗](class_zipreader.md)

Returns the list of names of all files in the loaded archive.

Must be called after [open()](class_zipreader.md).

----

[Error](class_@globalscope.md) **open**(path\: [String](class_string.md)) [🔗](class_zipreader.md)

Opens the zip archive at the given `path` and reads its file index.

----

[PackedByteArray](class_packedbytearray.md) **read_file**(path\: [String](class_string.md), case_sensitive\: [bool](class_bool.md) = true) [🔗](class_zipreader.md)

Loads the whole content of a file in the loaded zip archive into memory and returns it.

Must be called after [open()](class_zipreader.md).
