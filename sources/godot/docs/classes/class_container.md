---
title: "Container"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_container.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_container.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_container.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 44bb7b72e436dd0e1cb7ac0397a7b312a7879ab1e2719bc393e32171a0bd5e9f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Container

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [AspectRatioContainer](class_aspectratiocontainer.md), [BoxContainer](class_boxcontainer.md), [CenterContainer](class_centercontainer.md), [EditorProperty](class_editorproperty.md), [FlowContainer](class_flowcontainer.md), [FoldableContainer](class_foldablecontainer.md), [GraphElement](class_graphelement.md), [GridContainer](class_gridcontainer.md), [MarginContainer](class_margincontainer.md), [PanelContainer](class_panelcontainer.md), [ScrollContainer](class_scrollcontainer.md), [SplitContainer](class_splitcontainer.md), [SubViewportContainer](class_subviewportcontainer.md), [TabContainer](class_tabcontainer.md)

Base class for all GUI containers.

## Description

Base class for all GUI containers. A **Container** automatically arranges its child controls in a certain way. This class can be inherited to make custom container types.

## Tutorials

- [Using Containers](../tutorials/ui/gui_containers.md)

## Properties

| [bool](class_bool.md) | [accessibility_region](class_container.md) | `false` |
| --- | --- | --- |
| [MouseFilter](class_control.md) | mouse_filter | `1` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | propagate_maximum_size | `true` (overrides [Control](class_control.md)) |

## Methods

| [PackedInt32Array](class_packedint32array.md) | [_get_allowed_size_flags_horizontal](class_container.md)() \|virtual\| \|const\| |
| --- | --- |
| [PackedInt32Array](class_packedint32array.md) | [_get_allowed_size_flags_vertical](class_container.md)() \|virtual\| \|const\| |
| \|void\| | [fit_child_in_rect](class_container.md)(child\: [Control](class_control.md), rect\: [Rect2](class_rect2.md)) |
| \|void\| | [queue_sort](class_container.md)() |

----

## Signals

**pre_sort_children**() [🔗](class_container.md)

Emitted when children are going to be sorted.

----

**sort_children**() [🔗](class_container.md)

Emitted when sorting the children is needed.

----

## Constants

**NOTIFICATION_PRE_SORT_CHILDREN** = `50` [🔗](class_container.md)

Notification just before children are going to be sorted, in case there's something to process beforehand.

**NOTIFICATION_SORT_CHILDREN** = `51` [🔗](class_container.md)

Notification for when sorting the children, it must be obeyed immediately.

----

## Property Descriptions

[bool](class_bool.md) **accessibility_region** = `false` [🔗](class_container.md)

- |void| **set_accessibility_region**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_accessibility_region**()

If `true`, this container is marked as a region for accessibility. Use [Control.accessibility_name](class_control.md) to give the region a descriptive name. Screen readers can navigate between regions using landmark navigation.

----

## Method Descriptions

[PackedInt32Array](class_packedint32array.md) **_get_allowed_size_flags_horizontal**() |virtual| |const| [🔗](class_container.md)

Implement to return a list of allowed horizontal [SizeFlags](class_control.md) for child nodes. This doesn't technically prevent the usages of any other size flags, if your implementation requires that. This only limits the options available to the user in the Inspector dock.

**Note:** Having no size flags is equal to having [Control.SIZE_SHRINK_BEGIN](class_control.md). As such, this value is always implicitly allowed.

----

[PackedInt32Array](class_packedint32array.md) **_get_allowed_size_flags_vertical**() |virtual| |const| [🔗](class_container.md)

Implement to return a list of allowed vertical [SizeFlags](class_control.md) for child nodes. This doesn't technically prevent the usages of any other size flags, if your implementation requires that. This only limits the options available to the user in the Inspector dock.

**Note:** Having no size flags is equal to having [Control.SIZE_SHRINK_BEGIN](class_control.md). As such, this value is always implicitly allowed.

----

|void| **fit_child_in_rect**(child\: [Control](class_control.md), rect\: [Rect2](class_rect2.md)) [🔗](class_container.md)

Fit a child control in a given rect. This is mainly a helper for creating custom container classes.

----

|void| **queue_sort**() [🔗](class_container.md)

Queue resort of the contained children. This is called automatically anyway, but can be called upon request.
