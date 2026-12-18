---
title: "ShaderIncludeDB"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_shaderincludedb.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_shaderincludedb.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_shaderincludedb.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4a626dae4d182642c5e82a1f99a5a4fbe7d35630524bdbe809768fc64be94d5b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ShaderIncludeDB

**Inherits:** [Object](class_object.md)

Internal database of built in shader include files.

## Description

This object contains shader fragments from Godot's internal shaders. These can be used when access to internal uniform buffers and/or internal functions is required for instance when composing compositor effects or compute shaders. Only fragments for the current rendering device are loaded.

## Methods

| [String](class_string.md) | [get_built_in_include_file](class_shaderincludedb.md)(filename\: [String](class_string.md)) \|static\| |
| --- | --- |
| [bool](class_bool.md) | [has_built_in_include_file](class_shaderincludedb.md)(filename\: [String](class_string.md)) \|static\| |
| [PackedStringArray](class_packedstringarray.md) | [list_built_in_include_files](class_shaderincludedb.md)() \|static\| |

----

## Method Descriptions

[String](class_string.md) **get_built_in_include_file**(filename\: [String](class_string.md)) |static| [🔗](class_shaderincludedb.md)

Returns the code for the built-in shader fragment. You can also access this in your shader code through `#include "filename"`.

----

[bool](class_bool.md) **has_built_in_include_file**(filename\: [String](class_string.md)) |static| [🔗](class_shaderincludedb.md)

Returns `true` if an include file with this name exists.

----

[PackedStringArray](class_packedstringarray.md) **list_built_in_include_files**() |static| [🔗](class_shaderincludedb.md)

Returns a list of built-in include files that are currently registered.
