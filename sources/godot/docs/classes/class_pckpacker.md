---
title: "PCKPacker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_pckpacker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_pckpacker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_pckpacker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c2e7143f85d14d46069d6d2f5298659a80ccad825c7a50bba9486654ee6f2e37
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PCKPacker

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Creates packages that can be loaded into a running project.

## Description

The **PCKPacker** is used to create packages that can be loaded into a running project using [ProjectSettings.load_resource_pack()](class_projectsettings.md).

```gdscript
var packer = PCKPacker.new()
packer.pck_start("test.pck")
packer.add_file("res://text.txt", "text.txt")
packer.flush()
```

```csharp
var packer = new PckPacker();
packer.PckStart("test.pck");
packer.AddFile("res://text.txt", "text.txt");
packer.Flush();
```

The above **PCKPacker** creates package `test.pck`, then adds a file named `text.txt` at the root of the package.

**Note:** PCK is Godot's own pack file format. To create ZIP archives that can be read by any program, use [ZIPPacker](class_zippacker.md) instead.

## Methods

| [Error](class_@globalscope.md) | [add_file](class_pckpacker.md)(target_path\: [String](class_string.md), source_path\: [String](class_string.md), encrypt\: [bool](class_bool.md) = false) |
| --- | --- |
| [Error](class_@globalscope.md) | [add_file_from_buffer](class_pckpacker.md)(target_path\: [String](class_string.md), data\: [PackedByteArray](class_packedbytearray.md), encrypt\: [bool](class_bool.md) = false) |
| [Error](class_@globalscope.md) | [add_file_removal](class_pckpacker.md)(target_path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [flush](class_pckpacker.md)(verbose\: [bool](class_bool.md) = false) |
| [Error](class_@globalscope.md) | [pck_start](class_pckpacker.md)(pck_path\: [String](class_string.md), alignment\: [int](class_int.md) = 32, key\: [String](class_string.md) = "0000000000000000000000000000000000000000000000000000000000000000", encrypt_directory\: [bool](class_bool.md) = false) |

----

## Method Descriptions

[Error](class_@globalscope.md) **add_file**(target_path\: [String](class_string.md), source_path\: [String](class_string.md), encrypt\: [bool](class_bool.md) = false) [🔗](class_pckpacker.md)

Adds the `source_path` file to the current PCK package at the `target_path` internal path. The `res://` prefix for `target_path` is optional and stripped internally. File content is immediately written to the PCK.

----

[Error](class_@globalscope.md) **add_file_from_buffer**(target_path\: [String](class_string.md), data\: [PackedByteArray](class_packedbytearray.md), encrypt\: [bool](class_bool.md) = false) [🔗](class_pckpacker.md)

Adds the `data` to the current PCK package at the `target_path` internal path. The `res://` prefix for `target_path` is optional and stripped internally. File content is immediately written to the PCK.

----

[Error](class_@globalscope.md) **add_file_removal**(target_path\: [String](class_string.md)) [🔗](class_pckpacker.md)

Registers a file removal of the `target_path` internal path to the PCK. This is mainly used for patches. If the file at this path has been loaded from a previous PCK, it will be removed. The `res://` prefix for `target_path` is optional and stripped internally.

----

[Error](class_@globalscope.md) **flush**(verbose\: [bool](class_bool.md) = false) [🔗](class_pckpacker.md)

Writes the file directory and closes the PCK. If `verbose` is `true`, a list of files added will be printed to the console for easier debugging.

**Note:** **PCKPacker** will automatically flush when it's freed, which happens when it goes out of scope or when it gets assigned with `null`. In C# the reference must be disposed after use, either with the `using` statement or by calling the `Dispose` method directly.

----

[Error](class_@globalscope.md) **pck_start**(pck_path\: [String](class_string.md), alignment\: [int](class_int.md) = 32, key\: [String](class_string.md) = "0000000000000000000000000000000000000000000000000000000000000000", encrypt_directory\: [bool](class_bool.md) = false) [🔗](class_pckpacker.md)

Creates a new PCK file at the file path `pck_path`. The `.pck` file extension isn't added automatically, so it should be part of `pck_path` (even though it's not required).
