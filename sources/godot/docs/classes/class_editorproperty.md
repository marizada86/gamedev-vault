---
title: "EditorProperty"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorproperty.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorproperty.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorproperty.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 59255d28b8676660634184fe5dcff0c6581ea8d75cbfa37db158685a3d2577c8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorProperty

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Custom control for editing properties that can be added to the [EditorInspector](class_editorinspector.md).

## Description

A custom control for editing properties that can be added to the [EditorInspector](class_editorinspector.md). It is added via [EditorInspectorPlugin](class_editorinspectorplugin.md).

## Properties

| [bool](class_bool.md) | [checkable](class_editorproperty.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [checked](class_editorproperty.md) | `false` |
| [bool](class_bool.md) | [deletable](class_editorproperty.md) | `false` |
| [bool](class_bool.md) | [draw_background](class_editorproperty.md) | `true` |
| [bool](class_bool.md) | [draw_label](class_editorproperty.md) | `true` |
| [bool](class_bool.md) | [draw_warning](class_editorproperty.md) | `false` |
| [FocusMode](class_control.md) | focus_mode | `3` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | [keying](class_editorproperty.md) | `false` |
| [String](class_string.md) | [label](class_editorproperty.md) | `""` |
| [float](class_float.md) | [name_split_ratio](class_editorproperty.md) | `0.5` |
| [bool](class_bool.md) | [read_only](class_editorproperty.md) | `false` |
| [bool](class_bool.md) | [selectable](class_editorproperty.md) | `true` |
| [bool](class_bool.md) | [use_folding](class_editorproperty.md) | `false` |

## Methods

| \|void\| | [_set_read_only](class_editorproperty.md)(read_only\: [bool](class_bool.md)) \|virtual\| |
| --- | --- |
| \|void\| | [_update_property](class_editorproperty.md)() \|virtual\| |
| \|void\| | [add_focusable](class_editorproperty.md)(control\: [Control](class_control.md)) |
| \|void\| | [deselect](class_editorproperty.md)() |
| \|void\| | [emit_changed](class_editorproperty.md)(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md), field\: [StringName](class_stringname.md) = &"", changing\: [bool](class_bool.md) = false) |
| [Object](class_object.md) | [get_edited_object](class_editorproperty.md)() |
| [StringName](class_stringname.md) | [get_edited_property](class_editorproperty.md)() \|const\| |
| [bool](class_bool.md) | [is_selected](class_editorproperty.md)() \|const\| |
| \|void\| | [select](class_editorproperty.md)(focusable\: [int](class_int.md) = -1) |
| \|void\| | [set_bottom_editor](class_editorproperty.md)(editor\: [Control](class_control.md)) |
| \|void\| | [set_label_reference](class_editorproperty.md)(control\: [Control](class_control.md)) |
| \|void\| | [set_object_and_property](class_editorproperty.md)(object\: [Object](class_object.md), property\: [StringName](class_stringname.md)) |
| \|void\| | [update_property](class_editorproperty.md)() |

----

## Signals

**multiple_properties_changed**(properties\: [PackedStringArray](class_packedstringarray.md), value\: [Array](class_array.md)) [🔗](class_editorproperty.md)

Emit it if you want multiple properties modified at the same time. Do not use if added via [EditorInspectorPlugin._parse_property()](class_editorinspectorplugin.md).

----

**object_id_selected**(property\: [StringName](class_stringname.md), id\: [int](class_int.md)) [🔗](class_editorproperty.md)

Used by sub-inspectors. Emit it if what was selected was an Object ID.

----

**property_can_revert_changed**(property\: [StringName](class_stringname.md), can_revert\: [bool](class_bool.md)) [🔗](class_editorproperty.md)

Emitted when the revertability (i.e., whether it has a non-default value and thus is displayed with a revert icon) of a property has changed.

----

**property_changed**(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md), field\: [StringName](class_stringname.md), changing\: [bool](class_bool.md)) [🔗](class_editorproperty.md)

Do not emit this manually, use the [emit_changed()](class_editorproperty.md) method instead.

----

**property_checked**(property\: [StringName](class_stringname.md), checked\: [bool](class_bool.md)) [🔗](class_editorproperty.md)

Emitted when a property was checked. Used internally.

----

**property_deleted**(property\: [StringName](class_stringname.md)) [🔗](class_editorproperty.md)

Emitted when a property was deleted. Used internally.

----

**property_favorited**(property\: [StringName](class_stringname.md), favorited\: [bool](class_bool.md)) [🔗](class_editorproperty.md)

Emit it if you want to mark a property as favorited, making it appear at the top of the inspector.

----

**property_keyed**(property\: [StringName](class_stringname.md)) [🔗](class_editorproperty.md)

Emit it if you want to add this value as an animation key (check for keying being enabled first).

----

**property_keyed_with_value**(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_editorproperty.md)

Emit it if you want to key a property with a single value.

----

**property_overridden**() [🔗](class_editorproperty.md)

Emitted when a setting override for the current project is requested.

----

**property_pinned**(property\: [StringName](class_stringname.md), pinned\: [bool](class_bool.md)) [🔗](class_editorproperty.md)

Emit it if you want to mark (or unmark) the value of a property for being saved regardless of being equal to the default value.

The default value is the one the property will get when the node is just instantiated and can come from an ancestor scene in the inheritance/instantiation chain, a script or a builtin class.

----

**resource_selected**(path\: [String](class_string.md), resource\: [Resource](class_resource.md)) [🔗](class_editorproperty.md)

If you want a sub-resource to be edited, emit this signal with the resource.

----

