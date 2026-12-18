---
title: "RenderSceneDataExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_renderscenedataextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_renderscenedataextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_renderscenedataextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6081b227907445634f9ed44d4adff1f56daf76eea5ca2f5ebe0265cac4bf94f7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RenderSceneDataExtension

**Inherits:** [RenderSceneData](class_renderscenedata.md) **<** [Object](class_object.md)

This class allows for a RenderSceneData implementation to be made in GDExtension.

## Description

This class allows for a RenderSceneData implementation to be made in GDExtension.

## Methods

| [Projection](class_projection.md) | [_get_cam_projection](class_renderscenedataextension.md)() \|virtual\| \|const\| |
| --- | --- |
| [Transform3D](class_transform3d.md) | [_get_cam_transform](class_renderscenedataextension.md)() \|virtual\| \|const\| |
| [RID](class_rid.md) | [_get_uniform_buffer](class_renderscenedataextension.md)() \|virtual\| \|const\| |
| [int](class_int.md) | [_get_view_count](class_renderscenedataextension.md)() \|virtual\| \|const\| |
| [Vector3](class_vector3.md) | [_get_view_eye_offset](class_renderscenedataextension.md)(view\: [int](class_int.md)) \|virtual\| \|const\| |
| [Projection](class_projection.md) | [_get_view_projection](class_renderscenedataextension.md)(view\: [int](class_int.md)) \|virtual\| \|const\| |

----

## Method Descriptions

[Projection](class_projection.md) **_get_cam_projection**() |virtual| |const| [🔗](class_renderscenedataextension.md)

Implement this in GDExtension to return the camera [Projection](class_projection.md).

----

[Transform3D](class_transform3d.md) **_get_cam_transform**() |virtual| |const| [🔗](class_renderscenedataextension.md)

Implement this in GDExtension to return the camera [Transform3D](class_transform3d.md).

----

[RID](class_rid.md) **_get_uniform_buffer**() |virtual| |const| [🔗](class_renderscenedataextension.md)

Implement this in GDExtension to return the [RID](class_rid.md) of the uniform buffer containing the scene data as a UBO.

----

[int](class_int.md) **_get_view_count**() |virtual| |const| [🔗](class_renderscenedataextension.md)

Implement this in GDExtension to return the view count.

----

[Vector3](class_vector3.md) **_get_view_eye_offset**(view\: [int](class_int.md)) |virtual| |const| [🔗](class_renderscenedataextension.md)

Implement this in GDExtension to return the eye offset for the given `view`.

----

[Projection](class_projection.md) **_get_view_projection**(view\: [int](class_int.md)) |virtual| |const| [🔗](class_renderscenedataextension.md)

Implement this in GDExtension to return the view [Projection](class_projection.md) for the given `view`.
