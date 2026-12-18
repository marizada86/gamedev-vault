---
title: "EditorResourcePicker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorresourcepicker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorresourcepicker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorresourcepicker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7ee107f5270d0bd39bb2116cbca75c4b1369c402e082c12b29d9283175d99ef7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorResourcePicker

**Inherits:** [HBoxContainer](class_hboxcontainer.md) **<** [BoxContainer](class_boxcontainer.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [EditorScriptPicker](class_editorscriptpicker.md)

Godot editor's control for selecting [Resource](class_resource.md) type properties.

## Description

This [Control](class_control.md) node is used in the editor's Inspector dock to allow editing of [Resource](class_resource.md) type properties. It provides options for creating, loading, saving and converting resources. Can be used with [EditorInspectorPlugin](class_editorinspectorplugin.md) to recreate the same behavior.

**Note:** This [Control](class_control.md) does not include any editor for the resource, as editing is controlled by the Inspector dock itself or sub-Inspectors.

## Properties

| [String](class_string.md) | [base_type](class_editorresourcepicker.md) | `""` |
| --- | --- | --- |
| [bool](class_bool.md) | [editable](class_editorresourcepicker.md) | `true` |
| [Resource](class_resource.md) | [edited_resource](class_editorresourcepicker.md) |  |
| [bool](class_bool.md) | [toggle_mode](class_editorresourcepicker.md) | `false` |

## Methods

| [bool](class_bool.md) | [_handle_menu_selected](class_editorresourcepicker.md)(id\: [int](class_int.md)) \|virtual\| |
| --- | --- |
| \|void\| | [_set_create_options](class_editorresourcepicker.md)(menu_node\: [Object](class_object.md)) \|virtual\| |
| [PackedStringArray](class_packedstringarray.md) | [get_allowed_types](class_editorresourcepicker.md)() \|const\| |
| \|void\| | [set_toggle_pressed](class_editorresourcepicker.md)(pressed\: [bool](class_bool.md)) |

----

## Signals

**resource_changed**(resource\: [Resource](class_resource.md)) [🔗](class_editorresourcepicker.md)

Emitted when the value of the edited resource was changed.

----

**resource_selected**(resource\: [Resource](class_resource.md), inspect\: [bool](class_bool.md)) [🔗](class_editorresourcepicker.md)

Emitted when the resource value was set and user clicked to edit it. When `inspect` is `true`, the signal was caused by the context menu "Edit" or "Inspect" option.

----

## Property Descriptions

[String](class_string.md) **base_type** = `""` [🔗](class_editorresourcepicker.md)

- |void| **set_base_type**(value\: [String](class_string.md))
- [String](class_string.md) **get_base_type**()

The base type of allowed resource types. Can be a comma-separated list of several options.

----

[bool](class_bool.md) **editable** = `true` [🔗](class_editorresourcepicker.md)

- |void| **set_editable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editable**()

If `true`, the value can be selected and edited.

----

[Resource](class_resource.md) **edited_resource** [🔗](class_editorresourcepicker.md)

- |void| **set_edited_resource**(value\: [Resource](class_resource.md))
- [Resource](class_resource.md) **get_edited_resource**()

The edited resource value.

----

[bool](class_bool.md) **toggle_mode** = `false` [🔗](class_editorresourcepicker.md)

- |void| **set_toggle_mode**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_toggle_mode**()

If `true`, the main button with the resource preview works in the toggle mode. Use [set_toggle_pressed()](class_editorresourcepicker.md) to manually set the state.

----

## Method Descriptions

[bool](class_bool.md) **_handle_menu_selected**(id\: [int](class_int.md)) |virtual| [🔗](class_editorresourcepicker.md)

This virtual method can be implemented to handle context menu items not handled by default. See [_set_create_options()](class_editorresourcepicker.md).

----

|void| **_set_create_options**(menu_node\: [Object](class_object.md)) |virtual| [🔗](class_editorresourcepicker.md)

This virtual method is called when updating the context menu of an [editable](class_editorresourcepicker.md) **EditorResourcePicker**. Implement this method to override the "New" items section with your own options. `menu_node` is a reference to the [PopupMenu](class_popupmenu.md) node.

**Note:** Implement [_handle_menu_selected()](class_editorresourcepicker.md) to handle these custom items.

**Note:** Relevant built-in options ("Load", "Copy", "Paste", etc.) are automatically added to the `menu_node` afterwards, using their hard-coded IDs starting from `0`. Custom options need to use non-colliding IDs to be handled properly. Using `id = 100 + custom_option_index` is safe (this is what the default items in the "New" section use).

----

[PackedStringArray](class_packedstringarray.md) **get_allowed_types**() |const| [🔗](class_editorresourcepicker.md)

Returns a list of all allowed types and subtypes corresponding to the [base_type](class_editorresourcepicker.md). If the [base_type](class_editorresourcepicker.md) is empty, an empty list is returned.

----

|void| **set_toggle_pressed**(pressed\: [bool](class_bool.md)) [🔗](class_editorresourcepicker.md)

Sets the toggle mode state for the main button. Works only if [toggle_mode](class_editorresourcepicker.md) is set to `true`.
