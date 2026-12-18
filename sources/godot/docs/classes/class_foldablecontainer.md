---
title: "FoldableContainer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_foldablecontainer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_foldablecontainer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_foldablecontainer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d510394683fd93426e79f1b58c9be6c5504ce71f700182737eba99cbd876d339
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FoldableContainer

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A container that can be expanded/collapsed.

## Description

A container that can be expanded/collapsed, with a title that can be filled with controls, such as buttons. This is also called an accordion.

The title can be positioned at the top or bottom of the container. The container can be expanded or collapsed by clicking the title or by pressing `ui_accept` when focused. Child control nodes are hidden when the container is collapsed. Ignores non-control children.

A FoldableContainer can be grouped with other FoldableContainers so that only one of them can be opened at a time; see [foldable_group](class_foldablecontainer.md) and [FoldableGroup](class_foldablegroup.md).

## Properties

| [FocusMode](class_control.md) | focus_mode | `2` (overrides [Control](class_control.md)) |
| --- | --- | --- |
| [FoldableGroup](class_foldablegroup.md) | [foldable_group](class_foldablecontainer.md) |  |
| [bool](class_bool.md) | [folded](class_foldablecontainer.md) | `false` |
| [String](class_string.md) | [language](class_foldablecontainer.md) | `""` |
| [MouseFilter](class_control.md) | mouse_filter | `0` (overrides [Control](class_control.md)) |
| [String](class_string.md) | [title](class_foldablecontainer.md) | `""` |
| [HorizontalAlignment](class_@globalscope.md) | [title_alignment](class_foldablecontainer.md) | `0` |
| [TitlePosition](class_foldablecontainer.md) | [title_position](class_foldablecontainer.md) | `0` |
| [TextDirection](class_control.md) | [title_text_direction](class_foldablecontainer.md) | `0` |
| [OverrunBehavior](class_textserver.md) | [title_text_overrun_behavior](class_foldablecontainer.md) | `0` |

## Methods

| \|void\| | [add_title_bar_control](class_foldablecontainer.md)(control\: [Control](class_control.md)) |
| --- | --- |
| \|void\| | [expand](class_foldablecontainer.md)() |
| \|void\| | [fold](class_foldablecontainer.md)() |
| [Control](class_control.md) | [get_title_bar_control](class_foldablecontainer.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_title_bar_control_count](class_foldablecontainer.md)() \|const\| |
| \|void\| | [remove_title_bar_control](class_foldablecontainer.md)(control\: [Control](class_control.md)) |

## Theme Properties

