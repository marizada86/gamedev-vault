---
title: "DirAccess"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_diraccess.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_diraccess.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_diraccess.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bfe310ce9f2e2b7489e18b340dff949e323b181566b44293ad04aa2a88f3ba7d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# DirAccess

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides methods for managing directories and their content.

## Description

This class is used to manage directories and their content, even outside of the project folder.

**DirAccess** can't be instantiated directly. Instead it is created with a static method that takes a path for which it will be opened.

Most of the methods have a static alternative that can be used without creating a **DirAccess**. Static methods only support absolute paths (including `res://` and `user://`).

```
# Standard
var dir = DirAccess.open("user://levels")
dir.make_dir("world1")
# Static
DirAccess.make_dir_absolute("user://levels/world1")
```

**Note:** Accessing project ("res://") directories once exported may behave unexpectedly as some files are converted to engine-specific formats and their original source files may not be present in the expected PCK package. Because of this, to access resources in an exported project, it is recommended to use [ResourceLoader](class_resourceloader.md) instead of [FileAccess](class_fileaccess.md).

Here is an example on how to iterate through the files of a directory:

```gdscript
func dir_contents(path):
    var dir = DirAccess.open(path)
    if dir:
        dir.list_dir_begin()
        var file_name = dir.get_next()
        while file_name != "":
            if dir.current_is_dir():
                print("Found directory: " + file_name)
            else:
                print("Found file: " + file_name)
            file_name = dir.get_next()
    else:
        print("An error occurred when trying to access the path.")
```

```csharp
public void DirContents(string path)
{
    using var dir = DirAccess.Open(path);
    if (dir != null)
    {
        dir.ListDirBegin();
        string fileName = dir.GetNext();
        while (fileName != "")
        {
            if (dir.CurrentIsDir())
            {
                GD.Print($"Found directory: {fileName}");
            }
            else
            {
                GD.Print($"Found file: {fileName}");
            }
            fileName = dir.GetNext();
        }
    }
    else
    {
        GD.Print("An error occurred when trying to access the path.");
    }
}
```

Keep in mind that file names may change or be remapped after export. If you want to see the actual resource file list as it appears in the editor, use [ResourceLoader.list_directory()](class_resourceloader.md) instead.

## Tutorials

- [File system](../tutorials/scripting/filesystem.md)

## Properties

| [bool](class_bool.md) | [include_hidden](class_diraccess.md) |
| --- | --- |
| [bool](class_bool.md) | [include_navigational](class_diraccess.md) |

## Methods

