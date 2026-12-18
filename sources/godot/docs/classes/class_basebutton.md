---
title: "BaseButton"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_basebutton.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_basebutton.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_basebutton.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4a915b6f86c6588e7eac93c024ebebe15557fc2c849457fe9ded478d98fd7b41
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BaseButton

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [Button](class_button.md), [LinkButton](class_linkbutton.md), [TextureButton](class_texturebutton.md)

Abstract base class for GUI buttons.

## Description

**BaseButton** is an abstract base class for GUI buttons. It doesn't display anything by itself.

## Properties

| [ActionMode](class_basebutton.md) | [action_mode](class_basebutton.md) | `1` |
| --- | --- | --- |
| [ButtonGroup](class_buttongroup.md) | [button_group](class_basebutton.md) |  |
| \|bitfield\|\[[MouseButtonMask](class_@globalscope.md)\] | [button_mask](class_basebutton.md) | `1` |
| [bool](class_bool.md) | [button_pressed](class_basebutton.md) | `false` |
| [bool](class_bool.md) | [disabled](class_basebutton.md) | `false` |
| [FocusMode](class_control.md) | focus_mode | `2` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | [keep_pressed_outside](class_basebutton.md) | `false` |
| [Shortcut](class_shortcut.md) | [shortcut](class_basebutton.md) |  |
| [bool](class_bool.md) | [shortcut_feedback](class_basebutton.md) | `true` |
| [bool](class_bool.md) | [shortcut_in_tooltip](class_basebutton.md) | `true` |
| [bool](class_bool.md) | [toggle_mode](class_basebutton.md) | `false` |

## Methods

| \|void\| | [_pressed](class_basebutton.md)() \|virtual\| |
| --- | --- |
| \|void\| | [_toggled](class_basebutton.md)(toggled_on\: [bool](class_bool.md)) \|virtual\| |
| [DrawMode](class_basebutton.md) | [get_draw_mode](class_basebutton.md)() \|const\| |
| [bool](class_bool.md) | [is_hovered](class_basebutton.md)() \|const\| |
| \|void\| | [press](class_basebutton.md)() |
| \|void\| | [set_pressed_no_signal](class_basebutton.md)(pressed\: [bool](class_bool.md)) |

## Theme Properties

| [int](class_int.md) | [click_margin](class_basebutton.md) | `0` |
| --- | --- | --- |
| [AudioStream](class_audiostream.md) | [focus_sound](class_basebutton.md) |  |
| [AudioStream](class_audiostream.md) | [hover_sound](class_basebutton.md) |  |
| [AudioStream](class_audiostream.md) | [pressed_disabled_sound](class_basebutton.md) |  |
| [AudioStream](class_audiostream.md) | [pressed_sound](class_basebutton.md) |  |

----

## Signals

**button_down**() [🔗](class_basebutton.md)

Emitted when the button starts being held down.

----

**button_up**() [🔗](class_basebutton.md)

Emitted when the button stops being held down.

----

**pressed**() [🔗](class_basebutton.md)

Emitted when the button is toggled or pressed. This is on [button_down](class_basebutton.md) if [action_mode](class_basebutton.md) is [ACTION_MODE_BUTTON_PRESS](class_basebutton.md) and on [button_up](class_basebutton.md) otherwise.

If you need to know the button's pressed state (and [toggle_mode](class_basebutton.md) is active), use [toggled](class_basebutton.md) instead.

----

**toggled**(toggled_on\: [bool](class_bool.md)) [🔗](class_basebutton.md)

Emitted when the button was just toggled between pressed and normal states (only if [toggle_mode](class_basebutton.md) is active). The new state is contained in the `toggled_on` argument.

----

## Enumerations

enum **DrawMode**: [🔗](class_basebutton.md)

[DrawMode](class_basebutton.md) **DRAW_NORMAL** = `0`

The normal state (i.e. not pressed, not hovered, not toggled and enabled) of buttons.

[DrawMode](class_basebutton.md) **DRAW_PRESSED** = `1`

The state of buttons are pressed.

[DrawMode](class_basebutton.md) **DRAW_HOVER** = `2`

The state of buttons are hovered.

[DrawMode](class_basebutton.md) **DRAW_DISABLED** = `3`

The state of buttons are disabled.

[DrawMode](class_basebutton.md) **DRAW_HOVER_PRESSED** = `4`

The state of buttons are both hovered and pressed.

----

enum **ActionMode**: [🔗](class_basebutton.md)

[ActionMode](class_basebutton.md) **ACTION_MODE_BUTTON_PRESS** = `0`

Require just a press to consider the button clicked.

[ActionMode](class_basebutton.md) **ACTION_MODE_BUTTON_RELEASE** = `1`

Require a press and a subsequent release before considering the button clicked.

----

## Property Descriptions

[ActionMode](class_basebutton.md) **action_mode** = `1` [🔗](class_basebutton.md)

- |void| **set_action_mode**(value\: [ActionMode](class_basebutton.md))
- [ActionMode](class_basebutton.md) **get_action_mode**()

Determines when the button is considered clicked.

----

[ButtonGroup](class_buttongroup.md) **button_group** [🔗](class_basebutton.md)

- |void| **set_button_group**(value\: [ButtonGroup](class_buttongroup.md))
- [ButtonGroup](class_buttongroup.md) **get_button_group**()

The [ButtonGroup](class_buttongroup.md) associated with the button. Not to be confused with node groups.

**Note:** The button will be configured as a radio button if a [ButtonGroup](class_buttongroup.md) is assigned to it.

----

|bitfield|\[[MouseButtonMask](class_@globalscope.md)\] **button_mask** = `1` [🔗](class_basebutton.md)

