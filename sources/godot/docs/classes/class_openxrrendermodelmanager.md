---
title: "OpenXRRenderModelManager"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrrendermodelmanager.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrrendermodelmanager.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrrendermodelmanager.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8eb9a37bdb4ddc1bb8eb05a32555633545018a8894b55286ef0405c89dd26fb4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRRenderModelManager

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Helper node that will automatically manage displaying render models.

## Description

This helper node will automatically manage displaying render models. It will create new [OpenXRRenderModel](class_openxrrendermodel.md) nodes as controllers and other hand held devices are detected, and remove those nodes when they are deactivated.

**Note:** If you want more control over this logic you can alternatively call [OpenXRRenderModelExtension.render_model_get_all()](class_openxrrendermodelextension.md) to obtain a list of active render model ids and create [OpenXRRenderModel](class_openxrrendermodel.md) instances for each render model id provided.

## Properties

| [String](class_string.md) | [make_local_to_pose](class_openxrrendermodelmanager.md) | `""` |
| --- | --- | --- |
| [RenderModelTracker](class_openxrrendermodelmanager.md) | [tracker](class_openxrrendermodelmanager.md) | `0` |

----

## Signals

**render_model_added**(render_model\: [OpenXRRenderModel](class_openxrrendermodel.md)) [🔗](class_openxrrendermodelmanager.md)

Emitted when a render model node is added as a child to this node.

----

**render_model_removed**(render_model\: [OpenXRRenderModel](class_openxrrendermodel.md)) [🔗](class_openxrrendermodelmanager.md)

Emitted when a render model child node is about to be removed from this node.

----

## Enumerations

enum **RenderModelTracker**: [🔗](class_openxrrendermodelmanager.md)

[RenderModelTracker](class_openxrrendermodelmanager.md) **RENDER_MODEL_TRACKER_ANY** = `0`

All active render models are shown regardless of what tracker they relate to.

[RenderModelTracker](class_openxrrendermodelmanager.md) **RENDER_MODEL_TRACKER_NONE_SET** = `1`

Only active render models are shown that are not related to any tracker we manage.

[RenderModelTracker](class_openxrrendermodelmanager.md) **RENDER_MODEL_TRACKER_LEFT_HAND** = `2`

Only active render models are shown that are related to the left hand tracker.

[RenderModelTracker](class_openxrrendermodelmanager.md) **RENDER_MODEL_TRACKER_RIGHT_HAND** = `3`

Only active render models are shown that are related to the right hand tracker.

----

## Property Descriptions

[String](class_string.md) **make_local_to_pose** = `""` [🔗](class_openxrrendermodelmanager.md)

- |void| **set_make_local_to_pose**(value\: [String](class_string.md))
- [String](class_string.md) **get_make_local_to_pose**()

Position render models local to this pose (this will adjust the position of the render models container node).

----

[RenderModelTracker](class_openxrrendermodelmanager.md) **tracker** = `0` [🔗](class_openxrrendermodelmanager.md)

- |void| **set_tracker**(value\: [RenderModelTracker](class_openxrrendermodelmanager.md))
- [RenderModelTracker](class_openxrrendermodelmanager.md) **get_tracker**()

Limits render models to the specified tracker. Include: 0 = All render models, 1 = Render models not related to a tracker, 2 = Render models related to the left hand tracker, 3 = Render models related to the right hand tracker.
