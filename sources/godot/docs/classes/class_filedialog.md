---
title: "FileDialog"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_filedialog.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_filedialog.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_filedialog.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 051649c7853d03473c467e58c3f5bcb934c5e621a2f1ca51b58807cfa55bbc96
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FileDialog

**Inherits:** [ConfirmationDialog](class_confirmationdialog.md) **<** [AcceptDialog](class_acceptdialog.md) **<** [Window](class_window.md) **<** [Viewport](class_viewport.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [EditorFileDialog](class_editorfiledialog.md)

A dialog for selecting files or directories in the filesystem.

## Description

**FileDialog** is a preset dialog used to choose files and directories in the filesystem. It supports filter masks. **FileDialog** automatically sets its window title according to the [file_mode](class_filedialog.md), if [Window.title](class_window.md) is empty.

**Note:** **FileDialog** is invisible by default. To make it visible, call one of the `popup_*` methods from [Window](class_window.md) on the node, such as [Window.popup_centered_clamped()](class_window.md).

## Properties

| [Access](class_filedialog.md) | [access](class_filedialog.md) | `0` |
| --- | --- | --- |
| [String](class_string.md) | [current_dir](class_filedialog.md) |  |
| [String](class_string.md) | [current_file](class_filedialog.md) |  |
| [String](class_string.md) | [current_path](class_filedialog.md) |  |
| [bool](class_bool.md) | [deleting_enabled](class_filedialog.md) | `true` |
| [bool](class_bool.md) | dialog_hide_on_ok | `false` (overrides [AcceptDialog](class_acceptdialog.md)) |
| [DisplayMode](class_filedialog.md) | [display_mode](class_filedialog.md) | `0` |
| [bool](class_bool.md) | [drive_selector_enabled](class_filedialog.md) | `true` |
| [bool](class_bool.md) | [favorites_enabled](class_filedialog.md) | `true` |
| [bool](class_bool.md) | [file_filter_toggle_enabled](class_filedialog.md) | `true` |
| [FileMode](class_filedialog.md) | [file_mode](class_filedialog.md) | `4` |
| [bool](class_bool.md) | [file_sort_options_enabled](class_filedialog.md) | `true` |
| [String](class_string.md) | [filename_filter](class_filedialog.md) | `""` |
| [PackedStringArray](class_packedstringarray.md) | [filters](class_filedialog.md) | `PackedStringArray()` |
| [bool](class_bool.md) | [filters_enabled](class_filedialog.md) | `true` |
| [bool](class_bool.md) | [folder_creation_enabled](class_filedialog.md) | `true` |
| [bool](class_bool.md) | [hidden_files_toggle_enabled](class_filedialog.md) | `true` |
| [bool](class_bool.md) | [layout_toggle_enabled](class_filedialog.md) | `true` |
| [bool](class_bool.md) | [mode_overrides_title](class_filedialog.md) | `true` |
| [bool](class_bool.md) | [navigation_buttons_enabled](class_filedialog.md) | `true` |
| [int](class_int.md) | [option_count](class_filedialog.md) | `0` |
| [int](class_int.md) | [option_{index}/default](class_filedialog.md) | `0` |
| [String](class_string.md) | [option_{index}/name](class_filedialog.md) | `""` |
| [PackedStringArray](class_packedstringarray.md) | [option_{index}/values](class_filedialog.md) | `PackedStringArray()` |
| [bool](class_bool.md) | [overwrite_warning_enabled](class_filedialog.md) | `true` |
| [bool](class_bool.md) | [recent_list_enabled](class_filedialog.md) | `true` |
| [String](class_string.md) | [root_subfolder](class_filedialog.md) | `""` |
| [bool](class_bool.md) | [show_hidden_files](class_filedialog.md) | `false` |
| [Vector2i](class_vector2i.md) | size | `Vector2i(640, 360)` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | [use_native_dialog](class_filedialog.md) | `false` |

## Methods

| \|void\| | [add_filter](class_filedialog.md)(filter\: [String](class_string.md), description\: [String](class_string.md) = "", mime_type\: [String](class_string.md) = "") |
| --- | --- |
| \|void\| | [add_option](class_filedialog.md)(name\: [String](class_string.md), values\: [PackedStringArray](class_packedstringarray.md), default_value_index\: [int](class_int.md)) |
| \|void\| | [clear_filename_filter](class_filedialog.md)() |
| \|void\| | [clear_filters](class_filedialog.md)() |
| \|void\| | [deselect_all](class_filedialog.md)() |
| [PackedStringArray](class_packedstringarray.md) | [get_favorite_list](class_filedialog.md)() \|static\| |
| [LineEdit](class_lineedit.md) | [get_line_edit](class_filedialog.md)() |
| [int](class_int.md) | [get_option_default](class_filedialog.md)(option\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_option_name](class_filedialog.md)(option\: [int](class_int.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_option_values](class_filedialog.md)(option\: [int](class_int.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_recent_list](class_filedialog.md)() \|static\| |
| [Dictionary](class_dictionary.md) | [get_selected_options](class_filedialog.md)() \|const\| |
| [VBoxContainer](class_vboxcontainer.md) | [get_vbox](class_filedialog.md)() |
| \|void\| | [invalidate](class_filedialog.md)() |
| [bool](class_bool.md) | [is_customization_flag_enabled](class_filedialog.md)(flag\: [Customization](class_filedialog.md)) \|const\| |
| \|void\| | [popup_file_dialog](class_filedialog.md)() |
| \|void\| | [set_customization_flag_enabled](class_filedialog.md)(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_favorite_list](class_filedialog.md)(favorites\: [PackedStringArray](class_packedstringarray.md)) \|static\| |
| \|void\| | [set_get_icon_callback](class_filedialog.md)(callback\: [Callable](class_callable.md)) \|static\| |
| \|void\| | [set_get_thumbnail_callback](class_filedialog.md)(callback\: [Callable](class_callable.md)) \|static\| |
| \|void\| | [set_option_default](class_filedialog.md)(option\: [int](class_int.md), default_value_index\: [int](class_int.md)) |
| \|void\| | [set_option_name](class_filedialog.md)(option\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [set_option_values](class_filedialog.md)(option\: [int](class_int.md), values\: [PackedStringArray](class_packedstringarray.md)) |
| \|void\| | [set_recent_list](class_filedialog.md)(recents\: [PackedStringArray](class_packedstringarray.md)) \|static\| |

## Theme Properties

| [Color](class_color.md) | [file_disabled_color](class_filedialog.md) | `Color(1, 1, 1, 0.25)` |
| --- | --- | --- |
| [Color](class_color.md) | [file_icon_color](class_filedialog.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [folder_icon_color](class_filedialog.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [thumbnail_size](class_filedialog.md) | `64` |
| [Texture2D](class_texture2d.md) | [back_folder](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [create_folder](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [favorite](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [favorite_down](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [favorite_up](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [file](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [file_thumbnail](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [folder](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [folder_thumbnail](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [forward_folder](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [list_mode](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [menu_copy_path](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [menu_delete](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [menu_new_folder](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [menu_open_bundle](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [menu_refresh](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [menu_show_in_file_manager](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [parent_folder](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [reload](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [sort](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [thumbnail_mode](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [toggle_filename_filter](class_filedialog.md) |  |
| [Texture2D](class_texture2d.md) | [toggle_hidden](class_filedialog.md) |  |

----

## Signals

**dir_selected**(dir\: [String](class_string.md)) [🔗](class_filedialog.md)

Emitted when the user selects a directory.

----

**file_selected**(path\: [String](class_string.md)) [🔗](class_filedialog.md)

Emitted when the user selects a file by double-clicking it or pressing the **OK** button.

----

**filename_filter_changed**(filter\: [String](class_string.md)) [🔗](class_filedialog.md)

Emitted when the filter for file names changes.

----

**files_selected**(paths\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_filedialog.md)

Emitted when the user selects multiple files.

----

## Enumerations

enum **FileMode**: [🔗](class_filedialog.md)

[FileMode](class_filedialog.md) **FILE_MODE_OPEN_FILE** = `0`

The dialog allows selecting one, and only one file.

[FileMode](class_filedialog.md) **FILE_MODE_OPEN_FILES** = `1`

The dialog allows selecting multiple files.

[FileMode](class_filedialog.md) **FILE_MODE_OPEN_DIR** = `2`

The dialog only allows selecting a directory, disallowing the selection of any file.

[FileMode](class_filedialog.md) **FILE_MODE_OPEN_ANY** = `3`

The dialog allows selecting one file or directory.

[FileMode](class_filedialog.md) **FILE_MODE_SAVE_FILE** = `4`

The dialog will warn when a file exists.

----

enum **Access**: [🔗](class_filedialog.md)

[Access](class_filedialog.md) **ACCESS_RESOURCES** = `0`

The dialog only allows accessing files under the [Resource](class_resource.md) path (`res://`).

[Access](class_filedialog.md) **ACCESS_USERDATA** = `1`

The dialog only allows accessing files under user data path (`user://`).

[Access](class_filedialog.md) **ACCESS_FILESYSTEM** = `2`

The dialog allows accessing files on the whole file system.

----

enum **DisplayMode**: [🔗](class_filedialog.md)

[DisplayMode](class_filedialog.md) **DISPLAY_THUMBNAILS** = `0`

The dialog displays files as a grid of thumbnails. Use [thumbnail_size](class_filedialog.md) to adjust their size.

[DisplayMode](class_filedialog.md) **DISPLAY_LIST** = `1`

The dialog displays files as a list of filenames.

----

enum **Customization**: [🔗](class_filedialog.md)

[Customization](class_filedialog.md) **CUSTOMIZATION_HIDDEN_FILES** = `0`

If enabled, shows the toggle hidden files button.

Equivalent to [hidden_files_toggle_enabled](class_filedialog.md).

[Customization](class_filedialog.md) **CUSTOMIZATION_CREATE_FOLDER** = `1`

If enabled, shows the button for creating new directories (when using [FILE_MODE_OPEN_DIR](class_filedialog.md), [FILE_MODE_OPEN_ANY](class_filedialog.md), or [FILE_MODE_SAVE_FILE](class_filedialog.md)).

Equivalent to [folder_creation_enabled](class_filedialog.md).

[Customization](class_filedialog.md) **CUSTOMIZATION_FILE_FILTER** = `2`

If enabled, shows the toggle file filter button.

Equivalent to [file_filter_toggle_enabled](class_filedialog.md).

[Customization](class_filedialog.md) **CUSTOMIZATION_FILE_SORT** = `3`

If enabled, shows the file sorting options button.

Equivalent to [file_sort_options_enabled](class_filedialog.md).

[Customization](class_filedialog.md) **CUSTOMIZATION_FAVORITES** = `4`

If enabled, shows the toggle favorite button and favorite list on the left side of the dialog.

Equivalent to [favorites_enabled](class_filedialog.md).

[Customization](class_filedialog.md) **CUSTOMIZATION_RECENT** = `5`

If enabled, shows the recent directories list on the left side of the dialog.

Equivalent to [recent_list_enabled](class_filedialog.md).

[Customization](class_filedialog.md) **CUSTOMIZATION_LAYOUT** = `6`

If enabled, shows the layout switch buttons (list/thumbnails).

Equivalent to [layout_toggle_enabled](class_filedialog.md).

[Customization](class_filedialog.md) **CUSTOMIZATION_OVERWRITE_WARNING** = `7`

If enabled, the **FileDialog** will warn the user before overwriting files in save mode.

Equivalent to [overwrite_warning_enabled](class_filedialog.md).

[Customization](class_filedialog.md) **CUSTOMIZATION_DELETE** = `8`

If enabled, the context menu will show the "Delete" option, which allows moving files and folders to trash.

Equivalent to [deleting_enabled](class_filedialog.md).

[Customization](class_filedialog.md) **CUSTOMIZATION_NAVIGATION_BUTTONS** = `9`

If enabled, shows the go back/forward buttons on the toolbar.

Equivalent to [navigation_buttons_enabled](class_filedialog.md).

[Customization](class_filedialog.md) **CUSTOMIZATION_DRIVE_SELECTOR** = `10`

If enabled, shows the drive select dropdown next to the current path.

Equivalent to [drive_selector_enabled](class_filedialog.md).

[Customization](class_filedialog.md) **CUSTOMIZATION_FILTERS** = `11`

If enabled, shows the file extension filter dropdown next to the file name.

Equivalent to [filters_enabled](class_filedialog.md).

----

## Property Descriptions

[Access](class_filedialog.md) **access** = `0` [🔗](class_filedialog.md)

- |void| **set_access**(value\: [Access](class_filedialog.md))
- [Access](class_filedialog.md) **get_access**()

The file system access scope.

**Warning:** In Web builds, FileDialog cannot access the host file system. In sandboxed Linux and macOS environments, [use_native_dialog](class_filedialog.md) is automatically used to allow limited access to host file system.

----

[String](class_string.md) **current_dir** [🔗](class_filedialog.md)

- |void| **set_current_dir**(value\: [String](class_string.md))
- [String](class_string.md) **get_current_dir**()

The current working directory of the file dialog.

**Note:** For native file dialogs, this property is only treated as a hint and may not be respected by specific OS implementations.

----

[String](class_string.md) **current_file** [🔗](class_filedialog.md)

- |void| **set_current_file**(value\: [String](class_string.md))
- [String](class_string.md) **get_current_file**()

The currently selected file of the file dialog.

----

[String](class_string.md) **current_path** [🔗](class_filedialog.md)

- |void| **set_current_path**(value\: [String](class_string.md))
- [String](class_string.md) **get_current_path**()

The currently selected file path of the file dialog.

----

[bool](class_bool.md) **deleting_enabled** = `true` [🔗](class_filedialog.md)

- |void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const|

If `true`, the context menu will show the "Delete" option, which allows moving files and folders to trash.

----

[DisplayMode](class_filedialog.md) **display_mode** = `0` [🔗](class_filedialog.md)

- |void| **set_display_mode**(value\: [DisplayMode](class_filedialog.md))
- [DisplayMode](class_filedialog.md) **get_display_mode**()

Display mode of the dialog's file list.

----

[bool](class_bool.md) **drive_selector_enabled** = `true` [🔗](class_filedialog.md)

- |void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const|

If `true`, shows the drive select dropdown next to the current path.

----

[bool](class_bool.md) **favorites_enabled** = `true` [🔗](class_filedialog.md)

- |void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const|

If `true`, shows the toggle favorite button and favorite list on the left side of the dialog.

----

[bool](class_bool.md) **file_filter_toggle_enabled** = `true` [🔗](class_filedialog.md)

- |void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const|

If `true`, shows the toggle file filter button.

----

[FileMode](class_filedialog.md) **file_mode** = `4` [🔗](class_filedialog.md)

- |void| **set_file_mode**(value\: [FileMode](class_filedialog.md))
- [FileMode](class_filedialog.md) **get_file_mode**()

The dialog's open or save mode, which affects the selection behavior.

----

[bool](class_bool.md) **file_sort_options_enabled** = `true` [🔗](class_filedialog.md)

- |void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const|

If `true`, shows the file sorting options button.

----

[String](class_string.md) **filename_filter** = `""` [🔗](class_filedialog.md)

- |void| **set_filename_filter**(value\: [String](class_string.md))
- [String](class_string.md) **get_filename_filter**()

The filter for file names (case-insensitive). When set to a non-empty string, only files that contains the substring will be shown. [filename_filter](class_filedialog.md) can be edited by the user with the filter button at the top of the file dialog.

See also [filters](class_filedialog.md), which should be used to restrict the file types that can be selected instead of [filename_filter](class_filedialog.md) which is meant to be set by the user.

----

[PackedStringArray](class_packedstringarray.md) **filters** = `PackedStringArray()` [🔗](class_filedialog.md)

- |void| **set_filters**(value\: [PackedStringArray](class_packedstringarray.md))
- [PackedStringArray](class_packedstringarray.md) **get_filters**()

The available file type filters. Each filter string in the array should be formatted like this: `*.png,*.jpg,*.jpeg;Image Files;image/png,image/jpeg`. The description text of the filter is optional and can be omitted. Both file extensions and MIME type should be always set.

**Note:** Embedded file dialogs and Windows file dialogs support only file extensions, while Android, Linux, and macOS file dialogs also support MIME types.

----

[bool](class_bool.md) **filters_enabled** = `true` [🔗](class_filedialog.md)

- |void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const|

If `true`, shows the file extension filter dropdown next to the file name.

----

[bool](class_bool.md) **folder_creation_enabled** = `true` [🔗](class_filedialog.md)

- |void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const|

If `true`, shows the button for creating new directories (when using [FILE_MODE_OPEN_DIR](class_filedialog.md), [FILE_MODE_OPEN_ANY](class_filedialog.md), or [FILE_MODE_SAVE_FILE](class_filedialog.md)), and the context menu will have the "New Folder..." option.

----

[bool](class_bool.md) **hidden_files_toggle_enabled** = `true` [🔗](class_filedialog.md)

- |void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const|

If `true`, shows the toggle hidden files button.

----

[bool](class_bool.md) **layout_toggle_enabled** = `true` [🔗](class_filedialog.md)

- |void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const|

If `true`, shows the layout switch buttons (list/thumbnails).

----

[bool](class_bool.md) **mode_overrides_title** = `true` [🔗](class_filedialog.md)

- |void| **set_mode_overrides_title**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_mode_overriding_title**()

**Deprecated:** The title is automatically overridden when [Window.title](class_window.md) is empty.

Has no effect and always equals to `true`.

----

[bool](class_bool.md) **navigation_buttons_enabled** = `true` [🔗](class_filedialog.md)

- |void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const|

If `true`, shows the go back/forward buttons on the toolbar.

----

[int](class_int.md) **option_count** = `0` [🔗](class_filedialog.md)

- |void| **set_option_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_option_count**()

The number of additional [OptionButton](class_optionbutton.md)s and [CheckBox](class_checkbox.md)es in the dialog.

----

[int](class_int.md) **option_{index}/default** = `0` [🔗](class_filedialog.md)

The default value for the option at `index`.

**Note:** `index` is a value in the `0 .. option_count - 1` range.

----

[String](class_string.md) **option_{index}/name** = `""` [🔗](class_filedialog.md)

The name of the option at `index`.

**Note:** `index` is a value in the `0 .. option_count - 1` range.

----

[PackedStringArray](class_packedstringarray.md) **option_{index}/values** = `PackedStringArray()` [🔗](class_filedialog.md)

The list of values for the option at `index`.

**Note:** `index` is a value in the `0 .. option_count - 1` range.

----

[bool](class_bool.md) **overwrite_warning_enabled** = `true` [🔗](class_filedialog.md)

- |void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const|

If `true`, the **FileDialog** will warn the user before overwriting files in save mode.

----

[bool](class_bool.md) **recent_list_enabled** = `true` [🔗](class_filedialog.md)

- |void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const|

If `true`, shows the recent directories list on the left side of the dialog.

----

[String](class_string.md) **root_subfolder** = `""` [🔗](class_filedialog.md)

- |void| **set_root_subfolder**(value\: [String](class_string.md))
- [String](class_string.md) **get_root_subfolder**()

If non-empty, the given sub-folder will be "root" of this **FileDialog**, i.e. user won't be able to go to its parent directory.

**Note:** This property is ignored by native file dialogs.

----

[bool](class_bool.md) **show_hidden_files** = `false` [🔗](class_filedialog.md)

- |void| **set_show_hidden_files**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_showing_hidden_files**()

If `true`, the dialog will show hidden files.

**Note:** This property is ignored by native file dialogs on Android and Linux.

----

[bool](class_bool.md) **use_native_dialog** = `false` [🔗](class_filedialog.md)

- |void| **set_use_native_dialog**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_native_dialog**()

If `true`, and if supported by the current [DisplayServer](class_displayserver.md), OS native dialog will be used instead of custom one.

**Note:** Native dialogs can emit the following signals: [dir_selected](class_filedialog.md), [file_selected](class_filedialog.md), [files_selected](class_filedialog.md), and [AcceptDialog.canceled](class_acceptdialog.md).

**Note:** On Android, it is only supported when using [ACCESS_FILESYSTEM](class_filedialog.md). For access mode [ACCESS_RESOURCES](class_filedialog.md) and [ACCESS_USERDATA](class_filedialog.md), the system will fall back to custom FileDialog.

**Note:** On Linux and macOS, sandboxed apps always use native dialogs to access the host file system.

**Note:** On macOS, sandboxed apps will save security-scoped bookmarks to retain access to the opened folders across multiple sessions. Use [OS.get_granted_permissions()](class_os.md) to get a list of saved bookmarks.

**Note:** Native dialogs are isolated from the base process, file dialog properties can't be modified once the dialog is shown.

**Note:** This property is ignored in [EditorFileDialog](class_editorfiledialog.md).

----

## Method Descriptions

|void| **add_filter**(filter\: [String](class_string.md), description\: [String](class_string.md) = "", mime_type\: [String](class_string.md) = "") [🔗](class_filedialog.md)

Adds a comma-separated file extension `filter` and comma-separated MIME type `mime_type` option to the **FileDialog** with an optional `description`, which restricts what files can be picked.

A `filter` should be of the form `"filename.extension"`, where filename and extension can be `*` to match any string. Filters starting with `.` (i.e. empty filenames) are not allowed.

For example, a `filter` of `"*.png, *.jpg"`, a `mime_type` of `image/png, image/jpeg`, and a `description` of `"Images"` results in filter text "Images (*.png, *.jpg)".

**Note:** Embedded file dialogs and Windows file dialogs support only file extensions, while Android, Linux, and macOS file dialogs also support MIME types.

----

|void| **add_option**(name\: [String](class_string.md), values\: [PackedStringArray](class_packedstringarray.md), default_value_index\: [int](class_int.md)) [🔗](class_filedialog.md)

Adds an additional [OptionButton](class_optionbutton.md) to the file dialog. If `values` is empty, a [CheckBox](class_checkbox.md) is added instead.

`default_value_index` should be an index of the value in the `values`. If `values` is empty it should be either `1` (checked), or `0` (unchecked).

----

|void| **clear_filename_filter**() [🔗](class_filedialog.md)

Clear the filter for file names.

----

|void| **clear_filters**() [🔗](class_filedialog.md)

Clear all the added filters in the dialog.

----

|void| **deselect_all**() [🔗](class_filedialog.md)

Clear all currently selected items in the dialog.

----

[PackedStringArray](class_packedstringarray.md) **get_favorite_list**() |static| [🔗](class_filedialog.md)

Returns the list of favorite directories, which is shared by all **FileDialog** nodes. Useful to store the list of favorites between project sessions. This method can be called only from the main thread.

----

[LineEdit](class_lineedit.md) **get_line_edit**() [🔗](class_filedialog.md)

Returns the LineEdit for the selected file.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.md) property.

----

[int](class_int.md) **get_option_default**(option\: [int](class_int.md)) |const| [🔗](class_filedialog.md)

Returns the default value index of the [OptionButton](class_optionbutton.md) or [CheckBox](class_checkbox.md) with index `option`.

----

[String](class_string.md) **get_option_name**(option\: [int](class_int.md)) |const| [🔗](class_filedialog.md)

Returns the name of the [OptionButton](class_optionbutton.md) or [CheckBox](class_checkbox.md) with index `option`.

----

[PackedStringArray](class_packedstringarray.md) **get_option_values**(option\: [int](class_int.md)) |const| [🔗](class_filedialog.md)

Returns an array of values of the [OptionButton](class_optionbutton.md) with index `option`.

----

[PackedStringArray](class_packedstringarray.md) **get_recent_list**() |static| [🔗](class_filedialog.md)

Returns the list of recent directories, which is shared by all **FileDialog** nodes. Useful to store the list of recents between project sessions. This method can be called only from the main thread.

----

[Dictionary](class_dictionary.md) **get_selected_options**() |const| [🔗](class_filedialog.md)

Returns a [Dictionary](class_dictionary.md) with the selected values of the additional [OptionButton](class_optionbutton.md)s and/or [CheckBox](class_checkbox.md)es. [Dictionary](class_dictionary.md) keys are names and values are selected value indices.

----

[VBoxContainer](class_vboxcontainer.md) **get_vbox**() [🔗](class_filedialog.md)

Returns the vertical box container of the dialog, custom controls can be added to it.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.md) property.

**Note:** Changes to this node are ignored by native file dialogs, use [add_option()](class_filedialog.md) to add custom elements to the dialog instead.

----

|void| **invalidate**() [🔗](class_filedialog.md)

Invalidates and updates this dialog's content list.

**Note:** This method does nothing on native file dialogs.

----

[bool](class_bool.md) **is_customization_flag_enabled**(flag\: [Customization](class_filedialog.md)) |const| [🔗](class_filedialog.md)

Returns `true` if the provided `flag` is enabled.

----

|void| **popup_file_dialog**() [🔗](class_filedialog.md)

Shows the **FileDialog** using the default size and position for file dialogs, and selects the file name if there is a current file.

----

|void| **set_customization_flag_enabled**(flag\: [Customization](class_filedialog.md), enabled\: [bool](class_bool.md)) [🔗](class_filedialog.md)

Sets the specified customization `flag`, allowing to customize the features available in this **FileDialog**.

----

|void| **set_favorite_list**(favorites\: [PackedStringArray](class_packedstringarray.md)) |static| [🔗](class_filedialog.md)

Sets the list of favorite directories, which is shared by all **FileDialog** nodes. Useful to restore the list of favorites saved with [get_favorite_list()](class_filedialog.md). This method can be called only from the main thread.

**Note:** **FileDialog** will update its internal [ItemList](class_itemlist.md) of favorites when its visibility changes. Be sure to call this method earlier if you want your changes to have effect.

----

|void| **set_get_icon_callback**(callback\: [Callable](class_callable.md)) |static| [🔗](class_filedialog.md)

Sets the callback used by the **FileDialog** nodes to get a file icon, when [DISPLAY_LIST](class_filedialog.md) mode is used. The callback should take a single [String](class_string.md) argument (file path), and return a [Texture2D](class_texture2d.md). If an invalid texture is returned, the [file](class_filedialog.md) icon will be used instead.

----

|void| **set_get_thumbnail_callback**(callback\: [Callable](class_callable.md)) |static| [🔗](class_filedialog.md)

Sets the callback used by the **FileDialog** nodes to get a file icon, when [DISPLAY_THUMBNAILS](class_filedialog.md) mode is used. The callback should take a single [String](class_string.md) argument (file path), and return a [Texture2D](class_texture2d.md). If an invalid texture is returned, the [file_thumbnail](class_filedialog.md) icon will be used instead.

Thumbnails are usually more complex and may take a while to load. To avoid stalling the application, you can use [ImageTexture](class_imagetexture.md) to asynchronously create the thumbnail.

```
func _ready():
    FileDialog.set_get_thumbnail_callback(thumbnail_method)

func thumbnail_method(path):
    var image_texture = ImageTexture.new()
    make_thumbnail_async(path, image_texture)
    return image_texture

func make_thumbnail_async(path, image_texture):
    var thumbnail_texture = await generate_thumbnail(path) # Some method that generates a thumbnail.
    image_texture.set_image(thumbnail_texture.get_image())
```

----

|void| **set_option_default**(option\: [int](class_int.md), default_value_index\: [int](class_int.md)) [🔗](class_filedialog.md)

Sets the default value index of the [OptionButton](class_optionbutton.md) or [CheckBox](class_checkbox.md) with index `option`.

----

|void| **set_option_name**(option\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_filedialog.md)

Sets the name of the [OptionButton](class_optionbutton.md) or [CheckBox](class_checkbox.md) with index `option`.

----

|void| **set_option_values**(option\: [int](class_int.md), values\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_filedialog.md)

Sets the option values of the [OptionButton](class_optionbutton.md) with index `option`.

----

|void| **set_recent_list**(recents\: [PackedStringArray](class_packedstringarray.md)) |static| [🔗](class_filedialog.md)

Sets the list of recent directories, which is shared by all **FileDialog** nodes. Useful to restore the list of recents saved with [set_recent_list()](class_filedialog.md). This method can be called only from the main thread.

**Note:** **FileDialog** will update its internal [ItemList](class_itemlist.md) of recent directories when its visibility changes. Be sure to call this method earlier if you want your changes to have effect.

----

## Theme Property Descriptions

[Color](class_color.md) **file_disabled_color** = `Color(1, 1, 1, 0.25)` [🔗](class_filedialog.md)

The color tint for disabled files (when the **FileDialog** is used in open folder mode).

----

[Color](class_color.md) **file_icon_color** = `Color(1, 1, 1, 1)` [🔗](class_filedialog.md)

The color modulation applied to the file icon.

----

[Color](class_color.md) **folder_icon_color** = `Color(1, 1, 1, 1)` [🔗](class_filedialog.md)

The color modulation applied to the folder icon.

----

[int](class_int.md) **thumbnail_size** = `64` [🔗](class_filedialog.md)

The size of thumbnail icons when [DISPLAY_THUMBNAILS](class_filedialog.md) is enabled.

----

[Texture2D](class_texture2d.md) **back_folder** [🔗](class_filedialog.md)

Custom icon for the back arrow.

----

[Texture2D](class_texture2d.md) **create_folder** [🔗](class_filedialog.md)

Custom icon for the create folder button.

----

[Texture2D](class_texture2d.md) **favorite** [🔗](class_filedialog.md)

Custom icon for favorite folder button.

----

[Texture2D](class_texture2d.md) **favorite_down** [🔗](class_filedialog.md)

Custom icon for button to move down a favorite entry.

----

[Texture2D](class_texture2d.md) **favorite_up** [🔗](class_filedialog.md)

Custom icon for button to move up a favorite entry.

----

[Texture2D](class_texture2d.md) **file** [🔗](class_filedialog.md)

Custom icon for files.

----

[Texture2D](class_texture2d.md) **file_thumbnail** [🔗](class_filedialog.md)

Icon for files when in thumbnail mode.

----

[Texture2D](class_texture2d.md) **folder** [🔗](class_filedialog.md)

Custom icon for folders.

----

[Texture2D](class_texture2d.md) **folder_thumbnail** [🔗](class_filedialog.md)

Icon for folders when in thumbnail mode.

----

[Texture2D](class_texture2d.md) **forward_folder** [🔗](class_filedialog.md)

Custom icon for the forward arrow.

----

[Texture2D](class_texture2d.md) **list_mode** [🔗](class_filedialog.md)

Icon for the button that enables list mode.

----

[Texture2D](class_texture2d.md) **menu_copy_path** [🔗](class_filedialog.md)

Icon for the "Copy Path" context menu option.

----

[Texture2D](class_texture2d.md) **menu_delete** [🔗](class_filedialog.md)

Icon for the "Delete" context menu option.

----

[Texture2D](class_texture2d.md) **menu_new_folder** [🔗](class_filedialog.md)

Icon for the "New Folder..." context menu option. Usually it should be the same as [create_folder](class_filedialog.md); leave it empty if you want the context menu to show no icons.

----

[Texture2D](class_texture2d.md) **menu_open_bundle** [🔗](class_filedialog.md)

Icon for the "Show Package Contents" context menu option. The option only appears for macOS bundles.

----

[Texture2D](class_texture2d.md) **menu_refresh** [🔗](class_filedialog.md)

Icon for the "Refresh" context menu option. Usually it should be the same as [reload](class_filedialog.md); leave it empty if you want the context menu to show no icons.

----

[Texture2D](class_texture2d.md) **menu_show_in_file_manager** [🔗](class_filedialog.md)

Icon for the "Show in File Manager" context menu option.

----

[Texture2D](class_texture2d.md) **parent_folder** [🔗](class_filedialog.md)

Custom icon for the parent folder arrow.

----

[Texture2D](class_texture2d.md) **reload** [🔗](class_filedialog.md)

Custom icon for the reload button.

----

[Texture2D](class_texture2d.md) **sort** [🔗](class_filedialog.md)

Custom icon for the sorting options menu.

----

[Texture2D](class_texture2d.md) **thumbnail_mode** [🔗](class_filedialog.md)

Icon for the button that enables thumbnail mode.

----

[Texture2D](class_texture2d.md) **toggle_filename_filter** [🔗](class_filedialog.md)

Custom icon for the toggle button for the filter for file names.

----

[Texture2D](class_texture2d.md) **toggle_hidden** [🔗](class_filedialog.md)

Custom icon for the toggle hidden button.
