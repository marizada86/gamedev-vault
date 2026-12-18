---
title: "User interface (UI)"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/ui/index.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/ui/index.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/ui/
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 775c9d4c76f37b31a14eaf48c8d6756a3ba86b790d3e0f3f711e1d3c78584f8c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# User interface (UI)

In this section of the tutorial, we explain the basics of creating a graphical
user interface (GUI) in Godot.

## UI building blocks

Like everything else in Godot, the user interface is built using nodes, specifically
[Control](../../classes/class_control.md) nodes. There are many different types of controls
which are useful for creating specific types of GUIs. For simplicity, we can
separate them into two groups: content and layout.

Typical content controls include:

* [Buttons](../../classes/class_button.md)
* [Labels](../../classes/class_label.md)
* [LineEdits](../../classes/class_lineedit.md) and [TextEdits](../../classes/class_textedit.md)

Typical layout controls include:

* [BoxContainers](../../classes/class_boxcontainer.md)
* [MarginContainers](../../classes/class_margincontainer.md)
* [ScrollContainers](../../classes/class_scrollcontainer.md)
* [TabContainers](../../classes/class_tabcontainer.md)
* [Popups](../../classes/class_popup.md)

The following pages explain the basics of using such controls.

## GUI skinning and themes

Godot features an in-depth skinning/theming system for control nodes. The pages in this section
explain the benefits of that system and how to set it up in your projects.

## Control node tutorials

The following articles cover specific details of using particular control nodes.

## Creating applications

Godot can also be used to create applications (rather than games).
