---
title: "GDScriptSyntaxHighlighter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gdscriptsyntaxhighlighter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gdscriptsyntaxhighlighter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gdscriptsyntaxhighlighter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 520e4a122b8cec0bd916c85317a178782e3954171eaf004c11cd4c3f8f02d07f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GDScriptSyntaxHighlighter

**Inherits:** [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md) **<** [SyntaxHighlighter](class_syntaxhighlighter.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A GDScript syntax highlighter that can be used with [TextEdit](class_textedit.md) and [CodeEdit](class_codeedit.md) nodes.

## Description

**Note:** This class can only be used for editor plugins because it relies on editor settings.

```gdscript
var code_preview = TextEdit.new()
var highlighter = GDScriptSyntaxHighlighter.new()
code_preview.syntax_highlighter = highlighter
```

```csharp
var codePreview = new TextEdit();
var highlighter = new GDScriptSyntaxHighlighter();
codePreview.SyntaxHighlighter = highlighter;
```