| [Color](class_color.md) | [collapsed_font_color](class_foldablecontainer.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [font_color](class_foldablecontainer.md) | `Color(0.875, 0.875, 0.875, 1)` |
| [Color](class_color.md) | [font_outline_color](class_foldablecontainer.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [hover_font_color](class_foldablecontainer.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [int](class_int.md) | [h_separation](class_foldablecontainer.md) | `2` |
| [int](class_int.md) | [icon_max_width](class_foldablecontainer.md) | `0` |
| [int](class_int.md) | [outline_size](class_foldablecontainer.md) | `0` |
| [Font](class_font.md) | [font](class_foldablecontainer.md) |  |
| [int](class_int.md) | [font_size](class_foldablecontainer.md) |  |
| [Texture2D](class_texture2d.md) | [expanded_arrow](class_foldablecontainer.md) |  |
| [Texture2D](class_texture2d.md) | [expanded_arrow_mirrored](class_foldablecontainer.md) |  |
| [Texture2D](class_texture2d.md) | [folded_arrow](class_foldablecontainer.md) |  |
| [Texture2D](class_texture2d.md) | [folded_arrow_mirrored](class_foldablecontainer.md) |  |
| [AudioStream](class_audiostream.md) | [expanded_sound](class_foldablecontainer.md) |  |
| [AudioStream](class_audiostream.md) | [focus_sound](class_foldablecontainer.md) |  |
| [AudioStream](class_audiostream.md) | [folded_sound](class_foldablecontainer.md) |  |
| [StyleBox](class_stylebox.md) | [focus](class_foldablecontainer.md) |  |
| [StyleBox](class_stylebox.md) | [panel](class_foldablecontainer.md) |  |
| [StyleBox](class_stylebox.md) | [title_collapsed_hover_panel](class_foldablecontainer.md) |  |
| [StyleBox](class_stylebox.md) | [title_collapsed_panel](class_foldablecontainer.md) |  |
| [StyleBox](class_stylebox.md) | [title_hover_panel](class_foldablecontainer.md) |  |
| [StyleBox](class_stylebox.md) | [title_panel](class_foldablecontainer.md) |  |

----

## Signals

**folding_changed**(is_folded\: [bool](class_bool.md)) [🔗](class_foldablecontainer.md)

Emitted when the container is folded/expanded.

----

## Enumerations

enum **TitlePosition**: [🔗](class_foldablecontainer.md)

[TitlePosition](class_foldablecontainer.md) **POSITION_TOP** = `0`

Makes the title appear at the top of the container.

[TitlePosition](class_foldablecontainer.md) **POSITION_BOTTOM** = `1`

Makes the title appear at the bottom of the container. Also makes all StyleBoxes flipped vertically.

----

## Property Descriptions

[FoldableGroup](class_foldablegroup.md) **foldable_group** [🔗](class_foldablecontainer.md)

- |void| **set_foldable_group**(value\: [FoldableGroup](class_foldablegroup.md))
- [FoldableGroup](class_foldablegroup.md) **get_foldable_group**()

The [FoldableGroup](class_foldablegroup.md) associated with the container. When multiple **FoldableContainer** nodes share the same group, only one of them is allowed to be unfolded.

----

[bool](class_bool.md) **folded** = `false` [🔗](class_foldablecontainer.md)

- |void| **set_folded**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_folded**()

If `true`, the container will become folded and will hide all its children.

----

[String](class_string.md) **language** = `""` [🔗](class_foldablecontainer.md)

- |void| **set_language**(value\: [String](class_string.md))
- [String](class_string.md) **get_language**()

Language code used for text shaping algorithms. If left empty, the current locale is used instead.

----

[String](class_string.md) **title** = `""` [🔗](class_foldablecontainer.md)

- |void| **set_title**(value\: [String](class_string.md))
- [String](class_string.md) **get_title**()

The container's title text.

----

[HorizontalAlignment](class_@globalscope.md) **title_alignment** = `0` [🔗](class_foldablecontainer.md)

- |void| **set_title_alignment**(value\: [HorizontalAlignment](class_@globalscope.md))
- [HorizontalAlignment](class_@globalscope.md) **get_title_alignment**()

Title's horizontal text alignment.

----

[TitlePosition](class_foldablecontainer.md) **title_position** = `0` [🔗](class_foldablecontainer.md)

- |void| **set_title_position**(value\: [TitlePosition](class_foldablecontainer.md))
- [TitlePosition](class_foldablecontainer.md) **get_title_position**()

Title's position.

----

[TextDirection](class_control.md) **title_text_direction** = `0` [🔗](class_foldablecontainer.md)

- |void| **set_title_text_direction**(value\: [TextDirection](class_control.md))
- [TextDirection](class_control.md) **get_title_text_direction**()

Title text writing direction.

----

[OverrunBehavior](class_textserver.md) **title_text_overrun_behavior** = `0` [🔗](class_foldablecontainer.md)

- |void| **set_title_text_overrun_behavior**(value\: [OverrunBehavior](class_textserver.md))
- [OverrunBehavior](class_textserver.md) **get_title_text_overrun_behavior**()

Defines the behavior of the title when the text is longer than the available space.

----

## Method Descriptions

|void| **add_title_bar_control**(control\: [Control](class_control.md)) [🔗](class_foldablecontainer.md)

Adds a [Control](class_control.md) that will be placed next to the container's title, obscuring the clickable area. Prime usage is adding [Button](class_button.md) nodes, but it can be any [Control](class_control.md).

The control will be added as a child of this container and removed from previous parent if necessary. The controls will be placed aligned to the right, with the first added control being the leftmost one.

----

|void| **expand**() [🔗](class_foldablecontainer.md)

Expands the container and emits [folding_changed](class_foldablecontainer.md).

----

|void| **fold**() [🔗](class_foldablecontainer.md)

Folds the container and emits [folding_changed](class_foldablecontainer.md).

----

[Control](class_control.md) **get_title_bar_control**(index\: [int](class_int.md)) |const| [🔗](class_foldablecontainer.md)

Returns the title bar [Control](class_control.md) at the given `index`, or `null` if the index is out of bounds.

Use [get_title_bar_control_count()](class_foldablecontainer.md) to get the total number of title bar controls.

----

[int](class_int.md) **get_title_bar_control_count**() |const| [🔗](class_foldablecontainer.md)

Returns the number of controls added to the title bar via [add_title_bar_control()](class_foldablecontainer.md).

----

|void| **remove_title_bar_control**(control\: [Control](class_control.md)) [🔗](class_foldablecontainer.md)

Removes a [Control](class_control.md) added with [add_title_bar_control()](class_foldablecontainer.md). The node is not freed automatically, you need to use [Node.queue_free()](class_node.md).

----

## Theme Property Descriptions

[Color](class_color.md) **collapsed_font_color** = `Color(1, 1, 1, 1)` [🔗](class_foldablecontainer.md)

The title's font color when collapsed.

----

[Color](class_color.md) **font_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_foldablecontainer.md)

The title's font color when expanded.

----

[Color](class_color.md) **font_outline_color** = `Color(1, 1, 1, 1)` [🔗](class_foldablecontainer.md)

The title's font outline color.

----

[Color](class_color.md) **hover_font_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_foldablecontainer.md)

The title's font hover color.

----

[int](class_int.md) **h_separation** = `2` [🔗](class_foldablecontainer.md)

The horizontal separation between the title's icon and text, and between title bar controls.

----

[int](class_int.md) **icon_max_width** = `0` [🔗](class_foldablecontainer.md)

The maximum allowed width of the **FoldableContainer**'s icon. The height is adjusted according to the icon's ratio.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_foldablecontainer.md)

