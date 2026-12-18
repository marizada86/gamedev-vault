---
title: "Window"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_window.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_window.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_window.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f58cdc2861a21e8477cc9ec1298c158534704b60fbdb736ddf07869bdf5485b1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Window

**Inherits:** [Viewport](class_viewport.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [AcceptDialog](class_acceptdialog.md), [Popup](class_popup.md)

Base class for all windows, dialogs, and popups.

## Description

A node that creates a window. The window can either be a native system window or embedded inside another **Window** (see [Viewport.gui_embed_subwindows](class_viewport.md)).

At runtime, **Window**s will not close automatically when requested. You need to handle it manually using the [close_requested](class_window.md) signal (this applies both to pressing the close button and clicking outside of a popup).

## Tutorials

- [HDR output](../tutorials/rendering/hdr_output.md)

- [Multiple Windows demo](https://github.com/godotengine/godot-demo-projects/tree/master/misc/multiple_windows)

## Properties

| [String](class_string.md) | [accessibility_description](class_window.md) | `""` |
| --- | --- | --- |
| [String](class_string.md) | [accessibility_name](class_window.md) | `""` |
| [bool](class_bool.md) | [always_on_top](class_window.md) | `false` |
| [bool](class_bool.md) | [auto_translate](class_window.md) |  |
| [bool](class_bool.md) | [borderless](class_window.md) | `false` |
| [ContentScaleAspect](class_window.md) | [content_scale_aspect](class_window.md) | `0` |
| [float](class_float.md) | [content_scale_factor](class_window.md) | `1.0` |
| [ContentScaleMode](class_window.md) | [content_scale_mode](class_window.md) | `0` |
| [Vector2i](class_vector2i.md) | [content_scale_size](class_window.md) | `Vector2i(0, 0)` |
| [ContentScaleStretch](class_window.md) | [content_scale_stretch](class_window.md) | `0` |
| [int](class_int.md) | [current_screen](class_window.md) |  |
| [bool](class_bool.md) | [exclude_from_capture](class_window.md) | `false` |
| [bool](class_bool.md) | [exclusive](class_window.md) | `false` |
| [bool](class_bool.md) | [extend_to_title](class_window.md) | `false` |
| [bool](class_bool.md) | [force_native](class_window.md) | `false` |
| [bool](class_bool.md) | [fullscreen_shortcut_enabled](class_window.md) | `false` |
| [bool](class_bool.md) | [hdr_output_requested](class_window.md) | `false` |
| [WindowInitialPosition](class_window.md) | [initial_position](class_window.md) | `0` |
| [bool](class_bool.md) | [keep_title_visible](class_window.md) | `false` |
| [Vector2i](class_vector2i.md) | [max_size](class_window.md) | `Vector2i(0, 0)` |
| [bool](class_bool.md) | [maximize_disabled](class_window.md) | `false` |
| [Vector2i](class_vector2i.md) | [min_size](class_window.md) | `Vector2i(0, 0)` |
| [bool](class_bool.md) | [minimize_disabled](class_window.md) | `false` |
| [Mode](class_window.md) | [mode](class_window.md) | `0` |
| [bool](class_bool.md) | [mouse_passthrough](class_window.md) | `false` |
| [PackedVector2Array](class_packedvector2array.md) | [mouse_passthrough_polygon](class_window.md) | `PackedVector2Array()` |
| [Rect2i](class_rect2i.md) | [nonclient_area](class_window.md) | `Rect2i(0, 0, 0, 0)` |
| [bool](class_bool.md) | [popup_window](class_window.md) | `false` |
| [bool](class_bool.md) | [popup_wm_hint](class_window.md) | `false` |
| [Vector2i](class_vector2i.md) | [position](class_window.md) | `Vector2i(0, 0)` |
| [bool](class_bool.md) | [sharp_corners](class_window.md) | `false` |
| [Vector2i](class_vector2i.md) | [size](class_window.md) | `Vector2i(100, 100)` |
| [Theme](class_theme.md) | [theme](class_window.md) |  |
| [StringName](class_stringname.md) | [theme_type_variation](class_window.md) | `&""` |
| [String](class_string.md) | [title](class_window.md) | `""` |
| [bool](class_bool.md) | [transient](class_window.md) | `false` |
| [bool](class_bool.md) | [transient_to_focused](class_window.md) | `false` |
| [bool](class_bool.md) | [transparent](class_window.md) | `false` |
| [bool](class_bool.md) | [unfocusable](class_window.md) | `false` |
| [bool](class_bool.md) | [unresizable](class_window.md) | `false` |
| [bool](class_bool.md) | [visible](class_window.md) | `true` |
| [bool](class_bool.md) | [wrap_controls](class_window.md) | `false` |

## Methods

| [Vector2](class_vector2.md) | [_get_contents_minimum_size](class_window.md)() \|virtual\| \|const\| |
| --- | --- |
| \|void\| | [add_theme_color_override](class_window.md)(name\: [StringName](class_stringname.md), color\: [Color](class_color.md)) |
| \|void\| | [add_theme_constant_override](class_window.md)(name\: [StringName](class_stringname.md), constant\: [int](class_int.md)) |
| \|void\| | [add_theme_font_override](class_window.md)(name\: [StringName](class_stringname.md), font\: [Font](class_font.md)) |
| \|void\| | [add_theme_font_size_override](class_window.md)(name\: [StringName](class_stringname.md), font_size\: [int](class_int.md)) |
| \|void\| | [add_theme_icon_override](class_window.md)(name\: [StringName](class_stringname.md), texture\: [Texture2D](class_texture2d.md)) |
| \|void\| | [add_theme_sound_override](class_window.md)(name\: [StringName](class_stringname.md), sound\: [AudioStream](class_audiostream.md)) |
| \|void\| | [add_theme_stylebox_override](class_window.md)(name\: [StringName](class_stringname.md), stylebox\: [StyleBox](class_stylebox.md)) |
| \|void\| | [begin_bulk_theme_override](class_window.md)() |
| [bool](class_bool.md) | [can_draw](class_window.md)() \|const\| |
| \|void\| | [child_controls_changed](class_window.md)() |
| \|void\| | [end_bulk_theme_override](class_window.md)() |
| [Vector2](class_vector2.md) | [get_contents_minimum_size](class_window.md)() \|const\| |
| [bool](class_bool.md) | [get_flag](class_window.md)(flag\: [Flags](class_window.md)) \|const\| |
| [Window](class_window.md) | [get_focused_window](class_window.md)() \|static\| |
| [LayoutDirection](class_window.md) | [get_layout_direction](class_window.md)() \|const\| |
| [float](class_float.md) | [get_output_max_linear_value](class_window.md)() \|const\| |
| [Vector2i](class_vector2i.md) | [get_position_with_decorations](class_window.md)() \|const\| |
| [Vector2i](class_vector2i.md) | [get_size_with_decorations](class_window.md)() \|const\| |
| [Color](class_color.md) | [get_theme_color](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [int](class_int.md) | [get_theme_constant](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [float](class_float.md) | [get_theme_default_base_scale](class_window.md)() \|const\| |
| [Font](class_font.md) | [get_theme_default_font](class_window.md)() \|const\| |
| [int](class_int.md) | [get_theme_default_font_size](class_window.md)() \|const\| |
| [Font](class_font.md) | [get_theme_font](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [int](class_int.md) | [get_theme_font_size](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [Texture2D](class_texture2d.md) | [get_theme_icon](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [AudioStream](class_audiostream.md) | [get_theme_sound](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [StyleBox](class_stylebox.md) | [get_theme_stylebox](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [int](class_int.md) | [get_window_id](class_window.md)() \|const\| |
| \|void\| | [grab_focus](class_window.md)() |
| [bool](class_bool.md) | [has_focus](class_window.md)() \|const\| |
| [bool](class_bool.md) | [has_theme_color](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_color_override](class_window.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_constant](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_constant_override](class_window.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_font](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_font_override](class_window.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_font_size](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_font_size_override](class_window.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_icon](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_icon_override](class_window.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_sound](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_sound_override](class_window.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_stylebox](class_window.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") \|const\| |
| [bool](class_bool.md) | [has_theme_stylebox_override](class_window.md)(name\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [hide](class_window.md)() |
| [bool](class_bool.md) | [is_embedded](class_window.md)() \|const\| |
| [bool](class_bool.md) | [is_layout_rtl](class_window.md)() \|const\| |
| [bool](class_bool.md) | [is_maximize_allowed](class_window.md)() \|const\| |
| [bool](class_bool.md) | [is_using_font_oversampling](class_window.md)() \|const\| |
| \|void\| | [move_to_center](class_window.md)() |
| \|void\| | [move_to_foreground](class_window.md)() |
| \|void\| | [popup](class_window.md)(rect\: [Rect2i](class_rect2i.md) = Rect2i(0, 0, 0, 0)) |
| \|void\| | [popup_centered](class_window.md)(minsize\: [Vector2i](class_vector2i.md) = Vector2i(0, 0)) |
| \|void\| | [popup_centered_clamped](class_window.md)(minsize\: [Vector2i](class_vector2i.md) = Vector2i(0, 0), fallback_ratio\: [float](class_float.md) = 0.75) |
| \|void\| | [popup_centered_ratio](class_window.md)(ratio\: [float](class_float.md) = 0.8) |
| \|void\| | [popup_exclusive](class_window.md)(from_node\: [Node](class_node.md), rect\: [Rect2i](class_rect2i.md) = Rect2i(0, 0, 0, 0)) |
| \|void\| | [popup_exclusive_centered](class_window.md)(from_node\: [Node](class_node.md), minsize\: [Vector2i](class_vector2i.md) = Vector2i(0, 0)) |
| \|void\| | [popup_exclusive_centered_clamped](class_window.md)(from_node\: [Node](class_node.md), minsize\: [Vector2i](class_vector2i.md) = Vector2i(0, 0), fallback_ratio\: [float](class_float.md) = 0.75) |
| \|void\| | [popup_exclusive_centered_ratio](class_window.md)(from_node\: [Node](class_node.md), ratio\: [float](class_float.md) = 0.8) |
| \|void\| | [popup_exclusive_on_parent](class_window.md)(from_node\: [Node](class_node.md), parent_rect\: [Rect2i](class_rect2i.md)) |
| \|void\| | [popup_on_parent](class_window.md)(parent_rect\: [Rect2i](class_rect2i.md)) |
| \|void\| | [remove_theme_color_override](class_window.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_theme_constant_override](class_window.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_theme_font_override](class_window.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_theme_font_size_override](class_window.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_theme_icon_override](class_window.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_theme_sound_override](class_window.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_theme_stylebox_override](class_window.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [request_attention](class_window.md)() |
| \|void\| | [reset_size](class_window.md)() |
| \|void\| | [set_flag](class_window.md)(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_ime_active](class_window.md)(active\: [bool](class_bool.md)) |
| \|void\| | [set_ime_position](class_window.md)(position\: [Vector2i](class_vector2i.md)) |
| \|void\| | [set_ime_rect](class_window.md)(rect\: [Rect2i](class_rect2i.md)) |
| \|void\| | [set_layout_direction](class_window.md)(direction\: [LayoutDirection](class_window.md)) |
| \|void\| | [set_taskbar_progress_state](class_window.md)(state\: [ProgressState](class_displayserver.md)) |
| \|void\| | [set_taskbar_progress_value](class_window.md)(value\: [float](class_float.md)) |
| \|void\| | [set_unparent_when_invisible](class_window.md)(unparent\: [bool](class_bool.md)) |
| \|void\| | [set_use_font_oversampling](class_window.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [show](class_window.md)() |
| \|void\| | [start_drag](class_window.md)() |
| \|void\| | [start_resize](class_window.md)(edge\: [WindowResizeEdge](class_displayserver.md)) |

## Theme Properties

| [Color](class_color.md) | [title_color](class_window.md) | `Color(0.875, 0.875, 0.875, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [title_outline_modulate](class_window.md) | `Color(0, 0, 0, 1)` |
| [int](class_int.md) | [close_h_offset](class_window.md) | `18` |
| [int](class_int.md) | [close_v_offset](class_window.md) | `24` |
| [int](class_int.md) | [resize_margin](class_window.md) | `4` |
| [int](class_int.md) | [title_height](class_window.md) | `36` |
| [int](class_int.md) | [title_outline_size](class_window.md) | `0` |
| [Font](class_font.md) | [title_font](class_window.md) |  |
| [int](class_int.md) | [title_font_size](class_window.md) |  |
| [Texture2D](class_texture2d.md) | [close](class_window.md) |  |
| [Texture2D](class_texture2d.md) | [close_pressed](class_window.md) |  |
| [StyleBox](class_stylebox.md) | [embedded_border](class_window.md) |  |
| [StyleBox](class_stylebox.md) | [embedded_unfocused_border](class_window.md) |  |

----

## Signals

**about_to_popup**() [🔗](class_window.md)

Emitted right after [popup()](class_window.md) call, before the **Window** appears or does anything.

----

**close_requested**() [🔗](class_window.md)

Emitted when the **Window**'s close button is pressed or when [popup_window](class_window.md) is enabled and user clicks outside the window.

This signal can be used to handle window closing, e.g. by connecting it to [hide()](class_window.md).

----

**dpi_changed**() [🔗](class_window.md)

Emitted when the **Window**'s DPI changes as a result of OS-level changes (e.g. moving the window from a Retina display to a lower resolution one).

**Note:** Only implemented on macOS and Linux (Wayland).

----

**files_dropped**(files\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_window.md)

Emitted when files are dragged from the OS file manager and dropped in the game window. The argument is a list of file paths.

```
func _ready():
    get_window().files_dropped.connect(on_files_dropped)

func on_files_dropped(files):
    print(files)
```

**Note:** This signal only works with native windows, i.e. the main window and **Window**-derived nodes when [Viewport.gui_embed_subwindows](class_viewport.md) is disabled in the main viewport.

**Note:** On the web platform, the files are dropped to a temporary folder and will be removed automatically after the signal is emitted. Process them immediately, or move them to a separate possibly persistent location (e.g. `user://`) to preserve them.

----

**focus_entered**() [🔗](class_window.md)

Emitted when the **Window** gains focus.

----

**focus_exited**() [🔗](class_window.md)

Emitted when the **Window** loses its focus.

----

**go_back_requested**() [🔗](class_window.md)

Emitted when a go back request is sent (e.g. pressing the "Back" button on Android), right after [Node.NOTIFICATION_WM_GO_BACK_REQUEST](class_node.md).

----

**mouse_entered**() [🔗](class_window.md)

Emitted when the mouse cursor enters the **Window**'s visible area, that is not occluded behind other [Control](class_control.md)s or windows, provided its [Viewport.gui_disable_input](class_viewport.md) is `false` and regardless if it's currently focused or not.

----

**mouse_exited**() [🔗](class_window.md)

Emitted when the mouse cursor leaves the **Window**'s visible area, that is not occluded behind other [Control](class_control.md)s or windows, provided its [Viewport.gui_disable_input](class_viewport.md) is `false` and regardless if it's currently focused or not.

----

**nonclient_window_input**(event\: [InputEvent](class_inputevent.md)) [🔗](class_window.md)

Emitted when the mouse event is received by the custom decoration area defined by [nonclient_area](class_window.md), and normal input to the window is blocked (such as when it has an exclusive child opened). `event`'s position is in the embedder's coordinate system.

----

**output_max_linear_value_changed**(output_max_linear_value\: [float](class_float.md)) [🔗](class_window.md)

Emitted when the output max linear value returned by [get_output_max_linear_value()](class_window.md) has changed. This occurs when HDR output is enabled or disabled and when any HDR output luminance values of the window have changed, such as when the player adjusts their screen brightness setting or moves the window to a different screen. `output_max_linear_value` is the new value.

----

**theme_changed**() [🔗](class_window.md)

Emitted when the [NOTIFICATION_THEME_CHANGED](class_window.md) notification is sent.

----

**title_changed**() [🔗](class_window.md)

Emitted when window title bar text is changed.

----

**titlebar_changed**() [🔗](class_window.md)

Emitted when window title bar decorations are changed, e.g. macOS window enter/exit full screen mode, or extend-to-title flag is changed.

----

**visibility_changed**() [🔗](class_window.md)

Emitted when **Window** is made visible or disappears.

----

**window_input**(event\: [InputEvent](class_inputevent.md)) [🔗](class_window.md)

Emitted when the **Window** is currently focused and receives any input, passing the received event as an argument. The event's position, if present, is in the embedder's coordinate system.

----

## Enumerations

enum **Mode**: [🔗](class_window.md)

[Mode](class_window.md) **MODE_WINDOWED** = `0`

Windowed mode, i.e. **Window** doesn't occupy the whole screen (unless set to the size of the screen).

[Mode](class_window.md) **MODE_MINIMIZED** = `1`

Minimized window mode, i.e. **Window** is not visible and available on window manager's window list. Normally happens when the minimize button is pressed.

[Mode](class_window.md) **MODE_MAXIMIZED** = `2`

Maximized window mode, i.e. **Window** will occupy whole screen area except task bar and still display its borders. Normally happens when the maximize button is pressed.

[Mode](class_window.md) **MODE_FULLSCREEN** = `3`

Full screen mode with full multi-window support.

Full screen window covers the entire display area of a screen and has no decorations. The display's video mode is not changed.

**On Android:** This enables immersive mode.

**On macOS:** A new desktop is used to display the running project.

**Note:** Regardless of the platform, enabling full screen will change the window size to match the monitor's size. Therefore, make sure your project supports [multiple resolutions](../tutorials/rendering/multiple_resolutions.md) when enabling full screen mode.

[Mode](class_window.md) **MODE_EXCLUSIVE_FULLSCREEN** = `4`

A single window full screen mode. This mode has less overhead, but only one window can be open on a given screen at a time (opening a child window or application switching will trigger a full screen transition).

Full screen window covers the entire display area of a screen and has no border or decorations. The display's video mode is not changed.

**Note:** This mode might not work with screen recording software.

**On Android:** This enables immersive mode.

**On Windows:** Depending on video driver, full screen transition might cause screens to go black for a moment.

**On macOS:** A new desktop is used to display the running project. Exclusive full screen mode prevents Dock and Menu from showing up when the mouse pointer is hovering the edge of the screen.

**On Linux (X11):** Exclusive full screen mode bypasses compositor.

**On Linux (Wayland):** Equivalent to [MODE_FULLSCREEN](class_window.md).

**Note:** Regardless of the platform, enabling full screen will change the window size to match the monitor's size. Therefore, make sure your project supports [multiple resolutions](../tutorials/rendering/multiple_resolutions.md) when enabling full screen mode.

----

enum **Flags**: [🔗](class_window.md)

[Flags](class_window.md) **FLAG_RESIZE_DISABLED** = `0`

The window can't be resized by dragging its resize grip. It's still possible to resize the window using [size](class_window.md). This flag is ignored for full screen windows. Set with [unresizable](class_window.md).

**Note:** This flag is implemented on Linux (X11), macOS, Windows, and embedded windows.

[Flags](class_window.md) **FLAG_BORDERLESS** = `1`

The window do not have native title bar and other decorations. This flag is ignored for full-screen windows. Set with [borderless](class_window.md).

**Note:** This flag is implemented on Linux (X11/Wayland), macOS, Windows, and embedded windows.

[Flags](class_window.md) **FLAG_ALWAYS_ON_TOP** = `2`

The window is floating on top of all other windows. This flag is ignored for full-screen windows. Set with [always_on_top](class_window.md).

**Note:** This flag is implemented on Linux (X11), macOS, Windows, and embedded windows.

[Flags](class_window.md) **FLAG_TRANSPARENT** = `3`

The window background can be transparent. Set with [transparent](class_window.md).

**Note:** This flag has no effect if either [ProjectSettings.display/window/per_pixel_transparency/allowed](class_projectsettings.md), or the window's [Viewport.transparent_bg](class_viewport.md) is set to `false`.

**Note:** Transparency support is implemented on Linux (X11/Wayland), macOS, Windows, and embedded windows.

[Flags](class_window.md) **FLAG_NO_FOCUS** = `4`

The window can't be focused. No-focus window will ignore all input, except mouse clicks. Set with [unfocusable](class_window.md).

**Note:** This flag is implemented on Linux (X11), macOS, Windows, and embedded windows.

[Flags](class_window.md) **FLAG_POPUP** = `5`

Window is part of menu or [OptionButton](class_optionbutton.md) dropdown. This flag can't be changed when the window is visible. An active popup window will exclusively receive all input, without stealing focus from its parent. Popup windows are automatically closed when uses click outside it, or when an application is switched. Popup window must have transient parent set (see [transient](class_window.md)).

**Note:** This flag is implemented on Linux (X11/Wayland), macOS, Windows, and embedded [Popup](class_popup.md) windows.

[Flags](class_window.md) **FLAG_EXTEND_TO_TITLE** = `6`

Window content is expanded to the full size of the window. Unlike borderless window, the frame is left intact and can be used to resize the window, title bar is transparent, but have minimize/maximize/close buttons. Set with [extend_to_title](class_window.md).

**Note:** This flag has no effect in embedded windows.

**Note:** This flag is implemented only on macOS.

[Flags](class_window.md) **FLAG_MOUSE_PASSTHROUGH** = `7`

All mouse events are passed to the underlying window of the same application.

**Note:** This flag has no effect in embedded windows.

**Note:** This flag is implemented on Linux (X11/Wayland), macOS, Windows.

[Flags](class_window.md) **FLAG_SHARP_CORNERS** = `8`

Window style is overridden, forcing sharp corners.

**Note:** This flag has no effect in embedded windows.

**Note:** This flag is implemented only on Windows (11).

[Flags](class_window.md) **FLAG_EXCLUDE_FROM_CAPTURE** = `9`

Windows is excluded from screenshots taken by [DisplayServer.screen_get_image()](class_displayserver.md), [DisplayServer.screen_get_image_rect()](class_displayserver.md), and [DisplayServer.screen_get_pixel()](class_displayserver.md).

**Note:** This flag has no effect in embedded windows.

**Note:** This flag is implemented on macOS and Windows (10, 20H1).

**Note:** Setting this flag will prevent standard screenshot methods from capturing a window image, but does **NOT** guarantee that other apps won't be able to capture an image. It should not be used as a DRM or security measure.

[Flags](class_window.md) **FLAG_POPUP_WM_HINT** = `10`

Signals the window manager that this window is supposed to be an implementation-defined "popup" (usually a floating, borderless, untileable and immovable child window).

**Note:** This flag has no effect in embedded windows.

**Note:** This flag is implemented on Linux (Wayland).

[Flags](class_window.md) **FLAG_MINIMIZE_DISABLED** = `11`

Window minimize button is disabled.

**Note:** This flag has no effect in embedded windows.

**Note:** This flag is implemented on Linux (X11), macOS, and Windows.

[Flags](class_window.md) **FLAG_MAXIMIZE_DISABLED** = `12`

Window maximize button is disabled.

**Note:** This flag has no effect in embedded windows.

**Note:** This flag is implemented on Linux (X11), macOS, and Windows.

[Flags](class_window.md) **FLAG_MAX** = `13`

Max value of the [Flags](class_window.md).

----

enum **ContentScaleMode**: [🔗](class_window.md)

[ContentScaleMode](class_window.md) **CONTENT_SCALE_MODE_DISABLED** = `0`

The content will not be scaled to match the **Window**'s size ([content_scale_size](class_window.md) is ignored).

[ContentScaleMode](class_window.md) **CONTENT_SCALE_MODE_CANVAS_ITEMS** = `1`

The content will be rendered at the target size. This is more performance-expensive than [CONTENT_SCALE_MODE_VIEWPORT](class_window.md), but provides better results.

[ContentScaleMode](class_window.md) **CONTENT_SCALE_MODE_VIEWPORT** = `2`

The content will be rendered at the base size and then scaled to the target size. More performant than [CONTENT_SCALE_MODE_CANVAS_ITEMS](class_window.md), but results in pixelated image.

----

enum **ContentScaleAspect**: [🔗](class_window.md)

[ContentScaleAspect](class_window.md) **CONTENT_SCALE_ASPECT_IGNORE** = `0`

The aspect will be ignored. Scaling will simply stretch the content to fit the target size.

[ContentScaleAspect](class_window.md) **CONTENT_SCALE_ASPECT_KEEP** = `1`

The content's aspect will be preserved. If the target size has different aspect from the base one, the image will be centered and black bars will appear on left and right sides.

[ContentScaleAspect](class_window.md) **CONTENT_SCALE_ASPECT_KEEP_WIDTH** = `2`

The content can be expanded vertically. Scaling horizontally will result in keeping the width ratio and then black bars on left and right sides.

[ContentScaleAspect](class_window.md) **CONTENT_SCALE_ASPECT_KEEP_HEIGHT** = `3`

The content can be expanded horizontally. Scaling vertically will result in keeping the height ratio and then black bars on top and bottom sides.

[ContentScaleAspect](class_window.md) **CONTENT_SCALE_ASPECT_EXPAND** = `4`

The content's aspect will be preserved. If the target size has different aspect from the base one, the content will stay in the top-left corner and add an extra visible area in the stretched space.

----

enum **ContentScaleStretch**: [🔗](class_window.md)

[ContentScaleStretch](class_window.md) **CONTENT_SCALE_STRETCH_FRACTIONAL** = `0`

The content will be stretched according to a fractional factor. This fills all the space available in the window, but allows "pixel wobble" to occur due to uneven pixel scaling.

[ContentScaleStretch](class_window.md) **CONTENT_SCALE_STRETCH_INTEGER** = `1`

The content will be stretched only according to an integer factor, preserving sharp pixels. This may leave a black background visible on the window's edges depending on the window size.

----

enum **LayoutDirection**: [🔗](class_window.md)

[LayoutDirection](class_window.md) **LAYOUT_DIRECTION_INHERITED** = `0`

Automatic layout direction, determined from the parent window layout direction.

[LayoutDirection](class_window.md) **LAYOUT_DIRECTION_APPLICATION_LOCALE** = `1`

Automatic layout direction, determined from the current locale.

[LayoutDirection](class_window.md) **LAYOUT_DIRECTION_LTR** = `2`

Left-to-right layout direction.

[LayoutDirection](class_window.md) **LAYOUT_DIRECTION_RTL** = `3`

Right-to-left layout direction.

[LayoutDirection](class_window.md) **LAYOUT_DIRECTION_SYSTEM_LOCALE** = `4`

Automatic layout direction, determined from the system locale.

[LayoutDirection](class_window.md) **LAYOUT_DIRECTION_MAX** = `5`

Represents the size of the [LayoutDirection](class_window.md) enum.

[LayoutDirection](class_window.md) **LAYOUT_DIRECTION_LOCALE** = `1`

**Deprecated:** Use [LAYOUT_DIRECTION_APPLICATION_LOCALE](class_window.md) instead.

----

enum **WindowInitialPosition**: [🔗](class_window.md)

[WindowInitialPosition](class_window.md) **WINDOW_INITIAL_POSITION_ABSOLUTE** = `0`

Initial window position is determined by [position](class_window.md).

[WindowInitialPosition](class_window.md) **WINDOW_INITIAL_POSITION_CENTER_PRIMARY_SCREEN** = `1`

Initial window position is the center of the primary screen.

[WindowInitialPosition](class_window.md) **WINDOW_INITIAL_POSITION_CENTER_MAIN_WINDOW_SCREEN** = `2`

Initial window position is the center of the main window screen.

[WindowInitialPosition](class_window.md) **WINDOW_INITIAL_POSITION_CENTER_OTHER_SCREEN** = `3`

Initial window position is the center of [current_screen](class_window.md) screen.

[WindowInitialPosition](class_window.md) **WINDOW_INITIAL_POSITION_CENTER_SCREEN_WITH_MOUSE_FOCUS** = `4`

Initial window position is the center of the screen containing the mouse pointer.

[WindowInitialPosition](class_window.md) **WINDOW_INITIAL_POSITION_CENTER_SCREEN_WITH_KEYBOARD_FOCUS** = `5`

Initial window position is the center of the screen containing the window with the keyboard focus.

----

## Constants

**NOTIFICATION_VISIBILITY_CHANGED** = `30` [🔗](class_window.md)

Emitted when **Window**'s visibility changes, right before [visibility_changed](class_window.md).

**NOTIFICATION_THEME_CHANGED** = `32` [🔗](class_window.md)

Sent when the node needs to refresh its theme items. This happens in one of the following cases:

- The [theme](class_window.md) property is changed on this node or any of its ancestors.

- The [theme_type_variation](class_window.md) property is changed on this node.

- The node enters the scene tree.

**Note:** As an optimization, this notification won't be sent from changes that occur while this node is outside of the scene tree. Instead, all of the theme item updates can be applied at once when the node enters the scene tree.

----

## Property Descriptions

[String](class_string.md) **accessibility_description** = `""` [🔗](class_window.md)

- |void| **set_accessibility_description**(value\: [String](class_string.md))
- [String](class_string.md) **get_accessibility_description**()

The human-readable node description that is reported to assistive apps.

----

[String](class_string.md) **accessibility_name** = `""` [🔗](class_window.md)

- |void| **set_accessibility_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_accessibility_name**()

The human-readable node name that is reported to assistive apps.

----

[bool](class_bool.md) **always_on_top** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, the window will be on top of all other windows. Does not work if [transient](class_window.md) is enabled.

----

[bool](class_bool.md) **auto_translate** [🔗](class_window.md)

- |void| **set_auto_translate**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_auto_translating**()

**Deprecated:** Use [Node.auto_translate_mode](class_node.md) and [Node.can_auto_translate()](class_node.md) instead.

Toggles if any text should automatically change to its translated version depending on the current locale.

----

[bool](class_bool.md) **borderless** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, the window will have no borders.

----

[ContentScaleAspect](class_window.md) **content_scale_aspect** = `0` [🔗](class_window.md)

- |void| **set_content_scale_aspect**(value\: [ContentScaleAspect](class_window.md))
- [ContentScaleAspect](class_window.md) **get_content_scale_aspect**()

Specifies how the content's aspect behaves when the **Window** is resized. The base aspect is determined by [content_scale_size](class_window.md).

----

[float](class_float.md) **content_scale_factor** = `1.0` [🔗](class_window.md)

- |void| **set_content_scale_factor**(value\: [float](class_float.md))
- [float](class_float.md) **get_content_scale_factor**()

Specifies the base scale of **Window**'s content when its [size](class_window.md) is equal to [content_scale_size](class_window.md). See also [Viewport.get_stretch_transform()](class_viewport.md).

----

[ContentScaleMode](class_window.md) **content_scale_mode** = `0` [🔗](class_window.md)

- |void| **set_content_scale_mode**(value\: [ContentScaleMode](class_window.md))
- [ContentScaleMode](class_window.md) **get_content_scale_mode**()

Specifies how the content is scaled when the **Window** is resized.

----

[Vector2i](class_vector2i.md) **content_scale_size** = `Vector2i(0, 0)` [🔗](class_window.md)

- |void| **set_content_scale_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_content_scale_size**()

The content's base size in "virtual" pixels. Not to be confused with [size](class_window.md), which sets the actual window's physical size in pixels. If set to a value greater than `0` and [content_scale_mode](class_window.md) is set to a value other than [CONTENT_SCALE_MODE_DISABLED](class_window.md), the **Window**'s content will be scaled when the window is resized to a different size. Higher values will make the content appear *smaller*, as it will be able to fit more of the project in view. On the root **Window**, this is set to match [ProjectSettings.display/window/size/viewport_width](class_projectsettings.md) and [ProjectSettings.display/window/size/viewport_height](class_projectsettings.md) by default.

For example, when using [CONTENT_SCALE_MODE_CANVAS_ITEMS](class_window.md) and [content_scale_size](class_window.md) set to `Vector2i(1280, 720)`, using a window size of `2560×1440` will make 2D elements appear at double their original size, as the content is scaled by a factor of `2.0` (`2560.0 / 1280.0 = 2.0`, `1440.0 / 720.0 = 2.0`).

See [the Base size section of the Multiple resolutions documentation](../tutorials/rendering/multiple_resolutions.html#base-size) for details.

----

[ContentScaleStretch](class_window.md) **content_scale_stretch** = `0` [🔗](class_window.md)

- |void| **set_content_scale_stretch**(value\: [ContentScaleStretch](class_window.md))
- [ContentScaleStretch](class_window.md) **get_content_scale_stretch**()

The policy to use to determine the final scale factor for 2D elements. This affects how [content_scale_factor](class_window.md) is applied, in addition to the automatic scale factor determined by [content_scale_size](class_window.md).

----

[int](class_int.md) **current_screen** [🔗](class_window.md)

- |void| **set_current_screen**(value\: [int](class_int.md))
- [int](class_int.md) **get_current_screen**()

The screen the window is currently on.

----

[bool](class_bool.md) **exclude_from_capture** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, the **Window** is excluded from screenshots taken by [DisplayServer.screen_get_image()](class_displayserver.md), [DisplayServer.screen_get_image_rect()](class_displayserver.md), and [DisplayServer.screen_get_pixel()](class_displayserver.md).

**Note:** This property is implemented on macOS and Windows.

**Note:** Enabling this setting will prevent standard screenshot methods from capturing a window image, but does **NOT** guarantee that other apps won't be able to capture an image. It should not be used as a DRM or security measure.

----

[bool](class_bool.md) **exclusive** = `false` [🔗](class_window.md)

- |void| **set_exclusive**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_exclusive**()

If `true`, the **Window** will be in exclusive mode. Exclusive windows are always on top of their parent and will block all input going to the parent **Window**.

Needs [transient](class_window.md) enabled to work.

----

[bool](class_bool.md) **extend_to_title** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, the **Window** contents is expanded to the full size of the window, window title bar is transparent.

**Note:** This property is implemented only on macOS.

**Note:** This property only works with native windows.

----

[bool](class_bool.md) **force_native** = `false` [🔗](class_window.md)

- |void| **set_force_native**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_force_native**()

If `true`, native window will be used regardless of parent viewport and project settings.

----

[bool](class_bool.md) **fullscreen_shortcut_enabled** = `false` [🔗](class_window.md)

- |void| **set_fullscreen_shortcut_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_fullscreen_shortcut_enabled**()

If `true`, allows the user to toggle fullscreen mode by pressing the shortcut defined in [ProjectSettings.input/ui_toggle_fullscreen](class_projectsettings.md) (`Alt + Enter` by default). This is enabled on the main window according to the [ProjectSettings.display/window/size/enable_toggle_fullscreen_shortcut](class_projectsettings.md) project setting.

----

[bool](class_bool.md) **hdr_output_requested** = `false` [🔗](class_window.md)

- |void| **set_hdr_output_requested**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_hdr_output_requested**()

If `true`, requests HDR output for the **Window**, falling back to SDR if not supported, and automatically switching between HDR and SDR as the window moves between screens, screen capabilities change, or system settings are modified. This will internally force [Viewport.use_hdr_2d](class_viewport.md) to be enabled on the main [Viewport](class_viewport.md). All other [SubViewport](class_subviewport.md) of this **Window** must have their [Viewport.use_hdr_2d](class_viewport.md) property enabled to produce HDR output.

----

[WindowInitialPosition](class_window.md) **initial_position** = `0` [🔗](class_window.md)

- |void| **set_initial_position**(value\: [WindowInitialPosition](class_window.md))
- [WindowInitialPosition](class_window.md) **get_initial_position**()

Specifies the initial type of position for the **Window**.

----

[bool](class_bool.md) **keep_title_visible** = `false` [🔗](class_window.md)

- |void| **set_keep_title_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_keep_title_visible**()

If `true`, the **Window** width is expanded to keep the title bar text fully visible.

----

[Vector2i](class_vector2i.md) **max_size** = `Vector2i(0, 0)` [🔗](class_window.md)

- |void| **set_max_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_max_size**()

If non-zero, the **Window** can't be resized to be bigger than this size.

**Note:** This property will be ignored if the value is lower than [min_size](class_window.md).

----

[bool](class_bool.md) **maximize_disabled** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, the **Window**'s maximize button is disabled.

**Note:** If both minimize and maximize buttons are disabled, buttons are fully hidden, and only close button is visible.

**Note:** This property is implemented on Linux (X11), macOS, and Windows.

----

[Vector2i](class_vector2i.md) **min_size** = `Vector2i(0, 0)` [🔗](class_window.md)

- |void| **set_min_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_min_size**()

If non-zero, the **Window** can't be resized to be smaller than this size.

**Note:** This property will be ignored in favor of [get_contents_minimum_size()](class_window.md) if [wrap_controls](class_window.md) is enabled and if its size is bigger.

----

[bool](class_bool.md) **minimize_disabled** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, the **Window**'s minimize button is disabled.

**Note:** If both minimize and maximize buttons are disabled, buttons are fully hidden, and only close button is visible.

**Note:** This property is implemented on Linux (X11), macOS, and Windows.

----

[Mode](class_window.md) **mode** = `0` [🔗](class_window.md)

- |void| **set_mode**(value\: [Mode](class_window.md))
- [Mode](class_window.md) **get_mode**()

Set's the window's current mode.

**Note:** Fullscreen mode is not exclusive full screen on Windows and Linux.

**Note:** This method only works with native windows, i.e. the main window and **Window**-derived nodes when [Viewport.gui_embed_subwindows](class_viewport.md) is disabled in the main viewport.

----

[bool](class_bool.md) **mouse_passthrough** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, all mouse events will be passed to the underlying window of the same application. See also [mouse_passthrough_polygon](class_window.md).

**Note:** This property is implemented on Linux (X11), macOS and Windows.

**Note:** This property only works with native windows.

----

[PackedVector2Array](class_packedvector2array.md) **mouse_passthrough_polygon** = `PackedVector2Array()` [🔗](class_window.md)

- |void| **set_mouse_passthrough_polygon**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_mouse_passthrough_polygon**()

Sets a polygonal region of the window which accepts mouse events. Mouse events outside the region will be passed through.

Passing an empty array will disable passthrough support (all mouse events will be intercepted by the window, which is the default behavior).

```gdscript
# Set region, using Path2D node.
$Window.mouse_passthrough_polygon = $Path2D.curve.get_baked_points()

# Set region, using Polygon2D node.
$Window.mouse_passthrough_polygon = $Polygon2D.polygon

# Reset region to default.
$Window.mouse_passthrough_polygon = []
```

```csharp
// Set region, using Path2D node.
GetNode<Window>("Window").MousePassthroughPolygon = GetNode<Path2D>("Path2D").Curve.GetBakedPoints();

// Set region, using Polygon2D node.
GetNode<Window>("Window").MousePassthroughPolygon = GetNode<Polygon2D>("Polygon2D").Polygon;

// Reset region to default.
GetNode<Window>("Window").MousePassthroughPolygon = [];
```

**Note:** This property is ignored if [mouse_passthrough](class_window.md) is set to `true`.

**Note:** On Windows, the portion of a window that lies outside the region is not drawn, while on Linux (X11) and macOS it is.

**Note:** This property is implemented on Linux (X11/Wayland), macOS, and Windows.

----

[Rect2i](class_rect2i.md) **nonclient_area** = `Rect2i(0, 0, 0, 0)` [🔗](class_window.md)

- |void| **set_nonclient_area**(value\: [Rect2i](class_rect2i.md))
- [Rect2i](class_rect2i.md) **get_nonclient_area**()

If set, defines the window's custom decoration area which will receive mouse input, even if normal input to the window is blocked (such as when it has an exclusive child opened). See also [nonclient_window_input](class_window.md).

----

[bool](class_bool.md) **popup_window** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, the **Window** will be considered a popup. Popups are sub-windows that don't show as separate windows in system's window manager's window list and will send close request when anything is clicked outside of them (unless [exclusive](class_window.md) is enabled).

----

[bool](class_bool.md) **popup_wm_hint** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, the **Window** will signal to the window manager that it is supposed to be an implementation-defined "popup" (usually a floating, borderless, untileable and immovable child window).

----

[Vector2i](class_vector2i.md) **position** = `Vector2i(0, 0)` [🔗](class_window.md)

- |void| **set_position**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_position**()

The window's position in pixels.

If [ProjectSettings.display/window/subwindows/embed_subwindows](class_projectsettings.md) is `false`, the position is in absolute screen coordinates. This typically applies to editor plugins. If the setting is `true`, the window's position is in the coordinates of its parent [Viewport](class_viewport.md).

**Note:** This property only works if [initial_position](class_window.md) is set to [WINDOW_INITIAL_POSITION_ABSOLUTE](class_window.md).

----

[bool](class_bool.md) **sharp_corners** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, the **Window** will override the OS window style to display sharp corners.

**Note:** This property is implemented only on Windows (11).

**Note:** This property only works with native windows.

----

[Vector2i](class_vector2i.md) **size** = `Vector2i(100, 100)` [🔗](class_window.md)

- |void| **set_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_size**()

The window's size in pixels. See also [content_scale_size](class_window.md), which doesn't set the window's physical size but affects how scaling works relative to the current [content_scale_mode](class_window.md).

----

[Theme](class_theme.md) **theme** [🔗](class_window.md)

- |void| **set_theme**(value\: [Theme](class_theme.md))
- [Theme](class_theme.md) **get_theme**()

The [Theme](class_theme.md) resource this node and all its [Control](class_control.md) and **Window** children use. If a child node has its own [Theme](class_theme.md) resource set, theme items are merged with child's definitions having higher priority.

**Note:** **Window** styles will have no effect unless the window is embedded.

----

[StringName](class_stringname.md) **theme_type_variation** = `&""` [🔗](class_window.md)

- |void| **set_theme_type_variation**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_theme_type_variation**()

The name of a theme type variation used by this **Window** to look up its own theme items. See [Control.theme_type_variation](class_control.md) for more details.

----

[String](class_string.md) **title** = `""` [🔗](class_window.md)

- |void| **set_title**(value\: [String](class_string.md))
- [String](class_string.md) **get_title**()

The window's title. If the **Window** is native, title styles set in [Theme](class_theme.md) will have no effect. If empty, some dialogs may use a default title.

----

[bool](class_bool.md) **transient** = `false` [🔗](class_window.md)

- |void| **set_transient**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_transient**()

If `true`, the **Window** is transient, i.e. it's considered a child of another **Window**. The transient window will be destroyed with its transient parent and will return focus to their parent when closed. The transient window is displayed on top of a non-exclusive full-screen parent window. Transient windows can't enter full-screen mode.

Note that behavior might be different depending on the platform.

----

[bool](class_bool.md) **transient_to_focused** = `false` [🔗](class_window.md)

- |void| **set_transient_to_focused**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_transient_to_focused**()

If `true`, and the **Window** is [transient](class_window.md), this window will (at the time of becoming visible) become transient to the currently focused window instead of the immediate parent window in the hierarchy. Note that the transient parent is assigned at the time this window becomes visible, so changing it afterwards has no effect until re-shown.

----

[bool](class_bool.md) **transparent** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, the **Window**'s background can be transparent. This is best used with embedded windows.

**Note:** Transparency support is implemented on Linux, macOS and Windows, but availability might vary depending on GPU driver, display manager, and compositor capabilities.

**Note:** This property has no effect if [ProjectSettings.display/window/per_pixel_transparency/allowed](class_projectsettings.md) is set to `false`.

----

[bool](class_bool.md) **unfocusable** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, the **Window** can't be focused nor interacted with. It can still be visible.

----

[bool](class_bool.md) **unresizable** = `false` [🔗](class_window.md)

- |void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const|

If `true`, the window can't be resized.

----

[bool](class_bool.md) **visible** = `true` [🔗](class_window.md)

- |void| **set_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_visible**()

If `true`, the window is visible.

----

[bool](class_bool.md) **wrap_controls** = `false` [🔗](class_window.md)

- |void| **set_wrap_controls**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_wrapping_controls**()

If `true`, the window's size will automatically update when a child node is added or removed, ignoring [min_size](class_window.md) if the new size is bigger.

If `false`, you need to call [child_controls_changed()](class_window.md) manually.

----

## Method Descriptions

[Vector2](class_vector2.md) **_get_contents_minimum_size**() |virtual| |const| [🔗](class_window.md)

Virtual method to be implemented by the user. Overrides the value returned by [get_contents_minimum_size()](class_window.md).

----

|void| **add_theme_color_override**(name\: [StringName](class_stringname.md), color\: [Color](class_color.md)) [🔗](class_window.md)

Creates a local override for a theme [Color](class_color.md) with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_color_override()](class_window.md).

See also [get_theme_color()](class_window.md) and [Control.add_theme_color_override()](class_control.md) for more details.

----

|void| **add_theme_constant_override**(name\: [StringName](class_stringname.md), constant\: [int](class_int.md)) [🔗](class_window.md)

Creates a local override for a theme constant with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_constant_override()](class_window.md).

See also [get_theme_constant()](class_window.md).

----

|void| **add_theme_font_override**(name\: [StringName](class_stringname.md), font\: [Font](class_font.md)) [🔗](class_window.md)

Creates a local override for a theme [Font](class_font.md) with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_font_override()](class_window.md).

See also [get_theme_font()](class_window.md).

----

|void| **add_theme_font_size_override**(name\: [StringName](class_stringname.md), font_size\: [int](class_int.md)) [🔗](class_window.md)

Creates a local override for a theme font size with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_font_size_override()](class_window.md).

See also [get_theme_font_size()](class_window.md).

----

|void| **add_theme_icon_override**(name\: [StringName](class_stringname.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_window.md)

Creates a local override for a theme icon with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_icon_override()](class_window.md).

See also [get_theme_icon()](class_window.md).

----

|void| **add_theme_sound_override**(name\: [StringName](class_stringname.md), sound\: [AudioStream](class_audiostream.md)) [🔗](class_window.md)

Creates a local override for a theme sound with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_sound_override()](class_window.md).

See also [get_theme_sound()](class_window.md).

----

|void| **add_theme_stylebox_override**(name\: [StringName](class_stringname.md), stylebox\: [StyleBox](class_stylebox.md)) [🔗](class_window.md)

Creates a local override for a theme [StyleBox](class_stylebox.md) with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with [remove_theme_stylebox_override()](class_window.md).

See also [get_theme_stylebox()](class_window.md) and [Control.add_theme_stylebox_override()](class_control.md) for more details.

----

|void| **begin_bulk_theme_override**() [🔗](class_window.md)

Prevents `*_theme_*_override` methods from emitting [NOTIFICATION_THEME_CHANGED](class_window.md) until [end_bulk_theme_override()](class_window.md) is called.

----

[bool](class_bool.md) **can_draw**() |const| [🔗](class_window.md)

Returns whether the window is being drawn to the screen.

----

|void| **child_controls_changed**() [🔗](class_window.md)

Requests an update of the **Window** size to fit underlying [Control](class_control.md) nodes.

----

|void| **end_bulk_theme_override**() [🔗](class_window.md)

Ends a bulk theme override update. See [begin_bulk_theme_override()](class_window.md).

----

[Vector2](class_vector2.md) **get_contents_minimum_size**() |const| [🔗](class_window.md)

Returns the combined minimum size from the child [Control](class_control.md) nodes of the window. Use [child_controls_changed()](class_window.md) to update it when child nodes have changed.

The value returned by this method can be overridden with [_get_contents_minimum_size()](class_window.md).

----

[bool](class_bool.md) **get_flag**(flag\: [Flags](class_window.md)) |const| [🔗](class_window.md)

Returns `true` if the `flag` is set.

----

[Window](class_window.md) **get_focused_window**() |static| [🔗](class_window.md)

Returns the focused window.

----

[LayoutDirection](class_window.md) **get_layout_direction**() |const| [🔗](class_window.md)

Returns layout direction and text writing direction.

----

[float](class_float.md) **get_output_max_linear_value**() |const| [🔗](class_window.md)

Returns the maximum value for linear color components that can be displayed in this window, regardless of SDR or HDR output. Returns `1.0` if HDR is not enabled or not supported. The [output_max_linear_value_changed](class_window.md) signal will be emitted whenever this value changes.

This value is used by tonemapping and other [Environment](class_environment.md) effects to ensure that bright colors are presented in the range that can be displayed by this window. When using this maximum linear value in your project, it should only be used to present colors directly to the screen without tonemapping and without influencing lighting, post-processing effects, or surrounding color. The following is an example that produces the brightest purple color that the screen can produce:

```gdscript
func _process(_delta):
    # output_max_linear_value may change often, so do this every frame.
    var max_linear_value = get_window().get_output_max_linear_value()
    # Replace this with your color:
    var original_color = Color.PURPLE
    # Normalize to max_linear_value to produce the brightest color possible,
    # regardless of SDR or HDR output:
    var bright_color = normalize_color(original_color, max_linear_value)

func normalize_color(srgb_color, max_linear_value = 1.0):
    # Color must be linear-encoded to use math operations.
    var linear_color = srgb_color.srgb_to_linear()
    var max_rgb_value = maxf(linear_color.r, maxf(linear_color.g, linear_color.b))
    var brightness_scale = max_linear_value / max_rgb_value
    linear_color *= brightness_scale
    # Undo changes to the alpha channel, which should not be modified.
    linear_color.a = srgb_color.a
    # Convert back to nonlinear sRGB encoding, which is required for Color in
    # Godot unless stated otherwise.
    return linear_color.linear_to_srgb()
```

**Note:** You will need to convert sRGB colors to linear before multiplying by this value to get correct results.

----

[Vector2i](class_vector2i.md) **get_position_with_decorations**() |const| [🔗](class_window.md)

Returns the window's position including its border.

**Note:** If [visible](class_window.md) is `false`, this method returns the same value as [position](class_window.md).

----

[Vector2i](class_vector2i.md) **get_size_with_decorations**() |const| [🔗](class_window.md)

Returns the window's size including its border.

**Note:** If [visible](class_window.md) is `false`, this method returns the same value as [size](class_window.md).

----

[Color](class_color.md) **get_theme_color**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns a [Color](class_color.md) from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a color item with the specified `name` and `theme_type`.

See [Control.get_theme_color()](class_control.md) for details.

----

[int](class_int.md) **get_theme_constant**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns a constant from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a constant item with the specified `name` and `theme_type`.

See [Control.get_theme_color()](class_control.md) for details.

----

[float](class_float.md) **get_theme_default_base_scale**() |const| [🔗](class_window.md)

Returns the default base scale value from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a valid [Theme.default_base_scale](class_theme.md) value.

See [Control.get_theme_color()](class_control.md) for details.

----

[Font](class_font.md) **get_theme_default_font**() |const| [🔗](class_window.md)

Returns the default font from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a valid [Theme.default_font](class_theme.md) value.

See [Control.get_theme_color()](class_control.md) for details.

----

[int](class_int.md) **get_theme_default_font_size**() |const| [🔗](class_window.md)

Returns the default font size value from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a valid [Theme.default_font_size](class_theme.md) value.

See [Control.get_theme_color()](class_control.md) for details.

----

[Font](class_font.md) **get_theme_font**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns a [Font](class_font.md) from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a font item with the specified `name` and `theme_type`.

See [Control.get_theme_color()](class_control.md) for details.

----

[int](class_int.md) **get_theme_font_size**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns a font size from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a font size item with the specified `name` and `theme_type`.

See [Control.get_theme_color()](class_control.md) for details.

----

[Texture2D](class_texture2d.md) **get_theme_icon**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns an icon from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has an icon item with the specified `name` and `theme_type`.

See [Control.get_theme_color()](class_control.md) for details.

----

[AudioStream](class_audiostream.md) **get_theme_sound**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns a sound from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a sound item with the specified `name` and `theme_type`.

See [Control.get_theme_color()](class_control.md) for details.

----

[StyleBox](class_stylebox.md) **get_theme_stylebox**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns a [StyleBox](class_stylebox.md) from the first matching [Theme](class_theme.md) in the tree if that [Theme](class_theme.md) has a stylebox item with the specified `name` and `theme_type`.

See [Control.get_theme_color()](class_control.md) for details.

----

[int](class_int.md) **get_window_id**() |const| [🔗](class_window.md)

Returns the ID of the window.

----

|void| **grab_focus**() [🔗](class_window.md)

Causes the window to grab focus, allowing it to receive user input.

----

[bool](class_bool.md) **has_focus**() |const| [🔗](class_window.md)

Returns `true` if the window is focused.

----

[bool](class_bool.md) **has_theme_color**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has a color item with the specified `name` and `theme_type`.

See [Control.get_theme_color()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_color_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_window.md)

Returns `true` if there is a local override for a theme [Color](class_color.md) with the specified `name` in this [Control](class_control.md) node.

See [add_theme_color_override()](class_window.md).

----

[bool](class_bool.md) **has_theme_constant**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has a constant item with the specified `name` and `theme_type`.

See [Control.get_theme_color()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_constant_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_window.md)

Returns `true` if there is a local override for a theme constant with the specified `name` in this [Control](class_control.md) node.

See [add_theme_constant_override()](class_window.md).

----

[bool](class_bool.md) **has_theme_font**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has a font item with the specified `name` and `theme_type`.

See [Control.get_theme_font()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_font_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_window.md)

Returns `true` if there is a local override for a theme [Font](class_font.md) with the specified `name` in this [Control](class_control.md) node.

See [add_theme_font_override()](class_window.md).

----

[bool](class_bool.md) **has_theme_font_size**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has a font size item with the specified `name` and `theme_type`.

See [Control.get_theme_font_size()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_font_size_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_window.md)

Returns `true` if there is a local override for a theme font size with the specified `name` in this [Control](class_control.md) node.

See [add_theme_font_size_override()](class_window.md).

----

[bool](class_bool.md) **has_theme_icon**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has an icon item with the specified `name` and `theme_type`.

See [Control.get_theme_icon()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_icon_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_window.md)

Returns `true` if there is a local override for a theme icon with the specified `name` in this [Control](class_control.md) node.

See [add_theme_icon_override()](class_window.md).

----

[bool](class_bool.md) **has_theme_sound**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has a sound item with the specified `name` and `theme_type`.

See [Control.get_theme_sound()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_sound_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_window.md)

Returns `true` if there is a local override for a theme sound with the specified `name` in this [Control](class_control.md) node.

See [add_theme_sound_override()](class_window.md).

----

[bool](class_bool.md) **has_theme_stylebox**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md) = &"") |const| [🔗](class_window.md)

Returns `true` if there is a matching [Theme](class_theme.md) in the tree that has a stylebox item with the specified `name` and `theme_type`.

See [Control.get_theme_stylebox()](class_control.md) for details.

----

[bool](class_bool.md) **has_theme_stylebox_override**(name\: [StringName](class_stringname.md)) |const| [🔗](class_window.md)

Returns `true` if there is a local override for a theme [StyleBox](class_stylebox.md) with the specified `name` in this [Control](class_control.md) node.

See [add_theme_stylebox_override()](class_window.md).

----

|void| **hide**() [🔗](class_window.md)

Hides the window. This is not the same as minimized state. Hidden window can't be interacted with and needs to be made visible with [show()](class_window.md).

----

[bool](class_bool.md) **is_embedded**() |const| [🔗](class_window.md)

Returns `true` if the window is currently embedded in another window.

----

[bool](class_bool.md) **is_layout_rtl**() |const| [🔗](class_window.md)

Returns `true` if the layout is right-to-left.

----

[bool](class_bool.md) **is_maximize_allowed**() |const| [🔗](class_window.md)

Returns `true` if the window can be maximized (the maximize button is enabled).

----

[bool](class_bool.md) **is_using_font_oversampling**() |const| [🔗](class_window.md)

Returns `true` if font oversampling is enabled. See [set_use_font_oversampling()](class_window.md).

----

|void| **move_to_center**() [🔗](class_window.md)

Centers the window in the current screen. If the window is embedded, it is centered in the embedder [Viewport](class_viewport.md) instead.

----

|void| **move_to_foreground**() [🔗](class_window.md)

**Deprecated:** Use [grab_focus()](class_window.md) instead.

Causes the window to grab focus, allowing it to receive user input.

----

|void| **popup**(rect\: [Rect2i](class_rect2i.md) = Rect2i(0, 0, 0, 0)) [🔗](class_window.md)

Shows the **Window** and makes it transient (see [transient](class_window.md)). If `rect` is provided, it will be set as the **Window**'s size. Fails if called on the main window.

If [ProjectSettings.display/window/subwindows/embed_subwindows](class_projectsettings.md) is `true` (single-window mode), `rect`'s coordinates are global and relative to the main window's top-left corner (excluding window decorations). If `rect`'s position coordinates are negative, the window will be located outside the main window and may not be visible as a result.

If [ProjectSettings.display/window/subwindows/embed_subwindows](class_projectsettings.md) is `false` (multi-window mode), `rect`'s coordinates are global and relative to the top-left corner of the leftmost screen. If `rect`'s position coordinates are negative, the window will be placed at the top-left corner of the screen.

**Note:** `rect` must be in global coordinates if specified.

----

|void| **popup_centered**(minsize\: [Vector2i](class_vector2i.md) = Vector2i(0, 0)) [🔗](class_window.md)

Popups the **Window** at the center of the current screen, with optionally given minimum size. If the **Window** is embedded, it will be centered in the parent [Viewport](class_viewport.md) instead.

**Note:** Calling it with the default value of `minsize` is equivalent to calling it with [size](class_window.md).

----

|void| **popup_centered_clamped**(minsize\: [Vector2i](class_vector2i.md) = Vector2i(0, 0), fallback_ratio\: [float](class_float.md) = 0.75) [🔗](class_window.md)

Popups the **Window** centered inside its parent **Window**. `fallback_ratio` determines the maximum size of the **Window**, in relation to its parent.

**Note:** Calling it with the default value of `minsize` is equivalent to calling it with [size](class_window.md).

----

|void| **popup_centered_ratio**(ratio\: [float](class_float.md) = 0.8) [🔗](class_window.md)

If **Window** is embedded, popups the **Window** centered inside its embedder and sets its size as a `ratio` of embedder's size.

If **Window** is a native window, popups the **Window** centered inside the screen of its parent **Window** and sets its size as a `ratio` of the screen size.

----

|void| **popup_exclusive**(from_node\: [Node](class_node.md), rect\: [Rect2i](class_rect2i.md) = Rect2i(0, 0, 0, 0)) [🔗](class_window.md)

Attempts to parent this dialog to the last exclusive window relative to `from_node`, and then calls [popup()](class_window.md) on it. The dialog must have no current parent, otherwise the method fails.

See also [set_unparent_when_invisible()](class_window.md) and [Node.get_last_exclusive_window()](class_node.md).

----

|void| **popup_exclusive_centered**(from_node\: [Node](class_node.md), minsize\: [Vector2i](class_vector2i.md) = Vector2i(0, 0)) [🔗](class_window.md)

Attempts to parent this dialog to the last exclusive window relative to `from_node`, and then calls [popup_centered()](class_window.md) on it. The dialog must have no current parent, otherwise the method fails.

See also [set_unparent_when_invisible()](class_window.md) and [Node.get_last_exclusive_window()](class_node.md).

----

|void| **popup_exclusive_centered_clamped**(from_node\: [Node](class_node.md), minsize\: [Vector2i](class_vector2i.md) = Vector2i(0, 0), fallback_ratio\: [float](class_float.md) = 0.75) [🔗](class_window.md)

Attempts to parent this dialog to the last exclusive window relative to `from_node`, and then calls [popup_centered_clamped()](class_window.md) on it. The dialog must have no current parent, otherwise the method fails.

See also [set_unparent_when_invisible()](class_window.md) and [Node.get_last_exclusive_window()](class_node.md).

----

|void| **popup_exclusive_centered_ratio**(from_node\: [Node](class_node.md), ratio\: [float](class_float.md) = 0.8) [🔗](class_window.md)

Attempts to parent this dialog to the last exclusive window relative to `from_node`, and then calls [popup_centered_ratio()](class_window.md) on it. The dialog must have no current parent, otherwise the method fails.

See also [set_unparent_when_invisible()](class_window.md) and [Node.get_last_exclusive_window()](class_node.md).

----

|void| **popup_exclusive_on_parent**(from_node\: [Node](class_node.md), parent_rect\: [Rect2i](class_rect2i.md)) [🔗](class_window.md)

Attempts to parent this dialog to the last exclusive window relative to `from_node`, and then calls [popup_on_parent()](class_window.md) on it. The dialog must have no current parent, otherwise the method fails.

See also [set_unparent_when_invisible()](class_window.md) and [Node.get_last_exclusive_window()](class_node.md).

----

|void| **popup_on_parent**(parent_rect\: [Rect2i](class_rect2i.md)) [🔗](class_window.md)

Popups the **Window** with a position shifted by parent **Window**'s position. If the **Window** is embedded, has the same effect as [popup()](class_window.md).

----

|void| **remove_theme_color_override**(name\: [StringName](class_stringname.md)) [🔗](class_window.md)

Removes a local override for a theme [Color](class_color.md) with the specified `name` previously added by [add_theme_color_override()](class_window.md) or via the Inspector dock.

----

|void| **remove_theme_constant_override**(name\: [StringName](class_stringname.md)) [🔗](class_window.md)

Removes a local override for a theme constant with the specified `name` previously added by [add_theme_constant_override()](class_window.md) or via the Inspector dock.

----

|void| **remove_theme_font_override**(name\: [StringName](class_stringname.md)) [🔗](class_window.md)

Removes a local override for a theme [Font](class_font.md) with the specified `name` previously added by [add_theme_font_override()](class_window.md) or via the Inspector dock.

----

|void| **remove_theme_font_size_override**(name\: [StringName](class_stringname.md)) [🔗](class_window.md)

Removes a local override for a theme font size with the specified `name` previously added by [add_theme_font_size_override()](class_window.md) or via the Inspector dock.

----

|void| **remove_theme_icon_override**(name\: [StringName](class_stringname.md)) [🔗](class_window.md)

Removes a local override for a theme icon with the specified `name` previously added by [add_theme_icon_override()](class_window.md) or via the Inspector dock.

----

|void| **remove_theme_sound_override**(name\: [StringName](class_stringname.md)) [🔗](class_window.md)

Removes a local override for a theme sound with the specified `name` previously added by [add_theme_sound_override()](class_window.md) or via the Inspector dock.

----

|void| **remove_theme_stylebox_override**(name\: [StringName](class_stringname.md)) [🔗](class_window.md)

Removes a local override for a theme [StyleBox](class_stylebox.md) with the specified `name` previously added by [add_theme_stylebox_override()](class_window.md) or via the Inspector dock.

----

|void| **request_attention**() [🔗](class_window.md)

Tells the OS that the **Window** needs an attention. This makes the window stand out in some way depending on the system, e.g. it might blink on the task bar.

----

|void| **reset_size**() [🔗](class_window.md)

Resets the size to the minimum size, which is the max of [min_size](class_window.md) and (if [wrap_controls](class_window.md) is enabled) [get_contents_minimum_size()](class_window.md). This is equivalent to calling `set_size(Vector2i())` (or any size below the minimum).

----

|void| **set_flag**(flag\: [Flags](class_window.md), enabled\: [bool](class_bool.md)) [🔗](class_window.md)

Sets a specified window flag.

----

|void| **set_ime_active**(active\: [bool](class_bool.md)) [🔗](class_window.md)

If `active` is `true`, enables system's native IME (Input Method Editor).

----

|void| **set_ime_position**(position\: [Vector2i](class_vector2i.md)) [🔗](class_window.md)

Moves IME to the given position.

----

|void| **set_ime_rect**(rect\: [Rect2i](class_rect2i.md)) [🔗](class_window.md)

Sets a rectangle which should not be obstructed by the [Input Method Editor](https://en.wikipedia.org/wiki/Input_method) popup.

**Note:** This method is implemented only on Windows.

----

|void| **set_layout_direction**(direction\: [LayoutDirection](class_window.md)) [🔗](class_window.md)

Sets layout direction and text writing direction. Right-to-left layouts are necessary for certain languages (e.g. Arabic and Hebrew).

----

|void| **set_taskbar_progress_state**(state\: [ProgressState](class_displayserver.md)) [🔗](class_window.md)

Sets the type and state of the progress bar on the taskbar/dock icon of the **Window**. See [ProgressState](class_displayserver.md) for possible values and how each mode behaves.

**Note:** This method is implemented only on Windows and macOS.

----

|void| **set_taskbar_progress_value**(value\: [float](class_float.md)) [🔗](class_window.md)

Creates a progress bar on the taskbar/dock icon of the **Window** if it does not exist, sets the progress of the icon.

`value` acts as a relative percentage value, ranges from `0.0` (lowest) to `1.0` (highest).

**Note:** This method is implemented only on Windows and macOS.

----

|void| **set_unparent_when_invisible**(unparent\: [bool](class_bool.md)) [🔗](class_window.md)

If `unparent` is `true`, the window is automatically unparented when going invisible.

**Note:** Make sure to keep a reference to the node, otherwise it will be orphaned. You also need to manually call [Node.queue_free()](class_node.md) to free the window if it's not parented.

----

|void| **set_use_font_oversampling**(enable\: [bool](class_bool.md)) [🔗](class_window.md)

Enables font oversampling. This makes fonts look better when they are scaled up.

----

|void| **show**() [🔗](class_window.md)

Makes the **Window** appear. This enables interactions with the **Window** and doesn't change any of its property other than visibility (unlike e.g. [popup()](class_window.md)).

----

|void| **start_drag**() [🔗](class_window.md)

Starts an interactive drag operation on the window, using the current mouse position. Call this method when handling a mouse button being pressed to simulate a pressed event on the window's title bar. Using this method allows the window to participate in space switching, tiling, and other system features.

----

|void| **start_resize**(edge\: [WindowResizeEdge](class_displayserver.md)) [🔗](class_window.md)

Starts an interactive resize operation on the window, using the current mouse position. Call this method when handling a mouse button being pressed to simulate a pressed event on the window's edge.

----

## Theme Property Descriptions

[Color](class_color.md) **title_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_window.md)

The color of the title's text.

----

[Color](class_color.md) **title_outline_modulate** = `Color(0, 0, 0, 1)` [🔗](class_window.md)

The color of the title's text outline.

----

[int](class_int.md) **close_h_offset** = `18` [🔗](class_window.md)

Horizontal position offset of the close button, relative to the end of the title bar, towards the beginning of the title bar.

----

[int](class_int.md) **close_v_offset** = `24` [🔗](class_window.md)

Vertical position offset of the close button, relative to the bottom of the title bar, towards the top of the title bar.

----

[int](class_int.md) **resize_margin** = `4` [🔗](class_window.md)

Defines the outside margin at which the window border can be grabbed with mouse and resized.

----

[int](class_int.md) **title_height** = `36` [🔗](class_window.md)

Height of the title bar.

----

[int](class_int.md) **title_outline_size** = `0` [🔗](class_window.md)

The size of the title outline.

----

[Font](class_font.md) **title_font** [🔗](class_window.md)

The font used to draw the title.

----

[int](class_int.md) **title_font_size** [🔗](class_window.md)

The size of the title font.

----

[Texture2D](class_texture2d.md) **close** [🔗](class_window.md)

The icon for the close button.

----

[Texture2D](class_texture2d.md) **close_pressed** [🔗](class_window.md)

The icon for the close button when it's being pressed.

----

[StyleBox](class_stylebox.md) **embedded_border** [🔗](class_window.md)

The background style used when the **Window** is embedded. Note that this is drawn only under the window's content, excluding the title. For proper borders and title bar style, you can use `expand_margin_*` properties of [StyleBoxFlat](class_styleboxflat.md).

**Note:** The content background will not be visible unless [transparent](class_window.md) is enabled.

----

[StyleBox](class_stylebox.md) **embedded_unfocused_border** [🔗](class_window.md)

The background style used when the **Window** is embedded and unfocused.
