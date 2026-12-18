---
title: "EditorInspectorPlugin"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorinspectorplugin.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorinspectorplugin.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorinspectorplugin.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fd3264974ce2221fc86d5de5b4603237f6f0445bc8f527b39ef9be536f67e82b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorInspectorPlugin

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Plugin for adding custom property editors on the inspector.

## Description

**EditorInspectorPlugin** allows adding custom property editors to [EditorInspector](class_editorinspector.md).

When an object is edited, the [_can_handle()](class_editorinspectorplugin.md) function is called and must return `true` if the object type is supported.

If supported, the function [_parse_begin()](class_editorinspectorplugin.md) will be called, allowing to place custom controls at the beginning of the class.

Subsequently, the [_parse_category()](class_editorinspectorplugin.md) and [_parse_property()](class_editorinspectorplugin.md) are called for every category and property. They offer the ability to add custom controls to the inspector too.

Finally, [_parse_end()](class_editorinspectorplugin.md) will be called.

On each of these calls, the "add" functions can be called.

To use **EditorInspectorPlugin**, register it using the [EditorPlugin.add_inspector_plugin()](class_editorplugin.md) method first.

## Tutorials

- [Inspector plugins](../tutorials/plugins/editor/inspector_plugins.md)

## Methods

| [bool](class_bool.md) | [_can_handle](class_editorinspectorplugin.md)(object\: [Object](class_object.md)) \|virtual\| \|const\| |
| --- | --- |
| \|void\| | [_parse_begin](class_editorinspectorplugin.md)(object\: [Object](class_object.md)) \|virtual\| |
| \|void\| | [_parse_category](class_editorinspectorplugin.md)(object\: [Object](class_object.md), category\: [String](class_string.md)) \|virtual\| |
| \|void\| | [_parse_end](class_editorinspectorplugin.md)(object\: [Object](class_object.md)) \|virtual\| |
| \|void\| | [_parse_group](class_editorinspectorplugin.md)(object\: [Object](class_object.md), group\: [String](class_string.md)) \|virtual\| |
| [bool](class_bool.md) | [_parse_property](class_editorinspectorplugin.md)(object\: [Object](class_object.md), type\: [Variant.Type](class_@globalscope.md), name\: [String](class_string.md), hint_type\: [PropertyHint](class_@globalscope.md), hint_string\: [String](class_string.md), usage_flags\: \|bitfield\|\[[PropertyUsageFlags](class_@globalscope.md)\], wide\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [add_custom_control](class_editorinspectorplugin.md)(control\: [Control](class_control.md)) |
| \|void\| | [add_property_editor](class_editorinspectorplugin.md)(property\: [String](class_string.md), editor\: [Control](class_control.md), add_to_end\: [bool](class_bool.md) = false, label\: [String](class_string.md) = "") |
| \|void\| | [add_property_editor_for_multiple_properties](class_editorinspectorplugin.md)(label\: [String](class_string.md), properties\: [PackedStringArray](class_packedstringarray.md), editor\: [Control](class_control.md)) |

----

## Method Descriptions

[bool](class_bool.md) **_can_handle**(object\: [Object](class_object.md)) |virtual| |const| [🔗](class_editorinspectorplugin.md)

Returns `true` if this object can be handled by this plugin.

----

|void| **_parse_begin**(object\: [Object](class_object.md)) |virtual| [🔗](class_editorinspectorplugin.md)

Called to allow adding controls at the beginning of the property list for `object`.

----

|void| **_parse_category**(object\: [Object](class_object.md), category\: [String](class_string.md)) |virtual| [🔗](class_editorinspectorplugin.md)

Called to allow adding controls at the beginning of a category in the property list for `object`.

----

|void| **_parse_end**(object\: [Object](class_object.md)) |virtual| [🔗](class_editorinspectorplugin.md)

Called to allow adding controls at the end of the property list for `object`.

----

|void| **_parse_group**(object\: [Object](class_object.md), group\: [String](class_string.md)) |virtual| [🔗](class_editorinspectorplugin.md)

Called to allow adding controls at the beginning of a group or a sub-group in the property list for `object`.

----

[bool](class_bool.md) **_parse_property**(object\: [Object](class_object.md), type\: [Variant.Type](class_@globalscope.md), name\: [String](class_string.md), hint_type\: [PropertyHint](class_@globalscope.md), hint_string\: [String](class_string.md), usage_flags\: |bitfield|\[[PropertyUsageFlags](class_@globalscope.md)\], wide\: [bool](class_bool.md)) |virtual| [🔗](class_editorinspectorplugin.md)

Called to allow adding property-specific editors to the property list for `object`. The added editor control must extend [EditorProperty](class_editorproperty.md). Returning `true` removes the built-in editor for this property, otherwise allows to insert a custom editor before the built-in one.

----

|void| **add_custom_control**(control\: [Control](class_control.md)) [🔗](class_editorinspectorplugin.md)

Adds a custom control, which is not necessarily a property editor.

----

|void| **add_property_editor**(property\: [String](class_string.md), editor\: [Control](class_control.md), add_to_end\: [bool](class_bool.md) = false, label\: [String](class_string.md) = "") [🔗](class_editorinspectorplugin.md)

Adds a property editor for an individual property. The `editor` control must extend [EditorProperty](class_editorproperty.md).

There can be multiple property editors for a property. If `add_to_end` is `true`, this newly added editor will be displayed after all the other editors of the property whose `add_to_end` is `false`. For example, the editor uses this parameter to add an "Edit Region" button for [Sprite2D.region_rect](class_sprite2d.md) below the regular [Rect2](class_rect2.md) editor.

`label` can be used to choose a custom label for the property editor in the inspector. If left empty, the label is computed from the name of the property instead.

----

|void| **add_property_editor_for_multiple_properties**(label\: [String](class_string.md), properties\: [PackedStringArray](class_packedstringarray.md), editor\: [Control](class_control.md)) [🔗](class_editorinspectorplugin.md)

Adds an editor that allows modifying multiple properties. The `editor` control must extend [EditorProperty](class_editorproperty.md).
