---
title: "MenuButton"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_menubutton.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_menubutton.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_menubutton.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 04480a6b27b3b39f19fb31608f3df93308e4d74586c7b39f4716f2a34c2f959b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MenuButton

**Inherits:** [Button](class_button.md) **<** [BaseButton](class_basebutton.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A button that brings up a [PopupMenu](class_popupmenu.md) when clicked.

## Description

A button that brings up a [PopupMenu](class_popupmenu.md) when clicked. To create new items inside this [PopupMenu](class_popupmenu.md), use `get_popup().add_item("My Item Name")`. You can also create them directly from Godot editor's inspector.

See also [BaseButton](class_basebutton.md) which contains common properties and methods associated with this node.

## Properties

| [ActionMode](class_basebutton.md) | action_mode | `0` (overrides [BaseButton](class_basebutton.md)) |
| --- | --- | --- |
| [bool](class_bool.md) | flat | `true` (overrides [Button](class_button.md)) |
| [FocusMode](class_control.md) | focus_mode | `3` (overrides [Control](class_control.md)) |
| [int](class_int.md) | [item_count](class_menubutton.md) | `0` |
| [int](class_int.md) | [popup/item_{index}/checkable](class_menubutton.md) | `0` |
| [bool](class_bool.md) | [popup/item_{index}/checked](class_menubutton.md) | `false` |
| [bool](class_bool.md) | [popup/item_{index}/disabled](class_menubutton.md) | `false` |
| [Texture2D](class_texture2d.md) | [popup/item_{index}/icon](class_menubutton.md) |  |
| [int](class_int.md) | [popup/item_{index}/id](class_menubutton.md) | `0` |
| [bool](class_bool.md) | [popup/item_{index}/indeterminate](class_menubutton.md) | `false` |
| [bool](class_bool.md) | [popup/item_{index}/separator](class_menubutton.md) | `false` |
| [String](class_string.md) | [popup/item_{index}/text](class_menubutton.md) | `""` |
| [bool](class_bool.md) | [switch_on_hover](class_menubutton.md) | `false` |
| [bool](class_bool.md) | toggle_mode | `true` (overrides [BaseButton](class_basebutton.md)) |

## Methods

| [PopupMenu](class_popupmenu.md) | [get_popup](class_menubutton.md)() \|const\| |
| --- | --- |
| \|void\| | [set_disable_shortcuts](class_menubutton.md)(disabled\: [bool](class_bool.md)) |
| \|void\| | [show_popup](class_menubutton.md)() |

----

## Signals

**about_to_popup**() [🔗](class_menubutton.md)

Emitted when the [PopupMenu](class_popupmenu.md) of this MenuButton is about to show.

----

## Property Descriptions

[int](class_int.md) **item_count** = `0` [🔗](class_menubutton.md)

- |void| **set_item_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_item_count**()

The number of items currently in the list.

----

[int](class_int.md) **popup/item_{index}/checkable** = `0` [🔗](class_menubutton.md)

The checkable item type of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[bool](class_bool.md) **popup/item_{index}/checked** = `false` [🔗](class_menubutton.md)

If `true`, the item at `index` is checked.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

**Note:** An item cannot be both in a checked and indeterminate state, so if `checked` is set to `true`, [popup/item_{index}/indeterminate](class_menubutton.md) will be set to `false`.

----

[bool](class_bool.md) **popup/item_{index}/disabled** = `false` [🔗](class_menubutton.md)

If `true`, the item at `index` is disabled.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[Texture2D](class_texture2d.md) **popup/item_{index}/icon** [🔗](class_menubutton.md)

The icon of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[int](class_int.md) **popup/item_{index}/id** = `0` [🔗](class_menubutton.md)

The ID of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[bool](class_bool.md) **popup/item_{index}/indeterminate** = `false` [🔗](class_menubutton.md)

If `true`, the item at `index` is in an indeterminate state.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

**Note:** An item cannot be both in a checked and indeterminate state, so if `indeterminate` is set to `true`, [popup/item_{index}/checked](class_menubutton.md) will be set to `false`.

----

[bool](class_bool.md) **popup/item_{index}/separator** = `false` [🔗](class_menubutton.md)

If `true`, the item at `index` is a separator.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[String](class_string.md) **popup/item_{index}/text** = `""` [🔗](class_menubutton.md)

The text of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[bool](class_bool.md) **switch_on_hover** = `false` [🔗](class_menubutton.md)

- |void| **set_switch_on_hover**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_switch_on_hover**()

If `true`, when the cursor hovers above another **MenuButton** within the same parent which also has [switch_on_hover](class_menubutton.md) enabled, it will close the current **MenuButton** and open the other one.

----

## Method Descriptions

[PopupMenu](class_popupmenu.md) **get_popup**() |const| [🔗](class_menubutton.md)

Returns the [PopupMenu](class_popupmenu.md) contained in this button.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [Window.visible](class_window.md) property.

----

|void| **set_disable_shortcuts**(disabled\: [bool](class_bool.md)) [🔗](class_menubutton.md)

If `true`, shortcuts are disabled and cannot be used to trigger the button.

----

|void| **show_popup**() [🔗](class_menubutton.md)

Adjusts popup position and sizing for the **MenuButton**, then shows the [PopupMenu](class_popupmenu.md). Prefer this over using `get_popup().popup()`.
