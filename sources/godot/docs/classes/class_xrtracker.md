---
title: "XRTracker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrtracker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrtracker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrtracker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ab193d6d3925fe77bd473f716a1f1dc9032568cf9c7b63072e9b29ebc003011e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRTracker

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [XRFaceTracker](class_xrfacetracker.md), [XRPositionalTracker](class_xrpositionaltracker.md)

A tracked object.

## Description

This object is the base of all XR trackers.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| [String](class_string.md) | [description](class_xrtracker.md) | `""` |
| --- | --- | --- |
| [StringName](class_stringname.md) | [name](class_xrtracker.md) | `&"Unknown"` |
| [TrackerType](class_xrserver.md) | [type](class_xrtracker.md) | `128` |

----

## Property Descriptions

[String](class_string.md) **description** = `""` [🔗](class_xrtracker.md)

- |void| **set_tracker_desc**(value\: [String](class_string.md))
- [String](class_string.md) **get_tracker_desc**()

The description of this tracker.

----

[StringName](class_stringname.md) **name** = `&"Unknown"` [🔗](class_xrtracker.md)

- |void| **set_tracker_name**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_tracker_name**()

The unique name of this tracker. The trackers that are available differ between various XR runtimes and can often be configured by the user. Godot maintains a number of reserved names that it expects the [XRInterface](class_xrinterface.md) to implement if applicable:

- `"head"` identifies the [XRPositionalTracker](class_xrpositionaltracker.md) of the player's head

- `"left_hand"` identifies the [XRControllerTracker](class_xrcontrollertracker.md) in the player's left hand

- `"right_hand"` identifies the [XRControllerTracker](class_xrcontrollertracker.md) in the player's right hand

- `"/user/hand_tracker/left"` identifies the [XRHandTracker](class_xrhandtracker.md) for the player's left hand

- `"/user/hand_tracker/right"` identifies the [XRHandTracker](class_xrhandtracker.md) for the player's right hand

- `"/user/body_tracker"` identifies the [XRBodyTracker](class_xrbodytracker.md) for the player's body

- `"/user/face_tracker"` identifies the [XRFaceTracker](class_xrfacetracker.md) for the player's face

----

[TrackerType](class_xrserver.md) **type** = `128` [🔗](class_xrtracker.md)

- |void| **set_tracker_type**(value\: [TrackerType](class_xrserver.md))
- [TrackerType](class_xrserver.md) **get_tracker_type**()

The type of tracker.
