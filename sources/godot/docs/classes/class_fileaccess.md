---
title: "FileAccess"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_fileaccess.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_fileaccess.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_fileaccess.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6370965b1c84c390da00137de41440ea69731976a326198a11dc0cc6230ebe76
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FileAccess

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides methods for file reading and writing operations.

## Description

This class can be used to permanently store data in the user device's file system and to read from it. This is useful for storing game save data or player configuration files.

**Example:** How to write and read from a file. The file named `"save_game.dat"` will be stored in the user data folder, as specified in the [Data paths](../tutorials/io/data_paths.md) documentation:

```gdscript
func save_to_file(content):
    var file = FileAccess.open("user://save_game.dat", FileAccess.WRITE)
    file.store_string(content)

func load_from_file():
    var file = FileAccess.open("user://save_game.dat", FileAccess.READ)
    var content = file.get_as_text()
    return content
```

```csharp
public void SaveToFile(string content)
{
    using var file = FileAccess.Open("user://save_game.dat", FileAccess.ModeFlags.Write);
    file.StoreString(content);
}

public string LoadFromFile()
{
    using var file = FileAccess.Open("user://save_game.dat", FileAccess.ModeFlags.Read);
    string content = file.GetAsText();
    return content;
}
```

A **FileAccess** instance has its own file cursor, which is the position in bytes in the file where the next read/write operation will occur. Functions such as [get_8()](class_fileaccess.md), [get_16()](class_fileaccess.md), [store_8()](class_fileaccess.md), and [store_16()](class_fileaccess.md) will move the file cursor forward by the number of bytes read/written. The file cursor can be moved to a specific position using [seek()](class_fileaccess.md) or [seek_end()](class_fileaccess.md), and its position can be retrieved using [get_position()](class_fileaccess.md).

A **FileAccess** instance will close its file when the instance is freed. Since it inherits [RefCounted](class_refcounted.md), this happens automatically when it is no longer in use. [close()](class_fileaccess.md) can be called to close it earlier. In C#, the reference must be disposed manually, which can be done with the `using` statement or by calling the `Dispose` method directly.

**Note:** To access project resources once exported, it is recommended to use [ResourceLoader](class_resourceloader.md) instead of **FileAccess**, as some files are converted to engine-specific formats and their original source files might not be present in the exported PCK package. If using **FileAccess**, make sure the file is included in the export by changing its import mode to **Keep File (exported as is)** in the Import dock, or, for files where this option is not available, change the non-resource export filter in the Export dialog to include the file's extension (e.g. `*.txt`).

