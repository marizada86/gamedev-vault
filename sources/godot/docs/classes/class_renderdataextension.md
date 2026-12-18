---
title: "RenderDataExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_renderdataextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_renderdataextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_renderdataextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a0de221ac1be578d601298f9a3f1757fe37c7ef33d658a70a45a253e9688b53f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RenderDataExtension

**Inherits:** [RenderData](class_renderdata.md) **<** [Object](class_object.md)

This class allows for a RenderData implementation to be made in GDExtension.

## Description

This class allows for a RenderData implementation to be made in GDExtension.

## Methods

| [RID](class_rid.md) | [_get_camera_attributes](class_renderdataextension.md)() \|virtual\| \|const\| |
| --- | --- |
| [RID](class_rid.md) | [_get_environment](class_renderdataextension.md)() \|virtual\| \|const\| |
| [RenderSceneBuffers](class_renderscenebuffers.md) | [_get_render_scene_buffers](class_renderdataextension.md)() \|virtual\| \|const\| |
| [RenderSceneData](class_renderscenedata.md) | [_get_render_scene_data](class_renderdataextension.md)() \|virtual\| \|const\| |

----

## Method Descriptions

[RID](class_rid.md) **_get_camera_attributes**() |virtual| |const| [🔗](class_renderdataextension.md)

Implement this in GDExtension to return the [RID](class_rid.md) for the implementation's camera attributes object.

----

[RID](class_rid.md) **_get_environment**() |virtual| |const| [🔗](class_renderdataextension.md)

Implement this in GDExtension to return the [RID](class_rid.md) of the implementation's environment object.

----

[RenderSceneBuffers](class_renderscenebuffers.md) **_get_render_scene_buffers**() |virtual| |const| [🔗](class_renderdataextension.md)

Implement this in GDExtension to return the implementation's [RenderSceneBuffers](class_renderscenebuffers.md) object.

----

[RenderSceneData](class_renderscenedata.md) **_get_render_scene_data**() |virtual| |const| [🔗](class_renderdataextension.md)

Implement this in GDExtension to return the implementation's [RenderSceneDataExtension](class_renderscenedataextension.md) object.
