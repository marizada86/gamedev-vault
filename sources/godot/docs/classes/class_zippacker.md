---
title: "ZIPPacker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_zippacker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_zippacker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_zippacker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b90e0c5cda5096926c0de087f4fb803fa9ec667c026655be13183819a47652b8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ZIPPacker

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Allows the creation of ZIP files.

## Description

This class implements a writer that allows storing the multiple blobs in a ZIP archive. See also [ZIPReader](class_zipreader.md) and [PCKPacker](class_pckpacker.md).

```
# Create a ZIP archive with a single file at its root.
func write_zip_file():
    var writer = ZIPPacker.new()
    var err = writer.open("user://archive.zip")
    if err != OK:
        return err
    writer.start_file("hello.txt")
    writer.write_file("Hello World".to_utf8_buffer())
    writer.close_file()

    writer.close()
    return OK
```

## Properties

| [int](class_int.md) | [compression_level](class_zippacker.md) | `-1` |
| --- | --- | --- |

## Methods

| [Error](class_@globalscope.md) | [add_directory](class_zippacker.md)(path\: [String](class_string.md), permissions\: \|bitfield\|\[[UnixPermissionFlags](class_fileaccess.md)\] = 493, modified_time\: [int](class_int.md) = 0) |
| --- | --- |
| [Error](class_@globalscope.md) | [close](class_zippacker.md)() |
| [Error](class_@globalscope.md) | [close_file](class_zippacker.md)() |
| [Error](class_@globalscope.md) | [open](class_zippacker.md)(path\: [String](class_string.md), append\: [ZipAppend](class_zippacker.md) = 0) |
| [Error](class_@globalscope.md) | [start_file](class_zippacker.md)(path\: [String](class_string.md), permissions\: \|bitfield\|\[[UnixPermissionFlags](class_fileaccess.md)\] = 420, modified_time\: [int](class_int.md) = 0) |
| [Error](class_@globalscope.md) | [write_file](class_zippacker.md)(data\: [PackedByteArray](class_packedbytearray.md)) |

----

## Enumerations

enum **ZipAppend**: [🔗](class_zippacker.md)

[ZipAppend](class_zippacker.md) **APPEND_CREATE** = `0`

Create a new zip archive at the given path.

[ZipAppend](class_zippacker.md) **APPEND_CREATEAFTER** = `1`

Append a new zip archive to the end of the already existing file at the given path.

[ZipAppend](class_zippacker.md) **APPEND_ADDINZIP** = `2`

Add new files to the existing zip archive at the given path.

----

enum **CompressionLevel**: [🔗](class_zippacker.md)

[CompressionLevel](class_zippacker.md) **COMPRESSION_DEFAULT** = `-1`

Start a file with the default Deflate compression level (`6`). This is a good compromise between speed and file size.

[CompressionLevel](class_zippacker.md) **COMPRESSION_NONE** = `0`

Start a file with no compression. This is also known as the "Store" compression mode and is the fastest method of packing files inside a ZIP archive. Consider using this mode for files that are already compressed (such as JPEG, PNG, MP3, or Ogg Vorbis files).

[CompressionLevel](class_zippacker.md) **COMPRESSION_FAST** = `1`

Start a file with the fastest Deflate compression level (`1`). This is fast to compress, but results in larger file sizes than [COMPRESSION_DEFAULT](class_zippacker.md). Decompression speed is generally unaffected by the chosen compression level.

[CompressionLevel](class_zippacker.md) **COMPRESSION_BEST** = `9`

Start a file with the best Deflate compression level (`9`). This is slow to compress, but results in smaller file sizes than [COMPRESSION_DEFAULT](class_zippacker.md). Decompression speed is generally unaffected by the chosen compression level.

----

## Property Descriptions

[int](class_int.md) **compression_level** = `-1` [🔗](class_zippacker.md)

- |void| **set_compression_level**(value\: [int](class_int.md))
- [int](class_int.md) **get_compression_level**()

The compression level used when [start_file()](class_zippacker.md) is called. Use [CompressionLevel](class_zippacker.md) as a reference.

----

## Method Descriptions

[Error](class_@globalscope.md) **add_directory**(path\: [String](class_string.md), permissions\: |bitfield|\[[UnixPermissionFlags](class_fileaccess.md)\] = 493, modified_time\: [int](class_int.md) = 0) [🔗](class_zippacker.md)

Adds directory to the archive. If `modified_time` is set to `0`, current system time is used.

**Note:** Directories are automatically created when [start_file()](class_zippacker.md) is called, use this function before adding files to create directories with custom permissions and modification time.

----

[Error](class_@globalscope.md) **close**() [🔗](class_zippacker.md)

Closes the underlying resources used by this instance.

----

[Error](class_@globalscope.md) **close_file**() [🔗](class_zippacker.md)

Stops writing to a file within the archive.

It will fail if there is no open file.

----

[Error](class_@globalscope.md) **open**(path\: [String](class_string.md), append\: [ZipAppend](class_zippacker.md) = 0) [🔗](class_zippacker.md)

Opens a zip file for writing at the given path using the specified write mode.

This must be called before everything else.

----

[Error](class_@globalscope.md) **start_file**(path\: [String](class_string.md), permissions\: |bitfield|\[[UnixPermissionFlags](class_fileaccess.md)\] = 420, modified_time\: [int](class_int.md) = 0) [🔗](class_zippacker.md)

Starts writing to a file within the archive. Only one file can be written at the same time. If `modified_time` is set to `0`, current system time is used.

Must be called after [open()](class_zippacker.md).

----

[Error](class_@globalscope.md) **write_file**(data\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_zippacker.md)

Write the given `data` to the file.

Needs to be called after [start_file()](class_zippacker.md).
