---
title: "RenderSceneData"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_renderscenedata.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_renderscenedata.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_renderscenedata.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c1717a64d23a4803ed1911848bbc42e5270b18270c7a80c392ce8864ec27c1e7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RenderSceneData

**Inherits:** [Object](class_object.md)

**Inherited By:** [RenderSceneDataExtension](class_renderscenedataextension.md), [RenderSceneDataRD](class_renderscenedatard.md)

Abstract render data object, holds scene data related to rendering a single frame of a viewport.

## Description

Abstract scene data object, exists for the duration of rendering a single viewport. See also [RenderSceneDataRD](class_renderscenedatard.md), [RenderData](class_renderdata.md), and [RenderDataRD](class_renderdatard.md).

**Note:** This is an internal rendering server object. Do not instantiate this class from a script.

## Methods

| [Projection](class_projection.md) | [get_cam_projection](class_renderscenedata.md)() \|const\| |
| --- | --- |
| [Transform3D](class_transform3d.md) | [get_cam_transform](class_renderscenedata.md)() \|const\| |
| [RID](class_rid.md) | [get_uniform_buffer](class_renderscenedata.md)() \|const\| |
| [int](class_int.md) | [get_view_count](class_renderscenedata.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_view_eye_offset](class_renderscenedata.md)(view\: [int](class_int.md)) \|const\| |
| [Projection](class_projection.md) | [get_view_projection](class_renderscenedata.md)(view\: [int](class_int.md)) \|const\| |

----

## Method Descriptions

[Projection](class_projection.md) **get_cam_projection**() |const| [🔗](class_renderscenedata.md)

Returns the camera projection used to render this frame.

**Note:** If more than one view is rendered, this will return a combined projection.

----

[Transform3D](class_transform3d.md) **get_cam_transform**() |const| [🔗](class_renderscenedata.md)

Returns the camera transform used to render this frame.

**Note:** If more than one view is rendered, this will return a centered transform.

----

[RID](class_rid.md) **get_uniform_buffer**() |const| [🔗](class_renderscenedata.md)

Return the [RID](class_rid.md) of the uniform buffer containing the scene data as a UBO.

----

[int](class_int.md) **get_view_count**() |const| [🔗](class_renderscenedata.md)

Returns the number of views being rendered.

----

[Vector3](class_vector3.md) **get_view_eye_offset**(view\: [int](class_int.md)) |const| [🔗](class_renderscenedata.md)

Returns the eye offset per view used to render this frame. This is the offset between our camera transform and the eye transform.

----

[Projection](class_projection.md) **get_view_projection**(view\: [int](class_int.md)) |const| [🔗](class_renderscenedata.md)

Returns the view projection per view used to render this frame.

**Note:** If a single view is rendered, this returns the camera projection. If more than one view is rendered, this will return a projection for the given view including the eye offset.
