---
title: "Theme"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_theme.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_theme.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_theme.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 42225c259e6d22f040d499ce63571706adcefd1358e3f953711147bea0db726c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Theme

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A resource used for styling/skinning [Control](class_control.md)s and [Window](class_window.md)s.

## Description

A resource used for styling/skinning [Control](class_control.md) and [Window](class_window.md) nodes. While individual controls can be styled using their local theme overrides (see [Control.add_theme_color_override()](class_control.md)), theme resources allow you to store and apply the same settings across all controls sharing the same type (e.g. style all [Button](class_button.md)s the same). One theme resource can be used for the entire project, but you can also set a separate theme resource to a branch of control nodes. A theme resource assigned to a control applies to the control itself, as well as all of its direct and indirect children (as long as a chain of controls is uninterrupted).

Use [ProjectSettings.gui/theme/custom](class_projectsettings.md) to set up a project-scope theme that will be available to every control in your project.

Use [Control.theme](class_control.md) of any control node to set up a theme that will be available to that control and all of its direct and indirect children.

## Tutorials

- [GUI skinning](../tutorials/ui/gui_skinning.md)

- [Using the theme editor](../tutorials/ui/gui_using_theme_editor.md)

## Properties

| [float](class_float.md) | [default_base_scale](class_theme.md) | `0.0` |
| --- | --- | --- |
| [Font](class_font.md) | [default_font](class_theme.md) |  |
| [int](class_int.md) | [default_font_size](class_theme.md) | `-1` |

## Methods

