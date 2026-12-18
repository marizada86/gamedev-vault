---
title: "RenderData"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_renderdata.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_renderdata.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_renderdata.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7beeaf0ed984510558543385fc1ba1bcaf57e4aa687d6c51821e61c8e45055d5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RenderData

**Inherits:** [Object](class_object.md)

**Inherited By:** [RenderDataExtension](class_renderdataextension.md), [RenderDataRD](class_renderdatard.md)

Abstract render data object, holds frame data related to rendering a single frame of a viewport.

## Description

Abstract render data object, exists for the duration of rendering a single viewport. See also [RenderDataRD](class_renderdatard.md), [RenderSceneData](class_renderscenedata.md), and [RenderSceneDataRD](class_renderscenedatard.md).

**Note:** This is an internal rendering server object. Do not instantiate this class from a script.

## Methods

| [RID](class_rid.md) | [get_camera_attributes](class_renderdata.md)() \|const\| |
| --- | --- |
| [RID](class_rid.md) | [get_environment](class_renderdata.md)() \|const\| |
| [RenderSceneBuffers](class_renderscenebuffers.md) | [get_render_scene_buffers](class_renderdata.md)() \|const\| |
| [RenderSceneData](class_renderscenedata.md) | [get_render_scene_data](class_renderdata.md)() \|const\| |

----

## Method Descriptions

[RID](class_rid.md) **get_camera_attributes**() |const| [🔗](class_renderdata.md)

Returns the [RID](class_rid.md) of the camera attributes object in the [RenderingServer](class_renderingserver.md) being used to render this viewport.

----

[RID](class_rid.md) **get_environment**() |const| [🔗](class_renderdata.md)

Returns the [RID](class_rid.md) of the environment object in the [RenderingServer](class_renderingserver.md) being used to render this viewport.

----

[RenderSceneBuffers](class_renderscenebuffers.md) **get_render_scene_buffers**() |const| [🔗](class_renderdata.md)

Returns the [RenderSceneBuffers](class_renderscenebuffers.md) object managing the scene buffers for rendering this viewport.

----

[RenderSceneData](class_renderscenedata.md) **get_render_scene_data**() |const| [🔗](class_renderdata.md)

Returns the [RenderSceneData](class_renderscenedata.md) object managing this frames scene data.