- |void| **set_button_mask**(value\: |bitfield|\[[MouseButtonMask](class_@globalscope.md)\])
- |bitfield|\[[MouseButtonMask](class_@globalscope.md)\] **get_button_mask**()

Binary mask to choose which mouse buttons this button will respond to.

To allow both left-click and right-click, use `MOUSE_BUTTON_MASK_LEFT | MOUSE_BUTTON_MASK_RIGHT`.

----

[bool](class_bool.md) **button_pressed** = `false` [🔗](class_basebutton.md)

- |void| **set_pressed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pressed**()

If `true`, the button's state is pressed. Means the button is pressed down or toggled (if [toggle_mode](class_basebutton.md) is active). Only works if [toggle_mode](class_basebutton.md) is `true`.

**Note:** Changing the value of [button_pressed](class_basebutton.md) will result in [toggled](class_basebutton.md) to be emitted. If you want to change the pressed state without emitting that signal, use [set_pressed_no_signal()](class_basebutton.md).

----

[bool](class_bool.md) **disabled** = `false` [🔗](class_basebutton.md)

- |void| **set_disabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_disabled**()

If `true`, the button is in disabled state and can't be clicked or toggled.

**Note:** If the button is disabled while held down, [button_up](class_basebutton.md) will be emitted.

----

[bool](class_bool.md) **keep_pressed_outside** = `false` [🔗](class_basebutton.md)

- |void| **set_keep_pressed_outside**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_keep_pressed_outside**()

If `true`, the button stays pressed when moving the cursor outside the button while pressing it.

**Note:** This property only affects the button's visual appearance. Signals will be emitted at the same moment regardless of this property's value.

----

[Shortcut](class_shortcut.md) **shortcut** [🔗](class_basebutton.md)

- |void| **set_shortcut**(value\: [Shortcut](class_shortcut.md))
- [Shortcut](class_shortcut.md) **get_shortcut**()

[Shortcut](class_shortcut.md) associated to the button.

----

[bool](class_bool.md) **shortcut_feedback** = `true` [🔗](class_basebutton.md)

- |void| **set_shortcut_feedback**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_shortcut_feedback**()

If `true`, the button will highlight for a short amount of time when its shortcut is activated. If `false` and [toggle_mode](class_basebutton.md) is `false`, the shortcut will activate without any visual feedback.

----

[bool](class_bool.md) **shortcut_in_tooltip** = `true` [🔗](class_basebutton.md)

- |void| **set_shortcut_in_tooltip**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_shortcut_in_tooltip_enabled**()

If `true`, the button will add information about its shortcut in the tooltip. This includes the shortcut's events and its [Resource.resource_name](class_resource.md). If both events and name are empty, the shortcut will not be included.

**Note:** This property does nothing when the tooltip control is customized using [Control._make_custom_tooltip()](class_control.md).

----

[bool](class_bool.md) **toggle_mode** = `false` [🔗](class_basebutton.md)

- |void| **set_toggle_mode**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_toggle_mode**()

If `true`, the button is in toggle mode. Makes the button flip state between pressed and unpressed each time its area is clicked.

----

## Method Descriptions

|void| **_pressed**() |virtual| [🔗](class_basebutton.md)

Called when the button is pressed. If you need to know the button's pressed state (and [toggle_mode](class_basebutton.md) is active), use [_toggled()](class_basebutton.md) instead.

----

|void| **_toggled**(toggled_on\: [bool](class_bool.md)) |virtual| [🔗](class_basebutton.md)

Called when the button is toggled (only if [toggle_mode](class_basebutton.md) is active).

----

[DrawMode](class_basebutton.md) **get_draw_mode**() |const| [🔗](class_basebutton.md)

Returns the visual state used to draw the button. This is useful mainly when implementing your own draw code by either overriding _draw() or connecting to "draw" signal. The visual state of the button is defined by the [DrawMode](class_basebutton.md) enum.

----

[bool](class_bool.md) **is_hovered**() |const| [🔗](class_basebutton.md)

Returns `true` if the mouse has entered the button and has not left it yet.

----

|void| **press**() [🔗](class_basebutton.md)

Presses the button. This causes the corresponding virtual method to be called and the corresponding signal to be emitted, depending on [toggle_mode](class_basebutton.md). If [disabled](class_basebutton.md) is `true`, nothing happens.

**Note:** This method does not change the visual state of the button and does not grab focus to the button.

----

|void| **set_pressed_no_signal**(pressed\: [bool](class_bool.md)) [🔗](class_basebutton.md)

Changes the [button_pressed](class_basebutton.md) state of the button, without emitting [toggled](class_basebutton.md). Use when you just want to change the state of the button without sending the pressed event (e.g. when initializing scene). Only works if [toggle_mode](class_basebutton.md) is `true`.

**Note:** This method doesn't unpress other buttons in [button_group](class_basebutton.md).

----

## Theme Property Descriptions

[int](class_int.md) **click_margin** = `0` [🔗](class_basebutton.md)

Defines the margin around the button's area that still counts as a valid click. This is useful to make it easier to click small buttons.

----

[AudioStream](class_audiostream.md) **focus_sound** [🔗](class_basebutton.md)

Played when this **BaseButton** receives keyboard or gamepad-induced focus. Mouse or touch-induced focus does not play a focus sound.

----

[AudioStream](class_audiostream.md) **hover_sound** [🔗](class_basebutton.md)

Played when the button is hovered with the mouse.

----

[AudioStream](class_audiostream.md) **pressed_disabled_sound** [🔗](class_basebutton.md)

Played when the button is pressed with any input method, but has [disabled](class_basebutton.md) set to `true`.

----

[AudioStream](class_audiostream.md) **pressed_sound** [🔗](class_basebutton.md)

Played when the button is pressed with any input method.
