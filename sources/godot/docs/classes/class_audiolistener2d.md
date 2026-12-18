---
title: "AudioListener2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiolistener2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiolistener2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiolistener2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ab281cc7d6715c280da55d0aa8f1cd785e1828f9df519f82e8ed1bf5b287d3d4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioListener2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Overrides the location sounds are heard from.

## Description

Once added to the scene tree and enabled using [make_current()](class_audiolistener2d.md), this node will override the location sounds are heard from. Only one **AudioListener2D** can be current. Using [make_current()](class_audiolistener2d.md) will disable the previous **AudioListener2D**.

If there is no active **AudioListener2D** in the current [Viewport](class_viewport.md), center of the screen will be used as a hearing point for the audio. **AudioListener2D** needs to be inside [SceneTree](class_scenetree.md) to function.

## Methods

| \|void\| | [clear_current](class_audiolistener2d.md)() |
| --- | --- |
| [bool](class_bool.md) | [is_current](class_audiolistener2d.md)() \|const\| |
| \|void\| | [make_current](class_audiolistener2d.md)() |

----

## Method Descriptions

|void| **clear_current**() [🔗](class_audiolistener2d.md)

Disables the **AudioListener2D**. If it's not set as current, this method will have no effect.

----

[bool](class_bool.md) **is_current**() |const| [🔗](class_audiolistener2d.md)

Returns `true` if this **AudioListener2D** is currently active.

----

|void| **make_current**() [🔗](class_audiolistener2d.md)

Makes the **AudioListener2D** active, setting it as the hearing point for the sounds. If there is already another active **AudioListener2D**, it will be disabled.

This method will have no effect if the **AudioListener2D** is not added to [SceneTree](class_scenetree.md).