The title's font outline size.

----

[Font](class_font.md) **font** [🔗](class_foldablecontainer.md)

The title's font.

----

[int](class_int.md) **font_size** [🔗](class_foldablecontainer.md)

The title's font size.

----

[Texture2D](class_texture2d.md) **expanded_arrow** [🔗](class_foldablecontainer.md)

The title's icon used when expanded.

----

[Texture2D](class_texture2d.md) **expanded_arrow_mirrored** [🔗](class_foldablecontainer.md)

The title's icon used when expanded (for bottom title).

----

[Texture2D](class_texture2d.md) **folded_arrow** [🔗](class_foldablecontainer.md)

The title's icon used when folded (for left-to-right layouts).

----

[Texture2D](class_texture2d.md) **folded_arrow_mirrored** [🔗](class_foldablecontainer.md)

The title's icon used when collapsed (for right-to-left layouts).

----

[AudioStream](class_audiostream.md) **expanded_sound** [🔗](class_foldablecontainer.md)

Played when the container is expanded with any input method.

----

[AudioStream](class_audiostream.md) **focus_sound** [🔗](class_foldablecontainer.md)

Played when this **FoldableContainer** receives keyboard or gamepad-induced focus. Mouse or touch-induced focus does not play a focus sound.

----

[AudioStream](class_audiostream.md) **folded_sound** [🔗](class_foldablecontainer.md)

Played when the container is folded with any input method.

**Note:** This does not play if the container is folded as a result of being part of a [FoldableGroup](class_foldablegroup.md) and another container in the same group was expanded.

----

[StyleBox](class_stylebox.md) **focus** [🔗](class_foldablecontainer.md)

Background used when **FoldableContainer** has GUI focus. The [focus](class_foldablecontainer.md) [StyleBox](class_stylebox.md) is displayed *over* the base [StyleBox](class_stylebox.md), so a partially transparent [StyleBox](class_stylebox.md) should be used to ensure the base [StyleBox](class_stylebox.md) remains visible. A [StyleBox](class_stylebox.md) that represents an outline or an underline works well for this purpose. To disable the focus visual effect, assign a [StyleBoxEmpty](class_styleboxempty.md) resource. Note that disabling the focus visual effect will harm keyboard/controller navigation usability, so this is not recommended for accessibility reasons.

----

[StyleBox](class_stylebox.md) **panel** [🔗](class_foldablecontainer.md)

Default background for the **FoldableContainer**.

----

[StyleBox](class_stylebox.md) **title_collapsed_hover_panel** [🔗](class_foldablecontainer.md)

Background used when the mouse cursor enters the title's area when collapsed.

----

[StyleBox](class_stylebox.md) **title_collapsed_panel** [🔗](class_foldablecontainer.md)

Default background for the **FoldableContainer**'s title when collapsed.

----

[StyleBox](class_stylebox.md) **title_hover_panel** [🔗](class_foldablecontainer.md)

Background used when the mouse cursor enters the title's area when expanded.

----

[StyleBox](class_stylebox.md) **title_panel** [🔗](class_foldablecontainer.md)

Default background for the **FoldableContainer**'s title when expanded.
