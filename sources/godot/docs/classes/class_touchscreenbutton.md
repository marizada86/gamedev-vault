---
title: "TouchScreenButton"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_touchscreenbutton.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_touchscreenbutton.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_touchscreenbutton.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a263c319719575a6ac2d47410faf1ca90338cd2644af4c7436ebf0d6c69e4dc7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TouchScreenButton

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Button for touch screen devices for gameplay use.

## Description

TouchScreenButton allows you to create on-screen buttons for touch devices. It's intended for gameplay use, such as a unit you have to touch to move. Unlike [Button](class_button.md), TouchScreenButton supports multitouch out of the box. Several TouchScreenButtons can be pressed at the same time with touch input.

This node inherits from [Node2D](class_node2d.md). Unlike with [Control](class_control.md) nodes, you cannot set anchors on it. If you want to create menus or user interfaces, you may want to use [Button](class_button.md) nodes instead. To make button nodes react to touch events, you can enable [ProjectSettings.input_devices/pointing/emulate_mouse_from_touch](class_projectsettings.md) in the Project Settings.

You can configure TouchScreenButton to be visible only on touch devices, helping you develop your game both for desktop and mobile devices.

## Properties

| [String](class_string.md) | [action](class_touchscreenbutton.md) | `""` |
| --- | --- | --- |
| [BitMap](class_bitmap.md) | [bitmask](class_touchscreenbutton.md) |  |
| [bool](class_bool.md) | [passby_press](class_touchscreenbutton.md) | `false` |
| [Shape2D](class_shape2d.md) | [shape](class_touchscreenbutton.md) |  |
| [bool](class_bool.md) | [shape_centered](class_touchscreenbutton.md) | `true` |
| [bool](class_bool.md) | [shape_visible](class_touchscreenbutton.md) | `true` |
| [Texture2D](class_texture2d.md) | [texture_normal](class_touchscreenbutton.md) |  |
| [Texture2D](class_texture2d.md) | [texture_pressed](class_touchscreenbutton.md) |  |
| [VisibilityMode](class_touchscreenbutton.md) | [visibility_mode](class_touchscreenbutton.md) | `0` |

## Methods

| [bool](class_bool.md) | [is_pressed](class_touchscreenbutton.md)() \|const\| |
| --- | --- |

----

## Signals

**pressed**() [🔗](class_touchscreenbutton.md)

Emitted when the button is pressed (down).

----

**released**() [🔗](class_touchscreenbutton.md)

Emitted when the button is released (up).

----

## Enumerations

enum **VisibilityMode**: [🔗](class_touchscreenbutton.md)

[VisibilityMode](class_touchscreenbutton.md) **VISIBILITY_ALWAYS** = `0`

Always visible.

[VisibilityMode](class_touchscreenbutton.md) **VISIBILITY_TOUCHSCREEN_ONLY** = `1`

Visible on touch screens only.

----

## Property Descriptions

[String](class_string.md) **action** = `""` [🔗](class_touchscreenbutton.md)

- |void| **set_action**(value\: [String](class_string.md))
- [String](class_string.md) **get_action**()

The button's action. Actions can be handled with [InputEventAction](class_inputeventaction.md).

----

[BitMap](class_bitmap.md) **bitmask** [🔗](class_touchscreenbutton.md)

- |void| **set_bitmask**(value\: [BitMap](class_bitmap.md))
- [BitMap](class_bitmap.md) **get_bitmask**()

The button's bitmask.

----

[bool](class_bool.md) **passby_press** = `false` [🔗](class_touchscreenbutton.md)

- |void| **set_passby_press**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_passby_press_enabled**()

If `true`, the [pressed](class_touchscreenbutton.md) and [released](class_touchscreenbutton.md) signals are emitted whenever a pressed finger goes in and out of the button, even if the pressure started outside the active area of the button.

**Note:** This is a "pass-by" (not "bypass") press mode.

----

[Shape2D](class_shape2d.md) **shape** [🔗](class_touchscreenbutton.md)

- |void| **set_shape**(value\: [Shape2D](class_shape2d.md))
- [Shape2D](class_shape2d.md) **get_shape**()

The button's shape.

----

[bool](class_bool.md) **shape_centered** = `true` [🔗](class_touchscreenbutton.md)

- |void| **set_shape_centered**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_shape_centered**()

If `true`, the button's shape is centered in the provided texture. If no texture is used, this property has no effect.

----

[bool](class_bool.md) **shape_visible** = `true` [🔗](class_touchscreenbutton.md)

- |void| **set_shape_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_shape_visible**()

If `true`, the button's shape is visible in the editor.

----

[Texture2D](class_texture2d.md) **texture_normal** [🔗](class_touchscreenbutton.md)

- |void| **set_texture_normal**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture_normal**()

The button's texture for the normal state.

----

[Texture2D](class_texture2d.md) **texture_pressed** [🔗](class_touchscreenbutton.md)

- |void| **set_texture_pressed**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture_pressed**()

The button's texture for the pressed state.

----

[VisibilityMode](class_touchscreenbutton.md) **visibility_mode** = `0` [🔗](class_touchscreenbutton.md)

- |void| **set_visibility_mode**(value\: [VisibilityMode](class_touchscreenbutton.md))
- [VisibilityMode](class_touchscreenbutton.md) **get_visibility_mode**()

The button's visibility mode.

----

## Method Descriptions

[bool](class_bool.md) **is_pressed**() |const| [🔗](class_touchscreenbutton.md)

Returns `true` if this button is currently pressed.
