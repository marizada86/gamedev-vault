---
title: "FoldableGroup"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_foldablegroup.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_foldablegroup.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_foldablegroup.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 94f9044c91117b049764b7db840eacf4012de5fac13ccbaf74ba5589b4c88d3b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FoldableGroup

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A group of foldable containers that doesn't allow more than one container to be expanded at a time.

## Description

A group of [FoldableContainer](class_foldablecontainer.md)-derived nodes. Only one container can be expanded at a time.

## Properties

| [bool](class_bool.md) | [allow_folding_all](class_foldablegroup.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | resource_local_to_scene | `true` (overrides [Resource](class_resource.md)) |

## Methods

| [Array](class_array.md)\[[FoldableContainer](class_foldablecontainer.md)\] | [get_containers](class_foldablegroup.md)() \|const\| |
| --- | --- |
| [FoldableContainer](class_foldablecontainer.md) | [get_expanded_container](class_foldablegroup.md)() \|const\| |

----

## Signals

**expanded**(container\: [FoldableContainer](class_foldablecontainer.md)) [🔗](class_foldablegroup.md)

Emitted when one of the containers of the group is expanded.

----

## Property Descriptions

[bool](class_bool.md) **allow_folding_all** = `false` [🔗](class_foldablegroup.md)

- |void| **set_allow_folding_all**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_allow_folding_all**()

If `true`, it is possible to fold all containers in this FoldableGroup.

----

## Method Descriptions

[Array](class_array.md)\[[FoldableContainer](class_foldablecontainer.md)\] **get_containers**() |const| [🔗](class_foldablegroup.md)

Returns an [Array](class_array.md) of [FoldableContainer](class_foldablecontainer.md)s that have this as their FoldableGroup (see [FoldableContainer.foldable_group](class_foldablecontainer.md)). This is equivalent to [ButtonGroup](class_buttongroup.md) but for FoldableContainers.

----

[FoldableContainer](class_foldablecontainer.md) **get_expanded_container**() |const| [🔗](class_foldablegroup.md)

Returns the current expanded container.
