---
title: "OpenXRAnchorTracker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxranchortracker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxranchortracker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxranchortracker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3d03bdf63d4e452e909e4429ac3d07003ee5eb98fd215051c8fe2a6c86ab3c65
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRAnchorTracker

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialEntityTracker](class_openxrspatialentitytracker.md) **<** [XRPositionalTracker](class_xrpositionaltracker.md) **<** [XRTracker](class_xrtracker.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Positional tracker for our spatial entity anchor extension.

## Description

Positional tracker for our OpenXR spatial entity anchor extension, it tracks a user defined location in real space and maps it to our virtual space.

## Properties

| [String](class_string.md) | [uuid](class_openxranchortracker.md) | `""` |
| --- | --- | --- |

## Methods

| [bool](class_bool.md) | [has_uuid](class_openxranchortracker.md)() \|const\| |
| --- | --- |

----

## Signals

**uuid_changed**() [🔗](class_openxranchortracker.md)

Emitted when the UUID for this anchor was changed.

----

## Property Descriptions

[String](class_string.md) **uuid** = `""` [🔗](class_openxranchortracker.md)

- |void| **set_uuid**(value\: [String](class_string.md))
- [String](class_string.md) **get_uuid**()

The UUID provided for persistent anchors.

----

## Method Descriptions

[bool](class_bool.md) **has_uuid**() |const| [🔗](class_openxranchortracker.md)

Returns `true` if a non-zero UUID is set.
