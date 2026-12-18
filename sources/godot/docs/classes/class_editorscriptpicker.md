---
title: "EditorScriptPicker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorscriptpicker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorscriptpicker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorscriptpicker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 002f16ac133145818aa72a530123b9b44fd88e51fb01719cb01a5c0123234a23
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorScriptPicker

**Inherits:** [EditorResourcePicker](class_editorresourcepicker.md) **<** [HBoxContainer](class_hboxcontainer.md) **<** [BoxContainer](class_boxcontainer.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Godot editor's control for selecting the `script` property of a [Node](class_node.md).

## Description

Similar to [EditorResourcePicker](class_editorresourcepicker.md) this [Control](class_control.md) node is used in the editor's Inspector dock, but only to edit the `script` property of a [Node](class_node.md). Default options for creating new resources of all possible subtypes are replaced with dedicated buttons that open the "Attach Node Script" dialog. Can be used with [EditorInspectorPlugin](class_editorinspectorplugin.md) to recreate the same behavior.

**Note:** You must set the [script_owner](class_editorscriptpicker.md) for the custom context menu items to work.

## Properties

| [Node](class_node.md) | [script_owner](class_editorscriptpicker.md) |
| --- | --- |

----

## Property Descriptions

[Node](class_node.md) **script_owner** [🔗](class_editorscriptpicker.md)

- |void| **set_script_owner**(value\: [Node](class_node.md))
- [Node](class_node.md) **get_script_owner**()

The owner [Node](class_node.md) of the script property that holds the edited resource.
