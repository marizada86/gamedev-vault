---
title: "MarginContainer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_margincontainer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_margincontainer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_margincontainer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4a6913ee48d4cbb2bd32e0aee454c531e913f20c68319db41fb37975523d8dff
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MarginContainer

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [EditorDock](class_editordock.md)

A container that keeps a margin around its child controls.

## Description

**MarginContainer** adds an adjustable margin on each side of its child controls. The margins are added around all children, not around each individual one. To control the **MarginContainer**'s margins, use the `margin_*` theme properties listed below.

**Note:** The margin sizes are theme overrides, not normal properties. This is an example of how to change them in code:

```gdscript
# This code sample assumes the current script is extending MarginContainer.
var margin_value = 100
add_theme_constant_override("margin_top", margin_value)
add_theme_constant_override("margin_left", margin_value)
add_theme_constant_override("margin_bottom", margin_value)
add_theme_constant_override("margin_right", margin_value)
```

```csharp
// This code sample assumes the current script is extending MarginContainer.
int marginValue = 100;
AddThemeConstantOverride("margin_top", marginValue);
AddThemeConstantOverride("margin_left", marginValue);
AddThemeConstantOverride("margin_bottom", marginValue);
AddThemeConstantOverride("margin_right", marginValue);
```

## Tutorials

- [Using Containers](../tutorials/ui/gui_containers.md)

## Theme Properties

| [int](class_int.md) | [margin_bottom](class_margincontainer.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [margin_left](class_margincontainer.md) | `0` |
| [int](class_int.md) | [margin_right](class_margincontainer.md) | `0` |
| [int](class_int.md) | [margin_top](class_margincontainer.md) | `0` |

----

## Theme Property Descriptions

[int](class_int.md) **margin_bottom** = `0` [🔗](class_margincontainer.md)

Offsets towards the inside direct children of the container by this amount of pixels from the bottom.

----

[int](class_int.md) **margin_left** = `0` [🔗](class_margincontainer.md)

Offsets towards the inside direct children of the container by this amount of pixels from the left.

----

[int](class_int.md) **margin_right** = `0` [🔗](class_margincontainer.md)

Offsets towards the inside direct children of the container by this amount of pixels from the right.

----

[int](class_int.md) **margin_top** = `0` [🔗](class_margincontainer.md)

Offsets towards the inside direct children of the container by this amount of pixels from the top.
