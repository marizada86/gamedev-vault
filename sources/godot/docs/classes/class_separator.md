---
title: "Separator"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_separator.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_separator.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_separator.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 909897d59ce641c8fab0513b70393b2eeef5b93ace4b28643779477d2030901a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Separator

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [HSeparator](class_hseparator.md), [VSeparator](class_vseparator.md)

Abstract base class for separators.

## Description

Abstract base class for separators, used for separating other controls. **Separator**s are purely visual and normally drawn as a [StyleBoxLine](class_styleboxline.md).

## Theme Properties

| [int](class_int.md) | [separation](class_separator.md) | `0` |
| --- | --- | --- |
| [StyleBox](class_stylebox.md) | [separator](class_separator.md) |  |

----

## Theme Property Descriptions

[int](class_int.md) **separation** = `0` [🔗](class_separator.md)

The size of the area covered by the separator. Effectively works like a minimum width/height.

----

[StyleBox](class_stylebox.md) **separator** [🔗](class_separator.md)

The style for the separator line. Works best with [StyleBoxLine](class_styleboxline.md) (remember to enable [StyleBoxLine.vertical](class_styleboxline.md) for [VSeparator](class_vseparator.md)).
