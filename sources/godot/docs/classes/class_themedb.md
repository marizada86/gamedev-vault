---
title: "ThemeDB"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_themedb.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_themedb.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_themedb.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 96b050bf7f5d75a2b1703602848bcf12049ace9b63246f27854ff290eb87b247
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ThemeDB

**Inherits:** [Object](class_object.md)

A singleton that provides access to static information about [Theme](class_theme.md) resources used by the engine and by your project.

## Description

This singleton provides access to static information about [Theme](class_theme.md) resources used by the engine and by your projects. You can fetch the default engine theme, as well as your project configured theme.

**ThemeDB** also contains fallback values for theme properties.

## Properties

| [float](class_float.md) | [fallback_base_scale](class_themedb.md) | `1.0` |
| --- | --- | --- |
| [Font](class_font.md) | [fallback_font](class_themedb.md) |  |
| [int](class_int.md) | [fallback_font_size](class_themedb.md) | `16` |
| [Texture2D](class_texture2d.md) | [fallback_icon](class_themedb.md) |  |
| [AudioStream](class_audiostream.md) | [fallback_sound](class_themedb.md) |  |
| [StyleBox](class_stylebox.md) | [fallback_stylebox](class_themedb.md) |  |

## Methods

| [Theme](class_theme.md) | [get_default_theme](class_themedb.md)() |
| --- | --- |
| [Theme](class_theme.md) | [get_project_theme](class_themedb.md)() |

----

## Signals

**fallback_changed**() [🔗](class_themedb.md)

Emitted when one of the fallback values had been changed. Use it to refresh the look of controls that may rely on the fallback theme items.

----

## Property Descriptions

[float](class_float.md) **fallback_base_scale** = `1.0` [🔗](class_themedb.md)

- |void| **set_fallback_base_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_fallback_base_scale**()

The fallback base scale factor of every [Control](class_control.md) node and [Theme](class_theme.md) resource. Used when no other value is available to the control.

See also [Theme.default_base_scale](class_theme.md).

----

[Font](class_font.md) **fallback_font** [🔗](class_themedb.md)

- |void| **set_fallback_font**(value\: [Font](class_font.md))
- [Font](class_font.md) **get_fallback_font**()

The fallback font of every [Control](class_control.md) node and [Theme](class_theme.md) resource. Used when no other value is available to the control.

See also [Theme.default_font](class_theme.md).

----

[int](class_int.md) **fallback_font_size** = `16` [🔗](class_themedb.md)

- |void| **set_fallback_font_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_fallback_font_size**()

The fallback font size of every [Control](class_control.md) node and [Theme](class_theme.md) resource. Used when no other value is available to the control.

See also [Theme.default_font_size](class_theme.md).

----

[Texture2D](class_texture2d.md) **fallback_icon** [🔗](class_themedb.md)

- |void| **set_fallback_icon**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_fallback_icon**()

The fallback icon of every [Control](class_control.md) node and [Theme](class_theme.md) resource. Used when no other value is available to the control.

----

[AudioStream](class_audiostream.md) **fallback_sound** [🔗](class_themedb.md)

- |void| **set_fallback_sound**(value\: [AudioStream](class_audiostream.md))
- [AudioStream](class_audiostream.md) **get_fallback_sound**()

The fallback sound of every [Control](class_control.md) node and [Theme](class_theme.md) resource. Used when no other value is available to the control.

----

[StyleBox](class_stylebox.md) **fallback_stylebox** [🔗](class_themedb.md)

- |void| **set_fallback_stylebox**(value\: [StyleBox](class_stylebox.md))
- [StyleBox](class_stylebox.md) **get_fallback_stylebox**()

The fallback stylebox of every [Control](class_control.md) node and [Theme](class_theme.md) resource. Used when no other value is available to the control.

----

## Method Descriptions

[Theme](class_theme.md) **get_default_theme**() [🔗](class_themedb.md)

Returns a reference to the default engine [Theme](class_theme.md). This theme resource is responsible for the out-of-the-box look of [Control](class_control.md) nodes and cannot be overridden.

----

[Theme](class_theme.md) **get_project_theme**() [🔗](class_themedb.md)

Returns a reference to the custom project [Theme](class_theme.md). This theme resources allows to override the default engine theme for every control node in the project.

To set the project theme, see [ProjectSettings.gui/theme/custom](class_projectsettings.md).
