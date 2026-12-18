---
title: "GraphNode"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_graphnode.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_graphnode.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_graphnode.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a39c16be11ad3e355ca7c2364a5bb5d08e5e735a4b45ba02683bd20dcf45bc14
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GraphNode

**Inherits:** [GraphElement](class_graphelement.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A container with connection ports, representing a node in a [GraphEdit](class_graphedit.md).

## Description

**GraphNode** allows to create nodes for a [GraphEdit](class_graphedit.md) graph with customizable content based on its child controls. **GraphNode** is derived from [Container](class_container.md) and it is responsible for placing its children on screen. This works similar to [VBoxContainer](class_vboxcontainer.md). Children, in turn, provide **GraphNode** with so-called slots, each of which can have a connection port on either side.

Each **GraphNode** slot is defined by its index and can provide the node with up to two ports: one on the left, and one on the right. By convention the left port is also referred to as the **input port** and the right port is referred to as the **output port**. Each port can be enabled and configured individually, using different type and color. The type is an arbitrary value that you can define using your own considerations. The parent [GraphEdit](class_graphedit.md) will receive this information on each connect and disconnect request.

Slots can be configured in the Inspector dock once you add at least one child [Control](class_control.md). The properties are grouped by each slot's index in the "Slot" section.

**Note:** While GraphNode is set up using slots and slot indices, connections are made between the ports which are enabled. Because of that [GraphEdit](class_graphedit.md) uses the port's index and not the slot's index. You can use [get_input_port_slot()](class_graphnode.md) and [get_output_port_slot()](class_graphnode.md) to get the slot index from the port index.

## Properties

| [FocusMode](class_control.md) | focus_mode | `3` (overrides [Control](class_control.md)) |
| --- | --- | --- |
| [bool](class_bool.md) | [ignore_invalid_connection_type](class_graphnode.md) | `false` |
| [MouseFilter](class_control.md) | mouse_filter | `0` (overrides [Control](class_control.md)) |
| [FocusMode](class_control.md) | [slots_focus_mode](class_graphnode.md) | `3` |
| [String](class_string.md) | [title](class_graphnode.md) | `""` |

## Methods

| \|void\| | [_draw_port](class_graphnode.md)(slot_index\: [int](class_int.md), position\: [Vector2i](class_vector2i.md), left\: [bool](class_bool.md), color\: [Color](class_color.md)) \|virtual\| |
| --- | --- |
| \|void\| | [clear_all_slots](class_graphnode.md)() |
| \|void\| | [clear_slot](class_graphnode.md)(slot_index\: [int](class_int.md)) |
| [Color](class_color.md) | [get_input_port_color](class_graphnode.md)(port_idx\: [int](class_int.md)) |
| [int](class_int.md) | [get_input_port_count](class_graphnode.md)() |
| [Vector2](class_vector2.md) | [get_input_port_position](class_graphnode.md)(port_idx\: [int](class_int.md)) |
| [int](class_int.md) | [get_input_port_slot](class_graphnode.md)(port_idx\: [int](class_int.md)) |
| [int](class_int.md) | [get_input_port_type](class_graphnode.md)(port_idx\: [int](class_int.md)) |
| [Color](class_color.md) | [get_output_port_color](class_graphnode.md)(port_idx\: [int](class_int.md)) |
| [int](class_int.md) | [get_output_port_count](class_graphnode.md)() |
| [Vector2](class_vector2.md) | [get_output_port_position](class_graphnode.md)(port_idx\: [int](class_int.md)) |
| [int](class_int.md) | [get_output_port_slot](class_graphnode.md)(port_idx\: [int](class_int.md)) |
| [int](class_int.md) | [get_output_port_type](class_graphnode.md)(port_idx\: [int](class_int.md)) |
| [Color](class_color.md) | [get_slot_color_left](class_graphnode.md)(slot_index\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_slot_color_right](class_graphnode.md)(slot_index\: [int](class_int.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_slot_custom_icon_left](class_graphnode.md)(slot_index\: [int](class_int.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_slot_custom_icon_right](class_graphnode.md)(slot_index\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_slot_metadata_left](class_graphnode.md)(slot_index\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_slot_metadata_right](class_graphnode.md)(slot_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_slot_type_left](class_graphnode.md)(slot_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_slot_type_right](class_graphnode.md)(slot_index\: [int](class_int.md)) \|const\| |
| [HBoxContainer](class_hboxcontainer.md) | [get_titlebar_hbox](class_graphnode.md)() |
| [bool](class_bool.md) | [is_slot_draw_stylebox](class_graphnode.md)(slot_index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_slot_enabled_left](class_graphnode.md)(slot_index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_slot_enabled_right](class_graphnode.md)(slot_index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_slot](class_graphnode.md)(slot_index\: [int](class_int.md), enable_left_port\: [bool](class_bool.md), type_left\: [int](class_int.md), color_left\: [Color](class_color.md), enable_right_port\: [bool](class_bool.md), type_right\: [int](class_int.md), color_right\: [Color](class_color.md), custom_icon_left\: [Texture2D](class_texture2d.md) = null, custom_icon_right\: [Texture2D](class_texture2d.md) = null, draw_stylebox\: [bool](class_bool.md) = true) |
| \|void\| | [set_slot_color_left](class_graphnode.md)(slot_index\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_slot_color_right](class_graphnode.md)(slot_index\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_slot_custom_icon_left](class_graphnode.md)(slot_index\: [int](class_int.md), custom_icon\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_slot_custom_icon_right](class_graphnode.md)(slot_index\: [int](class_int.md), custom_icon\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_slot_draw_stylebox](class_graphnode.md)(slot_index\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_slot_enabled_left](class_graphnode.md)(slot_index\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_slot_enabled_right](class_graphnode.md)(slot_index\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_slot_metadata_left](class_graphnode.md)(slot_index\: [int](class_int.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_slot_metadata_right](class_graphnode.md)(slot_index\: [int](class_int.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_slot_type_left](class_graphnode.md)(slot_index\: [int](class_int.md), type\: [int](class_int.md)) |
| \|void\| | [set_slot_type_right](class_graphnode.md)(slot_index\: [int](class_int.md), type\: [int](class_int.md)) |

## Theme Properties

| [Color](class_color.md) | [resizer_color](class_graphnode.md) | `Color(0.875, 0.875, 0.875, 1)` |
| --- | --- | --- |
| [int](class_int.md) | [port_h_offset](class_graphnode.md) | `0` |
| [int](class_int.md) | [separation](class_graphnode.md) | `2` |
| [Texture2D](class_texture2d.md) | [port](class_graphnode.md) |  |
| [StyleBox](class_stylebox.md) | [panel](class_graphnode.md) |  |
| [StyleBox](class_stylebox.md) | [panel_focus](class_graphnode.md) |  |
| [StyleBox](class_stylebox.md) | [panel_selected](class_graphnode.md) |  |
| [StyleBox](class_stylebox.md) | [slot](class_graphnode.md) |  |
| [StyleBox](class_stylebox.md) | [slot_selected](class_graphnode.md) |  |
| [StyleBox](class_stylebox.md) | [titlebar](class_graphnode.md) |  |
| [StyleBox](class_stylebox.md) | [titlebar_selected](class_graphnode.md) |  |

----

## Signals

**slot_sizes_changed**() [🔗](class_graphnode.md)

Emitted when any slot's size might have changed.

----

**slot_updated**(slot_index\: [int](class_int.md)) [🔗](class_graphnode.md)

Emitted when any GraphNode's slot is updated.

----

## Property Descriptions

[bool](class_bool.md) **ignore_invalid_connection_type** = `false` [🔗](class_graphnode.md)

- |void| **set_ignore_invalid_connection_type**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ignoring_valid_connection_type**()

If `true`, you can connect ports with different types, even if the connection was not explicitly allowed in the parent [GraphEdit](class_graphedit.md).

----

[FocusMode](class_control.md) **slots_focus_mode** = `3` [🔗](class_graphnode.md)

- |void| **set_slots_focus_mode**(value\: [FocusMode](class_control.md))
- [FocusMode](class_control.md) **get_slots_focus_mode**()

Determines how connection slots can be focused.

- If set to [Control.FOCUS_CLICK](class_control.md), connections can only be made with the mouse.

- If set to [Control.FOCUS_ALL](class_control.md), slots can also be focused using the [ProjectSettings.input/ui_up](class_projectsettings.md) and [ProjectSettings.input/ui_down](class_projectsettings.md) and connected using [ProjectSettings.input/ui_left](class_projectsettings.md) and [ProjectSettings.input/ui_right](class_projectsettings.md) input actions.

- If set to [Control.FOCUS_ACCESSIBILITY](class_control.md), slot input actions are only enabled when the screen reader is active.

----

[String](class_string.md) **title** = `""` [🔗](class_graphnode.md)

- |void| **set_title**(value\: [String](class_string.md))
- [String](class_string.md) **get_title**()

The text displayed in the GraphNode's title bar.

----

## Method Descriptions

|void| **_draw_port**(slot_index\: [int](class_int.md), position\: [Vector2i](class_vector2i.md), left\: [bool](class_bool.md), color\: [Color](class_color.md)) |virtual| [🔗](class_graphnode.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **clear_all_slots**() [🔗](class_graphnode.md)

Disables all slots of the GraphNode. This will remove all input/output ports from the GraphNode.

----

|void| **clear_slot**(slot_index\: [int](class_int.md)) [🔗](class_graphnode.md)

Disables the slot with the given `slot_index`. This will remove the corresponding input and output port from the GraphNode.

----

[Color](class_color.md) **get_input_port_color**(port_idx\: [int](class_int.md)) [🔗](class_graphnode.md)

Returns the [Color](class_color.md) of the input port with the given `port_idx`.

----

[int](class_int.md) **get_input_port_count**() [🔗](class_graphnode.md)

Returns the number of slots with an enabled input port.

----

[Vector2](class_vector2.md) **get_input_port_position**(port_idx\: [int](class_int.md)) [🔗](class_graphnode.md)

Returns the position of the input port with the given `port_idx`.

----

[int](class_int.md) **get_input_port_slot**(port_idx\: [int](class_int.md)) [🔗](class_graphnode.md)

Returns the corresponding slot index of the input port with the given `port_idx`.

----

[int](class_int.md) **get_input_port_type**(port_idx\: [int](class_int.md)) [🔗](class_graphnode.md)

Returns the type of the input port with the given `port_idx`.

----

[Color](class_color.md) **get_output_port_color**(port_idx\: [int](class_int.md)) [🔗](class_graphnode.md)

Returns the [Color](class_color.md) of the output port with the given `port_idx`.

----

[int](class_int.md) **get_output_port_count**() [🔗](class_graphnode.md)

Returns the number of slots with an enabled output port.

----

[Vector2](class_vector2.md) **get_output_port_position**(port_idx\: [int](class_int.md)) [🔗](class_graphnode.md)

Returns the position of the output port with the given `port_idx`.

----

[int](class_int.md) **get_output_port_slot**(port_idx\: [int](class_int.md)) [🔗](class_graphnode.md)

Returns the corresponding slot index of the output port with the given `port_idx`.

----

[int](class_int.md) **get_output_port_type**(port_idx\: [int](class_int.md)) [🔗](class_graphnode.md)

Returns the type of the output port with the given `port_idx`.

----

[Color](class_color.md) **get_slot_color_left**(slot_index\: [int](class_int.md)) |const| [🔗](class_graphnode.md)

Returns the left (input) [Color](class_color.md) of the slot with the given `slot_index`.

----

[Color](class_color.md) **get_slot_color_right**(slot_index\: [int](class_int.md)) |const| [🔗](class_graphnode.md)

Returns the right (output) [Color](class_color.md) of the slot with the given `slot_index`.

----

[Texture2D](class_texture2d.md) **get_slot_custom_icon_left**(slot_index\: [int](class_int.md)) |const| [🔗](class_graphnode.md)

Returns the left (input) custom [Texture2D](class_texture2d.md) of the slot with the given `slot_index`.

----

[Texture2D](class_texture2d.md) **get_slot_custom_icon_right**(slot_index\: [int](class_int.md)) |const| [🔗](class_graphnode.md)

Returns the right (output) custom [Texture2D](class_texture2d.md) of the slot with the given `slot_index`.

----

[Variant](class_variant.md) **get_slot_metadata_left**(slot_index\: [int](class_int.md)) |const| [🔗](class_graphnode.md)

Returns the left (input) metadata of the slot with the given `slot_index`.

----

[Variant](class_variant.md) **get_slot_metadata_right**(slot_index\: [int](class_int.md)) |const| [🔗](class_graphnode.md)

Returns the right (output) metadata of the slot with the given `slot_index`.

----

[int](class_int.md) **get_slot_type_left**(slot_index\: [int](class_int.md)) |const| [🔗](class_graphnode.md)

Returns the left (input) type of the slot with the given `slot_index`.

----

[int](class_int.md) **get_slot_type_right**(slot_index\: [int](class_int.md)) |const| [🔗](class_graphnode.md)

Returns the right (output) type of the slot with the given `slot_index`.

----

[HBoxContainer](class_hboxcontainer.md) **get_titlebar_hbox**() [🔗](class_graphnode.md)

Returns the [HBoxContainer](class_hboxcontainer.md) used for the title bar, only containing a [Label](class_label.md) for displaying the title by default. This can be used to add custom controls to the title bar such as option or close buttons.

----

[bool](class_bool.md) **is_slot_draw_stylebox**(slot_index\: [int](class_int.md)) |const| [🔗](class_graphnode.md)

Returns `true` if the background [StyleBox](class_stylebox.md) of the slot with the given `slot_index` is drawn.

----

[bool](class_bool.md) **is_slot_enabled_left**(slot_index\: [int](class_int.md)) |const| [🔗](class_graphnode.md)

Returns `true` if left (input) side of the slot with the given `slot_index` is enabled.

----

[bool](class_bool.md) **is_slot_enabled_right**(slot_index\: [int](class_int.md)) |const| [🔗](class_graphnode.md)

Returns `true` if right (output) side of the slot with the given `slot_index` is enabled.

----

|void| **set_slot**(slot_index\: [int](class_int.md), enable_left_port\: [bool](class_bool.md), type_left\: [int](class_int.md), color_left\: [Color](class_color.md), enable_right_port\: [bool](class_bool.md), type_right\: [int](class_int.md), color_right\: [Color](class_color.md), custom_icon_left\: [Texture2D](class_texture2d.md) = null, custom_icon_right\: [Texture2D](class_texture2d.md) = null, draw_stylebox\: [bool](class_bool.md) = true) [🔗](class_graphnode.md)

Sets properties of the slot with the given `slot_index`.

If `enable_left_port`/`enable_right_port` is `true`, a port will appear and the slot will be able to be connected from this side.

With `type_left`/`type_right` an arbitrary type can be assigned to each port. Two ports can be connected if they share the same type, or if the connection between their types is allowed in the parent [GraphEdit](class_graphedit.md) (see [GraphEdit.add_valid_connection_type()](class_graphedit.md)). Keep in mind that the [GraphEdit](class_graphedit.md) has the final say in accepting the connection. Type compatibility simply allows the [GraphEdit.connection_request](class_graphedit.md) signal to be emitted.

Ports can be further customized using `color_left`/`color_right` and `custom_icon_left`/`custom_icon_right`. The color parameter adds a tint to the icon. The custom icon can be used to override the default port dot.

Additionally, `draw_stylebox` can be used to enable or disable drawing of the background stylebox for each slot. See [slot](class_graphnode.md).

Individual properties can also be set using one of the `set_slot_*` methods.

**Note:** This method only sets properties of the slot. To create the slot itself, add a [Control](class_control.md)-derived child to the GraphNode.

----

|void| **set_slot_color_left**(slot_index\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_graphnode.md)

Sets the [Color](class_color.md) of the left (input) side of the slot with the given `slot_index` to `color`.

----

|void| **set_slot_color_right**(slot_index\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_graphnode.md)

Sets the [Color](class_color.md) of the right (output) side of the slot with the given `slot_index` to `color`.

----

|void| **set_slot_custom_icon_left**(slot_index\: [int](class_int.md), custom_icon\: [Texture2D](class_texture2d.md)) [🔗](class_graphnode.md)

Sets the custom [Texture2D](class_texture2d.md) of the left (input) side of the slot with the given `slot_index` to `custom_icon`.

----

|void| **set_slot_custom_icon_right**(slot_index\: [int](class_int.md), custom_icon\: [Texture2D](class_texture2d.md)) [🔗](class_graphnode.md)

Sets the custom [Texture2D](class_texture2d.md) of the right (output) side of the slot with the given `slot_index` to `custom_icon`.

----

|void| **set_slot_draw_stylebox**(slot_index\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_graphnode.md)

Toggles the background [StyleBox](class_stylebox.md) of the slot with the given `slot_index`.

----

|void| **set_slot_enabled_left**(slot_index\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_graphnode.md)

Toggles the left (input) side of the slot with the given `slot_index`. If `enable` is `true`, a port will appear on the left side and the slot will be able to be connected from this side.

----

|void| **set_slot_enabled_right**(slot_index\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_graphnode.md)

Toggles the right (output) side of the slot with the given `slot_index`. If `enable` is `true`, a port will appear on the right side and the slot will be able to be connected from this side.

----

|void| **set_slot_metadata_left**(slot_index\: [int](class_int.md), value\: [Variant](class_variant.md)) [🔗](class_graphnode.md)

Sets the custom metadata for the left (input) side of the slot with the given `slot_index` to `value`.

----

|void| **set_slot_metadata_right**(slot_index\: [int](class_int.md), value\: [Variant](class_variant.md)) [🔗](class_graphnode.md)

Sets the custom metadata for the right (output) side of the slot with the given `slot_index` to `value`.

----

|void| **set_slot_type_left**(slot_index\: [int](class_int.md), type\: [int](class_int.md)) [🔗](class_graphnode.md)

Sets the left (input) type of the slot with the given `slot_index` to `type`. If the value is negative, all connections will be disallowed to be created via user inputs.

----

|void| **set_slot_type_right**(slot_index\: [int](class_int.md), type\: [int](class_int.md)) [🔗](class_graphnode.md)

Sets the right (output) type of the slot with the given `slot_index` to `type`. If the value is negative, all connections will be disallowed to be created via user inputs.

----

## Theme Property Descriptions

[Color](class_color.md) **resizer_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_graphnode.md)

The color modulation applied to the resizer icon.

----

[int](class_int.md) **port_h_offset** = `0` [🔗](class_graphnode.md)

Horizontal offset for the ports.

----

[int](class_int.md) **separation** = `2` [🔗](class_graphnode.md)

The vertical distance between ports.

----

[Texture2D](class_texture2d.md) **port** [🔗](class_graphnode.md)

The icon used for representing ports.

----

[StyleBox](class_stylebox.md) **panel** [🔗](class_graphnode.md)

The default background for the slot area of the **GraphNode**.

----

[StyleBox](class_stylebox.md) **panel_focus** [🔗](class_graphnode.md)

[StyleBox](class_stylebox.md) used when the **GraphNode** is focused (when used with assistive apps).

----

[StyleBox](class_stylebox.md) **panel_selected** [🔗](class_graphnode.md)

The [StyleBox](class_stylebox.md) used for the slot area when selected.

----

[StyleBox](class_stylebox.md) **slot** [🔗](class_graphnode.md)

The [StyleBox](class_stylebox.md) used for each slot of the **GraphNode**.

----

[StyleBox](class_stylebox.md) **slot_selected** [🔗](class_graphnode.md)

[StyleBox](class_stylebox.md) used when the slot is focused (when used with assistive apps).

----

[StyleBox](class_stylebox.md) **titlebar** [🔗](class_graphnode.md)

The [StyleBox](class_stylebox.md) used for the title bar of the **GraphNode**.

----

[StyleBox](class_stylebox.md) **titlebar_selected** [🔗](class_graphnode.md)

The [StyleBox](class_stylebox.md) used for the title bar of the **GraphNode** when it is selected.