| [Error](class_@globalscope.md) | [change_dir](class_diraccess.md)(to_dir\: [String](class_string.md)) |
| --- | --- |
| [Error](class_@globalscope.md) | [copy](class_diraccess.md)(from\: [String](class_string.md), to\: [String](class_string.md), chmod_flags\: [int](class_int.md) = -1) |
| [Error](class_@globalscope.md) | [copy_absolute](class_diraccess.md)(from\: [String](class_string.md), to\: [String](class_string.md), chmod_flags\: [int](class_int.md) = -1) \|static\| |
| [Error](class_@globalscope.md) | [create_link](class_diraccess.md)(source\: [String](class_string.md), target\: [String](class_string.md)) |
| [DirAccess](class_diraccess.md) | [create_temp](class_diraccess.md)(prefix\: [String](class_string.md) = "", keep\: [bool](class_bool.md) = false) \|static\| |
| [bool](class_bool.md) | [current_is_dir](class_diraccess.md)() \|const\| |
| [bool](class_bool.md) | [dir_exists](class_diraccess.md)(path\: [String](class_string.md)) |
| [bool](class_bool.md) | [dir_exists_absolute](class_diraccess.md)(path\: [String](class_string.md)) \|static\| |
| [bool](class_bool.md) | [file_exists](class_diraccess.md)(path\: [String](class_string.md)) |
| [String](class_string.md) | [get_current_dir](class_diraccess.md)(include_drive\: [bool](class_bool.md) = true) \|const\| |
| [int](class_int.md) | [get_current_drive](class_diraccess.md)() |
| [PackedStringArray](class_packedstringarray.md) | [get_directories](class_diraccess.md)() |
| [PackedStringArray](class_packedstringarray.md) | [get_directories_at](class_diraccess.md)(path\: [String](class_string.md)) \|static\| |
| [int](class_int.md) | [get_drive_count](class_diraccess.md)() \|static\| |
| [String](class_string.md) | [get_drive_label](class_diraccess.md)(idx\: [int](class_int.md)) \|static\| |
| [String](class_string.md) | [get_drive_name](class_diraccess.md)(idx\: [int](class_int.md)) \|static\| |
| [PackedStringArray](class_packedstringarray.md) | [get_files](class_diraccess.md)() |
| [PackedStringArray](class_packedstringarray.md) | [get_files_at](class_diraccess.md)(path\: [String](class_string.md)) \|static\| |
| [String](class_string.md) | [get_filesystem_type](class_diraccess.md)() \|const\| |
| [String](class_string.md) | [get_next](class_diraccess.md)() |
| [Error](class_@globalscope.md) | [get_open_error](class_diraccess.md)() \|static\| |
| [int](class_int.md) | [get_space_left](class_diraccess.md)() |
| [bool](class_bool.md) | [is_bundle](class_diraccess.md)(path\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [is_case_sensitive](class_diraccess.md)(path\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [is_equivalent](class_diraccess.md)(path_a\: [String](class_string.md), path_b\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [is_link](class_diraccess.md)(path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [list_dir_begin](class_diraccess.md)() |
| \|void\| | [list_dir_end](class_diraccess.md)() |
| [Error](class_@globalscope.md) | [make_dir](class_diraccess.md)(path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [make_dir_absolute](class_diraccess.md)(path\: [String](class_string.md)) \|static\| |
| [Error](class_@globalscope.md) | [make_dir_recursive](class_diraccess.md)(path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [make_dir_recursive_absolute](class_diraccess.md)(path\: [String](class_string.md)) \|static\| |
| [DirAccess](class_diraccess.md) | [open](class_diraccess.md)(path\: [String](class_string.md)) \|static\| |
| [String](class_string.md) | [read_link](class_diraccess.md)(path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [remove](class_diraccess.md)(path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [remove_absolute](class_diraccess.md)(path\: [String](class_string.md)) \|static\| |
| [Error](class_@globalscope.md) | [rename](class_diraccess.md)(from\: [String](class_string.md), to\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [rename_absolute](class_diraccess.md)(from\: [String](class_string.md), to\: [String](class_string.md)) \|static\| |

----

## Property Descriptions

[bool](class_bool.md) **include_hidden** [🔗](class_diraccess.md)

- |void| **set_include_hidden**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_include_hidden**()

If `true`, hidden files are included when navigating the directory.

Affects [list_dir_begin()](class_diraccess.md), [get_directories()](class_diraccess.md) and [get_files()](class_diraccess.md).

----

[bool](class_bool.md) **include_navigational** [🔗](class_diraccess.md)

- |void| **set_include_navigational**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_include_navigational**()

If `true`, `.` and `..` are included when navigating the directory.

Affects [list_dir_begin()](class_diraccess.md) and [get_directories()](class_diraccess.md).

----

## Method Descriptions

[Error](class_@globalscope.md) **change_dir**(to_dir\: [String](class_string.md)) [🔗](class_diraccess.md)

Changes the currently opened directory to the one passed as an argument. The argument can be relative to the current directory (e.g. `newdir` or `../newdir`), or an absolute path (e.g. `/tmp/newdir` or `res://somedir/newdir`).

Returns one of the [Error](class_@globalscope.md) code constants ([@GlobalScope.OK](class_@globalscope.md) on success).

**Note:** The new directory must be within the same scope, e.g. when you had opened a directory inside `res://`, you can't change it to `user://` directory. If you need to open a directory in another access scope, use [open()](class_diraccess.md) to create a new instance instead.

----

[Error](class_@globalscope.md) **copy**(from\: [String](class_string.md), to\: [String](class_string.md), chmod_flags\: [int](class_int.md) = -1) [🔗](class_diraccess.md)

Copies the `from` file to the `to` destination. Both arguments should be paths to files, either relative or absolute. If the destination file exists and is not access-protected, it will be overwritten.

If `chmod_flags` is different than `-1`, the Unix permissions for the destination path will be set to the provided value, if available on the current operating system.

Returns one of the [Error](class_@globalscope.md) code constants ([@GlobalScope.OK](class_@globalscope.md) on success).

----

[Error](class_@globalscope.md) **copy_absolute**(from\: [String](class_string.md), to\: [String](class_string.md), chmod_flags\: [int](class_int.md) = -1) |static| [🔗](class_diraccess.md)

Static version of [copy()](class_diraccess.md). Supports only absolute paths.

----

[Error](class_@globalscope.md) **create_link**(source\: [String](class_string.md), target\: [String](class_string.md)) [🔗](class_diraccess.md)

Creates symbolic link between files or folders.

**Note:** On Windows, this method works only if the application is running with elevated privileges or Developer Mode is enabled.

**Note:** This method is implemented on macOS, Linux, and Windows.

----

[DirAccess](class_diraccess.md) **create_temp**(prefix\: [String](class_string.md) = "", keep\: [bool](class_bool.md) = false) |static| [🔗](class_diraccess.md)

Creates a temporary directory. This directory will be freed when the returned **DirAccess** is freed.

If `prefix` is not empty, it will be prefixed to the directory name, separated by a `-`.

If `keep` is `true`, the directory is not deleted when the returned **DirAccess** is freed.

Returns `null` if opening the directory failed. You can use [get_open_error()](class_diraccess.md) to check the error that occurred.

----

[bool](class_bool.md) **current_is_dir**() |const| [🔗](class_diraccess.md)

Returns whether the current item processed with the last [get_next()](class_diraccess.md) call is a directory (`.` and `..` are considered directories).

----

[bool](class_bool.md) **dir_exists**(path\: [String](class_string.md)) [🔗](class_diraccess.md)

Returns whether the target directory exists. The argument can be relative to the current directory, or an absolute path.

**Note:** The returned [bool](class_bool.md) in the editor and after exporting when used on a path in the `res://` directory may be different. Some files are converted to engine-specific formats when exported, potentially changing the directory structure.

----

[bool](class_bool.md) **dir_exists_absolute**(path\: [String](class_string.md)) |static| [🔗](class_diraccess.md)

Static version of [dir_exists()](class_diraccess.md). Supports only absolute paths.

**Note:** The returned [bool](class_bool.md) in the editor and after exporting when used on a path in the `res://` directory may be different. Some files are converted to engine-specific formats when exported, potentially changing the directory structure.

----

[bool](class_bool.md) **file_exists**(path\: [String](class_string.md)) [🔗](class_diraccess.md)

Returns whether the target file exists. The argument can be relative to the current directory, or an absolute path.

For a static equivalent, use [FileAccess.file_exists()](class_fileaccess.md).

**Note:** Many resources types are imported (e.g. textures or sound files), and their source asset will not be included in the exported game, as only the imported version is used. See [ResourceLoader.exists()](class_resourceloader.md) for an alternative approach that takes resource remapping into account.

----

[String](class_string.md) **get_current_dir**(include_drive\: [bool](class_bool.md) = true) |const| [🔗](class_diraccess.md)

Returns the absolute path to the currently opened directory (e.g. `res://folder` or `C:\tmp\folder`).

----

[int](class_int.md) **get_current_drive**() [🔗](class_diraccess.md)

Returns the currently opened directory's drive index. See [get_drive_name()](class_diraccess.md) to convert returned index to the name of the drive.

----

[PackedStringArray](class_packedstringarray.md) **get_directories**() [🔗](class_diraccess.md)

Returns a [PackedStringArray](class_packedstringarray.md) containing filenames of the directory contents, excluding files. The array is sorted alphabetically.

Affected by [include_hidden](class_diraccess.md) and [include_navigational](class_diraccess.md).

**Note:** The returned directories in the editor and after exporting in the `res://` directory may differ as some files are converted to engine-specific formats when exported.

----

[PackedStringArray](class_packedstringarray.md) **get_directories_at**(path\: [String](class_string.md)) |static| [🔗](class_diraccess.md)

Returns a [PackedStringArray](class_packedstringarray.md) containing filenames of the directory contents, excluding files, at the given `path`. The array is sorted alphabetically.

Use [get_directories()](class_diraccess.md) if you want more control of what gets included.

**Note:** The returned directories in the editor and after exporting in the `res://` directory may differ as some files are converted to engine-specific formats when exported.

----

[int](class_int.md) **get_drive_count**() |static| [🔗](class_diraccess.md)

On Windows, returns the number of drives (partitions) mounted on the current filesystem.

On macOS and Android, returns the number of mounted volumes.

On Linux, returns the number of mounted volumes and GTK 3 bookmarks.

On other platforms, the method returns 0.

----

[String](class_string.md) **get_drive_label**(idx\: [int](class_int.md)) |static| [🔗](class_diraccess.md)

On Windows, returns the label of the drive (partition) passed as an argument.

On other platforms, or if the requested drive does not exist, returns an empty String.

----

[String](class_string.md) **get_drive_name**(idx\: [int](class_int.md)) |static| [🔗](class_diraccess.md)

On Windows, returns the name of the drive (partition) passed as an argument (e.g. `C:`).

On macOS, returns the path to the mounted volume passed as an argument.

On Linux, returns the path to the mounted volume or GTK 3 bookmark passed as an argument.

On Android (API level 30+), returns the path to the mounted volume as an argument.

On other platforms, or if the requested drive does not exist, returns an empty String.

----

[PackedStringArray](class_packedstringarray.md) **get_files**() [🔗](class_diraccess.md)

Returns a [PackedStringArray](class_packedstringarray.md) containing filenames of the directory contents, excluding directories. The array is sorted alphabetically.

Affected by [include_hidden](class_diraccess.md).

**Note:** When used on a `res://` path in an exported project, only the files actually included in the PCK at the given folder level are returned. In practice, this means that since imported resources are stored in a top-level `.godot/` folder, only paths to `*.gd` and `*.import` files are returned (plus a few files such as `project.godot` or `project.binary` and the project icon). In an exported project, the list of returned files will also vary depending on whether [ProjectSettings.editor/export/convert_text_resources_to_binary](class_projectsettings.md) is `true`.

----

[PackedStringArray](class_packedstringarray.md) **get_files_at**(path\: [String](class_string.md)) |static| [🔗](class_diraccess.md)

Returns a [PackedStringArray](class_packedstringarray.md) containing filenames of the directory contents, excluding directories, at the given `path`. The array is sorted alphabetically.

Use [get_files()](class_diraccess.md) if you want more control of what gets included.

**Note:** When used on a `res://` path in an exported project, only the files included in the PCK at the given folder level are returned. In practice, this means that since imported resources are stored in a top-level `.godot/` folder, only paths to `.gd` and `.import` files are returned (plus a few other files, such as `project.godot` or `project.binary` and the project icon). In an exported project, the list of returned files will also vary depending on [ProjectSettings.editor/export/convert_text_resources_to_binary](class_projectsettings.md).

----

[String](class_string.md) **get_filesystem_type**() |const| [🔗](class_diraccess.md)

Returns file system type name of the current directory's disk. Returned values are uppercase strings like `NTFS`, `FAT32`, `EXFAT`, `APFS`, `EXT4`, `BTRFS`, and so on.

**Note:** This method is implemented on macOS, Linux, Windows and for PCK virtual file system.

----

[String](class_string.md) **get_next**() [🔗](class_diraccess.md)

Returns the next element (file or directory) in the current directory.

The name of the file or directory is returned (and not its full path). Once the stream has been fully processed, the method returns an empty [String](class_string.md) and closes the stream automatically (i.e. [list_dir_end()](class_diraccess.md) would not be mandatory in such a case).

----

[Error](class_@globalscope.md) **get_open_error**() |static| [🔗](class_diraccess.md)

Returns the result of the last [open()](class_diraccess.md) call in the current thread.

----

[int](class_int.md) **get_space_left**() [🔗](class_diraccess.md)

Returns the available space on the current directory's disk, in bytes. Returns `0` if the platform-specific method to query the available space fails.

----

[bool](class_bool.md) **is_bundle**(path\: [String](class_string.md)) |const| [🔗](class_diraccess.md)

Returns `true` if the directory is a macOS bundle.

**Note:** This method is implemented on macOS.

----

[bool](class_bool.md) **is_case_sensitive**(path\: [String](class_string.md)) |const| [🔗](class_diraccess.md)

Returns `true` if the file system or directory use case sensitive file names.

**Note:** This method is implemented on macOS, Linux (for EXT4 and F2FS filesystems only) and Windows. On other platforms, it always returns `true`.

----

[bool](class_bool.md) **is_equivalent**(path_a\: [String](class_string.md), path_b\: [String](class_string.md)) |const| [🔗](class_diraccess.md)

Returns `true` if paths `path_a` and `path_b` resolve to the same file system object. Returns `false` otherwise, even if the files are bit-for-bit identical (e.g., identical copies of the file that are not symbolic links).

----

[bool](class_bool.md) **is_link**(path\: [String](class_string.md)) [🔗](class_diraccess.md)

Returns `true` if the file or directory is a symbolic link, directory junction, or other reparse point.

**Note:** This method is implemented on macOS, Linux, and Windows.

----

[Error](class_@globalscope.md) **list_dir_begin**() [🔗](class_diraccess.md)

Initializes the stream used to list all files and directories using the [get_next()](class_diraccess.md) function, closing the currently opened stream if needed. Once the stream has been processed, it should typically be closed with [list_dir_end()](class_diraccess.md).

Affected by [include_hidden](class_diraccess.md) and [include_navigational](class_diraccess.md).

**Note:** The order of files and directories returned by this method is not deterministic, and can vary between operating systems. If you want a list of all files or folders sorted alphabetically, use [get_files()](class_diraccess.md) or [get_directories()](class_diraccess.md).

----

|void| **list_dir_end**() [🔗](class_diraccess.md)

Closes the current stream opened with [list_dir_begin()](class_diraccess.md) (whether it has been fully processed with [get_next()](class_diraccess.md) does not matter).

----

[Error](class_@globalscope.md) **make_dir**(path\: [String](class_string.md)) [🔗](class_diraccess.md)

Creates a directory. The argument can be relative to the current directory, or an absolute path. The target directory should be placed in an already existing directory (to create the full path recursively, see [make_dir_recursive()](class_diraccess.md)).

Returns one of the [Error](class_@globalscope.md) code constants ([@GlobalScope.OK](class_@globalscope.md) on success).

----

[Error](class_@globalscope.md) **make_dir_absolute**(path\: [String](class_string.md)) |static| [🔗](class_diraccess.md)

Static version of [make_dir()](class_diraccess.md). Supports only absolute paths.

----

[Error](class_@globalscope.md) **make_dir_recursive**(path\: [String](class_string.md)) [🔗](class_diraccess.md)

Creates a target directory and all necessary intermediate directories in its path, by calling [make_dir()](class_diraccess.md) recursively. The argument can be relative to the current directory, or an absolute path.

Returns one of the [Error](class_@globalscope.md) code constants ([@GlobalScope.OK](class_@globalscope.md) on success).

----

[Error](class_@globalscope.md) **make_dir_recursive_absolute**(path\: [String](class_string.md)) |static| [🔗](class_diraccess.md)

Static version of [make_dir_recursive()](class_diraccess.md). Supports only absolute paths.

----

[DirAccess](class_diraccess.md) **open**(path\: [String](class_string.md)) |static| [🔗](class_diraccess.md)

Creates a new **DirAccess** object and opens an existing directory of the filesystem. The `path` argument can be within the project tree (`res://folder`), the user directory (`user://folder`) or an absolute path of the user filesystem (e.g. `/tmp/folder` or `C:\tmp\folder`).

Returns `null` if opening the directory failed. You can use [get_open_error()](class_diraccess.md) to check the error that occurred.

----

[String](class_string.md) **read_link**(path\: [String](class_string.md)) [🔗](class_diraccess.md)

Returns target of the symbolic link.

**Note:** This method is implemented on macOS, Linux, and Windows.

----

[Error](class_@globalscope.md) **remove**(path\: [String](class_string.md)) [🔗](class_diraccess.md)

Permanently deletes the target file or an empty directory. The argument can be relative to the current directory, or an absolute path. If the target directory is not empty, the operation will fail.

If you don't want to delete the file/directory permanently, use [OS.move_to_trash()](class_os.md) instead.

Returns one of the [Error](class_@globalscope.md) code constants ([@GlobalScope.OK](class_@globalscope.md) on success).

----

[Error](class_@globalscope.md) **remove_absolute**(path\: [String](class_string.md)) |static| [🔗](class_diraccess.md)

Static version of [remove()](class_diraccess.md). Supports only absolute paths.

----

[Error](class_@globalscope.md) **rename**(from\: [String](class_string.md), to\: [String](class_string.md)) [🔗](class_diraccess.md)

Renames (move) the `from` file or directory to the `to` destination. Both arguments should be paths to files or directories, either relative or absolute. If the destination file or directory exists and is not access-protected, it will be overwritten.

Returns one of the [Error](class_@globalscope.md) code constants ([@GlobalScope.OK](class_@globalscope.md) on success).

----

[Error](class_@globalscope.md) **rename_absolute**(from\: [String](class_string.md), to\: [String](class_string.md)) |static| [🔗](class_diraccess.md)

Static version of [rename()](class_diraccess.md). Supports only absolute paths.