**Note:** Files are automatically closed only if the process exits "normally" (such as by clicking the window manager's close button or pressing `Alt + F4`). If you stop the project execution by pressing `F8` while the project is running, the file won't be closed as the game process will be killed. You can work around this by calling [flush()](class_fileaccess.md) at regular intervals.

## Tutorials

- [File system](../tutorials/scripting/filesystem.md)

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

- [Binary serialization API](../tutorials/io/binary_serialization_api.md)

- [Voxel Game Demo](https://store.godotengine.org/asset/godot-foundation/voxel-game-demo/)

## Properties

| [bool](class_bool.md) | [big_endian](class_fileaccess.md) |
| --- | --- |

## Methods

| \|void\| | [close](class_fileaccess.md)() |
| --- | --- |
| [FileAccess](class_fileaccess.md) | [create_temp](class_fileaccess.md)(mode_flags\: [ModeFlags](class_fileaccess.md), prefix\: [String](class_string.md) = "", extension\: [String](class_string.md) = "", keep\: [bool](class_bool.md) = false) \|static\| |
| [bool](class_bool.md) | [eof_reached](class_fileaccess.md)() \|const\| |
| [bool](class_bool.md) | [file_exists](class_fileaccess.md)(path\: [String](class_string.md)) \|static\| |
| \|void\| | [flush](class_fileaccess.md)() |
| [int](class_int.md) | [get_8](class_fileaccess.md)() \|const\| |
| [int](class_int.md) | [get_16](class_fileaccess.md)() \|const\| |
| [int](class_int.md) | [get_32](class_fileaccess.md)() \|const\| |
| [int](class_int.md) | [get_64](class_fileaccess.md)() \|const\| |
| [int](class_int.md) | [get_access_time](class_fileaccess.md)(file\: [String](class_string.md)) \|static\| |
| [String](class_string.md) | [get_as_text](class_fileaccess.md)() \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [get_buffer](class_fileaccess.md)(length\: [int](class_int.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_csv_line](class_fileaccess.md)(delim\: [String](class_string.md) = ",") \|const\| |
| [float](class_float.md) | [get_double](class_fileaccess.md)() \|const\| |
| [Error](class_@globalscope.md) | [get_error](class_fileaccess.md)() \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [get_extended_attribute](class_fileaccess.md)(file\: [String](class_string.md), attribute_name\: [String](class_string.md)) \|static\| |
| [String](class_string.md) | [get_extended_attribute_string](class_fileaccess.md)(file\: [String](class_string.md), attribute_name\: [String](class_string.md)) \|static\| |
| [PackedStringArray](class_packedstringarray.md) | [get_extended_attributes_list](class_fileaccess.md)(file\: [String](class_string.md)) \|static\| |
| [PackedByteArray](class_packedbytearray.md) | [get_file_as_bytes](class_fileaccess.md)(path\: [String](class_string.md)) \|static\| |
| [String](class_string.md) | [get_file_as_string](class_fileaccess.md)(path\: [String](class_string.md)) \|static\| |
| [float](class_float.md) | [get_float](class_fileaccess.md)() \|const\| |
| [float](class_float.md) | [get_half](class_fileaccess.md)() \|const\| |
| [bool](class_bool.md) | [get_hidden_attribute](class_fileaccess.md)(file\: [String](class_string.md)) \|static\| |
| [int](class_int.md) | [get_length](class_fileaccess.md)() \|const\| |
| [String](class_string.md) | [get_line](class_fileaccess.md)() \|const\| |
| [String](class_string.md) | [get_md5](class_fileaccess.md)(path\: [String](class_string.md)) \|static\| |
| [int](class_int.md) | [get_modified_time](class_fileaccess.md)(file\: [String](class_string.md)) \|static\| |
| [Error](class_@globalscope.md) | [get_open_error](class_fileaccess.md)() \|static\| |
| [String](class_string.md) | [get_pascal_string](class_fileaccess.md)() |
| [String](class_string.md) | [get_path](class_fileaccess.md)() \|const\| |
| [String](class_string.md) | [get_path_absolute](class_fileaccess.md)() \|const\| |
| [int](class_int.md) | [get_position](class_fileaccess.md)() \|const\| |
| [bool](class_bool.md) | [get_read_only_attribute](class_fileaccess.md)(file\: [String](class_string.md)) \|static\| |
| [float](class_float.md) | [get_real](class_fileaccess.md)() \|const\| |
| [String](class_string.md) | [get_sha256](class_fileaccess.md)(path\: [String](class_string.md)) \|static\| |
| [int](class_int.md) | [get_size](class_fileaccess.md)(file\: [String](class_string.md)) \|static\| |
| \|bitfield\|\[[UnixPermissionFlags](class_fileaccess.md)\] | [get_unix_permissions](class_fileaccess.md)(file\: [String](class_string.md)) \|static\| |
| [Variant](class_variant.md) | [get_var](class_fileaccess.md)(allow_objects\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_open](class_fileaccess.md)() \|const\| |
| [FileAccess](class_fileaccess.md) | [open](class_fileaccess.md)(path\: [String](class_string.md), flags\: [ModeFlags](class_fileaccess.md)) \|static\| |
| [FileAccess](class_fileaccess.md) | [open_compressed](class_fileaccess.md)(path\: [String](class_string.md), mode_flags\: [ModeFlags](class_fileaccess.md), compression_mode\: [CompressionMode](class_fileaccess.md) = 0) \|static\| |
| [FileAccess](class_fileaccess.md) | [open_encrypted](class_fileaccess.md)(path\: [String](class_string.md), mode_flags\: [ModeFlags](class_fileaccess.md), key\: [PackedByteArray](class_packedbytearray.md), iv\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray()) \|static\| |
| [FileAccess](class_fileaccess.md) | [open_encrypted_with_pass](class_fileaccess.md)(path\: [String](class_string.md), mode_flags\: [ModeFlags](class_fileaccess.md), pass\: [String](class_string.md)) \|static\| |
| [Error](class_@globalscope.md) | [remove_extended_attribute](class_fileaccess.md)(file\: [String](class_string.md), attribute_name\: [String](class_string.md)) \|static\| |
| [Error](class_@globalscope.md) | [resize](class_fileaccess.md)(length\: [int](class_int.md)) |
| \|void\| | [seek](class_fileaccess.md)(position\: [int](class_int.md)) |
| \|void\| | [seek_end](class_fileaccess.md)(position\: [int](class_int.md) = 0) |
| [Error](class_@globalscope.md) | [set_extended_attribute](class_fileaccess.md)(file\: [String](class_string.md), attribute_name\: [String](class_string.md), data\: [PackedByteArray](class_packedbytearray.md)) \|static\| |
| [Error](class_@globalscope.md) | [set_extended_attribute_string](class_fileaccess.md)(file\: [String](class_string.md), attribute_name\: [String](class_string.md), data\: [String](class_string.md)) \|static\| |
| [Error](class_@globalscope.md) | [set_hidden_attribute](class_fileaccess.md)(file\: [String](class_string.md), hidden\: [bool](class_bool.md)) \|static\| |
| [Error](class_@globalscope.md) | [set_read_only_attribute](class_fileaccess.md)(file\: [String](class_string.md), ro\: [bool](class_bool.md)) \|static\| |
| [Error](class_@globalscope.md) | [set_unix_permissions](class_fileaccess.md)(file\: [String](class_string.md), permissions\: \|bitfield\|\[[UnixPermissionFlags](class_fileaccess.md)\]) \|static\| |
| [bool](class_bool.md) | [store_8](class_fileaccess.md)(value\: [int](class_int.md)) |
| [bool](class_bool.md) | [store_16](class_fileaccess.md)(value\: [int](class_int.md)) |
| [bool](class_bool.md) | [store_32](class_fileaccess.md)(value\: [int](class_int.md)) |
| [bool](class_bool.md) | [store_64](class_fileaccess.md)(value\: [int](class_int.md)) |
| [bool](class_bool.md) | [store_buffer](class_fileaccess.md)(buffer\: [PackedByteArray](class_packedbytearray.md)) |
| [bool](class_bool.md) | [store_csv_line](class_fileaccess.md)(values\: [PackedStringArray](class_packedstringarray.md), delim\: [String](class_string.md) = ",") |
| [bool](class_bool.md) | [store_double](class_fileaccess.md)(value\: [float](class_float.md)) |
| [bool](class_bool.md) | [store_float](class_fileaccess.md)(value\: [float](class_float.md)) |
| [bool](class_bool.md) | [store_half](class_fileaccess.md)(value\: [float](class_float.md)) |
| [bool](class_bool.md) | [store_line](class_fileaccess.md)(line\: [String](class_string.md)) |
| [bool](class_bool.md) | [store_pascal_string](class_fileaccess.md)(string\: [String](class_string.md)) |
| [bool](class_bool.md) | [store_real](class_fileaccess.md)(value\: [float](class_float.md)) |
| [bool](class_bool.md) | [store_string](class_fileaccess.md)(string\: [String](class_string.md)) |
| [bool](class_bool.md) | [store_var](class_fileaccess.md)(value\: [Variant](class_variant.md), full_objects\: [bool](class_bool.md) = false) |

----

## Enumerations

enum **ModeFlags**: [🔗](class_fileaccess.md)

[ModeFlags](class_fileaccess.md) **READ** = `1`

Opens the file for read operations. The file cursor is positioned at the beginning of the file.

[ModeFlags](class_fileaccess.md) **WRITE** = `2`

Opens the file for write operations. If the file exists, it is truncated to zero length and its contents are cleared. Otherwise, it is created.

**Note:** When creating a file it must be in an already existing directory. To recursively create directories for a file path, see [DirAccess.make_dir_recursive()](class_diraccess.md).

[ModeFlags](class_fileaccess.md) **READ_WRITE** = `3`

Opens the file for read and write operations. Does not truncate the file. The file cursor is positioned at the beginning of the file.

[ModeFlags](class_fileaccess.md) **WRITE_READ** = `7`

Opens the file for read and write operations. If the file exists, it is truncated to zero length and its contents are cleared. Otherwise, it is created. The file cursor is positioned at the beginning of the file.

**Note:** When creating a file it must be in an already existing directory. To recursively create directories for a file path, see [DirAccess.make_dir_recursive()](class_diraccess.md).

----

enum **CompressionMode**: [🔗](class_fileaccess.md)

[CompressionMode](class_fileaccess.md) **COMPRESSION_FASTLZ** = `0`

Uses the [FastLZ](https://fastlz.org/) compression method.

[CompressionMode](class_fileaccess.md) **COMPRESSION_DEFLATE** = `1`

Uses the [DEFLATE](https://en.wikipedia.org/wiki/DEFLATE) compression method.

[CompressionMode](class_fileaccess.md) **COMPRESSION_ZSTD** = `2`

Uses the [Zstandard](https://facebook.github.io/zstd/) compression method.

[CompressionMode](class_fileaccess.md) **COMPRESSION_GZIP** = `3`

Uses the [gzip](https://www.gzip.org/) compression method.

[CompressionMode](class_fileaccess.md) **COMPRESSION_BROTLI** = `4`

Uses the [brotli](https://github.com/google/brotli) compression method (only decompression is supported).

----

flags **UnixPermissionFlags**: [🔗](class_fileaccess.md)

[UnixPermissionFlags](class_fileaccess.md) **UNIX_READ_OWNER** = `256`

Read for owner bit.

[UnixPermissionFlags](class_fileaccess.md) **UNIX_WRITE_OWNER** = `128`

Write for owner bit.

[UnixPermissionFlags](class_fileaccess.md) **UNIX_EXECUTE_OWNER** = `64`

Execute for owner bit.

[UnixPermissionFlags](class_fileaccess.md) **UNIX_READ_GROUP** = `32`

Read for group bit.

[UnixPermissionFlags](class_fileaccess.md) **UNIX_WRITE_GROUP** = `16`

Write for group bit.

[UnixPermissionFlags](class_fileaccess.md) **UNIX_EXECUTE_GROUP** = `8`

Execute for group bit.

[UnixPermissionFlags](class_fileaccess.md) **UNIX_READ_OTHER** = `4`

Read for other bit.

[UnixPermissionFlags](class_fileaccess.md) **UNIX_WRITE_OTHER** = `2`

Write for other bit.

[UnixPermissionFlags](class_fileaccess.md) **UNIX_EXECUTE_OTHER** = `1`

Execute for other bit.

[UnixPermissionFlags](class_fileaccess.md) **UNIX_SET_USER_ID** = `2048`

Set user id on execution bit.

[UnixPermissionFlags](class_fileaccess.md) **UNIX_SET_GROUP_ID** = `1024`

Set group id on execution bit.

[UnixPermissionFlags](class_fileaccess.md) **UNIX_RESTRICTED_DELETE** = `512`

Restricted deletion (sticky) bit.

----

## Property Descriptions

[bool](class_bool.md) **big_endian** [🔗](class_fileaccess.md)

- |void| **set_big_endian**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_big_endian**()

If `true`, the file is read with big-endian [endianness](https://en.wikipedia.org/wiki/Endianness). If `false`, the file is read with little-endian endianness. If in doubt, leave this to `false` as most files are written with little-endian endianness.

**Note:** This is always reset to system endianness, which is little-endian on all supported platforms, whenever you open the file. Therefore, you must set [big_endian](class_fileaccess.md) *after* opening the file, not before.

----

## Method Descriptions

|void| **close**() [🔗](class_fileaccess.md)

Closes the currently opened file and prevents subsequent read/write operations. Use [flush()](class_fileaccess.md) to persist the data to disk without closing the file.

**Note:** **FileAccess** will automatically close when it's freed, which happens when it goes out of scope or when it gets assigned with `null`. In C# the reference must be disposed after we are done using it, this can be done with the `using` statement or calling the `Dispose` method directly.

----

[FileAccess](class_fileaccess.md) **create_temp**(mode_flags\: [ModeFlags](class_fileaccess.md), prefix\: [String](class_string.md) = "", extension\: [String](class_string.md) = "", keep\: [bool](class_bool.md) = false) |static| [🔗](class_fileaccess.md)

Creates a temporary file. This file will be freed when the returned **FileAccess** is freed.

If `prefix` is not empty, it will be prefixed to the file name, separated by a `-`.

If `extension` is not empty, it will be appended to the temporary file name.

If `keep` is `true`, the file is not deleted when the returned **FileAccess** is freed.

Returns `null` if opening the file failed. You can use [get_open_error()](class_fileaccess.md) to check the error that occurred.

----

[bool](class_bool.md) **eof_reached**() |const| [🔗](class_fileaccess.md)

Returns `true` if the file cursor has already read past the end of the file.

**Note:** `eof_reached() == false` cannot be used to check whether there is more data available. To loop while there is more data available, use:

```gdscript
while file.get_position() < file.get_length():
    # Read data
```

```csharp
while (file.GetPosition() < file.GetLength())
{
    // Read data
}
```

----

[bool](class_bool.md) **file_exists**(path\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Returns `true` if the file exists in the given path.

**Note:** Many resources types are imported (e.g. textures or sound files), and their source asset will not be included in the exported game, as only the imported version is used. See [ResourceLoader.exists()](class_resourceloader.md) for an alternative approach that takes resource remapping into account.

For a non-static, relative equivalent, use [DirAccess.file_exists()](class_diraccess.md).

----

|void| **flush**() [🔗](class_fileaccess.md)

Writes the file's buffer to disk. Flushing is automatically performed when the file is closed. This means you don't need to call [flush()](class_fileaccess.md) manually before closing a file. Still, calling [flush()](class_fileaccess.md) can be used to ensure the data is safe even if the project crashes instead of being closed gracefully.

**Note:** Only call [flush()](class_fileaccess.md) when you actually need it. Otherwise, it will decrease performance due to constant disk writes.

----

[int](class_int.md) **get_8**() |const| [🔗](class_fileaccess.md)

Returns the next 8 bits from the file as an integer. This advances the file cursor by 1 byte. See [store_8()](class_fileaccess.md) for details on what values can be stored and retrieved this way.

----

[int](class_int.md) **get_16**() |const| [🔗](class_fileaccess.md)

Returns the next 16 bits from the file as an integer. This advances the file cursor by 2 bytes. See [store_16()](class_fileaccess.md) for details on what values can be stored and retrieved this way.

----

[int](class_int.md) **get_32**() |const| [🔗](class_fileaccess.md)

Returns the next 32 bits from the file as an integer. This advances the file cursor by 4 bytes. See [store_32()](class_fileaccess.md) for details on what values can be stored and retrieved this way.

----

[int](class_int.md) **get_64**() |const| [🔗](class_fileaccess.md)

Returns the next 64 bits from the file as an integer. This advances the file cursor by 8 bytes. See [store_64()](class_fileaccess.md) for details on what values can be stored and retrieved this way.

----

[int](class_int.md) **get_access_time**(file\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Returns the last time the `file` was accessed in Unix timestamp format, or `0` on error. This Unix timestamp can be converted to another format using the [Time](class_time.md) singleton.

----

[String](class_string.md) **get_as_text**() |const| [🔗](class_fileaccess.md)

Returns the whole file as a [String](class_string.md). Text is interpreted as being UTF-8 encoded. This ignores the file cursor and does not affect it.

----

[PackedByteArray](class_packedbytearray.md) **get_buffer**(length\: [int](class_int.md)) |const| [🔗](class_fileaccess.md)

Returns next `length` bytes of the file as a [PackedByteArray](class_packedbytearray.md). This advances the file cursor by `length` bytes.

----

[PackedStringArray](class_packedstringarray.md) **get_csv_line**(delim\: [String](class_string.md) = ",") |const| [🔗](class_fileaccess.md)

Returns the next value of the file in CSV (Comma-Separated Values) format. You can pass a different delimiter `delim` to use other than the default `","` (comma). This delimiter must be one-character long, and cannot be a double quotation mark.

Text is interpreted as being UTF-8 encoded. Text values must be enclosed in double quotes if they include the delimiter character. Double quotes within a text value can be escaped by doubling their occurrence. This advances the file cursor to after the newline character at the end of the line.

For example, the following CSV lines are valid and will be properly parsed as two strings each:

```text
Alice,"Hello, Bob!"
Bob,Alice! What a surprise!
Alice,"I thought you'd reply with ""Hello, world""."
```

Note how the second line can omit the enclosing quotes as it does not include the delimiter. However it *could* very well use quotes, it was only written without for demonstration purposes. The third line must use `""` for each quotation mark that needs to be interpreted as such instead of the end of a text value.

----

[float](class_float.md) **get_double**() |const| [🔗](class_fileaccess.md)

Returns the next 64 bits from the file as a floating-point number. This advances the file cursor by 8 bytes.

----

[Error](class_@globalscope.md) **get_error**() |const| [🔗](class_fileaccess.md)

Returns the last error that happened when trying to perform operations. Compare with the `ERR_FILE_*` constants from [Error](class_@globalscope.md).

----

[PackedByteArray](class_packedbytearray.md) **get_extended_attribute**(file\: [String](class_string.md), attribute_name\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Reads the file extended attribute with name `attribute_name` as a byte array.

**Note:** This method is implemented on Linux, macOS, and Windows.

**Note:** Extended attributes support depends on the file system. Attributes will be lost when the file is moved between incompatible file systems.

**Note:** On Linux, only "user" namespace attributes are accessible, namespace prefix should not be included.

**Note:** On Windows, alternate data streams are used to store extended attributes.

----

[String](class_string.md) **get_extended_attribute_string**(file\: [String](class_string.md), attribute_name\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Reads the file extended attribute with name `attribute_name` as a UTF-8 encoded string.

**Note:** This method is implemented on Linux, macOS, and Windows.

**Note:** Extended attributes support depends on the file system. Attributes will be lost when the file is moved between incompatible file systems.

**Note:** On Linux, only "user" namespace attributes are accessible, namespace prefix should not be included.

**Note:** On Windows, alternate data streams are used to store extended attributes.

----

[PackedStringArray](class_packedstringarray.md) **get_extended_attributes_list**(file\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Returns a list of file extended attributes.

**Note:** This method is implemented on Linux, macOS, and Windows.

**Note:** Extended attributes support depends on the file system. Attributes will be lost when the file is moved between incompatible file systems.

**Note:** On Linux, only "user" namespace attributes are accessible, namespace prefix should not be included.

**Note:** On Windows, alternate data streams are used to store extended attributes.

----

[PackedByteArray](class_packedbytearray.md) **get_file_as_bytes**(path\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Returns the whole `path` file contents as a [PackedByteArray](class_packedbytearray.md) without any decoding.

Returns an empty [PackedByteArray](class_packedbytearray.md) if an error occurred while opening the file. You can use [get_open_error()](class_fileaccess.md) to check the error that occurred.

----

[String](class_string.md) **get_file_as_string**(path\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Returns the whole `path` file contents as a [String](class_string.md). Text is interpreted as being UTF-8 encoded.

Returns an empty [String](class_string.md) if an error occurred while opening the file. You can use [get_open_error()](class_fileaccess.md) to check the error that occurred.

----

[float](class_float.md) **get_float**() |const| [🔗](class_fileaccess.md)

Returns the next 32 bits from the file as a floating-point number. This advances the file cursor by 4 bytes.

----

[float](class_float.md) **get_half**() |const| [🔗](class_fileaccess.md)

Returns the next 16 bits from the file as a half-precision floating-point number. This advances the file cursor by 2 bytes.

----

[bool](class_bool.md) **get_hidden_attribute**(file\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Returns `true` if the **hidden** attribute is set on the file at the given path.

**Note:** This method is implemented on iOS, BSD, macOS, and Windows.

----

[int](class_int.md) **get_length**() |const| [🔗](class_fileaccess.md)

Returns the size of the file in bytes. For a pipe, returns the number of bytes available for reading from the pipe.

----

[String](class_string.md) **get_line**() |const| [🔗](class_fileaccess.md)

Returns the next line of the file as a [String](class_string.md). The returned string doesn't include newline (`\n`) or carriage return (`\r`) characters, but does include any other leading or trailing whitespace. This advances the file cursor to after the newline character at the end of the line.

Text is interpreted as being UTF-8 encoded.

----

[String](class_string.md) **get_md5**(path\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Returns an MD5 String representing the file at the given path or an empty [String](class_string.md) on failure.

----

[int](class_int.md) **get_modified_time**(file\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Returns the last time the `file` was modified in Unix timestamp format, or `0` on error. This Unix timestamp can be converted to another format using the [Time](class_time.md) singleton.

----

[Error](class_@globalscope.md) **get_open_error**() |static| [🔗](class_fileaccess.md)

Returns the result of the last [open()](class_fileaccess.md) call in the current thread.

----

[String](class_string.md) **get_pascal_string**() [🔗](class_fileaccess.md)

Returns a [String](class_string.md) saved in Pascal format from the file, meaning that the length of the string is explicitly stored at the start. See [store_pascal_string()](class_fileaccess.md). This may include newline characters. The file cursor is advanced after the bytes read.

Text is interpreted as being UTF-8 encoded.

----

[String](class_string.md) **get_path**() |const| [🔗](class_fileaccess.md)

Returns the path as a [String](class_string.md) for the current open file.

----

[String](class_string.md) **get_path_absolute**() |const| [🔗](class_fileaccess.md)

Returns the absolute path as a [String](class_string.md) for the current open file.

----

[int](class_int.md) **get_position**() |const| [🔗](class_fileaccess.md)

Returns the file cursor's position in bytes from the beginning of the file. This is the file reading/writing cursor set by [seek()](class_fileaccess.md) or [seek_end()](class_fileaccess.md) and advanced by read/write operations.

----

[bool](class_bool.md) **get_read_only_attribute**(file\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Returns `true` if the **read only** attribute is set on the file at the given path.

**Note:** This method is implemented on iOS, BSD, macOS, and Windows.

----

[float](class_float.md) **get_real**() |const| [🔗](class_fileaccess.md)

Returns the next bits from the file as a floating-point number. This advances the file cursor by either 4 or 8 bytes, depending on the precision used by the Godot build that saved the file.

If the file was saved by a Godot build compiled with the `precision=single` option (the default), the number of read bits for that file is 32. Otherwise, if compiled with the `precision=double` option, the number of read bits is 64.

----

[String](class_string.md) **get_sha256**(path\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Returns an SHA-256 [String](class_string.md) representing the file at the given path or an empty [String](class_string.md) on failure.

----

[int](class_int.md) **get_size**(file\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Returns the size of the file at the given path, in bytes, or `-1` on error.

----

|bitfield|\[[UnixPermissionFlags](class_fileaccess.md)\] **get_unix_permissions**(file\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Returns the UNIX permissions of the file at the given path.

**Note:** This method is implemented on iOS, Linux/BSD, and macOS.

----

[Variant](class_variant.md) **get_var**(allow_objects\: [bool](class_bool.md) = false) |const| [🔗](class_fileaccess.md)

Returns the next [Variant](class_variant.md) value from the file. If `allow_objects` is `true`, decoding objects is allowed. This advances the file cursor by the number of bytes read.

Internally, this uses the same decoding mechanism as the [@GlobalScope.bytes_to_var()](class_@globalscope.md) method, as described in the [Binary serialization API](../tutorials/io/binary_serialization_api.md) documentation.

**Warning:** Deserialized objects can contain code which gets executed. Do not use this option if the serialized object comes from untrusted sources to avoid potential security threats such as remote code execution.

----

[bool](class_bool.md) **is_open**() |const| [🔗](class_fileaccess.md)

Returns `true` if the file is currently opened.

----

[FileAccess](class_fileaccess.md) **open**(path\: [String](class_string.md), flags\: [ModeFlags](class_fileaccess.md)) |static| [🔗](class_fileaccess.md)

Creates a new **FileAccess** object and opens the file for writing or reading, depending on the flags.

Returns `null` if opening the file failed. You can use [get_open_error()](class_fileaccess.md) to check the error that occurred.

----

[FileAccess](class_fileaccess.md) **open_compressed**(path\: [String](class_string.md), mode_flags\: [ModeFlags](class_fileaccess.md), compression_mode\: [CompressionMode](class_fileaccess.md) = 0) |static| [🔗](class_fileaccess.md)

Creates a new **FileAccess** object and opens a compressed file for reading or writing.

**Note:** [open_compressed()](class_fileaccess.md) can only read files that were saved by Godot, not third-party compression formats. See [GitHub issue #28999](https://github.com/godotengine/godot/issues/28999) for a workaround.

Returns `null` if opening the file failed. You can use [get_open_error()](class_fileaccess.md) to check the error that occurred.

----

[FileAccess](class_fileaccess.md) **open_encrypted**(path\: [String](class_string.md), mode_flags\: [ModeFlags](class_fileaccess.md), key\: [PackedByteArray](class_packedbytearray.md), iv\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray()) |static| [🔗](class_fileaccess.md)

Creates a new **FileAccess** object and opens an encrypted file in write or read mode. You need to pass a binary key to encrypt/decrypt it.

**Note:** The provided key must be 32 bytes long.

Returns `null` if opening the file failed. You can use [get_open_error()](class_fileaccess.md) to check the error that occurred.

----

[FileAccess](class_fileaccess.md) **open_encrypted_with_pass**(path\: [String](class_string.md), mode_flags\: [ModeFlags](class_fileaccess.md), pass\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Creates a new **FileAccess** object and opens an encrypted file in write or read mode. You need to pass a password to encrypt/decrypt it.

Returns `null` if opening the file failed. You can use [get_open_error()](class_fileaccess.md) to check the error that occurred.

----

[Error](class_@globalscope.md) **remove_extended_attribute**(file\: [String](class_string.md), attribute_name\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Removes file extended attribute with name `attribute_name`.

**Note:** This method is implemented on Linux, macOS, and Windows.

**Note:** Extended attributes support depends on the file system. Attributes will be lost when the file is moved between incompatible file systems.

**Note:** On Linux, only "user" namespace attributes are accessible, namespace prefix should not be included.

**Note:** On Windows, alternate data streams are used to store extended attributes.

----

[Error](class_@globalscope.md) **resize**(length\: [int](class_int.md)) [🔗](class_fileaccess.md)

Resizes the file to a specified length. The file must be open in a mode that permits writing. If the file is extended, NUL characters are appended. If the file is truncated, all data from the end file to the original length of the file is lost.

----

|void| **seek**(position\: [int](class_int.md)) [🔗](class_fileaccess.md)

Sets the file cursor to the specified position in bytes, from the beginning of the file. This changes the value returned by [get_position()](class_fileaccess.md).

----

|void| **seek_end**(position\: [int](class_int.md) = 0) [🔗](class_fileaccess.md)

Sets the file cursor to the specified position in bytes, from the end of the file. This changes the value returned by [get_position()](class_fileaccess.md).

**Note:** This is an offset, so you should use negative numbers otherwise the file cursor will move past the end of the file.

----

[Error](class_@globalscope.md) **set_extended_attribute**(file\: [String](class_string.md), attribute_name\: [String](class_string.md), data\: [PackedByteArray](class_packedbytearray.md)) |static| [🔗](class_fileaccess.md)

Writes file extended attribute with name `attribute_name` as a byte array.

**Note:** This method is implemented on Linux, macOS, and Windows.

**Note:** Extended attributes support depends on the file system. Attributes will be lost when the file is moved between incompatible file systems.

**Note:** On Linux, only "user" namespace attributes are accessible, namespace prefix should not be included.

**Note:** On Windows, alternate data streams are used to store extended attributes.

----

[Error](class_@globalscope.md) **set_extended_attribute_string**(file\: [String](class_string.md), attribute_name\: [String](class_string.md), data\: [String](class_string.md)) |static| [🔗](class_fileaccess.md)

Writes file extended attribute with name `attribute_name` as a UTF-8 encoded string.

**Note:** This method is implemented on Linux, macOS, and Windows.

**Note:** Extended attributes support depends on the file system. Attributes will be lost when the file is moved between incompatible file systems.

**Note:** On Linux, only "user" namespace attributes are accessible, namespace prefix should not be included.

**Note:** On Windows, alternate data streams are used to store extended attributes.

----

[Error](class_@globalscope.md) **set_hidden_attribute**(file\: [String](class_string.md), hidden\: [bool](class_bool.md)) |static| [🔗](class_fileaccess.md)

Sets file **hidden** attribute.

**Note:** This method is implemented on iOS, BSD, macOS, and Windows.

----

[Error](class_@globalscope.md) **set_read_only_attribute**(file\: [String](class_string.md), ro\: [bool](class_bool.md)) |static| [🔗](class_fileaccess.md)

Sets file **read only** attribute.

**Note:** This method is implemented on iOS, BSD, macOS, and Windows.

----

[Error](class_@globalscope.md) **set_unix_permissions**(file\: [String](class_string.md), permissions\: |bitfield|\[[UnixPermissionFlags](class_fileaccess.md)\]) |static| [🔗](class_fileaccess.md)

Sets file UNIX permissions.

**Note:** This method is implemented on iOS, Linux/BSD, and macOS.

----

[bool](class_bool.md) **store_8**(value\: [int](class_int.md)) [🔗](class_fileaccess.md)

Stores an integer as 8 bits in the file. This advances the file cursor by 1 byte. Returns `true` if the operation is successful.

**Note:** The `value` should lie in the interval `[0, 255]`. Any other value will overflow and wrap around.

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

To store a signed integer, use [store_64()](class_fileaccess.md), or convert it manually (see [store_16()](class_fileaccess.md) for an example).

----

[bool](class_bool.md) **store_16**(value\: [int](class_int.md)) [🔗](class_fileaccess.md)

Stores an integer as 16 bits in the file. This advances the file cursor by 2 bytes. Returns `true` if the operation is successful.

**Note:** The `value` should lie in the interval `[0, 2^16 - 1]`. Any other value will overflow and wrap around.

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

To store a signed integer, use [store_64()](class_fileaccess.md) or store a signed integer from the interval `[-2^15, 2^15 - 1]` (i.e. keeping one bit for the signedness) and compute its sign manually when reading. For example:

```gdscript
const MAX_15B = 1 << 15
const MAX_16B = 1 << 16

func unsigned16_to_signed(unsigned):
    return (unsigned + MAX_15B) % MAX_16B - MAX_15B

func _ready():
    var f = FileAccess.open("user://file.dat", FileAccess.WRITE_READ)
    f.store_16(-42) # This wraps around and stores 65494 (2^16 - 42).
    f.store_16(121) # In bounds, will store 121.
    f.seek(0) # Go back to start to read the stored value.
    var read1 = f.get_16() # 65494
    var read2 = f.get_16() # 121
    var converted1 = unsigned16_to_signed(read1) # -42
    var converted2 = unsigned16_to_signed(read2) # 121
```

```csharp
public override void _Ready()
{
    using var f = FileAccess.Open("user://file.dat", FileAccess.ModeFlags.WriteRead);
    f.Store16(unchecked((ushort)-42)); // This wraps around and stores 65494 (2^16 - 42).
    f.Store16(121); // In bounds, will store 121.
    f.Seek(0); // Go back to start to read the stored value.
    ushort read1 = f.Get16(); // 65494
    ushort read2 = f.Get16(); // 121
    short converted1 = (short)read1; // -42
    short converted2 = (short)read2; // 121
}
```

----

[bool](class_bool.md) **store_32**(value\: [int](class_int.md)) [🔗](class_fileaccess.md)

Stores an integer as 32 bits in the file. This advances the file cursor by 4 bytes. Returns `true` if the operation is successful.

**Note:** The `value` should lie in the interval `[0, 2^32 - 1]`. Any other value will overflow and wrap around.

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

To store a signed integer, use [store_64()](class_fileaccess.md), or convert it manually (see [store_16()](class_fileaccess.md) for an example).

----

[bool](class_bool.md) **store_64**(value\: [int](class_int.md)) [🔗](class_fileaccess.md)

Stores an integer as 64 bits in the file. This advances the file cursor by 8 bytes. Returns `true` if the operation is successful.

**Note:** The `value` must lie in the interval `[-2^63, 2^63 - 1]` (i.e. be a valid [int](class_int.md) value).

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

----

[bool](class_bool.md) **store_buffer**(buffer\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_fileaccess.md)

Stores the given array of bytes in the file. This advances the file cursor by the number of bytes written. Returns `true` if the operation is successful.

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

----

[bool](class_bool.md) **store_csv_line**(values\: [PackedStringArray](class_packedstringarray.md), delim\: [String](class_string.md) = ",") [🔗](class_fileaccess.md)

Stores the given [PackedStringArray](class_packedstringarray.md) in the file as a line formatted in the CSV (Comma-Separated Values) format. You can pass a different delimiter `delim` to use other than the default `","` (comma). This delimiter must be one-character long.

Text will be encoded as UTF-8. Returns `true` if the operation is successful.

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

----

[bool](class_bool.md) **store_double**(value\: [float](class_float.md)) [🔗](class_fileaccess.md)

Stores a floating-point number as 64 bits in the file. This advances the file cursor by 8 bytes. Returns `true` if the operation is successful.

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

----

[bool](class_bool.md) **store_float**(value\: [float](class_float.md)) [🔗](class_fileaccess.md)

Stores a floating-point number as 32 bits in the file. This advances the file cursor by 4 bytes. Returns `true` if the operation is successful.

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

----

[bool](class_bool.md) **store_half**(value\: [float](class_float.md)) [🔗](class_fileaccess.md)

Stores a half-precision floating-point number as 16 bits in the file. This advances the file cursor by 2 bytes. Returns `true` if the operation is successful.

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

----

[bool](class_bool.md) **store_line**(line\: [String](class_string.md)) [🔗](class_fileaccess.md)

Stores `line` in the file followed by a newline character (`\n`), encoding the text as UTF-8. This advances the file cursor by the length of the line, after the newline character. The amount of bytes written depends on the UTF-8 encoded bytes, which may be different from [String.length()](class_string.md) which counts the number of UTF-32 codepoints. Returns `true` if the operation is successful.

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

----

[bool](class_bool.md) **store_pascal_string**(string\: [String](class_string.md)) [🔗](class_fileaccess.md)

Stores the given [String](class_string.md) as a line in the file in Pascal format (i.e. also store the length of the string). Text will be encoded as UTF-8. This advances the file cursor by the number of bytes written depending on the UTF-8 encoded bytes, which may be different from [String.length()](class_string.md) which counts the number of UTF-32 codepoints. Returns `true` if the operation is successful.

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

----

[bool](class_bool.md) **store_real**(value\: [float](class_float.md)) [🔗](class_fileaccess.md)

Stores a floating-point number in the file. This advances the file cursor by either 4 or 8 bytes, depending on the precision used by the current Godot build.

If using a Godot build compiled with the `precision=single` option (the default), this method will save a 32-bit float. Otherwise, if compiled with the `precision=double` option, this will save a 64-bit float. Returns `true` if the operation is successful.

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

----

[bool](class_bool.md) **store_string**(string\: [String](class_string.md)) [🔗](class_fileaccess.md)

Stores `string` in the file without a newline character (`\n`), encoding the text as UTF-8. This advances the file cursor by the length of the string in UTF-8 encoded bytes, which may be different from [String.length()](class_string.md) which counts the number of UTF-32 codepoints. Returns `true` if the operation is successful.

**Note:** This method is intended to be used to write text files. The string is stored as a UTF-8 encoded buffer without string length or terminating zero, which means that it can't be loaded back easily. If you want to store a retrievable string in a binary file, consider using [store_pascal_string()](class_fileaccess.md) instead. For retrieving strings from a text file, you can use `get_buffer(length).get_string_from_utf8()` (if you know the length) or [get_as_text()](class_fileaccess.md).

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.

----

[bool](class_bool.md) **store_var**(value\: [Variant](class_variant.md), full_objects\: [bool](class_bool.md) = false) [🔗](class_fileaccess.md)

Stores any Variant value in the file. If `full_objects` is `true`, encoding objects is allowed (and can potentially include code). This advances the file cursor by the number of bytes written. Returns `true` if the operation is successful.

Internally, this uses the same encoding mechanism as the [@GlobalScope.var_to_bytes()](class_@globalscope.md) method, as described in the [Binary serialization API](../tutorials/io/binary_serialization_api.md) documentation.

**Note:** Not all properties are included. Only properties that are configured with the [@GlobalScope.PROPERTY_USAGE_STORAGE](class_@globalscope.md) flag set will be serialized. You can add a new usage flag to a property by overriding the [Object._get_property_list()](class_object.md) method in your class. You can also check how property usage is configured by calling [Object._get_property_list()](class_object.md). See [PropertyUsageFlags](class_@globalscope.md) for the possible usage flags.

**Note:** If an error occurs, the resulting value of the file position indicator is indeterminate.
