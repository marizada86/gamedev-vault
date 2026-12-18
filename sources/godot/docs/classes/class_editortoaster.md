---
title: "EditorToaster"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editortoaster.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editortoaster.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editortoaster.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: aad3664bdf740ff3b065f5a3139ece1b6b019b96dc87e4d4f2d32c25dfaaf345
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorToaster

**Inherits:** [HBoxContainer](class_hboxcontainer.md) **<** [BoxContainer](class_boxcontainer.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Manages toast notifications within the editor.

## Description

This object manages the functionality and display of toast notifications within the editor, ensuring immediate and informative alerts are presented to the user.

**Note:** This class shouldn't be instantiated directly. Instead, access the singleton using [EditorInterface.get_editor_toaster()](class_editorinterface.md).

## Methods

| \|void\| | [push_toast](class_editortoaster.md)(message\: [String](class_string.md), severity\: [Severity](class_editortoaster.md) = 0, tooltip\: [String](class_string.md) = "") |
| --- | --- |

----

## Enumerations

enum **Severity**: [🔗](class_editortoaster.md)

[Severity](class_editortoaster.md) **SEVERITY_INFO** = `0`

Toast will display with an INFO severity.

[Severity](class_editortoaster.md) **SEVERITY_WARNING** = `1`

Toast will display with a WARNING severity and have a corresponding color.

[Severity](class_editortoaster.md) **SEVERITY_ERROR** = `2`

Toast will display with an ERROR severity and have a corresponding color.

----

## Method Descriptions

|void| **push_toast**(message\: [String](class_string.md), severity\: [Severity](class_editortoaster.md) = 0, tooltip\: [String](class_string.md) = "") [🔗](class_editortoaster.md)

Pushes a toast notification to the editor for display.
