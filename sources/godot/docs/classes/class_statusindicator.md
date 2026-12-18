---
title: "StatusIndicator"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_statusindicator.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_statusindicator.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_statusindicator.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a054692c5125fb4cf763bd408c4bcce599e97787eb0fcbdd3376d995abe5f7c2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StatusIndicator

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

Application status indicator (also known as notification area icon, or tray icon).

## Description

Displays an icon in the system tray when visible. The icon and tooltip can be customized, and the indicator also supports custom menu.

**Note:** Status indicator is implemented on macOS and Windows.

## Properties

| [Texture2D](class_texture2d.md) | [icon](class_statusindicator.md) |  |
| --- | --- | --- |
| [NodePath](class_nodepath.md) | [menu](class_statusindicator.md) | `NodePath("")` |
| [String](class_string.md) | [tooltip](class_statusindicator.md) | `""` |
| [bool](class_bool.md) | [visible](class_statusindicator.md) | `true` |

## Methods

| [Rect2](class_rect2.md) | [get_rect](class_statusindicator.md)() \|const\| |
| --- | --- |

----

## Signals

**pressed**(mouse_button\: [int](class_int.md), mouse_position\: [Vector2i](class_vector2i.md)) [🔗](class_statusindicator.md)

Emitted when the status indicator is pressed.

----

## Property Descriptions

[Texture2D](class_texture2d.md) **icon** [🔗](class_statusindicator.md)

- |void| **set_icon**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_icon**()

Status indicator icon.

----

[NodePath](class_nodepath.md) **menu** = `NodePath("")` [🔗](class_statusindicator.md)

- |void| **set_menu**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_menu**()

Status indicator native popup menu. If this is set, the [pressed](class_statusindicator.md) signal is not emitted.

**Note:** Native popup is only supported if [NativeMenu](class_nativemenu.md) supports [NativeMenu.FEATURE_POPUP_MENU](class_nativemenu.md) feature.

----

[String](class_string.md) **tooltip** = `""` [🔗](class_statusindicator.md)

- |void| **set_tooltip**(value\: [String](class_string.md))
- [String](class_string.md) **get_tooltip**()

Status indicator tooltip.

----

[bool](class_bool.md) **visible** = `true` [🔗](class_statusindicator.md)

- |void| **set_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_visible**()

If `true`, the status indicator is visible.

----

## Method Descriptions

[Rect2](class_rect2.md) **get_rect**() |const| [🔗](class_statusindicator.md)

Returns the status indicator rectangle in screen coordinates. If this status indicator is not visible, returns an empty [Rect2](class_rect2.md).
