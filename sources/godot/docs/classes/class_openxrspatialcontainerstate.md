---
title: "OpenXRSpatialContainerState"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcontainerstate.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcontainerstate.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcontainerstate.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 15256399c88c5a4e18f5dc80d616e0ee33371687858312c4e312b6a322b46d62
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialContainerState

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An object representing the state of an OpenXR spatial container.

## Description

The **OpenXRSpatialContainerState** object holds information about the current state of a spatial container, including its visibility, interactability, and bounds mode.

## Methods

| [BoundsMode](class_openxrspatialcontainerstate.md) | [get_bounds_mode](class_openxrspatialcontainerstate.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_interactable](class_openxrspatialcontainerstate.md)() \|const\| |
| [bool](class_bool.md) | [is_visible](class_openxrspatialcontainerstate.md)() \|const\| |

----

## Enumerations

enum **BoundsMode**: [🔗](class_openxrspatialcontainerstate.md)

[BoundsMode](class_openxrspatialcontainerstate.md) **BOUNDS_MODE_BOUNDED** = `0`

The spatial container is in bounded mode.

[BoundsMode](class_openxrspatialcontainerstate.md) **BOUNDS_MODE_IMMERSIVE** = `1`

The spatial container is in immersive mode.

----

## Method Descriptions

[BoundsMode](class_openxrspatialcontainerstate.md) **get_bounds_mode**() |const| [🔗](class_openxrspatialcontainerstate.md)

Returns the current bounds mode of the spatial container.

----

[bool](class_bool.md) **is_interactable**() |const| [🔗](class_openxrspatialcontainerstate.md)

Returns the current interactability of the spatial container.

----

[bool](class_bool.md) **is_visible**() |const| [🔗](class_openxrspatialcontainerstate.md)

Returns the current visibility state of the spatial container.