**selected**(path\: [String](class_string.md), focusable_idx\: [int](class_int.md)) [🔗](class_editorproperty.md)

Emitted when selected. Used internally.

----

## Property Descriptions

[bool](class_bool.md) **checkable** = `false` [🔗](class_editorproperty.md)

- |void| **set_checkable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_checkable**()

Used by the inspector, set to `true` when the property is checkable.

----

[bool](class_bool.md) **checked** = `false` [🔗](class_editorproperty.md)

- |void| **set_checked**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_checked**()

Used by the inspector, set to `true` when the property is checked.

----

[bool](class_bool.md) **deletable** = `false` [🔗](class_editorproperty.md)

- |void| **set_deletable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_deletable**()

Used by the inspector, set to `true` when the property can be deleted by the user.

----

[bool](class_bool.md) **draw_background** = `true` [🔗](class_editorproperty.md)

- |void| **set_draw_background**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_draw_background**()

Used by the inspector, set to `true` when the property background is drawn.

----

[bool](class_bool.md) **draw_label** = `true` [🔗](class_editorproperty.md)

- |void| **set_draw_label**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_draw_label**()

Used by the inspector, set to `true` when the property label is drawn.

----

[bool](class_bool.md) **draw_warning** = `false` [🔗](class_editorproperty.md)

- |void| **set_draw_warning**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_draw_warning**()

Used by the inspector, set to `true` when the property is drawn with the editor theme's warning color. This is used for editable children's properties.

----

[bool](class_bool.md) **keying** = `false` [🔗](class_editorproperty.md)

- |void| **set_keying**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_keying**()

Used by the inspector, set to `true` when the property can add keys for animation.

----

[String](class_string.md) **label** = `""` [🔗](class_editorproperty.md)

- |void| **set_label**(value\: [String](class_string.md))
- [String](class_string.md) **get_label**()

Set this property to change the label (if you want to show one).

----

[float](class_float.md) **name_split_ratio** = `0.5` [🔗](class_editorproperty.md)

- |void| **set_name_split_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_name_split_ratio**()

Space distribution ratio between the label and the editing field.

----

[bool](class_bool.md) **read_only** = `false` [🔗](class_editorproperty.md)

- |void| **set_read_only**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_read_only**()

Used by the inspector, set to `true` when the property is read-only.

----

[bool](class_bool.md) **selectable** = `true` [🔗](class_editorproperty.md)

- |void| **set_selectable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_selectable**()

Used by the inspector, set to `true` when the property is selectable.

----

[bool](class_bool.md) **use_folding** = `false` [🔗](class_editorproperty.md)

- |void| **set_use_folding**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_folding**()

Used by the inspector, set to `true` when the property is using folding.

----

## Method Descriptions

|void| **_set_read_only**(read_only\: [bool](class_bool.md)) |virtual| [🔗](class_editorproperty.md)

Called when the read-only status of the property is changed. It may be used to change custom controls into a read-only or modifiable state.

----

|void| **_update_property**() |virtual| [🔗](class_editorproperty.md)

When this virtual function is called, you must update your editor.

----

|void| **add_focusable**(control\: [Control](class_control.md)) [🔗](class_editorproperty.md)

If any of the controls added can gain keyboard focus, add it here. This ensures that focus will be restored if the inspector is refreshed.

----

|void| **deselect**() [🔗](class_editorproperty.md)

Draw property as not selected. Used by the inspector.

----

|void| **emit_changed**(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md), field\: [StringName](class_stringname.md) = &"", changing\: [bool](class_bool.md) = false) [🔗](class_editorproperty.md)

If one or several properties have changed, this must be called. `field` is used in case your editor can modify fields separately (as an example, Vector3.x). The `changing` argument avoids the editor requesting this property to be refreshed (leave as `false` if unsure).

----

[Object](class_object.md) **get_edited_object**() [🔗](class_editorproperty.md)

Returns the edited object.

**Note:** This method could return `null` if the editor has not yet been associated with a property. However, in [_update_property()](class_editorproperty.md) and [_set_read_only()](class_editorproperty.md), this value is *guaranteed* to be non-`null`.

----

[StringName](class_stringname.md) **get_edited_property**() |const| [🔗](class_editorproperty.md)

Returns the edited property. If your editor is for a single property (added via [EditorInspectorPlugin._parse_property()](class_editorinspectorplugin.md)), then this will return the property.

**Note:** This method could return `null` if the editor has not yet been associated with a property. However, in [_update_property()](class_editorproperty.md) and [_set_read_only()](class_editorproperty.md), this value is *guaranteed* to be non-`null`.

----

[bool](class_bool.md) **is_selected**() |const| [🔗](class_editorproperty.md)

Returns `true` if property is drawn as selected. Used by the inspector.

----

|void| **select**(focusable\: [int](class_int.md) = -1) [🔗](class_editorproperty.md)

Draw property as selected. Used by the inspector.

----

|void| **set_bottom_editor**(editor\: [Control](class_control.md)) [🔗](class_editorproperty.md)

Puts the `editor` control below the property label. The control must be previously added using [Node.add_child()](class_node.md).

----

|void| **set_label_reference**(control\: [Control](class_control.md)) [🔗](class_editorproperty.md)

Used by the inspector, set to a control that will be used as a reference to calculate the size of the label.

----

|void| **set_object_and_property**(object\: [Object](class_object.md), property\: [StringName](class_stringname.md)) [🔗](class_editorproperty.md)

Assigns object and property to edit.

----

|void| **update_property**() [🔗](class_editorproperty.md)

Forces a refresh of the property display.
