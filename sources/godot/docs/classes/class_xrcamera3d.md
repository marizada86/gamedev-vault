---
title: "XRCamera3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrcamera3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrcamera3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrcamera3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ef3f14b4206ffd9219d6f014a207dbaf0a574e152d83a45779cb16998962a0c1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRCamera3D

**Inherits:** [Camera3D](class_camera3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A camera node which automatically positions itself based on XR tracking data.

## Description

A camera node which automatically positions itself based on XR tracking data.

**Note:** Due to the nature of headsets, camera positioning needs to update every frame even when your game is paused. [Node.process_mode](class_node.md) must be set to [Node.PROCESS_MODE_ALWAYS](class_node.md).

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| [PhysicsInterpolationMode](class_node.md) | physics_interpolation_mode | `2` (overrides [Node](class_node.md)) |
| --- | --- | --- |
| [ProcessMode](class_node.md) | process_mode | `3` (overrides [Node](class_node.md)) |
| [StringName](class_stringname.md) | [tracker](class_xrcamera3d.md) | `&"head"` |

----

## Property Descriptions

[StringName](class_stringname.md) **tracker** = `&"head"` [🔗](class_xrcamera3d.md)

- |void| **set_tracker**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_tracker**()

The name of the camera tracker we're bound to. Which trackers are available is not known during design time.

The default tracker refers to the HMD position of the main player. Consult the documentation of the [XRInterface](class_xrinterface.md) for any additional trackers. There may be additional tracked headsets for multiplayer systems or a tracker may be available for a physical camera in a mixed reality scenario.
