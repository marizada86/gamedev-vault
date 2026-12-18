---
title: "GDScriptWorkspace"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gdscriptworkspace.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gdscriptworkspace.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gdscriptworkspace.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 47082c05b25c935a31a150be496256cb8d40a28aa80c203f9980d7f5c102ddec
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GDScriptWorkspace

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Workspace related language server functionality.

## Description

Provides language server functionality related to the workspace.

## Methods

| \|void\| | [apply_new_signal](class_gdscriptworkspace.md)(obj\: [Object](class_object.md), function\: [String](class_string.md), args\: [PackedStringArray](class_packedstringarray.md)) |
| --- | --- |
| \|void\| | [didDeleteFiles](class_gdscriptworkspace.md)(params\: [Dictionary](class_dictionary.md)) |
| [Dictionary](class_dictionary.md) | [generate_script_api](class_gdscriptworkspace.md)(path\: [String](class_string.md)) |
| [String](class_string.md) | [get_file_path](class_gdscriptworkspace.md)(uri\: [String](class_string.md)) |
| [String](class_string.md) | [get_file_uri](class_gdscriptworkspace.md)(path\: [String](class_string.md)) \|const\| |
| [Error](class_@globalscope.md) | [parse_local_script](class_gdscriptworkspace.md)(path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [parse_script](class_gdscriptworkspace.md)(path\: [String](class_string.md), content\: [String](class_string.md)) |
| \|void\| | [publish_diagnostics](class_gdscriptworkspace.md)(path\: [String](class_string.md)) |

----

## Method Descriptions

|void| **apply_new_signal**(obj\: [Object](class_object.md), function\: [String](class_string.md), args\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_gdscriptworkspace.md)

**Deprecated:** Might result in unwanted side effects for connected clients.

----

|void| **didDeleteFiles**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscriptworkspace.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

[Dictionary](class_dictionary.md) **generate_script_api**(path\: [String](class_string.md)) [🔗](class_gdscriptworkspace.md)

Returns the interface of the script in a machine-readable format.

----

[String](class_string.md) **get_file_path**(uri\: [String](class_string.md)) [🔗](class_gdscriptworkspace.md)

Converts a URI to a file path.

----

[String](class_string.md) **get_file_uri**(path\: [String](class_string.md)) |const| [🔗](class_gdscriptworkspace.md)

Converts a file path to a URI.

----

[Error](class_@globalscope.md) **parse_local_script**(path\: [String](class_string.md)) [🔗](class_gdscriptworkspace.md)

**Deprecated:** Might result in unwanted side effects for connected clients.

----

[Error](class_@globalscope.md) **parse_script**(path\: [String](class_string.md), content\: [String](class_string.md)) [🔗](class_gdscriptworkspace.md)

**Deprecated:** Might result in unwanted side effects for connected clients.

----

|void| **publish_diagnostics**(path\: [String](class_string.md)) [🔗](class_gdscriptworkspace.md)

**Deprecated:** Might result in unwanted side effects for connected clients.
