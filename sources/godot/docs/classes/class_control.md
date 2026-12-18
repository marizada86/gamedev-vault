---
title: "Control"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_control.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_control.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_control.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e903b45588ed03e936aca8fdca3cccaa9995cd94ab7c7005d7a590054fc8737a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Control

**Inherits:** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [BaseButton](class_basebutton.md), [ColorRect](class_colorrect.md), [Container](class_container.md), [GraphEdit](class_graphedit.md), [ItemList](class_itemlist.md), [Label](class_label.md), [LineEdit](class_lineedit.md), [MenuBar](class_menubar.md), [NinePatchRect](class_ninepatchrect.md), [Panel](class_panel.md), [Range](class_range.md), [ReferenceRect](class_referencerect.md), [RichTextLabel](class_richtextlabel.md), [ScenePaint2DEditor](class_scenepaint2deditor.md), [Separator](class_separator.md), [TabBar](class_tabbar.md), [TextEdit](class_textedit.md), [TextureRect](class_texturerect.md), [Tree](class_tree.md), [VideoStreamPlayer](class_videostreamplayer.md), [VirtualJoystick](class_virtualjoystick.md)

Base class for all GUI controls. Adapts its position and size based on its parent control.

## Description

Base class for all UI-related nodes. **Control** features a bounding rectangle that defines its extents, an anchor position relative to its parent control or the current viewport, and offsets relative to the anchor. The offsets update automatically when the node, any of its parents, or the screen size change.

For more information on Godot's UI system, anchors, offsets, and containers, see the related tutorials in the manual. To build flexible UIs, you'll need a mix of UI elements that inherit from **Control** and [Container](class_container.md) nodes.

**Note:** Since both [Node2D](class_node2d.md) and **Control** inherit from [CanvasItem](class_canvasitem.md), they share several concepts from the class such as the [CanvasItem.z_index](class_canvasitem.md) and [CanvasItem.visible](class_canvasitem.md) properties.

**User Interface nodes and input**

Godot propagates input events via viewports. Each [Viewport](class_viewport.md) is responsible for propagating [InputEvent](class_inputevent.md)s to their child nodes. As the [SceneTree.root](class_scenetree.md) is a [Window](class_window.md), this already happens automatically for all UI elements in your game.

Input events are propagated through the [SceneTree](class_scenetree.md) from the root node to all child nodes by calling [Node._input()](class_node.md). For UI elements specifically, it makes more sense to override the virtual method [_gui_input()](class_control.md), which filters out unrelated input events, such as by checking z-order, [mouse_filter](class_control.md), focus, or if the event was inside of the control's bounding box.

Call [accept_event()](class_control.md) so no other node receives the event. Once you accept an input, it becomes handled so [Node._unhandled_input()](class_node.md) will not process it.

Only one **Control** node can be in focus. Only the node in focus will receive events. To get the focus, call [grab_focus()](class_control.md). **Control** nodes lose focus when another node grabs it, or if you hide the node in focus. Focus will not be represented visually if gained via mouse/touch input, only appearing with keyboard/gamepad input (for accessibility), or via [grab_focus()](class_control.md).

Set [mouse_filter](class_control.md) to [MOUSE_FILTER_IGNORE](class_control.md) to tell a **Control** node to ignore mouse or touch events. You'll need it if you place an icon on top of a button.

[Theme](class_theme.md) resources change the control's appearance. The [theme](class_control.md) of a **Control** node affects all of its direct and indirect children (as long as a chain of controls is uninterrupted). To override some of the theme items, call one of the `add_theme_*_override` methods, like [add_theme_font_override()](class_control.md). You can also override theme items in the Inspector.

**Note:** Theme items are *not* [Object](class_object.md) properties. This means you can't access their values using [Object.get()](class_object.md) and [Object.set()](class_object.md). Instead, use the `get_theme_*` and `add_theme_*_override` methods provided by this class.

## Tutorials

- [GUI documentation index](../tutorials/ui/index.md)

- [Custom drawing in 2D](../tutorials/2d/custom_drawing_in_2d.md)

- [Control node gallery](../tutorials/ui/control_node_gallery.md)

- [Multiple resolutions](../tutorials/rendering/multiple_resolutions.md)