| \|void\| | [add_type](class_theme.md)(theme_type\: [StringName](class_stringname.md)) |
| --- | --- |
| \|void\| | [clear](class_theme.md)() |
| \|void\| | [clear_color](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [clear_constant](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [clear_font](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [clear_font_size](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [clear_icon](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [clear_sound](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [clear_stylebox](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [clear_theme_item](class_theme.md)(data_type\: [DataType](class_theme.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [clear_type_variation](class_theme.md)(theme_type\: [StringName](class_stringname.md)) |
| [Color](class_color.md) | [get_color](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_color_list](class_theme.md)(theme_type\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_color_type_list](class_theme.md)() \|const\| |
| [int](class_int.md) | [get_constant](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_constant_list](class_theme.md)(theme_type\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_constant_type_list](class_theme.md)() \|const\| |
| [Font](class_font.md) | [get_font](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_font_list](class_theme.md)(theme_type\: [String](class_string.md)) \|const\| |
| [int](class_int.md) | [get_font_size](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_font_size_list](class_theme.md)(theme_type\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_font_size_type_list](class_theme.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_font_type_list](class_theme.md)() \|const\| |
| [Texture2D](class_texture2d.md) | [get_icon](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_icon_list](class_theme.md)(theme_type\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_icon_type_list](class_theme.md)() \|const\| |
| [AudioStream](class_audiostream.md) | [get_sound](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_sound_list](class_theme.md)(theme_type\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_sound_type_list](class_theme.md)() \|const\| |
| [StyleBox](class_stylebox.md) | [get_stylebox](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_stylebox_list](class_theme.md)(theme_type\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_stylebox_type_list](class_theme.md)() \|const\| |
| [Variant](class_variant.md) | [get_theme_item](class_theme.md)(data_type\: [DataType](class_theme.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_theme_item_list](class_theme.md)(data_type\: [DataType](class_theme.md), theme_type\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_theme_item_type_list](class_theme.md)(data_type\: [DataType](class_theme.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_type_list](class_theme.md)() \|const\| |
| [StringName](class_stringname.md) | [get_type_variation_base](class_theme.md)(theme_type\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_type_variation_list](class_theme.md)(base_type\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_color](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_constant](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_default_base_scale](class_theme.md)() \|const\| |
| [bool](class_bool.md) | [has_default_font](class_theme.md)() \|const\| |
| [bool](class_bool.md) | [has_default_font_size](class_theme.md)() \|const\| |
| [bool](class_bool.md) | [has_font](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_font_size](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_icon](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_sound](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_stylebox](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_theme_item](class_theme.md)(data_type\: [DataType](class_theme.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_type_variation](class_theme.md)(theme_type\: [StringName](class_stringname.md), base_type\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [merge_with](class_theme.md)(other\: [Theme](class_theme.md)) |
| \|void\| | [remove_type](class_theme.md)(theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [rename_color](class_theme.md)(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [rename_constant](class_theme.md)(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [rename_font](class_theme.md)(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [rename_font_size](class_theme.md)(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [rename_icon](class_theme.md)(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [rename_sound](class_theme.md)(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [rename_stylebox](class_theme.md)(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [rename_theme_item](class_theme.md)(data_type\: [DataType](class_theme.md), old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [rename_type](class_theme.md)(old_theme_type\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |
| \|void\| | [set_color](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), color\: [Color](class_color.md)) |
| \|void\| | [set_constant](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), constant\: [int](class_int.md)) |
| \|void\| | [set_font](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), font\: [Font](class_font.md)) |
| \|void\| | [set_font_size](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), font_size\: [int](class_int.md)) |
| \|void\| | [set_icon](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), texture\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_sound](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), sound\: [AudioStream](class_audiostream.md)) |
| \|void\| | [set_stylebox](class_theme.md)(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), texture\: [StyleBox](class_stylebox.md)) |
| \|void\| | [set_theme_item](class_theme.md)(data_type\: [DataType](class_theme.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_type_variation](class_theme.md)(theme_type\: [StringName](class_stringname.md), base_type\: [StringName](class_stringname.md)) |

----

## Enumerations

enum **DataType**: [🔗](class_theme.md)

[DataType](class_theme.md) **DATA_TYPE_COLOR** = `0`

Theme's [Color](class_color.md) item type.

[DataType](class_theme.md) **DATA_TYPE_CONSTANT** = `1`

Theme's constant item type.

[DataType](class_theme.md) **DATA_TYPE_FONT** = `2`

Theme's [Font](class_font.md) item type.

[DataType](class_theme.md) **DATA_TYPE_FONT_SIZE** = `3`

Theme's font size item type.

[DataType](class_theme.md) **DATA_TYPE_ICON** = `4`

Theme's icon [Texture2D](class_texture2d.md) item type.

[DataType](class_theme.md) **DATA_TYPE_STYLEBOX** = `5`

Theme's [StyleBox](class_stylebox.md) item type.

[DataType](class_theme.md) **DATA_TYPE_SOUND** = `6`

Theme's [AudioStream](class_audiostream.md) item type.

[DataType](class_theme.md) **DATA_TYPE_MAX** = `7`

Maximum value for the DataType enum.

----

## Property Descriptions

[float](class_float.md) **default_base_scale** = `0.0` [🔗](class_theme.md)

- |void| **set_default_base_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_default_base_scale**()

The default base scale factor of this theme resource. Used by some controls to scale their visual properties based on the global scale factor. If this value is set to `0.0`, the global scale factor is used (see [ThemeDB.fallback_base_scale](class_themedb.md)).

Use [has_default_base_scale()](class_theme.md) to check if this value is valid.

----

[Font](class_font.md) **default_font** [🔗](class_theme.md)

- |void| **set_default_font**(value\: [Font](class_font.md))
- [Font](class_font.md) **get_default_font**()

The default font of this theme resource. Used as the default value when trying to fetch a font resource that doesn't exist in this theme or is in invalid state. If the default font is also missing or invalid, the engine fallback value is used (see [ThemeDB.fallback_font](class_themedb.md)).

Use [has_default_font()](class_theme.md) to check if this value is valid.

----

[int](class_int.md) **default_font_size** = `-1` [🔗](class_theme.md)

- |void| **set_default_font_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_default_font_size**()

The default font size of this theme resource. Used as the default value when trying to fetch a font size value that doesn't exist in this theme or is in invalid state. If the default font size is also missing or invalid, the engine fallback value is used (see [ThemeDB.fallback_font_size](class_themedb.md)).

Values below `1` are invalid and can be used to unset the property. Use [has_default_font_size()](class_theme.md) to check if this value is valid.

----

## Method Descriptions

|void| **add_type**(theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Adds an empty theme type for every valid data type.

**Note:** Empty types are not saved with the theme. This method only exists to perform in-memory changes to the resource. Use available `set_*` methods to add theme items.

----

|void| **clear**() [🔗](class_theme.md)

Removes all the theme properties defined on the theme resource.

----

|void| **clear_color**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Removes the [Color](class_color.md) property defined by `name` and `theme_type`, if it exists.

Fails if it doesn't exist. Use [has_color()](class_theme.md) to check for existence.

----

|void| **clear_constant**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Removes the constant property defined by `name` and `theme_type`, if it exists.

Fails if it doesn't exist. Use [has_constant()](class_theme.md) to check for existence.

----

|void| **clear_font**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Removes the [Font](class_font.md) property defined by `name` and `theme_type`, if it exists.

Fails if it doesn't exist. Use [has_font()](class_theme.md) to check for existence.

----

|void| **clear_font_size**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Removes the font size property defined by `name` and `theme_type`, if it exists.

Fails if it doesn't exist. Use [has_font_size()](class_theme.md) to check for existence.

----

|void| **clear_icon**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Removes the icon property defined by `name` and `theme_type`, if it exists.

Fails if it doesn't exist. Use [has_icon()](class_theme.md) to check for existence.

----

|void| **clear_sound**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Removes the sound property defined by `name` and `theme_type`, if it exists.

Fails if it doesn't exist. Use [has_sound()](class_theme.md) to check for existence.

----

|void| **clear_stylebox**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Removes the [StyleBox](class_stylebox.md) property defined by `name` and `theme_type`, if it exists.

Fails if it doesn't exist. Use [has_stylebox()](class_theme.md) to check for existence.

----

|void| **clear_theme_item**(data_type\: [DataType](class_theme.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Removes the theme property of `data_type` defined by `name` and `theme_type`, if it exists.

Fails if it doesn't exist. Use [has_theme_item()](class_theme.md) to check for existence.

**Note:** This method is analogous to calling the corresponding data type specific method, but can be used for more generalized logic.

----

|void| **clear_type_variation**(theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Unmarks `theme_type` as being a variation of another theme type. See [set_type_variation()](class_theme.md).

----

[Color](class_color.md) **get_color**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns the [Color](class_color.md) property defined by `name` and `theme_type`, if it exists.

Returns the default color value if the property doesn't exist. Use [has_color()](class_theme.md) to check for existence.

----

[PackedStringArray](class_packedstringarray.md) **get_color_list**(theme_type\: [String](class_string.md)) |const| [🔗](class_theme.md)

Returns a list of names for [Color](class_color.md) properties defined with `theme_type`. Use [get_color_type_list()](class_theme.md) to get a list of possible theme type names.

----

[PackedStringArray](class_packedstringarray.md) **get_color_type_list**() |const| [🔗](class_theme.md)

Returns a list of all unique theme type names for [Color](class_color.md) properties. Use [get_type_list()](class_theme.md) to get a list of all unique theme types.

----

[int](class_int.md) **get_constant**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns the constant property defined by `name` and `theme_type`, if it exists.

Returns `0` if the property doesn't exist. Use [has_constant()](class_theme.md) to check for existence.

----

[PackedStringArray](class_packedstringarray.md) **get_constant_list**(theme_type\: [String](class_string.md)) |const| [🔗](class_theme.md)

Returns a list of names for constant properties defined with `theme_type`. Use [get_constant_type_list()](class_theme.md) to get a list of possible theme type names.

----

[PackedStringArray](class_packedstringarray.md) **get_constant_type_list**() |const| [🔗](class_theme.md)

Returns a list of all unique theme type names for constant properties. Use [get_type_list()](class_theme.md) to get a list of all unique theme types.

----

[Font](class_font.md) **get_font**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns the [Font](class_font.md) property defined by `name` and `theme_type`, if it exists.

Returns the default theme font if the property doesn't exist and the default theme font is set up (see [default_font](class_theme.md)). Use [has_font()](class_theme.md) to check for existence of the property and [has_default_font()](class_theme.md) to check for existence of the default theme font.

Returns the engine fallback font value, if neither exist (see [ThemeDB.fallback_font](class_themedb.md)).

----

[PackedStringArray](class_packedstringarray.md) **get_font_list**(theme_type\: [String](class_string.md)) |const| [🔗](class_theme.md)

Returns a list of names for [Font](class_font.md) properties defined with `theme_type`. Use [get_font_type_list()](class_theme.md) to get a list of possible theme type names.

----

[int](class_int.md) **get_font_size**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns the font size property defined by `name` and `theme_type`, if it exists.

Returns the default theme font size if the property doesn't exist and the default theme font size is set up (see [default_font_size](class_theme.md)). Use [has_font_size()](class_theme.md) to check for existence of the property and [has_default_font_size()](class_theme.md) to check for existence of the default theme font.

Returns the engine fallback font size value, if neither exist (see [ThemeDB.fallback_font_size](class_themedb.md)).

----

[PackedStringArray](class_packedstringarray.md) **get_font_size_list**(theme_type\: [String](class_string.md)) |const| [🔗](class_theme.md)

Returns a list of names for font size properties defined with `theme_type`. Use [get_font_size_type_list()](class_theme.md) to get a list of possible theme type names.

----

[PackedStringArray](class_packedstringarray.md) **get_font_size_type_list**() |const| [🔗](class_theme.md)

Returns a list of all unique theme type names for font size properties. Use [get_type_list()](class_theme.md) to get a list of all unique theme types.

----

[PackedStringArray](class_packedstringarray.md) **get_font_type_list**() |const| [🔗](class_theme.md)

Returns a list of all unique theme type names for [Font](class_font.md) properties. Use [get_type_list()](class_theme.md) to get a list of all unique theme types.

----

[Texture2D](class_texture2d.md) **get_icon**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns the icon property defined by `name` and `theme_type`, if it exists.

Returns the engine fallback icon value if the property doesn't exist (see [ThemeDB.fallback_icon](class_themedb.md)). Use [has_icon()](class_theme.md) to check for existence.

----

[PackedStringArray](class_packedstringarray.md) **get_icon_list**(theme_type\: [String](class_string.md)) |const| [🔗](class_theme.md)

Returns a list of names for icon properties defined with `theme_type`. Use [get_icon_type_list()](class_theme.md) to get a list of possible theme type names.

----

[PackedStringArray](class_packedstringarray.md) **get_icon_type_list**() |const| [🔗](class_theme.md)

Returns a list of all unique theme type names for icon properties. Use [get_type_list()](class_theme.md) to get a list of all unique theme types.

----

[AudioStream](class_audiostream.md) **get_sound**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns the sound property defined by `name` and `theme_type`, if it exists.

Returns the engine fallback sound value if the property doesn't exist (see [ThemeDB.fallback_sound](class_themedb.md)). Use [has_sound()](class_theme.md) to check for existence.

----

[PackedStringArray](class_packedstringarray.md) **get_sound_list**(theme_type\: [String](class_string.md)) |const| [🔗](class_theme.md)

Returns a list of names for sound properties defined with `theme_type`. Use [get_sound_type_list()](class_theme.md) to get a list of possible theme type names.

----

[PackedStringArray](class_packedstringarray.md) **get_sound_type_list**() |const| [🔗](class_theme.md)

Returns a list of all unique theme type names for sound properties. Use [get_type_list()](class_theme.md) to get a list of all unique theme types.

----

[StyleBox](class_stylebox.md) **get_stylebox**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns the [StyleBox](class_stylebox.md) property defined by `name` and `theme_type`, if it exists.

Returns the engine fallback stylebox value if the property doesn't exist (see [ThemeDB.fallback_stylebox](class_themedb.md)). Use [has_stylebox()](class_theme.md) to check for existence.

----

[PackedStringArray](class_packedstringarray.md) **get_stylebox_list**(theme_type\: [String](class_string.md)) |const| [🔗](class_theme.md)

Returns a list of names for [StyleBox](class_stylebox.md) properties defined with `theme_type`. Use [get_stylebox_type_list()](class_theme.md) to get a list of possible theme type names.

----

[PackedStringArray](class_packedstringarray.md) **get_stylebox_type_list**() |const| [🔗](class_theme.md)

Returns a list of all unique theme type names for [StyleBox](class_stylebox.md) properties. Use [get_type_list()](class_theme.md) to get a list of all unique theme types.

----

[Variant](class_variant.md) **get_theme_item**(data_type\: [DataType](class_theme.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns the theme property of `data_type` defined by `name` and `theme_type`, if it exists.

Returns the engine fallback value if the property doesn't exist (see [ThemeDB](class_themedb.md)). Use [has_theme_item()](class_theme.md) to check for existence.

**Note:** This method is analogous to calling the corresponding data type specific method, but can be used for more generalized logic.

----

[PackedStringArray](class_packedstringarray.md) **get_theme_item_list**(data_type\: [DataType](class_theme.md), theme_type\: [String](class_string.md)) |const| [🔗](class_theme.md)

Returns a list of names for properties of `data_type` defined with `theme_type`. Use [get_theme_item_type_list()](class_theme.md) to get a list of possible theme type names.

**Note:** This method is analogous to calling the corresponding data type specific method, but can be used for more generalized logic.

----

[PackedStringArray](class_packedstringarray.md) **get_theme_item_type_list**(data_type\: [DataType](class_theme.md)) |const| [🔗](class_theme.md)

Returns a list of all unique theme type names for `data_type` properties. Use [get_type_list()](class_theme.md) to get a list of all unique theme types.

**Note:** This method is analogous to calling the corresponding data type specific method, but can be used for more generalized logic.

----

[PackedStringArray](class_packedstringarray.md) **get_type_list**() |const| [🔗](class_theme.md)

Returns a list of all unique theme type names. Use the appropriate `get_*_type_list` method to get a list of unique theme types for a single data type.

----

[StringName](class_stringname.md) **get_type_variation_base**(theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns the name of the base theme type if `theme_type` is a valid variation type. Returns an empty string otherwise.

----

[PackedStringArray](class_packedstringarray.md) **get_type_variation_list**(base_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns a list of all type variations for the given `base_type`.

----

[bool](class_bool.md) **has_color**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns `true` if the [Color](class_color.md) property defined by `name` and `theme_type` exists.

Returns `false` if it doesn't exist. Use [set_color()](class_theme.md) to define it.

----

[bool](class_bool.md) **has_constant**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns `true` if the constant property defined by `name` and `theme_type` exists.

Returns `false` if it doesn't exist. Use [set_constant()](class_theme.md) to define it.

----

[bool](class_bool.md) **has_default_base_scale**() |const| [🔗](class_theme.md)

Returns `true` if [default_base_scale](class_theme.md) has a valid value.

Returns `false` if it doesn't. The value must be greater than `0.0` to be considered valid.

----

[bool](class_bool.md) **has_default_font**() |const| [🔗](class_theme.md)

Returns `true` if [default_font](class_theme.md) has a valid value.

Returns `false` if it doesn't.

----

[bool](class_bool.md) **has_default_font_size**() |const| [🔗](class_theme.md)

Returns `true` if [default_font_size](class_theme.md) has a valid value.

Returns `false` if it doesn't. The value must be greater than `0` to be considered valid.

----

[bool](class_bool.md) **has_font**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns `true` if the [Font](class_font.md) property defined by `name` and `theme_type` exists, or if the default theme font is set up (see [has_default_font()](class_theme.md)).

Returns `false` if neither exist. Use [set_font()](class_theme.md) to define the property.

----

[bool](class_bool.md) **has_font_size**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns `true` if the font size property defined by `name` and `theme_type` exists, or if the default theme font size is set up (see [has_default_font_size()](class_theme.md)).

Returns `false` if neither exist. Use [set_font_size()](class_theme.md) to define the property.

----

[bool](class_bool.md) **has_icon**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns `true` if the icon property defined by `name` and `theme_type` exists.

Returns `false` if it doesn't exist. Use [set_icon()](class_theme.md) to define it.

----

[bool](class_bool.md) **has_sound**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns `true` if the sound property defined by `name` and `theme_type` exists.

Returns `false` if it doesn't exist. Use [set_sound()](class_theme.md) to define it.

----

[bool](class_bool.md) **has_stylebox**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns `true` if the [StyleBox](class_stylebox.md) property defined by `name` and `theme_type` exists.

Returns `false` if it doesn't exist. Use [set_stylebox()](class_theme.md) to define it.

----

[bool](class_bool.md) **has_theme_item**(data_type\: [DataType](class_theme.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns `true` if the theme property of `data_type` defined by `name` and `theme_type` exists.

Returns `false` if it doesn't exist. Use [set_theme_item()](class_theme.md) to define it.

**Note:** This method is analogous to calling the corresponding data type specific method, but can be used for more generalized logic.

----

[bool](class_bool.md) **is_type_variation**(theme_type\: [StringName](class_stringname.md), base_type\: [StringName](class_stringname.md)) |const| [🔗](class_theme.md)

Returns `true` if `theme_type` is marked as a variation of `base_type`.

----

|void| **merge_with**(other\: [Theme](class_theme.md)) [🔗](class_theme.md)

Adds missing and overrides existing definitions with values from the `other` theme resource.

**Note:** This modifies the current theme. If you want to merge two themes together without modifying either one, create a new empty theme and merge the other two into it one after another.

----

|void| **remove_type**(theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Removes the theme type, gracefully discarding defined theme items. If the type is a variation, this information is also erased. If the type is a base for type variations, those variations lose their base.

----

|void| **rename_color**(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Renames the [Color](class_color.md) property defined by `old_name` and `theme_type` to `name`, if it exists.

Fails if it doesn't exist, or if a similar property with the new name already exists. Use [has_color()](class_theme.md) to check for existence, and [clear_color()](class_theme.md) to remove the existing property.

----

|void| **rename_constant**(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Renames the constant property defined by `old_name` and `theme_type` to `name`, if it exists.

Fails if it doesn't exist, or if a similar property with the new name already exists. Use [has_constant()](class_theme.md) to check for existence, and [clear_constant()](class_theme.md) to remove the existing property.

----

|void| **rename_font**(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Renames the [Font](class_font.md) property defined by `old_name` and `theme_type` to `name`, if it exists.

Fails if it doesn't exist, or if a similar property with the new name already exists. Use [has_font()](class_theme.md) to check for existence, and [clear_font()](class_theme.md) to remove the existing property.

----

|void| **rename_font_size**(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Renames the font size property defined by `old_name` and `theme_type` to `name`, if it exists.

Fails if it doesn't exist, or if a similar property with the new name already exists. Use [has_font_size()](class_theme.md) to check for existence, and [clear_font_size()](class_theme.md) to remove the existing property.

----

|void| **rename_icon**(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Renames the icon property defined by `old_name` and `theme_type` to `name`, if it exists.

Fails if it doesn't exist, or if a similar property with the new name already exists. Use [has_icon()](class_theme.md) to check for existence, and [clear_icon()](class_theme.md) to remove the existing property.

----

|void| **rename_sound**(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Renames the sound property defined by `old_name` and `theme_type` to `name`, if it exists.

Fails if it doesn't exist, or if a similar property with the new name already exists. Use [has_sound()](class_theme.md) to check for existence, and [clear_sound()](class_theme.md) to remove the existing property.

----

|void| **rename_stylebox**(old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Renames the [StyleBox](class_stylebox.md) property defined by `old_name` and `theme_type` to `name`, if it exists.

Fails if it doesn't exist, or if a similar property with the new name already exists. Use [has_stylebox()](class_theme.md) to check for existence, and [clear_stylebox()](class_theme.md) to remove the existing property.

----

|void| **rename_theme_item**(data_type\: [DataType](class_theme.md), old_name\: [StringName](class_stringname.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Renames the theme property of `data_type` defined by `old_name` and `theme_type` to `name`, if it exists.

Fails if it doesn't exist, or if a similar property with the new name already exists. Use [has_theme_item()](class_theme.md) to check for existence, and [clear_theme_item()](class_theme.md) to remove the existing property.

**Note:** This method is analogous to calling the corresponding data type specific method, but can be used for more generalized logic.

----

|void| **rename_type**(old_theme_type\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Renames the theme type `old_theme_type` to `theme_type`, if the old type exists and the new one doesn't exist.

**Note:** Renaming a theme type to an empty name or a variation to a type associated with a built-in class removes type variation connections in a way that cannot be undone by reversing the rename alone.

----

|void| **set_color**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), color\: [Color](class_color.md)) [🔗](class_theme.md)

Creates or changes the value of the [Color](class_color.md) property defined by `name` and `theme_type`. Use [clear_color()](class_theme.md) to remove the property.

----

|void| **set_constant**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), constant\: [int](class_int.md)) [🔗](class_theme.md)

Creates or changes the value of the constant property defined by `name` and `theme_type`. Use [clear_constant()](class_theme.md) to remove the property.

----

|void| **set_font**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), font\: [Font](class_font.md)) [🔗](class_theme.md)

Creates or changes the value of the [Font](class_font.md) property defined by `name` and `theme_type`. Use [clear_font()](class_theme.md) to remove the property.

----

|void| **set_font_size**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), font_size\: [int](class_int.md)) [🔗](class_theme.md)

Creates or changes the value of the font size property defined by `name` and `theme_type`. Use [clear_font_size()](class_theme.md) to remove the property.

----

|void| **set_icon**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_theme.md)

Creates or changes the value of the icon property defined by `name` and `theme_type`. Use [clear_icon()](class_theme.md) to remove the property.

----

|void| **set_sound**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), sound\: [AudioStream](class_audiostream.md)) [🔗](class_theme.md)

Creates or changes the value of the sound property defined by `name` and `theme_type`. Use [clear_sound()](class_theme.md) to remove the property.

----

|void| **set_stylebox**(name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), texture\: [StyleBox](class_stylebox.md)) [🔗](class_theme.md)

Creates or changes the value of the [StyleBox](class_stylebox.md) property defined by `name` and `theme_type`. Use [clear_stylebox()](class_theme.md) to remove the property.

----

|void| **set_theme_item**(data_type\: [DataType](class_theme.md), name\: [StringName](class_stringname.md), theme_type\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_theme.md)

Creates or changes the value of the theme property of `data_type` defined by `name` and `theme_type`. Use [clear_theme_item()](class_theme.md) to remove the property.

Fails if the `value` type is not accepted by `data_type`.

**Note:** This method is analogous to calling the corresponding data type specific method, but can be used for more generalized logic.

----

|void| **set_type_variation**(theme_type\: [StringName](class_stringname.md), base_type\: [StringName](class_stringname.md)) [🔗](class_theme.md)

Marks `theme_type` as a variation of `base_type`.

This adds `theme_type` as a suggested option for [Control.theme_type_variation](class_control.md) on a [Control](class_control.md) that is of the `base_type` class.

Variations can also be nested, i.e. `base_type` can be another variation. If a chain of variations ends with a `base_type` matching the class of the [Control](class_control.md), the whole chain is going to be suggested as options.
