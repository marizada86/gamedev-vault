---
title: "EditorInspector"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorinspector.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorinspector.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorinspector.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 234bacb500269c0aca1b3f26e4e6e9ad08000e8e7ff9d3db9842cc53766bd4de
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorInspector

**Inherits:** [ScrollContainer](class_scrollcontainer.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A control used to edit properties of an object.

## Description

This is the control that implements property editing in the editor's Settings dialogs, the Inspector dock, etc. To get the **EditorInspector** used in the editor's Inspector dock, use [EditorInterface.get_inspector()](class_editorinterface.md).

**EditorInspector** will show properties in the same order as the array returned by [Object.get_property_list()](class_object.md).

If a property's name is path-like (i.e. if it contains forward slashes), **EditorInspector** will create nested sections for "directories" along the path. For example, if a property is named `highlighting/gdscript/node_path_color`, it will be shown as "Node Path Color" inside the "GDScript" section nested inside the "Highlighting" section.

If a property has [@GlobalScope.PROPERTY_USAGE_GROUP](class_@globalscope.md) usage, it will group subsequent properties whose name starts with the property's hint string. The group ends when a property does not start with that hint string or when a new group starts. An empty group name effectively ends the current group. **EditorInspector** will create a top-level section for each group. For example, if a property with group usage is named `Collide With` and its hint string is `collide_with_`, a subsequent `collide_with_area` property will be shown as "Area" inside the "Collide With" section. There is also a special case: when the hint string contains the name of a property, that property is grouped too. This is mainly to help grouping properties like `font`, `font_color` and `font_size` (using the hint string `font_`).

If a property has [@GlobalScope.PROPERTY_USAGE_SUBGROUP](class_@globalscope.md) usage, a subgroup will be created in the same way as a group, and a second-level section will be created for each subgroup.

**Note:** Unlike sections created from path-like property names, **EditorInspector** won't capitalize the name for sections created from groups. So properties with group usage usually use capitalized names instead of snake_cased names.

## Properties

| [bool](class_bool.md) | draw_focus_border | `true` (overrides [ScrollContainer](class_scrollcontainer.md)) |
| --- | --- | --- |
| [FocusMode](class_control.md) | focus_mode | `2` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | follow_focus | `true` (overrides [ScrollContainer](class_scrollcontainer.md)) |
| [ScrollMode](class_scrollcontainer.md) | horizontal_scroll_mode | `0` (overrides [ScrollContainer](class_scrollcontainer.md)) |

## Methods

| \|void\| | [collapse_all_folding](class_editorinspector.md)() |
| --- | --- |
| [EditorInspector](class_editorinspector.md) | [create_default_inspector](class_editorinspector.md)(filter_line_edit\: [LineEdit](class_lineedit.md) = null) \|static\| |
| \|void\| | [edit](class_editorinspector.md)(object\: [Object](class_object.md)) |
| \|void\| | [expand_all_folding](class_editorinspector.md)() |
| \|void\| | [expand_revertable](class_editorinspector.md)() |
| [Object](class_object.md) | [get_edited_object](class_editorinspector.md)() |
| [Variant](class_variant.md) | [get_property_clipboard](class_editorinspector.md)() \|static\| |
| [String](class_string.md) | [get_selected_path](class_editorinspector.md)() \|const\| |
| [EditorProperty](class_editorproperty.md) | [instantiate_property_editor](class_editorinspector.md)(object\: [Object](class_object.md), type\: [Variant.Type](class_@globalscope.md), path\: [String](class_string.md), hint\: [PropertyHint](class_@globalscope.md), hint_text\: [String](class_string.md), usage\: [int](class_int.md), wide\: [bool](class_bool.md) = false) \|static\| |
| \|void\| | [set_property_clipboard](class_editorinspector.md)(value\: [Variant](class_variant.md)) \|static\| |

----

## Signals

**edited_object_changed**() [🔗](class_editorinspector.md)

Emitted when the object being edited by the inspector has changed.

----

**object_id_selected**(id\: [int](class_int.md)) [🔗](class_editorinspector.md)

Emitted when the Edit button of an [Object](class_object.md) has been pressed in the inspector. This is mainly used in the remote scene tree Inspector.

----

**property_deleted**(property\: [String](class_string.md)) [🔗](class_editorinspector.md)

Emitted when a property is removed from the inspector.

----

**property_edited**(property\: [String](class_string.md)) [🔗](class_editorinspector.md)

Emitted when a property is edited in the inspector.

----

**property_keyed**(property\: [String](class_string.md), value\: [Variant](class_variant.md), advance\: [bool](class_bool.md)) [🔗](class_editorinspector.md)

Emitted when a property is keyed in the inspector. Properties can be keyed by clicking the "key" icon next to a property when the Animation panel is toggled.

----

**property_selected**(property\: [String](class_string.md)) [🔗](class_editorinspector.md)

Emitted when a property is selected in the inspector.

----

**property_toggled**(property\: [String](class_string.md), checked\: [bool](class_bool.md)) [🔗](class_editorinspector.md)

Emitted when a boolean property is toggled in the inspector.

**Note:** This signal is never emitted if the internal `autoclear` property enabled. Since this property is always enabled in the editor inspector, this signal is never emitted by the editor itself.

----

**resource_selected**(resource\: [Resource](class_resource.md), path\: [String](class_string.md)) [🔗](class_editorinspector.md)

Emitted when a resource is selected in the inspector.

----

**restart_requested**() [🔗](class_editorinspector.md)

Emitted when a property that requires a restart to be applied is edited in the inspector. This is only used in the Project Settings and Editor Settings.

----

## Method Descriptions

|void| **collapse_all_folding**() [🔗](class_editorinspector.md)

Collapses all foldable sections.

----

[EditorInspector](class_editorinspector.md) **create_default_inspector**(filter_line_edit\: [LineEdit](class_lineedit.md) = null) |static| [🔗](class_editorinspector.md)

Creates an inspector with the same configuration as the one used in the editor's Inspector dock. When passing a [LineEdit](class_lineedit.md) into `filter_line_edit`, the inspector will filter its properties based on [LineEdit.text](class_lineedit.md) whenever [LineEdit.text_changed](class_lineedit.md) is emitted.

----

|void| **edit**(object\: [Object](class_object.md)) [🔗](class_editorinspector.md)

Shows the properties of the given `object` in this inspector for editing. To clear the inspector, call this method with `null`.

**Note:** If you want to edit an object in the editor's main inspector, use the `edit_*` methods in [EditorInterface](class_editorinterface.md) instead.

----

|void| **expand_all_folding**() [🔗](class_editorinspector.md)

Expands all foldable sections.

----

|void| **expand_revertable**() [🔗](class_editorinspector.md)

Expands only the foldable sections that contain a revertable (i.e. non-default) property.

----

[Object](class_object.md) **get_edited_object**() [🔗](class_editorinspector.md)

Returns the object currently selected in this inspector.

----

[Variant](class_variant.md) **get_property_clipboard**() |static| [🔗](class_editorinspector.md)

Gets the value currently in the property clipboard.

----

[String](class_string.md) **get_selected_path**() |const| [🔗](class_editorinspector.md)

Gets the path of the currently selected property.

----

[EditorProperty](class_editorproperty.md) **instantiate_property_editor**(object\: [Object](class_object.md), type\: [Variant.Type](class_@globalscope.md), path\: [String](class_string.md), hint\: [PropertyHint](class_@globalscope.md), hint_text\: [String](class_string.md), usage\: [int](class_int.md), wide\: [bool](class_bool.md) = false) |static| [🔗](class_editorinspector.md)

Creates a property editor that can be used by plugin UI to edit the specified property of an `object`.

----

|void| **set_property_clipboard**(value\: [Variant](class_variant.md)) |static| [🔗](class_editorinspector.md)

Sets the property clipboard's content to the given value.
