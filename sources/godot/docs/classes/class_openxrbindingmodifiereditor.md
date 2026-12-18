---
title: "OpenXRBindingModifierEditor"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrbindingmodifiereditor.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrbindingmodifiereditor.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrbindingmodifiereditor.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 26b7caed72d5aee4c5c2d18a4de97aef36db3255034c078acb22da296e00ab4a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRBindingModifierEditor

**Inherits:** [PanelContainer](class_panelcontainer.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Binding modifier editor.

## Description

This is the default binding modifier editor used in the OpenXR action map.

## Methods

| [OpenXRBindingModifier](class_openxrbindingmodifier.md) | [get_binding_modifier](class_openxrbindingmodifiereditor.md)() \|const\| |
| --- | --- |
| \|void\| | [setup](class_openxrbindingmodifiereditor.md)(action_map\: [OpenXRActionMap](class_openxractionmap.md), binding_modifier\: [OpenXRBindingModifier](class_openxrbindingmodifier.md)) |

----

## Signals

**binding_modifier_removed**(binding_modifier_editor\: [Object](class_object.md)) [🔗](class_openxrbindingmodifiereditor.md)

Signal emitted when the user presses the delete binding modifier button for this modifier.

----

## Method Descriptions

[OpenXRBindingModifier](class_openxrbindingmodifier.md) **get_binding_modifier**() |const| [🔗](class_openxrbindingmodifiereditor.md)

Returns the [OpenXRBindingModifier](class_openxrbindingmodifier.md) currently being edited.

----

|void| **setup**(action_map\: [OpenXRActionMap](class_openxractionmap.md), binding_modifier\: [OpenXRBindingModifier](class_openxrbindingmodifier.md)) [🔗](class_openxrbindingmodifiereditor.md)

Setup this editor for the provided `action_map` and `binding_modifier`.
