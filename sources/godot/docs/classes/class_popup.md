---
title: "Popup"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_popup.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_popup.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_popup.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 676d2e0f888a3722014769b6ed169e06e60b499f5c65572904382dd82851a829
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Popup

**Inherits:** [Window](class_window.md) **<** [Viewport](class_viewport.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [PopupMenu](class_popupmenu.md), [PopupPanel](class_popuppanel.md)

Base class for contextual windows and panels with fixed position.

## Description

**Popup** is a base class for contextual windows and panels with fixed position. It's a modal by default (see [Window.popup_window](class_window.md)) and provides methods for implementing custom popup behavior.

**Note:** **Popup** is invisible by default. To make it visible, call one of the `popup_*` methods from [Window](class_window.md) on the node, such as [Window.popup_centered_clamped()](class_window.md).

## Properties

| [bool](class_bool.md) | borderless | `true` (overrides [Window](class_window.md)) |
| --- | --- | --- |
| [bool](class_bool.md) | maximize_disabled | `true` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | minimize_disabled | `true` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | popup_window | `true` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | popup_wm_hint | `true` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | transient | `true` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | unresizable | `true` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | visible | `false` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | wrap_controls | `true` (overrides [Window](class_window.md)) |

----

## Signals

**popup_hide**() [🔗](class_popup.md)

Emitted when the popup is hidden.
