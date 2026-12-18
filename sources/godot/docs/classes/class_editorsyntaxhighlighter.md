---
title: "EditorSyntaxHighlighter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorsyntaxhighlighter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorsyntaxhighlighter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorsyntaxhighlighter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a3e93b6ac94d6e30344be99b69a3c7345460bef1cd149d6dd480360a16eddf3f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorSyntaxHighlighter

**Inherits:** [SyntaxHighlighter](class_syntaxhighlighter.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [GDScriptSyntaxHighlighter](class_gdscriptsyntaxhighlighter.md)

Base class for [SyntaxHighlighter](class_syntaxhighlighter.md) used by the [ScriptEditor](class_scripteditor.md).

## Description

Base class that all [SyntaxHighlighter](class_syntaxhighlighter.md)s used by the [ScriptEditor](class_scripteditor.md) extend from.

Add a syntax highlighter to an individual script by calling [ScriptEditorBase.add_syntax_highlighter()](class_scripteditorbase.md). To apply to all scripts on open, call [ScriptEditor.register_syntax_highlighter()](class_scripteditor.md).

## Methods

| [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md) | [_create](class_editorsyntaxhighlighter.md)() \|virtual\| \|const\| |
| --- | --- |
| [String](class_string.md) | [_get_name](class_editorsyntaxhighlighter.md)() \|virtual\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_supported_languages](class_editorsyntaxhighlighter.md)() \|virtual\| \|const\| |

----

## Method Descriptions

[EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md) **_create**() |virtual| |const| [🔗](class_editorsyntaxhighlighter.md)

Virtual method which creates a new instance of the syntax highlighter.

----

[String](class_string.md) **_get_name**() |virtual| |const| [🔗](class_editorsyntaxhighlighter.md)

Virtual method which can be overridden to return the syntax highlighter name.

----

[PackedStringArray](class_packedstringarray.md) **_get_supported_languages**() |virtual| |const| [🔗](class_editorsyntaxhighlighter.md)

Virtual method which can be overridden to return the supported language names.
