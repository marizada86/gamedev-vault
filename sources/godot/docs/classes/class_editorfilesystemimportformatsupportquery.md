---
title: "EditorFileSystemImportFormatSupportQuery"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorfilesystemimportformatsupportquery.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorfilesystemimportformatsupportquery.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorfilesystemimportformatsupportquery.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f2e140f1fa433bc2aecc1e60631dd1569b59238c0ea52aa502e32545a45f4591
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorFileSystemImportFormatSupportQuery

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Used to query and configure import format support.

## Description

This class is used to query and configure a certain import format. It is used in conjunction with asset format import plugins.

## Methods

| [PackedStringArray](class_packedstringarray.md) | [_get_file_extensions](class_editorfilesystemimportformatsupportquery.md)() \|virtual\| \|required\| \|const\| |
| --- | --- |
| [bool](class_bool.md) | [_is_active](class_editorfilesystemimportformatsupportquery.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_query](class_editorfilesystemimportformatsupportquery.md)() \|virtual\| \|required\| \|const\| |

----

## Method Descriptions

[PackedStringArray](class_packedstringarray.md) **_get_file_extensions**() |virtual| |required| |const| [🔗](class_editorfilesystemimportformatsupportquery.md)

Return the file extensions supported.

----

[bool](class_bool.md) **_is_active**() |virtual| |required| |const| [🔗](class_editorfilesystemimportformatsupportquery.md)

Return whether this importer is active.

----

[bool](class_bool.md) **_query**() |virtual| |required| |const| [🔗](class_editorfilesystemimportformatsupportquery.md)

Query support. Return `false` if import must not continue.
