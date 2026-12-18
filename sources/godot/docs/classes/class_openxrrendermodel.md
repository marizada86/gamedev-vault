---
title: "OpenXRRenderModel"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrrendermodel.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrrendermodel.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrrendermodel.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ccca737a715a89f5f8a733ddd3c6a380ff3c231c5f195d7acfb427a50aeb17b9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRRenderModel

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

This node will display an OpenXR render model.

## Description

This node will display an OpenXR render model by accessing the associated GLTF and processes all animation data (if supported by the XR runtime).

Render models were introduced to allow showing the correct model for the controller (or other device) the user has in hand, since the OpenXR action map does not provide information about the hardware used by the user. Note that while the controller (or device) can be somewhat inferred by the bound action map profile, this is a dangerous approach as the user may be using hardware not known at time of development and OpenXR will simply simulate an available interaction profile.

## Properties

| [RID](class_rid.md) | [render_model](class_openxrrendermodel.md) | `RID()` |
| --- | --- | --- |

## Methods

| [String](class_string.md) | [get_top_level_path](class_openxrrendermodel.md)() \|const\| |
| --- | --- |

----

## Signals

**render_model_top_level_path_changed**() [🔗](class_openxrrendermodel.md)

Emitted when the top level path of this render model has changed.

----

## Property Descriptions

[RID](class_rid.md) **render_model** = `RID()` [🔗](class_openxrrendermodel.md)

- |void| **set_render_model**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_render_model**()

The render model RID for the render model to load, as returned by [OpenXRRenderModelExtension.render_model_create()](class_openxrrendermodelextension.md) or [OpenXRRenderModelExtension.render_model_get_all()](class_openxrrendermodelextension.md).

----

## Method Descriptions

[String](class_string.md) **get_top_level_path**() |const| [🔗](class_openxrrendermodel.md)

Returns the top level path related to this render model.
