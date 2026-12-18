---
title: "XRControllerTracker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrcontrollertracker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrcontrollertracker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrcontrollertracker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e5923a7e81ccc32ecd86ad7b12c165172c2815f6e1ad0039ed693dd08014fc5e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRControllerTracker

**Inherits:** [XRPositionalTracker](class_xrpositionaltracker.md) **<** [XRTracker](class_xrtracker.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A tracked controller.

## Description

An instance of this object represents a controller that is tracked.

As controllers are turned on and the [XRInterface](class_xrinterface.md) detects them, instances of this object are automatically added to this list of active tracking objects accessible through the [XRServer](class_xrserver.md).

The [XRController3D](class_xrcontroller3d.md) consumes objects of this type and should be used in your project.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| [TrackerType](class_xrserver.md) | type | `2` (overrides [XRTracker](class_xrtracker.md)) |
| --- | --- | --- |
