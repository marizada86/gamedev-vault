---
title: "GDScriptLanguageProtocol"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gdscriptlanguageprotocol.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gdscriptlanguageprotocol.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gdscriptlanguageprotocol.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d23efce92171975d3fdfd797b26ad6673fba089d058888e2f118a36bf58c80d0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GDScriptLanguageProtocol

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [JSONRPC](class_jsonrpc.md) **<** [Object](class_object.md)

GDScript language server.

## Description

Provides access to certain features that are implemented in the language server.

**Note:** This class is not a language server client that can be used to access LSP functionality. It only provides access to a limited set of features that is implemented using the same technical foundation as the language server.

## Methods

| [GDScriptTextDocument](class_gdscripttextdocument.md) | [get_text_document](class_gdscriptlanguageprotocol.md)() |
| --- | --- |
| [GDScriptWorkspace](class_gdscriptworkspace.md) | [get_workspace](class_gdscriptlanguageprotocol.md)() |
| [Variant](class_variant.md) | [initialize](class_gdscriptlanguageprotocol.md)(params\: [Dictionary](class_dictionary.md)) |
| \|void\| | [initialized](class_gdscriptlanguageprotocol.md)(params\: [Variant](class_variant.md)) |
| [bool](class_bool.md) | [is_initialized](class_gdscriptlanguageprotocol.md)() \|const\| |
| [bool](class_bool.md) | [is_smart_resolve_enabled](class_gdscriptlanguageprotocol.md)() \|const\| |
| \|void\| | [notify_client](class_gdscriptlanguageprotocol.md)(method\: [String](class_string.md), params\: [Variant](class_variant.md) = null, client_id\: [int](class_int.md) = -1) |
| [Error](class_@globalscope.md) | [on_client_connected](class_gdscriptlanguageprotocol.md)() |
| \|void\| | [on_client_disconnected](class_gdscriptlanguageprotocol.md)(client_id\: [int](class_int.md)) |

----

## Method Descriptions

[GDScriptTextDocument](class_gdscripttextdocument.md) **get_text_document**() [🔗](class_gdscriptlanguageprotocol.md)

**Deprecated:** [GDScriptTextDocument](class_gdscripttextdocument.md) is deprecated.

Returns the language server's [GDScriptTextDocument](class_gdscripttextdocument.md) instance.

----

[GDScriptWorkspace](class_gdscriptworkspace.md) **get_workspace**() [🔗](class_gdscriptlanguageprotocol.md)

Returns the language server's [GDScriptWorkspace](class_gdscriptworkspace.md) instance.

----

[Variant](class_variant.md) **initialize**(params\: [Dictionary](class_dictionary.md)) [🔗](class_gdscriptlanguageprotocol.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

|void| **initialized**(params\: [Variant](class_variant.md)) [🔗](class_gdscriptlanguageprotocol.md)

**Deprecated:** Accessing LSP endpoints directly might lead to unwanted side effects. Connect to the server via TCP, like a regular language server client.

----

[bool](class_bool.md) **is_initialized**() |const| [🔗](class_gdscriptlanguageprotocol.md)

Returns `true` if the language server was initialized by a language server client, `false` otherwise.

----

[bool](class_bool.md) **is_smart_resolve_enabled**() |const| [🔗](class_gdscriptlanguageprotocol.md)

Returns `true` if the language server is providing the smart resolve feature, `false` otherwise. The feature can be configured through the editor settings.

----

|void| **notify_client**(method\: [String](class_string.md), params\: [Variant](class_variant.md) = null, client_id\: [int](class_int.md) = -1) [🔗](class_gdscriptlanguageprotocol.md)

**Deprecated:** Might result in unwanted side effects for connected clients.

----

[Error](class_@globalscope.md) **on_client_connected**() [🔗](class_gdscriptlanguageprotocol.md)

**Deprecated:** Might result in unwanted side effects for connected clients.

----

|void| **on_client_disconnected**(client_id\: [int](class_int.md)) [🔗](class_gdscriptlanguageprotocol.md)

**Deprecated:** Might result in unwanted side effects for connected clients.
