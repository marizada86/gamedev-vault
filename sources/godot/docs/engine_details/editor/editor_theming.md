---
title: "Editor theming"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/editor/editor_theming.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/editor/editor_theming.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/editor/editor_theming.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 11e9f87d7bf8023054b98165f2226e19d23f61a2a2b74b6385591c756705de12
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Editor theming

The editor has two default theme styles: **Modern**, the default starting with
version 4.6; and **Classic**, dating back to version 4.0. Each has a different
way to handle the presentation of the UI to the user, with the former focusing
on having clear, less noisy visuals.

## Scroll hints

Scroll hints were introduced with the Modern theme as a less distracting
alternative to background panels. They are used to show that more content is
available if the user scrolls in the direction the hint is pointing, while also
helping to visually delimit different UI elements:

*[image not included]*

They should be exclusively used in the Modern theme, and only under the
following conditions:

1. A background panel must not be present.
2. Both sides of the hint (depending if it's horizontal or vertical) should
   touch the borders of the UI element they are inside of.
3. There must be other UI elements on the other side of the hint.

*[image not included]*

To help with the second rule, UI elements that will be using scroll hints are
placed inside [MarginContainers](../../classes/class_margincontainer.md), those being set
with a specific theme variation that extrudes the contents outside the
container. There are multiple variations made for different border sizes, which
can be found in
[the file for the Modern theme](https://github.com/godotengine/godot/blob/master/editor/themes/theme_modern.cpp),
with the name pattern `NoBorder*`.

> **Note**
> The theme variations are only set in the Modern theme, allowing for them to
> be ignored in the Classic theme, which relies on borders.

## Background panels

Background panels are frequently used in the Classic theme to demarcate UI
content, but they still have uses in the Modern theme as well. Mostly, when
scrollable content doesn't fit all the three rules, but also when there are
multiple scrollables next to each other. For example, the FileSystem dock in
split mode:

*[image not included]*

In the Classic theme, nothing else needs to be done for the panels to show.
In the Modern theme, panels are themed with
[StyleBoxEmpty](../../classes/class_styleboxempty.md) (a style that doesn't display
anything), so a theme variation needs to be applied to them in order for panels
to be visible. There are variations for each UI element that contains a panel,
also found in
[the file for the Modern theme](https://github.com/godotengine/godot/blob/master/editor/themes/theme_modern.cpp),
with the name pattern `*Secondary`.

> **Note**
> Just like the variations for scroll hints, these are only set in the Modern
> theme, being ignored in the Classic theme, which just makes use of the
> default panels.