- [All GUI Demos](https://github.com/godotengine/godot-demo-projects/tree/master/gui)

## Properties

| [Array](class_array.md)\[[NodePath](class_nodepath.md)\] | [accessibility_controls_nodes](class_control.md) | `[]` |
| --- | --- | --- |
| [Array](class_array.md)\[[NodePath](class_nodepath.md)\] | [accessibility_described_by_nodes](class_control.md) | `[]` |
| [String](class_string.md) | [accessibility_description](class_control.md) | `""` |
| [Array](class_array.md)\[[NodePath](class_nodepath.md)\] | [accessibility_flow_to_nodes](class_control.md) | `[]` |
| [Array](class_array.md)\[[NodePath](class_nodepath.md)\] | [accessibility_labeled_by_nodes](class_control.md) | `[]` |
| [AccessibilityLiveMode](class_accessibilityserver.md) | [accessibility_live](class_control.md) | `0` |
| [String](class_string.md) | [accessibility_name](class_control.md) | `""` |
| [float](class_float.md) | [anchor_bottom](class_control.md) | `0.0` |
| [float](class_float.md) | [anchor_left](class_control.md) | `0.0` |
| [float](class_float.md) | [anchor_right](class_control.md) | `0.0` |
| [float](class_float.md) | [anchor_top](class_control.md) | `0.0` |
| [bool](class_bool.md) | [auto_translate](class_control.md) |  |
| [bool](class_bool.md) | [clip_contents](class_control.md) | `false` |
| [Vector2](class_vector2.md) | [custom_maximum_size](class_control.md) | `Vector2(-1, -1)` |
| [Vector2](class_vector2.md) | [custom_minimum_size](class_control.md) | `Vector2(0, 0)` |
| [FocusBehaviorRecursive](class_control.md) | [focus_behavior_recursive](class_control.md) | `0` |
| [FocusMode](class_control.md) | [focus_mode](class_control.md) | `0` |
| [NodePath](class_nodepath.md) | [focus_neighbor_bottom](class_control.md) | `NodePath("")` |
| [NodePath](class_nodepath.md) | [focus_neighbor_left](class_control.md) | `NodePath("")` |
| [NodePath](class_nodepath.md) | [focus_neighbor_right](class_control.md) | `NodePath("")` |
| [NodePath](class_nodepath.md) | [focus_neighbor_top](class_control.md) | `NodePath("")` |
| [NodePath](class_nodepath.md) | [focus_next](class_control.md) | `NodePath("")` |
| [NodePath](class_nodepath.md) | [focus_previous](class_control.md) | `NodePath("")` |
| [Vector2](class_vector2.md) | [global_position](class_control.md) |  |
| [GrowDirection](class_control.md) | [grow_horizontal](class_control.md) | `1` |
| [GrowDirection](class_control.md) | [grow_vertical](class_control.md) | `1` |
| [LayoutDirection](class_control.md) | [layout_direction](class_control.md) | `0` |
| [bool](class_bool.md) | [localize_numeral_system](class_control.md) | `true` |
| [MouseBehaviorRecursive](class_control.md) | [mouse_behavior_recursive](class_control.md) | `0` |
| [CursorShape](class_control.md) | [mouse_default_cursor_shape](class_control.md) | `0` |
| [MouseFilter](class_control.md) | [mouse_filter](class_control.md) | `0` |
| [bool](class_bool.md) | [mouse_force_pass_scroll_events](class_control.md) | `true` |
| [float](class_float.md) | [offset_bottom](class_control.md) | `0.0` |
| [float](class_float.md) | [offset_left](class_control.md) | `0.0` |
| [float](class_float.md) | [offset_right](class_control.md) | `0.0` |
| [float](class_float.md) | [offset_top](class_control.md) | `0.0` |
| [bool](class_bool.md) | [offset_transform_enabled](class_control.md) | `false` |
| [Vector2](class_vector2.md) | [offset_transform_pivot](class_control.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [offset_transform_pivot_ratio](class_control.md) | `Vector2(0.5, 0.5)` |
| [Vector2](class_vector2.md) | [offset_transform_position](class_control.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [offset_transform_position_ratio](class_control.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [offset_transform_rotation](class_control.md) | `0.0` |
| [Vector2](class_vector2.md) | [offset_transform_scale](class_control.md) | `Vector2(1, 1)` |
| [bool](class_bool.md) | [offset_transform_visual_only](class_control.md) | `true` |
| [PhysicsInterpolationMode](class_node.md) | physics_interpolation_mode | `2` (overrides [Node](class_node.md)) |
| [Vector2](class_vector2.md) | [pivot_offset](class_control.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [pivot_offset_ratio](class_control.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [position](class_control.md) | `Vector2(0, 0)` |
| [bool](class_bool.md) | [propagate_maximum_size](class_control.md) | `false` |
| [float](class_float.md) | [rotation](class_control.md) | `0.0` |
| [float](class_float.md) | [rotation_degrees](class_control.md) |  |
| [Vector2](class_vector2.md) | [scale](class_control.md) | `Vector2(1, 1)` |
| [Node](class_node.md) | [shortcut_context](class_control.md) |  |
| [Vector2](class_vector2.md) | [size](class_control.md) | `Vector2(0, 0)` |
| \|bitfield\|\[[SizeFlags](class_control.md)\] | [size_flags_horizontal](class_control.md) | `1` |
| [float](class_float.md) | [size_flags_stretch_ratio](class_control.md) | `1.0` |
| \|bitfield\|\[[SizeFlags](class_control.md)\] | [size_flags_vertical](class_control.md) | `1` |
| [Theme](class_theme.md) | [theme](class_control.md) |  |
| [StringName](class_stringname.md) | [theme_type_variation](class_control.md) | `&""` |
| [AutoTranslateMode](class_node.md) | [tooltip_auto_translate_mode](class_control.md) | `0` |
| [String](class_string.md) | [tooltip_text](class_control.md) | `""` |
| [StringName](class_stringname.md) | [translation_context](class_control.md) | `&""` |

## Methods

| [String](class_string.md) | [_accessibility_get_contextual_info](class_control.md)() \|virtual\| \|const\| |
| --- | --- |
| [bool](class_bool.md) | [_can_drop_data](class_control.md)(at_position\: [Vector2](class_vector2.md), data\: [Variant](class_variant.md)) \|virtual\| \|const\| |
| \|void\| | [_drop_data](class_control.md)(at_position\: [Vector2](class_vector2.md), data\: [Variant](class_variant.md)) \|virtual\| |
| [String](class_string.md) | [_get_accessibility_container_name](class_control.md)(node\: [Node](class_node.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_get_cursor_shape](class_control.md)(at_position\: [Vector2](class_vector2.md)) \|virtual\| \|const\| |
| [Variant](class_variant.md) | [_get_drag_data](class_control.md)(at_position\: [Vector2](class_vector2.md)) \|virtual\| |
| [Vector2](class_vector2.md) | [_get_maximum_size](class_control.md)() \|virtual\| \|const\| |
| [Vector2](class_vector2.md) | [_get_minimum_size](class_control.md)() \|virtual\| \|const\| |
| [String](class_string.md) | [_get_tooltip](class_control.md)(at_position\: [Vector2](class_vector2.md)) \|virtual\| \|const\| |
| [AutoTranslateMode](class_node.md) | [_get_tooltip_auto_translate_mode_at](class_control.md)(at_position\: [Vector2](class_vector2.md)) \|virtual\| \|const\| |
| \|void\| | [_gui_input](class_control.md)(event\: [InputEvent](class_inputevent.md)) \|virtual\| |
| [bool](class_bool.md) | [_has_point](class_control.md)(point\: [Vector2](class_vector2.md)) \|virtual\| \|const\| |
| [Object](class_object.md) | [_make_custom_tooltip](class_control.md)(for_text\: [String](class_string.md)) \|virtual\| \|const\| |
| [Array](class_array.md)\[[Vector3i](class_vector3i.md)\] | [_structured_text_parser](class_control.md)(args\: [Array](class_array.md), text\: [String](class_string.md)) \|virtual\| \|const\| |
| \|void\| | [accept_event](class_control.md)() |
| \|void\| | [accessibility_drag](class_control.md)() |
| \|void\| | [accessibility_drop](class_control.md)() |
| \|void\| | [add_theme_color_override](class_control.md)(name\: [StringName](class_stringname.md), color\: [Color](class_color.md)) |
| \|void\| | [add_theme_constant_override](class_control.md)(name\: [StringName](class_stringname.md), constant\: [int](class_int.md)) |
| \|void\| | [add_theme_font_override](class_control.md)(name\: [StringName](class_stringname.md), font\: [Font](class_font.md)) |
| \|void\| | [add_theme_font_size_override](class_control.md)(name\: [StringName](class_stringname.md), font_size\: [int](class_int.md)) |
| \|void\| | [add_theme_icon_override](class_control.md)(name\: [StringName](class_stringname.md), texture\: [Texture2D](class_texture2d.md)) |
| \|void\| | [add_theme_sound_override](class_control.md)(name\: [StringName](class_stringname.md), audio\: [AudioStream](class_audiostream.md)) |
| \|void\| | [add_theme_stylebox_override](class_control.md)(name\: [StringName](class_stringname.md), stylebox\: [StyleBox](class_stylebox.md)) |
| \|void\| | [begin_bulk_theme_override](class_control.md)() |
| \|void\| | [end_bulk_theme_override](class_control.md)() |
| [Control](class_control.md) | [find_next_valid_focus](class_control.md)() \|const\| |
| [Control](class_control.md) | [find_prev_valid_focus](class_control.md)() \|const\| |
| [Control](class_control.md) | [find_valid_focus_neighbor](class_control.md)(side\: [Side](class_@globalscope.md)) \|const\| |
| \|void\| | [force_drag](class_control.md)(data\: [Variant](class_variant.md), preview\: [Control](class_control.md)) |
| [float](class_float.md) | [get_anchor](class_control.md)(side\: [Side](class_@globalscope.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_begin](class_control.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_bound_minimum_size](class_control.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_combined_maximum_size](class_control.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_combined_minimum_size](class_control.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_combined_pivot_offset](class_control.md)() \|const\| |
| [CursorShape](class_control.md) | [get_cursor_shape](class_control.md)(at_position\: [Vector2](class_vector2.md) = Vector2(0, 0)) \|const\| |
| [Vector2](class_vector2.md) | [get_end](class_control.md)() \|const\| |
| [FocusMode](class_control.md) | [get_focus_mode_with_override](class_control.md)() \|const\| |
| [NodePath](class_nodepath.md) | [get_focus_neighbor](class_control.md)(side\: [Side](class_@globalscope.md)) \|const\| |
| [Rect2](class_rect2.md) | [get_global_rect](class_control.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_maximum_size](class_control.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_minimum_size](class_control.md)() \|const\| |
| [MouseFilter](class_control.md) | [get_mouse_filter_with_override](class_control.md)() \|const\| |
| [float](class_float.md) | [get_offset](class_control.md)(offset\: [Side](class_@globalscope.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_parent_area_size](class_control.md)() \|const\| |
| [Control](class_control.md) | [get_parent_control](class_control.md)() \|const\| |
| [Rect2](class_rect2.md) | [get_rect](class_control.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_screen_position](class_control.md)() \|const\| |
| [Color](class_color.md) | [get_theme_color](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [int](class_int.md) | [get_theme_constant](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [float](class_float.md) | [get_theme_default_base_scale](class_control.md)() \|const\| |
| [Font](class_font.md) | [get_theme_default_font](class_control.md)() \|const\| |
| [int](class_int.md) | [get_theme_default_font_size](class_control.md)() \|const\| |
| [Font](class_font.md) | [get_theme_font](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [int](class_int.md) | [get_theme_font_size](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [Texture2D](class_texture2d.md) | [get_theme_icon](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [AudioStream](class_audiostream.md) | [get_theme_sound](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [StyleBox](class_stylebox.md) | [get_theme_stylebox](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [String](class_string.md) | [get_tooltip](class_control.md)(at_position\: [Vector2](class_vector2.md) = Vector2(0, 0)) \|const\| |
| \|void\| | [grab_click_focus](class_control.md)() |
| \|void\| | [grab_focus](class_control.md)(hide_focus\: [bool](class_bool.md) = false) |
| [bool](class_bool.md) | [has_focus](class_control.md)(ignore_hidden_focus\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [has_theme_color](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_color_override](class_control.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_constant](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_constant_override](class_control.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_font](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_font_override](class_control.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_font_size](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_font_size_override](class_control.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_icon](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_icon_override](class_control.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_sound](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_sound_override](class_control.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_stylebox](class_control.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_stylebox_override](class_control.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_drag_successful](class_control.md)() \|const\| |
| [bool](class_bool.md) | [is_layout_rtl](class_control.md)() \|const\| |
| \|void\| | [play_theme_sound](class_control.md)(stream\: [AudioStream](class_audiostream.md)) |
| \|void\| | [release_focus](class_control.md)() |
| \|void\| | [remove_theme_color_override](class_control.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_theme_constant_override](class_control.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_theme_font_override](class_control.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_theme_font_size_override](class_control.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_theme_icon_override](class_control.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_theme_sound_override](class_control.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_theme_stylebox_override](class_control.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [reset_size](class_control.md)() |
| \|void\| | [set_anchor](class_control.md)(side\: [Side](class_@globalscope.md), anchor\: [float](class_float.md), keep_offset\: [bool](class_bool.md) = false, push_opposite_anchor\: [bool](class_bool.md) = true) |
| \|void\| | [set_anchor_and_offset](class_control.md)(side\: [Side](class_@globalscope.md), anchor\: [float](class_float.md), offset\: [float](class_float.md), push_opposite_anchor\: [bool](class_bool.md) = false) |
| \|void\| | [set_anchors_and_offsets_preset](class_control.md)(preset\: [LayoutPreset](class_control.md), resize_mode\: [LayoutPresetMode](class_control.md) = 0, margin\: [int](class_int.md) = 0) |
| \|void\| | [set_anchors_preset](class_control.md)(preset\: [LayoutPreset](class_control.md), keep_offsets\: [bool](class_bool.md) = false) |
| \|void\| | [set_begin](class_control.md)(position\: [Vector2](class_vector2.md)) |
| \|void\| | [set_drag_forwarding](class_control.md)(drag_func\: [Callable](class_callable.md), can_drop_func\: [Callable](class_callable.md), drop_func\: [Callable](class_callable.md)) |
| \|void\| | [set_drag_preview](class_control.md)(control\: [Control](class_control.md)) |
| \|void\| | [set_end](class_control.md)(position\: [Vector2](class_vector2.md)) |
| \|void\| | [set_focus_neighbor](class_control.md)(side\: [Side](class_@globalscope.md), neighbor\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_global_position](class_control.md)(position\: [Vector2](class_vector2.md), keep_offsets\: [bool](class_bool.md) = false) |
| \|void\| | [set_offset](class_control.md)(side\: [Side](class_@globalscope.md), offset\: [float](class_float.md)) |
| \|void\| | [set_offsets_preset](class_control.md)(preset\: [LayoutPreset](class_control.md), resize_mode\: [LayoutPresetMode](class_control.md) = 0, margin\: [int](class_int.md) = 0) |
| \|void\| | [set_position](class_control.md)(position\: [Vector2](class_vector2.md), keep_offsets\: [bool](class_bool.md) = false) |
| \|void\| | [set_size](class_control.md)(size\: [Vector2](class_vector2.md), keep_offsets\: [bool](class_bool.md) = false) |
| \|void\| | [update_maximum_size](class_control.md)() |
| \|void\| | [update_minimum_size](class_control.md)() |
| \|void\| | [warp_mouse](class_control.md)(position\: [Vector2](class_vector2.md)) |

----

## Signals

**focus_entered**() [🔗](class_control.md)

Emitted when the node gains focus.

----

**focus_exited**() [🔗](class_control.md)

Emitted when the node loses focus.

----

**gui_input**(event\: [InputEvent](class_inputevent.md)) [🔗](class_control.md)

Emitted when the node receives an [InputEvent](class_inputevent.md).

----

**maximum_size_changed**() [🔗](class_control.md)

Emitted when the node's maximum size changes.

----

**minimum_size_changed**() [🔗](class_control.md)

Emitted when the node's minimum size changes.

----

**mouse_entered**() [🔗](class_control.md)

Emitted when the mouse cursor enters the control's (or any child control's) visible area, that is not occluded behind other Controls or Windows, provided its [mouse_filter](class_control.md) lets the event reach it and regardless if it's currently focused or not.

**Note:** [CanvasItem.z_index](class_canvasitem.md) doesn't affect, which Control receives the signal.

----

**mouse_exited**() [🔗](class_control.md)

Emitted when the mouse cursor leaves the control's (and all child control's) visible area, that is not occluded behind other Controls or Windows, provided its [mouse_filter](class_control.md) lets the event reach it and regardless if it's currently focused or not.

**Note:** [CanvasItem.z_index](class_canvasitem.md) doesn't affect, which Control receives the signal.

**Note:** If you want to check whether the mouse truly left the area, ignoring any top nodes, you can use code like this:

```
func _on_mouse_exited():
    if not Rect2(Vector2(), size).has_point(get_local_mouse_position()):
        # Not hovering over area.
```

----

**resized**() [🔗](class_control.md)

Emitted when the control changes size.

----

**size_flags_changed**() [🔗](class_control.md)

Emitted when one of the size flags changes. See [size_flags_horizontal](class_control.md) and [size_flags_vertical](class_control.md).

----

**theme_changed**() [🔗](class_control.md)

Emitted when the [NOTIFICATION_THEME_CHANGED](class_control.md) notification is sent.

----

## Enumerations

enum **FocusMode**: [🔗](class_control.md)

[FocusMode](class_control.md) **FOCUS_NONE** = `0`

The node cannot grab focus. Use with [focus_mode](class_control.md).

[FocusMode](class_control.md) **FOCUS_CLICK** = `1`

The node can only grab focus on mouse clicks. Use with [focus_mode](class_control.md).

[FocusMode](class_control.md) **FOCUS_ALL** = `2`

The node can grab focus on mouse click, using the arrows and the Tab keys on the keyboard, or using the D-pad buttons on a gamepad. Use with [focus_mode](class_control.md).

[FocusMode](class_control.md) **FOCUS_ACCESSIBILITY** = `3`

The node can grab focus only when screen reader is active. Use with [focus_mode](class_control.md).

----

enum **FocusBehaviorRecursive**: [🔗](class_control.md)

[FocusBehaviorRecursive](class_control.md) **FOCUS_BEHAVIOR_INHERITED** = `0`

Inherits the [focus_behavior_recursive](class_control.md) from the parent control. If there is no parent control, this is the same as [FOCUS_BEHAVIOR_ENABLED](class_control.md).

[FocusBehaviorRecursive](class_control.md) **FOCUS_BEHAVIOR_DISABLED** = `1`

Prevents the control from getting focused. [get_focus_mode_with_override()](class_control.md) will return [FOCUS_NONE](class_control.md).

[FocusBehaviorRecursive](class_control.md) **FOCUS_BEHAVIOR_ENABLED** = `2`

Allows the control to be focused, depending on the [focus_mode](class_control.md). This can be used to ignore the parent's [focus_behavior_recursive](class_control.md). [get_focus_mode_with_override()](class_control.md) will return the [focus_mode](class_control.md).

----

enum **MouseBehaviorRecursive**: [🔗](class_control.md)

[MouseBehaviorRecursive](class_control.md) **MOUSE_BEHAVIOR_INHERITED** = `0`

Inherits the [mouse_behavior_recursive](class_control.md) from the parent control. If there is no parent control, this is the same as [MOUSE_BEHAVIOR_ENABLED](class_control.md).

[MouseBehaviorRecursive](class_control.md) **MOUSE_BEHAVIOR_DISABLED** = `1`

Prevents the control from receiving mouse input. [get_mouse_filter_with_override()](class_control.md) will return [MOUSE_FILTER_IGNORE](class_control.md).

[MouseBehaviorRecursive](class_control.md) **MOUSE_BEHAVIOR_ENABLED** = `2`

Allows the control to receive mouse input, depending on the [mouse_filter](class_control.md). This can be used to ignore the parent's [mouse_behavior_recursive](class_control.md). [get_mouse_filter_with_override()](class_control.md) will return the [mouse_filter](class_control.md).

----

enum **CursorShape**: [🔗](class_control.md)

[CursorShape](class_control.md) **CURSOR_ARROW** = `0`

Show the system's arrow mouse cursor when the user hovers the node. Use with [mouse_default_cursor_shape](class_control.md).

[CursorShape](class_control.md) **CURSOR_IBEAM** = `1`

Show the system's I-beam mouse cursor when the user hovers the node. The I-beam pointer has a shape similar to "I". It tells the user they can highlight or insert text.

[CursorShape](class_control.md) **CURSOR_POINTING_HAND** = `2`

Show the system's pointing hand mouse cursor when the user hovers the node.

[CursorShape](class_control.md) **CURSOR_CROSS** = `3`

Show the system's cross mouse cursor when the user hovers the node.

[CursorShape](class_control.md) **CURSOR_WAIT** = `4`

Show the system's wait mouse cursor when the user hovers the node. Often an hourglass.

[CursorShape](class_control.md) **CURSOR_BUSY** = `5`

Show the system's busy mouse cursor when the user hovers the node. Often an arrow with a small hourglass.

[CursorShape](class_control.md) **CURSOR_DRAG** = `6`

Show the system's drag mouse cursor, often a closed fist or a cross symbol, when the user hovers the node. It tells the user they're currently dragging an item, like a node in the Scene dock.

[CursorShape](class_control.md) **CURSOR_CAN_DROP** = `7`

Show the system's drop mouse cursor when the user hovers the node. It can be an open hand. It tells the user they can drop an item they're currently grabbing, like a node in the Scene dock.

[CursorShape](class_control.md) **CURSOR_FORBIDDEN** = `8`

Show the system's forbidden mouse cursor when the user hovers the node. Often a crossed circle.

[CursorShape](class_control.md) **CURSOR_VSIZE** = `9`

Show the system's vertical resize mouse cursor when the user hovers the node. A double-headed vertical arrow. It tells the user they can resize the window or the panel vertically.

[CursorShape](class_control.md) **CURSOR_HSIZE** = `10`

Show the system's horizontal resize mouse cursor when the user hovers the node. A double-headed horizontal arrow. It tells the user they can resize the window or the panel horizontally.

[CursorShape](class_control.md) **CURSOR_BDIAGSIZE** = `11`

Show the system's window resize mouse cursor when the user hovers the node. The cursor is a double-headed arrow that goes from the bottom left to the top right. It tells the user they can resize the window or the panel both horizontally and vertically.

[CursorShape](class_control.md) **CURSOR_FDIAGSIZE** = `12`

Show the system's window resize mouse cursor when the user hovers the node. The cursor is a double-headed arrow that goes from the top left to the bottom right, the opposite of [CURSOR_BDIAGSIZE](class_control.md). It tells the user they can resize the window or the panel both horizontally and vertically.

[CursorShape](class_control.md) **CURSOR_MOVE** = `13`

Show the system's move mouse cursor when the user hovers the node. It shows 2 double-headed arrows at a 90 degree angle. It tells the user they can move a UI element freely.

[CursorShape](class_control.md) **CURSOR_VSPLIT** = `14`

Show the system's vertical split mouse cursor when the user hovers the node. On Windows, it's the same as [CURSOR_VSIZE](class_control.md).

[CursorShape](class_control.md) **CURSOR_HSPLIT** = `15`

Show the system's horizontal split mouse cursor when the user hovers the node. On Windows, it's the same as [CURSOR_HSIZE](class_control.md).

[CursorShape](class_control.md) **CURSOR_HELP** = `16`

Show the system's help mouse cursor when the user hovers the node, a question mark.

----

enum **LayoutPreset**: [🔗](class_control.md)

[LayoutPreset](class_control.md) **PRESET_TOP_LEFT** = `0`

Snap all 4 anchors to the top-left of the parent control's bounds. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_TOP_RIGHT** = `1`

Snap all 4 anchors to the top-right of the parent control's bounds. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_BOTTOM_LEFT** = `2`

Snap all 4 anchors to the bottom-left of the parent control's bounds. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_BOTTOM_RIGHT** = `3`

Snap all 4 anchors to the bottom-right of the parent control's bounds. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_CENTER_LEFT** = `4`

Snap all 4 anchors to the center of the left edge of the parent control's bounds. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_CENTER_TOP** = `5`

Snap all 4 anchors to the center of the top edge of the parent control's bounds. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_CENTER_RIGHT** = `6`

Snap all 4 anchors to the center of the right edge of the parent control's bounds. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_CENTER_BOTTOM** = `7`

Snap all 4 anchors to the center of the bottom edge of the parent control's bounds. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_CENTER** = `8`

Snap all 4 anchors to the center of the parent control's bounds. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_LEFT_WIDE** = `9`

Snap all 4 anchors to the left edge of the parent control. The left offset becomes relative to the left edge and the top offset relative to the top left corner of the node's parent. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_TOP_WIDE** = `10`

Snap all 4 anchors to the top edge of the parent control. The left offset becomes relative to the top left corner, the top offset relative to the top edge, and the right offset relative to the top right corner of the node's parent. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_RIGHT_WIDE** = `11`

Snap all 4 anchors to the right edge of the parent control. The right offset becomes relative to the right edge and the top offset relative to the top right corner of the node's parent. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_BOTTOM_WIDE** = `12`

Snap all 4 anchors to the bottom edge of the parent control. The left offset becomes relative to the bottom left corner, the bottom offset relative to the bottom edge, and the right offset relative to the bottom right corner of the node's parent. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_VCENTER_WIDE** = `13`

Snap all 4 anchors to a vertical line that cuts the parent control in half. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_HCENTER_WIDE** = `14`

Snap all 4 anchors to a horizontal line that cuts the parent control in half. Use with [set_anchors_preset()](class_control.md).

[LayoutPreset](class_control.md) **PRESET_FULL_RECT** = `15`

Snap all 4 anchors to the respective corners of the parent control. Set all 4 offsets to 0 after you applied this preset and the **Control** will fit its parent control. Use with [set_anchors_preset()](class_control.md).

----

enum **LayoutPresetMode**: [🔗](class_control.md)

[LayoutPresetMode](class_control.md) **PRESET_MODE_MINSIZE** = `0`

The control will be resized to its minimum size.

[LayoutPresetMode](class_control.md) **PRESET_MODE_KEEP_WIDTH** = `1`

The control's width will not change.

[LayoutPresetMode](class_control.md) **PRESET_MODE_KEEP_HEIGHT** = `2`

The control's height will not change.

[LayoutPresetMode](class_control.md) **PRESET_MODE_KEEP_SIZE** = `3`

The control's size will not change.

----

flags **SizeFlags**: [🔗](class_control.md)

[SizeFlags](class_control.md) **SIZE_SHRINK_BEGIN** = `0`

Tells the parent [Container](class_container.md) to align the node with its start, either the top or the left edge. It is mutually exclusive with [SIZE_FILL](class_control.md) and other shrink size flags, but can be used with [SIZE_EXPAND](class_control.md) in some containers. Use with [size_flags_horizontal](class_control.md) and [size_flags_vertical](class_control.md).

**Note:** Setting this flag is equal to not having any size flags.

[SizeFlags](class_control.md) **SIZE_FILL** = `1`

Tells the parent [Container](class_container.md) to expand the bounds of this node to fill all the available space without pushing any other node. It is mutually exclusive with shrink size flags. Use with [size_flags_horizontal](class_control.md) and [size_flags_vertical](class_control.md).

[SizeFlags](class_control.md) **SIZE_EXPAND** = `2`

Tells the parent [Container](class_container.md) to let this node take all the available space on the axis you flag. If multiple neighboring nodes are set to expand, they'll share the space based on their stretch ratio. See [size_flags_stretch_ratio](class_control.md). Use with [size_flags_horizontal](class_control.md) and [size_flags_vertical](class_control.md).

[SizeFlags](class_control.md) **SIZE_EXPAND_FILL** = `3`

Sets the node's size flags to both fill and expand. See [SIZE_FILL](class_control.md) and [SIZE_EXPAND](class_control.md) for more information.

[SizeFlags](class_control.md) **SIZE_SHRINK_CENTER** = `4`

Tells the parent [Container](class_container.md) to center the node in the available space. It is mutually exclusive with [SIZE_FILL](class_control.md) and other shrink size flags, but can be used with [SIZE_EXPAND](class_control.md) in some containers. Use with [size_flags_horizontal](class_control.md) and [size_flags_vertical](class_control.md).

[SizeFlags](class_control.md) **SIZE_SHRINK_END** = `8`

Tells the parent [Container](class_container.md) to align the node with its end, either the bottom or the right edge. It is mutually exclusive with [SIZE_FILL](class_control.md) and other shrink size flags, but can be used with [SIZE_EXPAND](class_control.md) in some containers. Use with [size_flags_horizontal](class_control.md) and [size_flags_vertical](class_control.md).

[SizeFlags](class_control.md) **SIZE_MAXIMIZE** = `16`

Tells the parent [Container](class_container.md) to use the node's [custom_maximum_size](class_control.md) when doing minimum size calculations. Use with [size_flags_horizontal](class_control.md) and [size_flags_vertical](class_control.md).

**Note:** Setting this flag does not necessarily mean the node will be resized to its maximum size, as the parent container may not have enough space to do so.

**Note:** If this node is a child of a Container that enables the [size_flags_stretch_ratio](class_control.md) property on its children for layout, nodes with this flag set will be given priority in stretching. If multiple nodes have this flag set, their relative stretch ratios will still be respected.

----

enum **MouseFilter**: [🔗](class_control.md)

[MouseFilter](class_control.md) **MOUSE_FILTER_STOP** = `0`

The control will receive mouse movement input events and mouse button input events if clicked on through [_gui_input()](class_control.md). The control will also receive the [mouse_entered](class_control.md) and [mouse_exited](class_control.md) signals. These events are automatically marked as handled, and they will not propagate further to other controls. This also results in blocking signals in other controls.

[MouseFilter](class_control.md) **MOUSE_FILTER_PASS** = `1`

The control will receive mouse movement input events and mouse button input events if clicked on through [_gui_input()](class_control.md). The control will also receive the [mouse_entered](class_control.md) and [mouse_exited](class_control.md) signals.

If this control does not handle the event, the event will propagate up to its parent control if it has one. The event is bubbled up the node hierarchy until it reaches a non-[CanvasItem](class_canvasitem.md), a control with [MOUSE_FILTER_STOP](class_control.md), or a [CanvasItem](class_canvasitem.md) with [CanvasItem.top_level](class_canvasitem.md) enabled. This will allow signals to fire in all controls it reaches. If no control handled it, the event will be passed to [Node._shortcut_input()](class_node.md) for further processing.

[MouseFilter](class_control.md) **MOUSE_FILTER_IGNORE** = `2`

The control will not receive any mouse movement input events nor mouse button input events through [_gui_input()](class_control.md). The control will also not receive the [mouse_entered](class_control.md) nor [mouse_exited](class_control.md) signals. This will not block other controls from receiving these events or firing the signals. Ignored events will not be handled automatically. If a child has [MOUSE_FILTER_PASS](class_control.md) and an event was passed to this control, the event will further propagate up to the control's parent.

**Note:** If the control has received [mouse_entered](class_control.md) but not [mouse_exited](class_control.md), changing the [mouse_filter](class_control.md) to [MOUSE_FILTER_IGNORE](class_control.md) will cause [mouse_exited](class_control.md) to be emitted.

----

enum **GrowDirection**: [🔗](class_control.md)

[GrowDirection](class_control.md) **GROW_DIRECTION_BEGIN** = `0`

The control will grow/shrink to the left or top if its size is changed to be larger/smaller than its current size on the respective axis.

[GrowDirection](class_control.md) **GROW_DIRECTION_END** = `1`

The control will grow/shrink to the right or bottom if its size is changed to be larger/smaller than its current size on the respective axis.

[GrowDirection](class_control.md) **GROW_DIRECTION_BOTH** = `2`

The control will grow/shrink in both directions equally if its size is changed to be larger/smaller than its current size.

----

enum **Anchor**: [🔗](class_control.md)

[Anchor](class_control.md) **ANCHOR_BEGIN** = `0`

Snaps one of the 4 anchor's sides to the origin of the node's `Rect`, in the top left. Use it with one of the `anchor_*` member variables, like [anchor_left](class_control.md). To change all 4 anchors at once, use [set_anchors_preset()](class_control.md).

[Anchor](class_control.md) **ANCHOR_END** = `1`

Snaps one of the 4 anchor's sides to the end of the node's `Rect`, in the bottom right. Use it with one of the `anchor_*` member variables, like [anchor_left](class_control.md). To change all 4 anchors at once, use [set_anchors_preset()](class_control.md).

----

enum **LayoutDirection**: [🔗](class_control.md)

[LayoutDirection](class_control.md) **LAYOUT_DIRECTION_INHERITED** = `0`

Automatic layout direction, determined from the parent control layout direction.

[LayoutDirection](class_control.md) **LAYOUT_DIRECTION_APPLICATION_LOCALE** = `1`

Automatic layout direction, determined from the current locale. Right-to-left layout direction is automatically used for languages that require it such as Arabic and Hebrew, but only if a valid translation file is loaded for the given language (unless said language is configured as a fallback in [ProjectSettings.internationalization/locale/fallback](class_projectsettings.md)). For all other languages (or if no valid translation file is found by Godot), left-to-right layout direction is used. If using [TextServerFallback](class_textserverfallback.md) ([ProjectSettings.internationalization/rendering/text_driver](class_projectsettings.md)), left-to-right layout direction is always used regardless of the language. Right-to-left layout direction can also be forced using [ProjectSettings.internationalization/rendering/force_right_to_left_layout_direction](class_projectsettings.md).

[LayoutDirection](class_control.md) **LAYOUT_DIRECTION_LTR** = `2`

Left-to-right layout direction.

[LayoutDirection](class_control.md) **LAYOUT_DIRECTION_RTL** = `3`

Right-to-left layout direction.

[LayoutDirection](class_control.md) **LAYOUT_DIRECTION_SYSTEM_LOCALE** = `4`

Automatic layout direction, determined from the system locale. Right-to-left layout direction is automatically used for languages that require it such as Arabic and Hebrew, but only if a valid translation file is loaded for the given language. For all other languages (or if no valid translation file is found by Godot), left-to-right layout direction is used. If using [TextServerFallback](class_textserverfallback.md) ([ProjectSettings.internationalization/rendering/text_driver](class_projectsettings.md)), left-to-right layout direction is always used regardless of the language.

[LayoutDirection](class_control.md) **LAYOUT_DIRECTION_MAX** = `5`

Represents the size of the [LayoutDirection](class_control.md) enum.

[LayoutDirection](class_control.md) **LAYOUT_DIRECTION_LOCALE** = `1`

**Deprecated:** Use [LAYOUT_DIRECTION_APPLICATION_LOCALE](class_control.md) instead.

----

enum **TextDirection**: [🔗](class_control.md)

[TextDirection](class_control.md) **TEXT_DIRECTION_INHERITED** = `3`

Text writing direction is the same as layout direction.

[TextDirection](class_control.md) **TEXT_DIRECTION_AUTO** = `0`

Automatic text writing direction, determined from the current locale and text content.

[TextDirection](class_control.md) **TEXT_DIRECTION_LTR** = `1`

Left-to-right text writing direction.

[TextDirection](class_control.md) **TEXT_DIRECTION_RTL** = `2`

Right-to-left text writing direction.

----

## Constants

**NOTIFICATION_RESIZED** = `40` [🔗](class_control.md)

Sent when the node changes size. Use [size](class_control.md) to get the new size.

**NOTIFICATION_MOUSE_ENTER** = `41` [🔗](class_control.md)

Sent when the mouse cursor enters the control's (or any child control's) visible area, that is not occluded behind other Controls or Windows, provided its [mouse_filter](class_control.md) lets the event reach it and regardless if it's currently focused or not.

**Note:** [CanvasItem.z_index](class_canvasitem.md) doesn't affect which Control receives the notification.

See also [NOTIFICATION_MOUSE_ENTER_SELF](class_control.md).

**NOTIFICATION_MOUSE_EXIT** = `42` [🔗](class_control.md)

Sent when the mouse cursor leaves the control's (and all child control's) visible area, that is not occluded behind other Controls or Windows, provided its [mouse_filter](class_control.md) lets the event reach it and regardless if it's currently focused or not.

**Note:** [CanvasItem.z_index](class_canvasitem.md) doesn't affect which Control receives the notification.

See also [NOTIFICATION_MOUSE_EXIT_SELF](class_control.md).

**NOTIFICATION_MOUSE_ENTER_SELF** = `60` [🔗](class_control.md)

**Experimental:** The reason this notification is sent may change in the future.

Sent when the mouse cursor enters the control's visible area, that is not occluded behind other Controls or Windows, provided its [mouse_filter](class_control.md) lets the event reach it and regardless if it's currently focused or not.

**Note:** [CanvasItem.z_index](class_canvasitem.md) doesn't affect which Control receives the notification.

See also [NOTIFICATION_MOUSE_ENTER](class_control.md).

**NOTIFICATION_MOUSE_EXIT_SELF** = `61` [🔗](class_control.md)

**Experimental:** The reason this notification is sent may change in the future.

Sent when the mouse cursor leaves the control's visible area, that is not occluded behind other Controls or Windows, provided its [mouse_filter](class_control.md) lets the event reach it and regardless if it's currently focused or not.

**Note:** [CanvasItem.z_index](class_canvasitem.md) doesn't affect which Control receives the notification.

See also [NOTIFICATION_MOUSE_EXIT](class_control.md).

**NOTIFICATION_FOCUS_ENTER** = `43` [🔗](class_control.md)

Sent when the node grabs focus.

**NOTIFICATION_FOCUS_EXIT** = `44` [🔗](class_control.md)

Sent when the node loses focus.

This notification is sent in reversed order.

**NOTIFICATION_THEME_CHANGED** = `45` [🔗](class_control.md)

Sent when the node needs to refresh its theme items. This happens in one of the following cases:

- The [theme](class_control.md) property is changed on this node or any of its ancestors.

- The [theme_type_variation](class_control.md) property is changed on this node.

- One of the node's theme property overrides is changed.

- The node enters the scene tree.

**Note:** As an optimization, this notification won't be sent from changes that occur while this node is outside of the scene tree. Instead, all of the theme item updates can be applied at once when the node enters the scene tree.

**Note:** This notification is received alongside [Node.NOTIFICATION_ENTER_TREE](class_node.md), so if you are instantiating a scene, the child nodes will not be initialized yet. You can use it to setup theming for this node, child nodes created from script, or if you want to access child nodes added in the editor, make sure the node is ready using [Node.is_node_ready()](class_node.md).

```
func _notification(what):
    if what == NOTIFICATION_THEME_CHANGED:
        if not is_node_ready():
            await ready # Wait until ready signal.
        $Label.add_theme_color_override("font_color", Color.YELLOW)
```

**NOTIFICATION_SCROLL_BEGIN** = `47` [🔗](class_control.md)

Sent when this node is inside a [ScrollContainer](class_scrollcontainer.md) which has begun being scrolled when dragging the scrollable area *with a touch event*. This notification is *not* sent when scrolling by dragging the scrollbar, scrolling with the mouse wheel or scrolling with keyboard/gamepad events.

**Note:** This signal is only emitted on Android or iOS, or on desktop/web platforms when [ProjectSettings.input_devices/pointing/emulate_touch_from_mouse](class_projectsettings.md) is enabled.

**NOTIFICATION_SCROLL_END** = `48` [🔗](class_control.md)

Sent when this node is inside a [ScrollContainer](class_scrollcontainer.md) which has stopped being scrolled when dragging the scrollable area *with a touch event*. This notification is *not* sent when scrolling by dragging the scrollbar, scrolling with the mouse wheel or scrolling with keyboard/gamepad events.

**Note:** This signal is only emitted on Android or iOS, or on desktop/web platforms when [ProjectSettings.input_devices/pointing/emulate_touch_from_mouse](class_projectsettings.md) is enabled.

**NOTIFICATION_LAYOUT_DIRECTION_CHANGED** = `49` [🔗](class_control.md)

Sent when the control layout direction is changed from LTR or RTL or vice versa. This notification is propagated to child Control nodes as result of a change to [layout_direction](class_control.md).

----

## Property Descriptions

[Array](class_array.md)\[[NodePath](class_nodepath.md)\] **accessibility_controls_nodes** = `[]` [🔗](class_control.md)

- |void| **set_accessibility_controls_nodes**(value\: [Array](class_array.md)\[[NodePath](class_nodepath.md)\])
- [Array](class_array.md)\[[NodePath](class_nodepath.md)\] **get_accessibility_controls_nodes**()

The paths to the nodes which are controlled by this node.

----

[Array](class_array.md)\[[NodePath](class_nodepath.md)\] **accessibility_described_by_nodes** = `[]` [🔗](class_control.md)

- |void| **set_accessibility_described_by_nodes**(value\: [Array](class_array.md)\[[NodePath](class_nodepath.md)\])
- [Array](class_array.md)\[[NodePath](class_nodepath.md)\] **get_accessibility_described_by_nodes**()

The paths to the nodes which are describing this node.

----

[String](class_string.md) **accessibility_description** = `""` [🔗](class_control.md)

- |void| **set_accessibility_description**(value\: [String](class_string.md))
- [String](class_string.md) **get_accessibility_description**()

The human-readable node description that is reported to assistive apps.

----

[Array](class_array.md)\[[NodePath](class_nodepath.md)\] **accessibility_flow_to_nodes** = `[]` [🔗](class_control.md)

- |void| **set_accessibility_flow_to_nodes**(value\: [Array](class_array.md)\[[NodePath](class_nodepath.md)\])
- [Array](class_array.md)\[[NodePath](class_nodepath.md)\] **get_accessibility_flow_to_nodes**()

The paths to the nodes which this node flows into.

----

[Array](class_array.md)\[[NodePath](class_nodepath.md)\] **accessibility_labeled_by_nodes** = `[]` [🔗](class_control.md)

- |void| **set_accessibility_labeled_by_nodes**(value\: [Array](class_array.md)\[[NodePath](class_nodepath.md)\])
- [Array](class_array.md)\[[NodePath](class_nodepath.md)\] **get_accessibility_labeled_by_nodes**()

The paths to the nodes which label this node.

----

[AccessibilityLiveMode](class_accessibilityserver.md) **accessibility_live** = `0` [🔗](class_control.md)

- |void| **set_accessibility_live**(value\: [AccessibilityLiveMode](class_accessibilityserver.md))
- [AccessibilityLiveMode](class_accessibilityserver.md) **get_accessibility_live**()

The mode with which a live region updates. A live region is a [Node](class_node.md) that is updated as a result of an external event when the user's focus may be elsewhere.

----

[String](class_string.md) **accessibility_name** = `""` [🔗](class_control.md)

- |void| **set_accessibility_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_accessibility_name**()

The human-readable node name that is reported to assistive apps.

----

[float](class_float.md) **anchor_bottom** = `0.0` [🔗](class_control.md)

- [float](class_float.md) **get_anchor**(side\: [Side](class_@globalscope.md)) |const|

Anchors the bottom edge of the node to the origin, the center, or the end of its parent control. It changes how the bottom offset updates when the node moves or changes size. You can use one of the [Anchor](class_control.md) constants for convenience.

----

[float](class_float.md) **anchor_left** = `0.0` [🔗](class_control.md)

- [float](class_float.md) **get_anchor**(side\: [Side](class_@globalscope.md)) |const|

Anchors the left edge of the node to the origin, the center or the end of its parent control. It changes how the left offset updates when the node moves or changes size. You can use one of the [Anchor](class_control.md) constants for convenience.

----

[float](class_float.md) **anchor_right** = `0.0` [🔗](class_control.md)

- [float](class_float.md) **get_anchor**(side\: [Side](class_@globalscope.md)) |const|

Anchors the right edge of the node to the origin, the center or the end of its parent control. It changes how the right offset updates when the node moves or changes size. You can use one of the [Anchor](class_control.md) constants for convenience.

----

[float](class_float.md) **anchor_top** = `0.0` [🔗](class_control.md)

- [float](class_float.md) **get_anchor**(side\: [Side](class_@globalscope.md)) |const|

Anchors the top edge of the node to the origin, the center or the end of its parent control. It changes how the top offset updates when the node moves or changes size. You can use one of the [Anchor](class_control.md) constants for convenience.

----

[bool](class_bool.md) **auto_translate** [🔗](class_control.md)

- |void| **set_auto_translate**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_auto_translating**()

**Deprecated:** Use [Node.auto_translate_mode](class_node.md) and [Node.can_auto_translate()](class_node.md) instead.

Toggles if any text should automatically change to its translated version depending on the current locale.

----

[bool](class_bool.md) **clip_contents** = `false` [🔗](class_control.md)

- |void| **set_clip_contents**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_clipping_contents**()

Enables whether rendering of [CanvasItem](class_canvasitem.md) based children should be clipped to this control's rectangle. If `true`, parts of a child which would be visibly outside of this control's rectangle will not be rendered and won't receive input.

----

[Vector2](class_vector2.md) **custom_maximum_size** = `Vector2(-1, -1)` [🔗](class_control.md)

- |void| **set_custom_maximum_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_custom_maximum_size**()

The maximum size of the node's bounding rectangle. If set to a value greater than or equal to `(0, 0)`, the node's bounding rectangle will never exceed this size. A value below `(0, 0)` means there is no maximum size. This value has priority over [custom_minimum_size](class_control.md) if the two conflict.

**Note:** The final effective maximum size may be subject to the parent's maximum size (via [propagate_maximum_size](class_control.md)), so it is recommended to use [get_combined_maximum_size()](class_control.md) instead of [get_maximum_size()](class_control.md). Likewise, use [get_bound_minimum_size()](class_control.md) instead of [get_combined_minimum_size()](class_control.md) to account for the maximum size.

**Note:** Not all **Control** subtypes handle this gracefully, and their contents may extend beyond the bounding rectangle. Set [clip_contents](class_control.md) to `true` to prevent child controls from rendering outside of this size, especially when this node is a [Container](class_container.md).

----

[Vector2](class_vector2.md) **custom_minimum_size** = `Vector2(0, 0)` [🔗](class_control.md)

- |void| **set_custom_minimum_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_custom_minimum_size**()

The minimum size of the node's bounding rectangle. If you set it to a value greater than `(0, 0)`, the node's bounding rectangle will always have at least this size. Note that **Control** nodes have their internal minimum size returned by [get_minimum_size()](class_control.md). It depends on the control's contents, like text, textures, or style boxes. The actual minimum size is the maximum value of this property and the internal minimum size (see [get_combined_minimum_size()](class_control.md)).

**Note:** [custom_maximum_size](class_control.md) has priority over this property. For example, if you set [custom_minimum_size](class_control.md) to `(200, 200)` and [custom_maximum_size](class_control.md) to `(100, 100)`, the resulting size will be `(100, 100)`.

----

[FocusBehaviorRecursive](class_control.md) **focus_behavior_recursive** = `0` [🔗](class_control.md)

- |void| **set_focus_behavior_recursive**(value\: [FocusBehaviorRecursive](class_control.md))
- [FocusBehaviorRecursive](class_control.md) **get_focus_behavior_recursive**()

Determines which controls can be focused together with [focus_mode](class_control.md). See [get_focus_mode_with_override()](class_control.md). Since the default behavior is [FOCUS_BEHAVIOR_INHERITED](class_control.md), this can be used to prevent all children controls from getting focused.

----

[FocusMode](class_control.md) **focus_mode** = `0` [🔗](class_control.md)

- |void| **set_focus_mode**(value\: [FocusMode](class_control.md))
- [FocusMode](class_control.md) **get_focus_mode**()

Determines which controls can be focused. Only one control can be focused at a time, and the focused control will receive keyboard, gamepad, and mouse events in [_gui_input()](class_control.md). Use [get_focus_mode_with_override()](class_control.md) to determine if a control can grab focus, since [focus_behavior_recursive](class_control.md) also affects it. See also [grab_focus()](class_control.md).

----

[NodePath](class_nodepath.md) **focus_neighbor_bottom** = `NodePath("")` [🔗](class_control.md)

- |void| **set_focus_neighbor**(side\: [Side](class_@globalscope.md), neighbor\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_focus_neighbor**(side\: [Side](class_@globalscope.md)) |const|

Tells Godot which node it should give focus to if the user presses the down arrow on the keyboard or down on a gamepad by default. You can change the key by editing the [ProjectSettings.input/ui_down](class_projectsettings.md) input action. The node must be a **Control**. If this property is not set, Godot will give focus to the closest **Control** to the bottom of this one.

----

[NodePath](class_nodepath.md) **focus_neighbor_left** = `NodePath("")` [🔗](class_control.md)

- |void| **set_focus_neighbor**(side\: [Side](class_@globalscope.md), neighbor\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_focus_neighbor**(side\: [Side](class_@globalscope.md)) |const|

Tells Godot which node it should give focus to if the user presses the left arrow on the keyboard or left on a gamepad by default. You can change the key by editing the [ProjectSettings.input/ui_left](class_projectsettings.md) input action. The node must be a **Control**. If this property is not set, Godot will give focus to the closest **Control** to the left of this one.

----

[NodePath](class_nodepath.md) **focus_neighbor_right** = `NodePath("")` [🔗](class_control.md)

- |void| **set_focus_neighbor**(side\: [Side](class_@globalscope.md), neighbor\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_focus_neighbor**(side\: [Side](class_@globalscope.md)) |const|

Tells Godot which node it should give focus to if the user presses the right arrow on the keyboard or right on a gamepad by default. You can change the key by editing the [ProjectSettings.input/ui_right](class_projectsettings.md) input action. The node must be a **Control**. If this property is not set, Godot will give focus to the closest **Control** to the right of this one.

----

[NodePath](class_nodepath.md) **focus_neighbor_top** = `NodePath("")` [🔗](class_control.md)

- |void| **set_focus_neighbor**(side\: [Side](class_@globalscope.md), neighbor\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_focus_neighbor**(side\: [Side](class_@globalscope.md)) |const|

Tells Godot which node it should give focus to if the user presses the top arrow on the keyboard or top on a gamepad by default. You can change the key by editing the [ProjectSettings.input/ui_up](class_projectsettings.md) input action. The node must be a **Control**. If this property is not set, Godot will give focus to the closest **Control** to the top of this one.

----

[NodePath](class_nodepath.md) **focus_next** = `NodePath("")` [🔗](class_control.md)

- |void| **set_focus_next**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_focus_next**()

Tells Godot which node it should give focus to if the user presses `Tab` on a keyboard by default. You can change the key by editing the [ProjectSettings.input/ui_focus_next](class_projectsettings.md) input action.

If this property is not set, Godot will select a "best guess" based on surrounding nodes in the scene tree.

----

[NodePath](class_nodepath.md) **focus_previous** = `NodePath("")` [🔗](class_control.md)

- |void| **set_focus_previous**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_focus_previous**()

Tells Godot which node it should give focus to if the user presses `Shift + Tab` on a keyboard by default. You can change the key by editing the [ProjectSettings.input/ui_focus_prev](class_projectsettings.md) input action.

If this property is not set, Godot will select a "best guess" based on surrounding nodes in the scene tree.

----

[Vector2](class_vector2.md) **global_position** [🔗](class_control.md)

- [Vector2](class_vector2.md) **get_global_position**()

The node's global position, relative to the world (usually to the [CanvasLayer](class_canvaslayer.md)).

----

[GrowDirection](class_control.md) **grow_horizontal** = `1` [🔗](class_control.md)

- |void| **set_h_grow_direction**(value\: [GrowDirection](class_control.md))
- [GrowDirection](class_control.md) **get_h_grow_direction**()

Controls the direction on the horizontal axis in which the control should grow or shrink if its horizontal size is changed.

----

[GrowDirection](class_control.md) **grow_vertical** = `1` [🔗](class_control.md)

- |void| **set_v_grow_direction**(value\: [GrowDirection](class_control.md))
- [GrowDirection](class_control.md) **get_v_grow_direction**()

Controls the direction on the vertical axis in which the control should grow or shrink if its vertical size is changed.

----

[LayoutDirection](class_control.md) **layout_direction** = `0` [🔗](class_control.md)

- |void| **set_layout_direction**(value\: [LayoutDirection](class_control.md))
- [LayoutDirection](class_control.md) **get_layout_direction**()

Controls layout direction and text writing direction. Right-to-left layouts are necessary for certain languages (e.g. Arabic and Hebrew). See also [is_layout_rtl()](class_control.md).

----

[bool](class_bool.md) **localize_numeral_system** = `true` [🔗](class_control.md)

- |void| **set_localize_numeral_system**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_localizing_numeral_system**()

If `true`, automatically converts code line numbers, list indices, [SpinBox](class_spinbox.md) and [ProgressBar](class_progressbar.md) values from the Western Arabic (0..9) to the numeral systems used in current locale.

**Note:** Numbers within the text are not automatically converted, it can be done manually, using [TextServer.format_number()](class_textserver.md).

----

[MouseBehaviorRecursive](class_control.md) **mouse_behavior_recursive** = `0` [🔗](class_control.md)

- |void| **set_mouse_behavior_recursive**(value\: [MouseBehaviorRecursive](class_control.md))
- [MouseBehaviorRecursive](class_control.md) **get_mouse_behavior_recursive**()

Determines which controls can receive mouse input together with [mouse_filter](class_control.md). See [get_mouse_filter_with_override()](class_control.md). Since the default behavior is [MOUSE_BEHAVIOR_INHERITED](class_control.md), this can be used to prevent all children controls from receiving mouse input.

----

[CursorShape](class_control.md) **mouse_default_cursor_shape** = `0` [🔗](class_control.md)

- |void| **set_default_cursor_shape**(value\: [CursorShape](class_control.md))
- [CursorShape](class_control.md) **get_default_cursor_shape**()

The default cursor shape for this control. Useful for Godot plugins and applications or games that use the system's mouse cursors.

**Note:** On Linux, shapes may vary depending on the cursor theme of the system.

----

[MouseFilter](class_control.md) **mouse_filter** = `0` [🔗](class_control.md)

- |void| **set_mouse_filter**(value\: [MouseFilter](class_control.md))
- [MouseFilter](class_control.md) **get_mouse_filter**()

Determines which controls will be able to receive mouse button input events through [_gui_input()](class_control.md) and the [mouse_entered](class_control.md), and [mouse_exited](class_control.md) signals. Also determines how these events should be propagated. See the constants to learn what each does. Use [get_mouse_filter_with_override()](class_control.md) to determine if a control can receive mouse input, since [mouse_behavior_recursive](class_control.md) also affects it.

----

[bool](class_bool.md) **mouse_force_pass_scroll_events** = `true` [🔗](class_control.md)

- |void| **set_force_pass_scroll_events**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_force_pass_scroll_events**()

When enabled, scroll wheel events processed by [_gui_input()](class_control.md) will be passed to the parent control even if [mouse_filter](class_control.md) is set to [MOUSE_FILTER_STOP](class_control.md).

You should disable it on the root of your UI if you do not want scroll events to go to the [Node._unhandled_input()](class_node.md) processing.

**Note:** Because this property defaults to `true`, this allows nested scrollable containers to work out of the box.

----

[float](class_float.md) **offset_bottom** = `0.0` [🔗](class_control.md)

- |void| **set_offset**(side\: [Side](class_@globalscope.md), offset\: [float](class_float.md))
- [float](class_float.md) **get_offset**(offset\: [Side](class_@globalscope.md)) |const|

Distance between the node's bottom edge and its parent control, based on [anchor_bottom](class_control.md).

Offsets are often controlled by one or multiple parent [Container](class_container.md) nodes, so you should not modify them manually if your node is a direct child of a [Container](class_container.md). Offsets update automatically when you move or resize the node.

----

[float](class_float.md) **offset_left** = `0.0` [🔗](class_control.md)

- |void| **set_offset**(side\: [Side](class_@globalscope.md), offset\: [float](class_float.md))
- [float](class_float.md) **get_offset**(offset\: [Side](class_@globalscope.md)) |const|

Distance between the node's left edge and its parent control, based on [anchor_left](class_control.md).

Offsets are often controlled by one or multiple parent [Container](class_container.md) nodes, so you should not modify them manually if your node is a direct child of a [Container](class_container.md). Offsets update automatically when you move or resize the node.

----

[float](class_float.md) **offset_right** = `0.0` [🔗](class_control.md)

- |void| **set_offset**(side\: [Side](class_@globalscope.md), offset\: [float](class_float.md))
- [float](class_float.md) **get_offset**(offset\: [Side](class_@globalscope.md)) |const|

Distance between the node's right edge and its parent control, based on [anchor_right](class_control.md).

Offsets are often controlled by one or multiple parent [Container](class_container.md) nodes, so you should not modify them manually if your node is a direct child of a [Container](class_container.md). Offsets update automatically when you move or resize the node.

----

[float](class_float.md) **offset_top** = `0.0` [🔗](class_control.md)

- |void| **set_offset**(side\: [Side](class_@globalscope.md), offset\: [float](class_float.md))
- [float](class_float.md) **get_offset**(offset\: [Side](class_@globalscope.md)) |const|

Distance between the node's top edge and its parent control, based on [anchor_top](class_control.md).

Offsets are often controlled by one or multiple parent [Container](class_container.md) nodes, so you should not modify them manually if your node is a direct child of a [Container](class_container.md). Offsets update automatically when you move or resize the node.

----

[bool](class_bool.md) **offset_transform_enabled** = `false` [🔗](class_control.md)

- |void| **set_offset_transform_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_offset_transform_enabled**()

If `true`, applies all offset transform properties. Otherwise, no offset transform is applied and the properties have no effect.

----

[Vector2](class_vector2.md) **offset_transform_pivot** = `Vector2(0, 0)` [🔗](class_control.md)

- |void| **set_offset_transform_pivot**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset_transform_pivot**()

Pivot used by [offset_transform_rotation](class_control.md) and [offset_transform_scale](class_control.md) in absolute units.

The final pivot position is the combined value of this property and [offset_transform_pivot_ratio](class_control.md).

Has no effect unless [offset_transform_enabled](class_control.md) is `true`.

----

[Vector2](class_vector2.md) **offset_transform_pivot_ratio** = `Vector2(0.5, 0.5)` [🔗](class_control.md)

- |void| **set_offset_transform_pivot_ratio**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset_transform_pivot_ratio**()

Same as [offset_transform_pivot](class_control.md) but expressed in units relative to the **Control** [size](class_control.md) where `Vector2(0, 0)` is the top-left corner of this control, and `Vector2(1, 1)` is its bottom-right corner.

The final pivot position is the combined value of this property and [offset_transform_pivot](class_control.md).

Has no effect unless [offset_transform_enabled](class_control.md) is `true`.

----

[Vector2](class_vector2.md) **offset_transform_position** = `Vector2(0, 0)` [🔗](class_control.md)

- |void| **set_offset_transform_position**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset_transform_position**()

Position offset in absolute units. The final offset is the combined value of this property and [offset_transform_position_ratio](class_control.md).

Has no effect unless [offset_transform_enabled](class_control.md) is `true`.

----

[Vector2](class_vector2.md) **offset_transform_position_ratio** = `Vector2(0, 0)` [🔗](class_control.md)

- |void| **set_offset_transform_position_ratio**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset_transform_position_ratio**()

Same as [offset_transform_position](class_control.md) but expressed in units relative to the **Control** [size](class_control.md) where `Vector2(0, 0)` is the top-left corner of this control, and `Vector2(1, 1)` is its bottom-right corner.

The final offset is the combined value of this property and [offset_transform_position](class_control.md).

Has no effect unless [offset_transform_enabled](class_control.md) is `true`.

----

[float](class_float.md) **offset_transform_rotation** = `0.0` [🔗](class_control.md)

- |void| **set_offset_transform_rotation**(value\: [float](class_float.md))
- [float](class_float.md) **get_offset_transform_rotation**()

Rotation offset. The rotation pivot is defined by [offset_transform_pivot](class_control.md) and [offset_transform_pivot_ratio](class_control.md).

Has no effect unless [offset_transform_enabled](class_control.md) is `true`.

----

[Vector2](class_vector2.md) **offset_transform_scale** = `Vector2(1, 1)` [🔗](class_control.md)

- |void| **set_offset_transform_scale**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset_transform_scale**()

Scale offset. The scale pivot is defined by [offset_transform_pivot](class_control.md) and [offset_transform_pivot_ratio](class_control.md).

Has no effect unless [offset_transform_enabled](class_control.md) is `true`.

----

[bool](class_bool.md) **offset_transform_visual_only** = `true` [🔗](class_control.md)

- |void| **set_offset_transform_visual_only**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_offset_transform_visual_only**()

If `true`, the offset transforms is only applied visually and does not affect input. In other words, this Control will still receive input events at its original location before the offset transform is applied.

If `false`, the entire transform of this Control is affected and input events will register where the Control is visually.

Has no effect unless [offset_transform_enabled](class_control.md) is `true`.

----

[Vector2](class_vector2.md) **pivot_offset** = `Vector2(0, 0)` [🔗](class_control.md)

- |void| **set_pivot_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_pivot_offset**()

By default, the node's pivot is its top-left corner. When you change its [rotation](class_control.md) or [scale](class_control.md), it will rotate or scale around this pivot.

The actual offset is the combined value of this property and [pivot_offset_ratio](class_control.md).

----

[Vector2](class_vector2.md) **pivot_offset_ratio** = `Vector2(0, 0)` [🔗](class_control.md)

- |void| **set_pivot_offset_ratio**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_pivot_offset_ratio**()

Same as [pivot_offset](class_control.md), but expressed as uniform vector, where `Vector2(0, 0)` is the top-left corner of this control, and `Vector2(1, 1)` is its bottom-right corner. Set this property to `Vector2(0.5, 0.5)` to pivot around this control's center.

The actual offset is the combined value of this property and [pivot_offset](class_control.md).

----

[Vector2](class_vector2.md) **position** = `Vector2(0, 0)` [🔗](class_control.md)

- [Vector2](class_vector2.md) **get_position**()

The node's position, relative to its containing node. It corresponds to the rectangle's top-left corner. The property is not affected by [pivot_offset](class_control.md).

----

[bool](class_bool.md) **propagate_maximum_size** = `false` [🔗](class_control.md)

- |void| **set_propagate_maximum_size**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_propagating_maximum_size**()

If `true`, this Control's children will use the value returned by [get_combined_maximum_size()](class_control.md) in their own size calculations.

----

[float](class_float.md) **rotation** = `0.0` [🔗](class_control.md)

- |void| **set_rotation**(value\: [float](class_float.md))
- [float](class_float.md) **get_rotation**()

The node's rotation around its pivot, in radians. See [pivot_offset](class_control.md) to change the pivot's position.

**Note:** This property is edited in the inspector in degrees. If you want to use degrees in a script, use [rotation_degrees](class_control.md).

----

[float](class_float.md) **rotation_degrees** [🔗](class_control.md)

- |void| **set_rotation_degrees**(value\: [float](class_float.md))
- [float](class_float.md) **get_rotation_degrees**()

Helper property to access [rotation](class_control.md) in degrees instead of radians.

----

[Vector2](class_vector2.md) **scale** = `Vector2(1, 1)` [🔗](class_control.md)

- |void| **set_scale**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_scale**()

The node's scale, relative to its [size](class_control.md). Change this property to scale the node around its [pivot_offset](class_control.md). The Control's tooltip will also scale according to this value.

**Note:** This property is mainly intended to be used for animation purposes. To support multiple resolutions in your project, use an appropriate viewport stretch mode as described in the [documentation](../tutorials/rendering/multiple_resolutions.md) instead of scaling Controls individually.

**Note:** [FontFile.oversampling](class_fontfile.md) does *not* take **Control** [scale](class_control.md) into account. This means that scaling up/down will cause bitmap fonts and rasterized (non-MSDF) dynamic fonts to appear blurry or pixelated. To ensure text remains crisp regardless of scale, you can enable MSDF font rendering by enabling [ProjectSettings.gui/theme/default_font_multichannel_signed_distance_field](class_projectsettings.md) (applies to the default project font only), or enabling **Multichannel Signed Distance Field** in the import options of a DynamicFont for custom fonts. On system fonts, [SystemFont.multichannel_signed_distance_field](class_systemfont.md) can be enabled in the inspector.

**Note:** If the Control node is a child of a [Container](class_container.md) node, the scale will be reset to `Vector2(1, 1)` when the scene is instantiated. To set the Control's scale when it's instantiated, wait for one frame using `await get_tree().process_frame` then set its [scale](class_control.md) property.

----

[Node](class_node.md) **shortcut_context** [🔗](class_control.md)

- |void| **set_shortcut_context**(value\: [Node](class_node.md))
- [Node](class_node.md) **get_shortcut_context**()

The [Node](class_node.md) which must be a parent of the focused **Control** for the shortcut to be activated. If `null`, the shortcut can be activated when any control is focused (a global shortcut). This allows shortcuts to be accepted only when the user has a certain area of the GUI focused.

----

[Vector2](class_vector2.md) **size** = `Vector2(0, 0)` [🔗](class_control.md)

- [Vector2](class_vector2.md) **get_size**()

The size of the node's bounding rectangle, in the node's coordinate system. [Container](class_container.md) nodes update this property automatically.

----

|bitfield|\[[SizeFlags](class_control.md)\] **size_flags_horizontal** = `1` [🔗](class_control.md)

- |void| **set_h_size_flags**(value\: |bitfield|\[[SizeFlags](class_control.md)\])
- |bitfield|\[[SizeFlags](class_control.md)\] **get_h_size_flags**()

Tells the parent [Container](class_container.md) nodes how they should resize and place the node on the X axis. Use a combination of the [SizeFlags](class_control.md) constants to change the flags. See the constants to learn what each does.

----

[float](class_float.md) **size_flags_stretch_ratio** = `1.0` [🔗](class_control.md)

- |void| **set_stretch_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_stretch_ratio**()

If the node and at least one of its neighbors uses the [SIZE_EXPAND](class_control.md) size flag, the parent [Container](class_container.md) will let it take more or less space depending on this property. If this node has a stretch ratio of 2 and its neighbor a ratio of 1, this node will take two thirds of the available space.

----

|bitfield|\[[SizeFlags](class_control.md)\] **size_flags_vertical** = `1` [🔗](class_control.md)

- |void| **set_v_size_flags**(value\: |bitfield|\[[SizeFlags](class_control.md)\])
- |bitfield|\[[SizeFlags](class_control.md)\] **get_v_size_flags**()

Tells the parent [Container](class_container.md) nodes how they should resize and place the node on the Y axis. Use a combination of the [SizeFlags](class_control.md) constants to change the flags. See the constants to learn what each does.

----

[Theme](class_theme.md) **theme** [🔗](class_control.md)

- |void| **set_theme**(value\: [Theme](class_theme.md))
- [Theme](class_theme.md) **get_theme**()

The [Theme](class_theme.md) resource this node and all its **Control** and [Window](class_window.md) children use. If a child node has its own [Theme](class_theme.md) resource set, theme items are merged with child's definitions having higher priority.

**Note:** [Window](class_window.md) styles will have no effect unless the window is embedded.

----

[StringName](class_stringname.md) **theme_type_variation** = `&""` [🔗](class_control.md)

- |void| **set_theme_type_variation**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_theme_type_variation**()

The name of a theme type variation used by this **Control** to look up its own theme items. When empty, the class name of the node is used (e.g. `Button` for the [Button](class_button.md) control), as well as the class names of all parent classes (in order of inheritance).

When set, this property gives the highest priority to the type of the specified name. This type can in turn extend another type, forming a dependency chain. See [Theme.set_type_variation()](class_theme.md). If the theme item cannot be found using this type or its base types, lookup falls back on the class names.

**Note:** To look up **Control**'s own items use various `get_theme_*` methods without specifying `theme_type`.

**Note:** Theme items are looked for in the tree order, from branch to root, where each **Control** node is checked for its [theme](class_control.md) property. The earliest match against any type/class name is returned. The project-level Theme and the default Theme are checked last.

----

[AutoTranslateMode](class_node.md) **tooltip_auto_translate_mode** = `0` [🔗](class_control.md)

- |void| **set_tooltip_auto_translate_mode**(value\: [AutoTranslateMode](class_node.md))
- [AutoTranslateMode](class_node.md) **get_tooltip_auto_translate_mode**()

Defines if tooltip text should automatically change to its translated version depending on the current locale. Uses the same auto translate mode as this control when set to [Node.AUTO_TRANSLATE_MODE_INHERIT](class_node.md).

**Note:** Tooltips customized using [_make_custom_tooltip()](class_control.md) do not use this auto translate mode automatically.

----

[String](class_string.md) **tooltip_text** = `""` [🔗](class_control.md)

- |void| **set_tooltip_text**(value\: [String](class_string.md))
- [String](class_string.md) **get_tooltip_text**()

The default tooltip text. The tooltip appears when the user's mouse cursor stays idle over this control for a few moments, provided that the [mouse_filter](class_control.md) property is not [MOUSE_FILTER_IGNORE](class_control.md). The time required for the tooltip to appear can be changed with the [ProjectSettings.gui/timers/tooltip_delay_sec](class_projectsettings.md) setting.

This string is the default return value of [get_tooltip()](class_control.md). Override [_get_tooltip()](class_control.md) to generate tooltip text dynamically. Override [_make_custom_tooltip()](class_control.md) to customize the tooltip interface and behavior.

The tooltip popup will use either a default implementation, or a custom one that you can provide by overriding [_make_custom_tooltip()](class_control.md). The default tooltip includes a [PopupPanel](class_popuppanel.md) and [Label](class_label.md) whose theme properties can be customized using [Theme](class_theme.md) methods with the `"TooltipPanel"` and `"TooltipLabel"` respectively. For example:

```gdscript
var style_box = StyleBoxFlat.new()
style_box.set_bg_color(Color(1, 1, 0))
style_box.set_border_width_all(2)
# We assume here that the `theme` property has been assigned a custom Theme beforehand.
theme.set_stylebox("panel", "TooltipPanel", style_box)
theme.set_color("font_color", "TooltipLabel", Color(0, 1, 1))
```

```csharp
var styleBox = new StyleBoxFlat();
styleBox.SetBgColor(new Color(1, 1, 0));
styleBox.SetBorderWidthAll(2);
// We assume here that the `Theme` property has been assigned a custom Theme beforehand.
Theme.SetStyleBox("panel", "TooltipPanel", styleBox);
Theme.SetColor("font_color", "TooltipLabel", new Color(0, 1, 1));
```

----

[StringName](class_stringname.md) **translation_context** = `&""` [🔗](class_control.md)

- |void| **set_translation_context**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_translation_context**()

The translation context used when translating this control's displayed text, if it has any. Also used when generating translation templates.

----

## Method Descriptions

[String](class_string.md) **_accessibility_get_contextual_info**() |virtual| |const| [🔗](class_control.md)

Return the description of the keyboard shortcuts and other contextual help for this control.

----

[bool](class_bool.md) **_can_drop_data**(at_position\: [Vector2](class_vector2.md), data\: [Variant](class_variant.md)) |virtual| |const| [🔗](class_control.md)

Godot calls this method to test if `data` from a control's [_get_drag_data()](class_control.md) can be dropped at `at_position`. `at_position` is local to this control.

This method should only be used to test the data. Process the data in [_drop_data()](class_control.md).

**Note:** If the drag was initiated by a keyboard shortcut or [accessibility_drag()](class_control.md), `at_position` is set to [Vector2.INF](class_vector2.md), and the currently selected item/text position should be used as the drop position.

```gdscript
func _can_drop_data(position, data):
    # Check position if it is relevant to you
    # Otherwise, just check data
    return typeof(data) == TYPE_DICTIONARY and data.has("expected")
```

```csharp
public override bool _CanDropData(Vector2 atPosition, Variant data)
{
    // Check position if it is relevant to you
    // Otherwise, just check data
    return data.VariantType == Variant.Type.Dictionary && data.AsGodotDictionary().ContainsKey("expected");
}
```

----

|void| **_drop_data**(at_position\: [Vector2](class_vector2.md), data\: [Variant](class_variant.md)) |virtual| [🔗](class_control.md)

Godot calls this method to pass you the `data` from a control's [_get_drag_data()](class_control.md) result. Godot first calls [_can_drop_data()](class_control.md) to test if `data` is allowed to drop at `at_position` where `at_position` is local to this control.

**Note:** If the drag was initiated by a keyboard shortcut or [accessibility_drag()](class_control.md), `at_position` is set to [Vector2.INF](class_vector2.md), and the currently selected item/text position should be used as the drop position.

```gdscript
func _can_drop_data(position, data):
    return typeof(data) == TYPE_DICTIONARY and data.has("color")

func _drop_data(position, data):
    var color = data["color"]
```

```csharp
public override bool _CanDropData(Vector2 atPosition, Variant data)
{
    return data.VariantType == Variant.Type.Dictionary && data.AsGodotDictionary().ContainsKey("color");
}

public override void _DropData(Vector2 atPosition, Variant data)
{
    Color color = data.AsGodotDictionary()["color"].AsColor();
}
```

----

[String](class_string.md) **_get_accessibility_container_name**(node\: [Node](class_node.md)) |virtual| |const| [🔗](class_control.md)

Override this method to return a human-readable description of the position of the child `node` in the custom container, added to the [accessibility_name](class_control.md).

----

[int](class_int.md) **_get_cursor_shape**(at_position\: [Vector2](class_vector2.md)) |virtual| |const| [🔗](class_control.md)

Virtual method to be implemented by the user. Returns the cursor shape for the position `at_position` in the control's local coordinates, which will typically be used while hovering over this control. See [get_cursor_shape()](class_control.md).

If not overridden, defaults to [mouse_default_cursor_shape](class_control.md).

----

[Variant](class_variant.md) **_get_drag_data**(at_position\: [Vector2](class_vector2.md)) |virtual| [🔗](class_control.md)

Godot calls this method to get data that can be dragged and dropped onto controls that expect drop data. Returns `null` if there is no data to drag. Controls that want to receive drop data should implement [_can_drop_data()](class_control.md) and [_drop_data()](class_control.md). `at_position` is local to this control. Drag may be forced with [force_drag()](class_control.md).

A preview that will follow the mouse that should represent the data can be set with [set_drag_preview()](class_control.md). A good time to set the preview is in this method.

**Note:** If the drag was initiated by a keyboard shortcut or [accessibility_drag()](class_control.md), `at_position` is set to [Vector2.INF](class_vector2.md), and the currently selected item/text position should be used as the drag position.

```gdscript
func _get_drag_data(position):
    var mydata = make_data() # This is your custom method generating the drag data.
    set_drag_preview(make_preview(mydata)) # This is your custom method generating the preview of the drag data.
    return mydata
```

```csharp
public override Variant _GetDragData(Vector2 atPosition)
{
    var myData = MakeData(); // This is your custom method generating the drag data.
    SetDragPreview(MakePreview(myData)); // This is your custom method generating the preview of the drag data.
    return myData;
}
```

----

[Vector2](class_vector2.md) **_get_maximum_size**() |virtual| |const| [🔗](class_control.md)

Virtual method to be implemented by the user. Returns the maximum size for this control. Alternative to [custom_maximum_size](class_control.md) for controlling maximum size via code. The actual maximum size will be the max value of these two (in each axis separately).

If not overridden, defaults to [Vector2.ZERO](class_vector2.md).

**Note:** This method will not be called when the script is attached to a **Control** node that already overrides its maximum size (e.g. [ScrollContainer](class_scrollcontainer.md)).

**Note:** It is recommended to use [get_bound_minimum_size()](class_control.md) instead of [get_combined_minimum_size()](class_control.md) when implementing this method, as the former respects maximum size limits when calculating the minimum size, while the latter does not.

----

[Vector2](class_vector2.md) **_get_minimum_size**() |virtual| |const| [🔗](class_control.md)

Virtual method to be implemented by the user. Returns the minimum size for this control. Alternative to [custom_minimum_size](class_control.md) for controlling minimum size via code. The actual minimum size will be the max value of these two (in each axis separately).

If not overridden, defaults to [Vector2.ZERO](class_vector2.md).

**Note:** This method will not be called when the script is attached to a **Control** node that already overrides its minimum size (e.g. [Label](class_label.md), [Button](class_button.md), [PanelContainer](class_panelcontainer.md) etc.). It can only be used with most basic GUI nodes, like **Control**, [Container](class_container.md), [Panel](class_panel.md) etc.

----

[String](class_string.md) **_get_tooltip**(at_position\: [Vector2](class_vector2.md)) |virtual| |const| [🔗](class_control.md)

Virtual method to be implemented by the user. Returns the tooltip text for the position `at_position` in the control's local coordinates, which will typically appear when the cursor is resting over this control. See [get_tooltip()](class_control.md).

**Note:** If this method returns an empty [String](class_string.md) and [_make_custom_tooltip()](class_control.md) is not overridden, no tooltip is displayed.

----

[AutoTranslateMode](class_node.md) **_get_tooltip_auto_translate_mode_at**(at_position\: [Vector2](class_vector2.md)) |virtual| |const| [🔗](class_control.md)

Return the auto-translation mode at the given `at_position`. If not implemented, the [tooltip_auto_translate_mode](class_control.md) property will be used instead.

----

|void| **_gui_input**(event\: [InputEvent](class_inputevent.md)) |virtual| [🔗](class_control.md)

Virtual method to be implemented by the user. Override this method to handle and accept inputs on UI elements. See also [accept_event()](class_control.md).

**Example:** Click on the control to print a message:

```gdscript
func _gui_input(event):
    if event is InputEventMouseButton:
        if event.button_index == MOUSE_BUTTON_LEFT and event.pressed:
            print("I've been clicked D:")
```

```csharp
public override void _GuiInput(InputEvent @event)
{
    if (@event is InputEventMouseButton mb)
    {
        if (mb.ButtonIndex == MouseButton.Left && mb.Pressed)
        {
            GD.Print("I've been clicked D:");
        }
    }
}
```

If the `event` inherits [InputEventMouse](class_inputeventmouse.md), this method will **not** be called when:

- the control's [mouse_filter](class_control.md) is set to [MOUSE_FILTER_IGNORE](class_control.md);

- the control is obstructed by another control on top, that doesn't have [mouse_filter](class_control.md) set to [MOUSE_FILTER_IGNORE](class_control.md);

- a child of the control received the event and has [mouse_filter](class_control.md) set to [MOUSE_FILTER_STOP](class_control.md) or has accepted the event;

- the control's parent has [clip_contents](class_control.md) enabled and the `event`'s position is outside the parent's rectangle;

- the `event`'s position is outside the control (see [_has_point()](class_control.md)).

**Note:** The `event`'s position is relative to this control's origin.

----

[bool](class_bool.md) **_has_point**(point\: [Vector2](class_vector2.md)) |virtual| |const| [🔗](class_control.md)

Virtual method to be implemented by the user. Returns whether the given `point` is inside this control.

If not overridden, default behavior is checking if the point is within the control's Rect.

**Note:** If you want to check if a point is inside the control, you can use `Rect2(Vector2.ZERO, size).has_point(point)`.

----

[Object](class_object.md) **_make_custom_tooltip**(for_text\: [String](class_string.md)) |virtual| |const| [🔗](class_control.md)

Virtual method to be implemented by the user. Returns a **Control** node that should be used as a tooltip instead of the default one. `for_text` is the return value of [get_tooltip()](class_control.md).

The returned node must be of type **Control** or Control-derived. It can have child nodes of any type. It is freed when the tooltip disappears, so make sure you always provide a new instance (if you want to use a pre-existing node from your scene tree, you can duplicate it and pass the duplicated instance). When `null` or a non-Control node is returned, the default tooltip will be used instead.

The returned node will be added as child to a [PopupPanel](class_popuppanel.md), so you should only provide the contents of that panel. That [PopupPanel](class_popuppanel.md) can be themed using [Theme.set_stylebox()](class_theme.md) for the type `"TooltipPanel"` (see [tooltip_text](class_control.md) for an example).

**Note:** The tooltip is shrunk to minimal size. If you want to ensure it's fully visible, you might want to set its [custom_minimum_size](class_control.md) to some non-zero value.

**Note:** The node (and any relevant children) should have their [CanvasItem.visible](class_canvasitem.md) set to `true` when returned, otherwise, the viewport that instantiates it will not be able to calculate its minimum size reliably.

**Note:** If overridden, this method is called even if [get_tooltip()](class_control.md) returns an empty string. When this happens with the default tooltip, it is not displayed. To copy this behavior, return `null` in this method when `for_text` is empty.

**Example:** Use a constructed node as a tooltip:

```gdscript
func _make_custom_tooltip(for_text):
    var label = Label.new()
    label.text = for_text
    return label
```

```csharp
public override Control _MakeCustomTooltip(string forText)
{
    var label = new Label();
    label.Text = forText;
    return label;
}
```

**Example:** Use a scene instance as a tooltip:

```gdscript
func _make_custom_tooltip(for_text):
    var tooltip = preload("res://some_tooltip_scene.tscn").instantiate()
    tooltip.get_node("Label").text = for_text
    return tooltip
```

```csharp
public override Control _MakeCustomTooltip(string forText)
{
    Node tooltip = ResourceLoader.Load<PackedScene>("res://some_tooltip_scene.tscn").Instantiate();
    tooltip.GetNode<Label>("Label").Text = forText;
    return tooltip;
}
```

----

[Array](class_array.md)\[[Vector3i](class_vector3i.md)\] **_structured_text_parser**(args\: [Array](class_array.md), text\: [String](class_string.md)) |virtual| |const| [🔗](class_control.md)

User defined BiDi algorithm override function.

Returns an [Array](class_array.md) of [Vector3i](class_vector3i.md) text ranges and text base directions, in the left-to-right order. Ranges should cover full source `text` without overlaps. BiDi algorithm will be used on each range separately.

----

|void| **accept_event**() [🔗](class_control.md)

Marks an input event as handled. Once you accept an input event, it stops propagating, even to nodes listening to [Node._unhandled_input()](class_node.md) or [Node._unhandled_key_input()](class_node.md).

**Note:** This does not affect the methods in [Input](class_input.md), only the way events are propagated.

----

|void| **accessibility_drag**() [🔗](class_control.md)

Starts drag-and-drop operation without using a mouse.

----

|void| **accessibility_drop**() [🔗](class_control.md)

Ends drag-and-drop operation without using a mouse.

----

|void| **add_theme_color_override**(name\: [StringName](class_stringname.md), color\: [Color](class_color.md)) [🔗](class_control.md)

Creates a local override for a theme [Color](class_color.md) with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_color_override()](class_control.md).

See also [get_theme_color()](class_control.md).

**Example:** Override a [Label](class_label.md)'s color and reset it later:

```gdscript
# Given the child Label node "MyLabel", override its font color with a custom value.
$MyLabel.add_theme_color_override("font_color", Color(1, 0.5, 0))
# Reset the font color of the child label.
$MyLabel.remove_theme_color_override("font_color")
# Alternatively it can be overridden with the default value from the Label type.
$MyLabel.add_theme_color_override("font_color", get_theme_color("font_color", "Label"))
```

```csharp
// Given the child Label node "MyLabel", override its font color with a custom value.
GetNode<Label>("MyLabel").AddThemeColorOverride("font_color", new Color(1, 0.5f, 0));
// Reset the font color of the child label.
GetNode<Label>("MyLabel").RemoveThemeColorOverride("font_color");
// Alternatively it can be overridden with the default value from the Label type.
GetNode<Label>("MyLabel").AddThemeColorOverride("font_color", GetThemeColor("font_color", "Label"));
```

----

|void| **add_theme_constant_override**(name\: [StringName](class_stringname.md), constant\: [int](class_int.md)) [🔗](class_control.md)

Creates a local override for a theme constant with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_constant_override()](class_control.md).

See also [get_theme_constant()](class_control.md).

----

|void| **add_theme_font_override**(name\: [StringName](class_stringname.md), font\: [Font](class_font.md)) [🔗](class_control.md)

Creates a local override for a theme [Font](class_font.md) with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_font_override()](class_control.md).

See also [get_theme_font()](class_control.md).

----

|void| **add_theme_font_size_override**(name\: [StringName](class_stringname.md), font_size\: [int](class_int.md)) [🔗](class_control.md)

Creates a local override for a theme font size with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_font_size_override()](class_control.md).

See also [get_theme_font_size()](class_control.md).

----

|void| **add_theme_icon_override**(name\: [StringName](class_stringname.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_control.md)

Creates a local override for a theme icon with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_icon_override()](class_control.md).

See also [get_theme_icon()](class_control.md).

----

|void| **add_theme_sound_override**(name\: [StringName](class_stringname.md), audio\: [AudioStream](class_audiostream.md)) [🔗](class_control.md)

Creates a local override for a theme sound with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_sound_override()](class_control.md).

See also [get_theme_sound()](class_control.md).

----

|void| **add_theme_stylebox_override**(name\: [StringName](class_stringname.md), stylebox\: [StyleBox](class_stylebox.md)) [🔗](class_control.md)

Creates a local override for a theme [StyleBox](class_stylebox.md) with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_stylebox_override()](class_control.md).

See also [get_theme_stylebox()](class_control.md).

**Example:** Modify a property in a [StyleBox](class_stylebox.md) by duplicating it:

```gdscript
# The snippet below assumes the child node "MyButton" has a StyleBoxFlat assigned.
# Resources are shared across instances, so we need to duplicate it
# to avoid modifying the appearance of all other buttons.
var new_stylebox_normal = $MyButton.get_theme_stylebox("normal").duplicate()
new_stylebox_normal.border_width_top = 3
new_stylebox_normal.border_color = Color(0, 1, 0.5)
$MyButton.add_theme_stylebox_override("normal", new_stylebox_normal)
# Remove the stylebox override.
$MyButton.remove_theme_stylebox_override("normal")
```

```csharp
// The snippet below assumes the child node "MyButton" has a StyleBoxFlat assigned.
// Resources are shared across instances, so we need to duplicate it
// to avoid modifying the appearance of all other buttons.
StyleBoxFlat newStyleboxNormal = GetNode<Button>("MyButton").GetThemeStylebox("normal").Duplicate() as StyleBoxFlat;
newStyleboxNormal.BorderWidthTop = 3;
newStyleboxNormal.BorderColor = new Color(0, 1, 0.5f);
GetNode<Button>("MyButton").AddThemeStyleboxOverride("normal", newStyleboxNormal);
// Remove the stylebox override.
GetNode<Button>("MyButton").RemoveThemeStyleboxOverride("normal");
```

----

|void| **begin_bulk_theme_override**() [🔗](class_control.md)

Prevents `*_theme_*_override` methods from emitting [NOTIFICATION_THEME_CHANGED](class_control.md) until [end_bulk_theme_override()](class_control.md) is called.

----

|void| **end_bulk_theme_override**() [🔗](class_control.md)

Ends a bulk theme override update. See [begin_bulk_theme_override()](class_control.md).

----

[Control](class_control.md) **find_next_valid_focus**() |const| [🔗](class_control.md)

Finds the next (below in the tree) **Control** that can receive the focus.

----

[Control](class_control.md) **find_prev_valid_focus**() |const| [🔗](class_control.md)

Finds the previous (above in the tree) **Control** that can receive the focus.

----

[Control](class_control.md) **find_valid_focus_neighbor**(side\: [Side](class_@globalscope.md)) |const| [🔗](class_control.md)

Finds the next **Control** that can receive the focus on the specified [Side](class_@globalscope.md).

**Note:** This is different from [get_focus_neighbor()](class_control.md), which returns the path of a specified focus neighbor.

----

|void| **force_drag**(data\: [Variant](class_variant.md), preview\: [Control](class_control.md)) [🔗](class_control.md)

Forces drag and bypasses [_get_drag_data()](class_control.md) and [set_drag_preview()](class_control.md) by passing `data` and `preview`. Drag will start even if the mouse is neither over nor pressed on this control.

The methods [_can_drop_data()](class_control.md) and [_drop_data()](class_control.md) must be implemented on controls that want to receive drop data.

----

[float](class_float.md) **get_anchor**(side\: [Side](class_@globalscope.md)) |const| [🔗](class_control.md)

Returns the anchor for the specified [Side](class_@globalscope.md). A getter method for [anchor_bottom](class_control.md), [anchor_left](class_control.md), [anchor_right](class_control.md) and [anchor_top](class_control.md).

----

[Vector2](class_vector2.md) **get_begin**() |const| [🔗](class_control.md)

Returns [offset_left](class_control.md) and [offset_top](class_control.md). See also [position](class_control.md).

----

[Vector2](class_vector2.md) **get_bound_minimum_size**() |const| [🔗](class_control.md)

Returns the bound value of [get_combined_minimum_size()](class_control.md) by [get_combined_maximum_size()](class_control.md).

This value is the true minimum size of the container, as the maximum size has priority over the minimum size.

For example, if the combined minimum size is (100, 100) and the combined maximum size is (50, 150), the bound minimum size will be (50, 100).

----

[Vector2](class_vector2.md) **get_combined_maximum_size**() |const| [🔗](class_control.md)

Returns the combined maximum size from [custom_maximum_size](class_control.md) and [get_maximum_size()](class_control.md), as well as the [custom_maximum_size](class_control.md) of this node's parent if it is a Control node with [propagate_maximum_size](class_control.md) set to `true`.

----

[Vector2](class_vector2.md) **get_combined_minimum_size**() |const| [🔗](class_control.md)

Returns the combined minimum size from [custom_minimum_size](class_control.md) and [get_minimum_size()](class_control.md).

----

[Vector2](class_vector2.md) **get_combined_pivot_offset**() |const| [🔗](class_control.md)

Returns the combined value of [pivot_offset](class_control.md) and [pivot_offset_ratio](class_control.md), in pixels. The ratio is multiplied by the control's size.

----

[CursorShape](class_control.md) **get_cursor_shape**(at_position\: [Vector2](class_vector2.md) = Vector2(0, 0)) |const| [🔗](class_control.md)

Returns the mouse cursor shape for this control when hovered over `at_position` in local coordinates. For most controls, this is the same as [mouse_default_cursor_shape](class_control.md), but some built-in controls implement more complex logic.

You can override [_get_cursor_shape()](class_control.md) to implement custom behavior for this method.

----

[Vector2](class_vector2.md) **get_end**() |const| [🔗](class_control.md)

Returns [offset_right](class_control.md) and [offset_bottom](class_control.md).

----

[FocusMode](class_control.md) **get_focus_mode_with_override**() |const| [🔗](class_control.md)

Returns the [focus_mode](class_control.md), but takes the [focus_behavior_recursive](class_control.md) into account. If [focus_behavior_recursive](class_control.md) is set to [FOCUS_BEHAVIOR_DISABLED](class_control.md), or it is set to [FOCUS_BEHAVIOR_INHERITED](class_control.md) and its ancestor is set to [FOCUS_BEHAVIOR_DISABLED](class_control.md), then this returns [FOCUS_NONE](class_control.md).

----

[NodePath](class_nodepath.md) **get_focus_neighbor**(side\: [Side](class_@globalscope.md)) |const| [🔗](class_control.md)

Returns the focus neighbor for the specified [Side](class_@globalscope.md). A getter method for [focus_neighbor_bottom](class_control.md), [focus_neighbor_left](class_control.md), [focus_neighbor_right](class_control.md) and [focus_neighbor_top](class_control.md).

**Note:** To find the next **Control** on the specific [Side](class_@globalscope.md), even if a neighbor is not assigned, use [find_valid_focus_neighbor()](class_control.md).

----

[Rect2](class_rect2.md) **get_global_rect**() |const| [🔗](class_control.md)

Returns the position and size of the control relative to the containing canvas. See [global_position](class_control.md) and [size](class_control.md).

**Note:** If the node itself or any parent [CanvasItem](class_canvasitem.md) between the node and the canvas have a non default rotation or skew, the resulting size is likely not meaningful.

**Note:** Setting [Viewport.gui_snap_controls_to_pixels](class_viewport.md) to `true` can lead to rounding inaccuracies between the displayed control and the returned [Rect2](class_rect2.md).

----

[Vector2](class_vector2.md) **get_maximum_size**() |const| [🔗](class_control.md)

Returns the maximum size for this control. See [custom_maximum_size](class_control.md).

----

[Vector2](class_vector2.md) **get_minimum_size**() |const| [🔗](class_control.md)

Returns the minimum size for this control. See [custom_minimum_size](class_control.md).

----

[MouseFilter](class_control.md) **get_mouse_filter_with_override**() |const| [🔗](class_control.md)

Returns the [mouse_filter](class_control.md), but takes the [mouse_behavior_recursive](class_control.md) into account. If [mouse_behavior_recursive](class_control.md) is set to [MOUSE_BEHAVIOR_DISABLED](class_control.md), or it is set to [MOUSE_BEHAVIOR_INHERITED](class_control.md) and its ancestor is set to [MOUSE_BEHAVIOR_DISABLED](class_control.md), then this returns [MOUSE_FILTER_IGNORE](class_control.md).

----

[float](class_float.md) **get_offset**(offset\: [Side](class_@globalscope.md)) |const| [🔗](class_control.md)

Returns the offset for the specified [Side](class_@globalscope.md). A getter method for [offset_bottom](class_control.md), [offset_left](class_control.md), [offset_right](class_control.md) and [offset_top](class_control.md).

----

[Vector2](class_vector2.md) **get_parent_area_size**() |const| [🔗](class_control.md)

Returns the width/height occupied in the parent control.

----

[Control](class_control.md) **get_parent_control**() |const| [🔗](class_control.md)

Returns the parent control node.

----

[Rect2](class_rect2.md) **get_rect**() |const| [🔗](class_control.md)

Returns the position and size of the control in the coordinate system of the containing node. See [position](class_control.md), [scale](class_control.md) and [size](class_control.md).

**Note:** If [rotation](class_control.md) is not the default rotation, the resulting size is not meaningful.

**Note:** Setting [Viewport.gui_snap_controls_to_pixels](class_viewport.md) to `true` can lead to rounding inaccuracies between the displayed control and the returned [Rect2](class_rect2.md).

----

[Vector2](class_vector2.md) **get_screen_position**() |const| [🔗](class_control.md)

Returns the position of this **Control** in global screen coordinates (i.e. taking window position into account). Mostly useful for editor plugins.

Equivalent to `get_screen_transform().origin` (see [CanvasItem.get_screen_transform()](class_canvasitem.md)).

**Example:** Show a popup at the mouse position:

```
popup_menu.position = get_screen_position() + get_screen_transform().basis_xform(get_local_mouse_position())

# The above code is equivalent to:
popup_menu.position = get_screen_transform() * get_local_mouse_position()

popup_menu.reset_size()
popup_menu.popup()
```

----

[Color](class_color.md) **get_theme_color**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns a [Color](class_color.md) from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a color item with the specified `name` and `theme_type`. If `theme_type` is omitted the class name of the current control is used as the type, or [theme_type_variation](class_control.md) if it is defined. If the type is a class name its parent classes are also checked, in order of inheritance. If the type is a variation its base types are checked, in order of dependency, then the control's class name and its parent classes are checked.

For the current control its local overrides are considered first (see [add_theme_color_override()](class_control.md)), then its assigned [theme](class_control.md). After the current control, each parent control and its assigned [theme](class_control.md) are considered; controls without a [theme](class_control.md) assigned are skipped. If no matching [Theme](class_theme.md) is found in the tree, the custom project [Theme](class_theme.md) (see [ProjectSettings.gui/theme/custom](class_projectsettings.md)) and the default [Theme](class_theme.md) are used (see [ThemeDB](class_themedb.md)).

```gdscript
func _ready():
    # Get the font color defined for the current Control's class, if it exists.
    modulate = get_theme_color("font_color")
    # Get the font color defined for the Button class.
    modulate = get_theme_color("font_color", "Button")
```

```csharp
public override void _Ready()
{
    // Get the font color defined for the current Control's class, if it exists.
    Modulate = GetThemeColor("font_color");
    // Get the font color defined for the Button class.
    Modulate = GetThemeColor("font_color", "Button");
}
```

----

[int](class_int.md) **get_theme_constant**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns a constant from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a constant item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[float](class_float.md) **get_theme_default_base_scale**() |const| [🔗](class_control.md)

Returns the default base scale value from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a valid [Theme.default_base_scale](class_theme.md) value.

See [get_theme_color()](class_control.md) for details.

----

[Font](class_font.md) **get_theme_default_font**() |const| [🔗](class_control.md)

Returns the default font from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a valid [Theme.default_font](class_theme.md) value.

See [get_theme_color()](class_control.md) for details.

----

[int](class_int.md) **get_theme_default_font_size**() |const| [🔗](class_control.md)

Returns the default font size value from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a valid [Theme.default_font_size](class_theme.md) value.

See [get_theme_color()](class_control.md) for details.

----

[Font](class_font.md) **get_theme_font**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns a [Font](class_font.md) from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a font item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[int](class_int.md) **get_theme_font_size**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns a font size from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a font size item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[Texture2D](class_texture2d.md) **get_theme_icon**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns an icon from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has an icon item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[AudioStream](class_audiostream.md) **get_theme_sound**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns a sound from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a sound item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[StyleBox](class_stylebox.md) **get_theme_stylebox**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns a [StyleBox](class_stylebox.md) from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a stylebox item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[String](class_string.md) **get_tooltip**(at_position\: [Vector2](class_vector2.md) = Vector2(0, 0)) |const| [🔗](class_control.md)

Returns the tooltip text for the position `at_position` in the control's local coordinates, which will typically appear when the cursor is resting over this control. By default, it returns [tooltip_text](class_control.md).

You can override [_get_tooltip()](class_control.md) to implement custom behavior for this method.

**Note:** If this method returns an empty [String](class_string.md) and [_make_custom_tooltip()](class_control.md) is not overridden, no tooltip is displayed.

----

|void| **grab_click_focus**() [🔗](class_control.md)

Creates an [InputEventMouseButton](class_inputeventmousebutton.md) that attempts to click the control. If the event is received, the control gains focus.

```gdscript
func _process(delta):
    grab_click_focus() # When clicking another Control node, this node will be clicked instead.
```

```csharp
public override void _Process(double delta)
{
    GrabClickFocus(); // When clicking another Control node, this node will be clicked instead.
}
```

----

|void| **grab_focus**(hide_focus\: [bool](class_bool.md) = false) [🔗](class_control.md)

Steal the focus from another control and become the focused control (see [focus_mode](class_control.md)).

If `hide_focus` is `true`, the control will not visually show its focused state. Has no effect for [LineEdit](class_lineedit.md) and [TextEdit](class_textedit.md) when [ProjectSettings.gui/common/show_focus_state_on_pointer_event](class_projectsettings.md) is set to `Text Input Controls`, or for any control when it is set to `Always`.

**Note:** Using this method together with [Callable.call_deferred()](class_callable.md) makes it more reliable, especially when called inside [Node._ready()](class_node.md).

----

[bool](class_bool.md) **has_focus**(ignore_hidden_focus\: [bool](class_bool.md) = false) |const| [🔗](class_control.md)

Returns `true` if this is the current focused control. See [focus_mode](class_control.md).

If `ignore_hidden_focus` is `true`, controls that have their focus hidden will always return `false`. Hidden focus happens automatically when controls gain focus via mouse input, or manually using [grab_focus()](class_control.md) with `hide_focus` set to `true`.

----

[bool](class_bool.md) **has_theme_color**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has a color item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_color_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_control.md)

Returns `true` if there is a local override for a theme [Color](class_color.md) with the specified `name` in this **Control** node.

See [add_theme_color_override()](class_control.md).

----

[bool](class_bool.md) **has_theme_constant**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has a constant item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_constant_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_control.md)

Returns `true` if there is a local override for a theme constant with the specified `name` in this **Control** node.

See [add_theme_constant_override()](class_control.md).

----

[bool](class_bool.md) **has_theme_font**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has a font item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_font_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_control.md)

Returns `true` if there is a local override for a theme [Font](class_font.md) with the specified `name` in this **Control** node.

See [add_theme_font_override()](class_control.md).

----

[bool](class_bool.md) **has_theme_font_size**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has a font size item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_font_size_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_control.md)

Returns `true` if there is a local override for a theme font size with the specified `name` in this **Control** node.

See [add_theme_font_size_override()](class_control.md).

----

[bool](class_bool.md) **has_theme_icon**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has an icon item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_icon_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_control.md)

Returns `true` if there is a local override for a theme icon with the specified `name` in this **Control** node.

See [add_theme_icon_override()](class_control.md).

----

[bool](class_bool.md) **has_theme_sound**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has a sound item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_sound_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_control.md)

Returns `true` if there is a local override for a theme sound with the specified `name` in this **Control** node.

See [add_theme_sound_override()](class_control.md).

----

[bool](class_bool.md) **has_theme_stylebox**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_control.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has a stylebox item with the specified `name` and `theme_type`.

See [get_theme_color()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_stylebox_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_control.md)

Returns `true` if there is a local override for a theme [StyleBox](class_stylebox.md) with the specified `name` in this **Control** node.

See [add_theme_stylebox_override()](class_control.md).

----

[bool](class_bool.md) **is_drag_successful**() |const| [🔗](class_control.md)

Returns `true` if a drag operation is successful. Alternative to [Viewport.gui_is_drag_successful()](class_viewport.md).

Best used with [Node.NOTIFICATION_DRAG_END](class_node.md).

----

[bool](class_bool.md) **is_layout_rtl**() |const| [🔗](class_control.md)

Returns `true` if the layout is right-to-left. See also [layout_direction](class_control.md).

----

|void| **play_theme_sound**(stream\: [AudioStream](class_audiostream.md)) [🔗](class_control.md)

Plays the sound from the `stream` resource non-positionally in the bus specified by the [ProjectSettings.audio/buses/gui_theme_bus](class_projectsettings.md) project setting. Typically, the `stream` resource is obtained using [get_theme_sound()](class_control.md).

**Note:** This method should only be used to play UI-related sounds. It should not be used to play general game sounds, as it offers very limited control. Use the [AudioStreamPlayer](class_audiostreamplayer.md), [AudioStreamPlayer2D](class_audiostreamplayer2d.md), and [AudioStreamPlayer3D](class_audiostreamplayer3d.md) nodes for general game audio instead.

----

|void| **release_focus**() [🔗](class_control.md)

Give up the focus. No other control will be able to receive input.

----

|void| **remove_theme_color_override**(name\: [StringName](class_stringname.md)) [🔗](class_control.md)

Removes a local override for a theme [Color](class_color.md) with the specified `name` previously added by [add_theme_color_override()](class_control.md) or via the Inspector dock.

----

|void| **remove_theme_constant_override**(name\: [StringName](class_stringname.md)) [🔗](class_control.md)

Removes a local override for a theme constant with the specified `name` previously added by [add_theme_constant_override()](class_control.md) or via the Inspector dock.

----

|void| **remove_theme_font_override**(name\: [StringName](class_stringname.md)) [🔗](class_control.md)

Removes a local override for a theme [Font](class_font.md) with the specified `name` previously added by [add_theme_font_override()](class_control.md) or via the Inspector dock.

----

|void| **remove_theme_font_size_override**(name\: [StringName](class_stringname.md)) [🔗](class_control.md)

Removes a local override for a theme font size with the specified `name` previously added by [add_theme_font_size_override()](class_control.md) or via the Inspector dock.

----

|void| **remove_theme_icon_override**(name\: [StringName](class_stringname.md)) [🔗](class_control.md)

Removes a local override for a theme icon with the specified `name` previously added by [add_theme_icon_override()](class_control.md) or via the Inspector dock.

----

|void| **remove_theme_sound_override**(name\: [StringName](class_stringname.md)) [🔗](class_control.md)

Removes a local override for a theme sound with the specified `name` previously added by [add_theme_sound_override()](class_control.md) or via the Inspector dock.

----

|void| **remove_theme_stylebox_override**(name\: [StringName](class_stringname.md)) [🔗](class_control.md)

Removes a local override for a theme [StyleBox](class_stylebox.md) with the specified `name` previously added by [add_theme_stylebox_override()](class_control.md) or via the Inspector dock.

----

|void| **reset_size**() [🔗](class_control.md)

Resets the size to [get_combined_minimum_size()](class_control.md). This is equivalent to calling `set_size(Vector2())` (or any size below the minimum).

----

|void| **set_anchor**(side\: [Side](class_@globalscope.md), anchor\: [float](class_float.md), keep_offset\: [bool](class_bool.md) = false, push_opposite_anchor\: [bool](class_bool.md) = true) [🔗](class_control.md)

Sets the anchor for the specified [Side](class_@globalscope.md) to `anchor`. A setter method for [anchor_bottom](class_control.md), [anchor_left](class_control.md), [anchor_right](class_control.md) and [anchor_top](class_control.md).

If `keep_offset` is `true`, offsets aren't updated after this operation.

If `push_opposite_anchor` is `true` and the opposite anchor overlaps this anchor, the opposite one will have its value overridden. For example, when setting left anchor to 1 and the right anchor has value of 0.5, the right anchor will also get value of 1. If `push_opposite_anchor` was `false`, the left anchor would get value 0.5.

----

|void| **set_anchor_and_offset**(side\: [Side](class_@globalscope.md), anchor\: [float](class_float.md), offset\: [float](class_float.md), push_opposite_anchor\: [bool](class_bool.md) = false) [🔗](class_control.md)

Works the same as [set_anchor()](class_control.md), but instead of `keep_offset` argument and automatic update of offset, it allows to set the offset yourself (see [set_offset()](class_control.md)).

----

|void| **set_anchors_and_offsets_preset**(preset\: [LayoutPreset](class_control.md), resize_mode\: [LayoutPresetMode](class_control.md) = 0, margin\: [int](class_int.md) = 0) [🔗](class_control.md)

Sets both anchor preset and offset preset. See [set_anchors_preset()](class_control.md) and [set_offsets_preset()](class_control.md).

----

|void| **set_anchors_preset**(preset\: [LayoutPreset](class_control.md), keep_offsets\: [bool](class_bool.md) = false) [🔗](class_control.md)

Sets the anchors to a `preset` from [LayoutPreset](class_control.md) enum. This is the code equivalent to using the Layout menu in the 2D editor.

If `keep_offsets` is `true`, control's position will also be updated.

----

|void| **set_begin**(position\: [Vector2](class_vector2.md)) [🔗](class_control.md)

Sets [offset_left](class_control.md) and [offset_top](class_control.md) at the same time. Equivalent of changing [position](class_control.md).

----

|void| **set_drag_forwarding**(drag_func\: [Callable](class_callable.md), can_drop_func\: [Callable](class_callable.md), drop_func\: [Callable](class_callable.md)) [🔗](class_control.md)

Sets the given callables to be used instead of the control's own drag-and-drop virtual methods. If a callable is empty, its respective virtual method is used as normal.

The arguments for each callable should be exactly the same as their respective virtual methods, which would be:

- `drag_func` corresponds to [_get_drag_data()](class_control.md) and requires a [Vector2](class_vector2.md);

- `can_drop_func` corresponds to [_can_drop_data()](class_control.md) and requires both a [Vector2](class_vector2.md) and a [Variant](class_variant.md);

- `drop_func` corresponds to [_drop_data()](class_control.md) and requires both a [Vector2](class_vector2.md) and a [Variant](class_variant.md).

----

|void| **set_drag_preview**(control\: [Control](class_control.md)) [🔗](class_control.md)

Shows the given control at the mouse pointer. A good time to call this method is in [_get_drag_data()](class_control.md). The control must not be in the scene tree. You should not free the control, and you should not keep a reference to the control beyond the duration of the drag. It will be deleted automatically after the drag has ended.

```gdscript
@export var color = Color(1, 0, 0, 1)

func _get_drag_data(position):
    # Use a control that is not in the tree
    var cpb = ColorPickerButton.new()
    cpb.color = color
    cpb.size = Vector2(50, 50)
    set_drag_preview(cpb)
    return color
```

```csharp
[Export]
private Color _color = new Color(1, 0, 0, 1);

public override Variant _GetDragData(Vector2 atPosition)
{
    // Use a control that is not in the tree
    var cpb = new ColorPickerButton();
    cpb.Color = _color;
    cpb.Size = new Vector2(50, 50);
    SetDragPreview(cpb);
    return _color;
}
```

----

|void| **set_end**(position\: [Vector2](class_vector2.md)) [🔗](class_control.md)

Sets [offset_right](class_control.md) and [offset_bottom](class_control.md) at the same time.

----

|void| **set_focus_neighbor**(side\: [Side](class_@globalscope.md), neighbor\: [NodePath](class_nodepath.md)) [🔗](class_control.md)

Sets the focus neighbor for the specified [Side](class_@globalscope.md) to the **Control** at `neighbor` node path. A setter method for [focus_neighbor_bottom](class_control.md), [focus_neighbor_left](class_control.md), [focus_neighbor_right](class_control.md) and [focus_neighbor_top](class_control.md).

----

|void| **set_global_position**(position\: [Vector2](class_vector2.md), keep_offsets\: [bool](class_bool.md) = false) [🔗](class_control.md)

Sets the [global_position](class_control.md) to given `position`.

If `keep_offsets` is `true`, control's anchors will be updated instead of offsets.

----

|void| **set_offset**(side\: [Side](class_@globalscope.md), offset\: [float](class_float.md)) [🔗](class_control.md)

Sets the offset for the specified [Side](class_@globalscope.md) to `offset`. A setter method for [offset_bottom](class_control.md), [offset_left](class_control.md), [offset_right](class_control.md) and [offset_top](class_control.md).

----

|void| **set_offsets_preset**(preset\: [LayoutPreset](class_control.md), resize_mode\: [LayoutPresetMode](class_control.md) = 0, margin\: [int](class_int.md) = 0) [🔗](class_control.md)

Sets the offsets to a `preset` from [LayoutPreset](class_control.md) enum. This is the code equivalent to using the Layout menu in the 2D editor.

Use parameter `resize_mode` with constants from [LayoutPresetMode](class_control.md) to better determine the resulting size of the **Control**. Constant size will be ignored if used with presets that change size, e.g. [PRESET_LEFT_WIDE](class_control.md).

Use parameter `margin` to determine the gap between the **Control** and the edges.

----

|void| **set_position**(position\: [Vector2](class_vector2.md), keep_offsets\: [bool](class_bool.md) = false) [🔗](class_control.md)

Sets the [position](class_control.md) to given `position`.

If `keep_offsets` is `true`, control's anchors will be updated instead of offsets.

----

|void| **set_size**(size\: [Vector2](class_vector2.md), keep_offsets\: [bool](class_bool.md) = false) [🔗](class_control.md)

Sets the size (see [size](class_control.md)).

If `keep_offsets` is `true`, control's anchors will be updated instead of offsets.

----

|void| **update_maximum_size**() [🔗](class_control.md)

Invalidates the maximum size cache in this node and in child nodes with [CanvasItem.top_level](class_canvasitem.md) set to `false`. Intended to be used with [get_maximum_size()](class_control.md) when the return value is changed. Setting [custom_maximum_size](class_control.md) directly calls this method automatically.

**Note:** Calling this method also calls [update_minimum_size()](class_control.md) since the combined minimum size may be affected by the maximum size change.

----

|void| **update_minimum_size**() [🔗](class_control.md)

Invalidates the minimum size cache in this node and in parent nodes up to top level. Intended to be used with [get_minimum_size()](class_control.md) when the return value is changed. Setting [custom_minimum_size](class_control.md) directly calls this method automatically.

----

|void| **warp_mouse**(position\: [Vector2](class_vector2.md)) [🔗](class_control.md)

Moves the mouse cursor to `position`, relative to [position](class_control.md) of this **Control**.

**Note:** [warp_mouse()](class_control.md) is only supported on Windows, macOS and Linux. It has no effect on Android, iOS and Web.
