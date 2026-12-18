---
title: "GDScriptTextDocument"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gdscripttextdocument.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gdscripttextdocument.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gdscripttextdocument.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d590fb96c3818f13ea474681008edcadcff0855915df659bdb974ac3973c8480
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GDScriptTextDocument

**Deprecated:** This class may be changed or removed in future versions.

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Document related language server functionality.

## Description

Provides language server functionality related to documents.

## Methods

| [Array](class_array.md) | [completion](class_gdscripttextdocument.md)(params\: [Dictionary](class_dictionary.md)) |
| --- | --- |
| [Variant](class_variant.md) | [declaration](class_gdscripttextdocument.md)(params\: [Dictionary](class_dictionary.md)) |
| [Array](class_array.md) | [definition](class_gdscripttextdocument.md)(params\: [Dictionary](class_dictionary.md)) |
| \|void\| | [didChange](class_gdscripttextdocument.md)(params\: [Variant](class_variant.md)) |
| \|void\| | [didClose](class_gdscripttextdocument.md)(params\: [Variant](class_variant.md)) |
| \|void\| | [didOpen](class_gdscripttextdocument.md)(params\: [Variant](class_variant.md)) |
| \|void\| | [didSave](class_gdscripttextdocument.md)(params\: [Variant](class_variant.md)) |
| [Array](class_array.md) | [documentLink](class_gdscripttextdocument.md)(params\: [Dictionary](class_dictionary.md)) |
| [Array](class_array.md) | [documentSymbol](class_gdscripttextdocument.md)(params\: [Dictionary](class_dictionary.md)) |
| [Variant](class_variant.md) | [hover](class_gdscripttextdocument.md)(params\: [Dictionary](class_dictionary.md)) |
| [Variant](class_variant.md) | [nativeSymbol](class_gdscripttextdocument.md)(params\: [Dictionary](class_dictionary.md)) |
| [Variant](class_variant.md) | [prepareRename](class_gdscripttextdocument.md)(params\: [Dictionary](class_dictionary.md)) |
| [Array](class_array.md) | [references](class_gdscripttextdocument.md)(params\: [Dictionary](class_dictionary.md)) |
| [Dictionary](class_dictionary.md) | [rename](class_gdscripttextdocument.md)(params\: [Dictionary](class_dictionary.md)) |
| [Dictionary](class_dictionary.md) | [resolve](class_gdscripttextdocument.md)(params\: [Dictionary](class_dictionary.md)) |
| \|void\| | [show_native_symbol_in_editor](class_gdscripttextdocument.md)(symbol_id\: [String](class_string.md)) |
| [Variant](class_variant.md) | [signatureHelp](class_gdscripttextdocument.md)(params\: [Dictionary](class_dictionary.md)) |
| \|void\| | [willSaveWaitUntil](class_gdscripttextdocument.md)(params\: [Variant](class_variant.md)) |

----

## Method Descriptions

[Array](class_array.md) **completion**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

[Variant](class_variant.md) **declaration**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

[Array](class_array.md) **definition**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

|void| **didChange**(params\: [Variant](class_variant.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

|void| **didClose**(params\: [Variant](class_variant.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

|void| **didOpen**(params\: [Variant](class_variant.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

|void| **didSave**(params\: [Variant](class_variant.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

[Array](class_array.md) **documentLink**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

[Array](class_array.md) **documentSymbol**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

[Variant](class_variant.md) **hover**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

[Variant](class_variant.md) **nativeSymbol**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

[Variant](class_variant.md) **prepareRename**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

[Array](class_array.md) **references**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

[Dictionary](class_dictionary.md) **rename**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

[Dictionary](class_dictionary.md) **resolve**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

|void| **show_native_symbol_in_editor**(symbol_id\: [String](class_string.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Use [ScriptEditor.goto_help()](class_scripteditor.md) instead.

----

[Variant](class_variant.md) **signatureHelp**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

|void| **willSaveWaitUntil**(params\: [Variant](class_variant.md)) [🔗](class_gdscripttextdocument.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.
