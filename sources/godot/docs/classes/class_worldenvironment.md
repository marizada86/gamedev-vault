---
title: "WorldEnvironment"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_worldenvironment.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_worldenvironment.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_worldenvironment.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 87a831594801f71c9813bbc7b3b30ec17e877e9ee255caac030c5b7202dd07e5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# WorldEnvironment

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

Default environment properties for the entire scene (post-processing effects, lighting and background settings).

## Description

The **WorldEnvironment** node is used to configure the default [Environment](class_environment.md) for the scene.

The parameters defined in the **WorldEnvironment** can be overridden by an [Environment](class_environment.md) node set on the current [Camera3D](class_camera3d.md). Additionally, only one **WorldEnvironment** may be instantiated in a given scene at a time.

The **WorldEnvironment** allows the user to specify default lighting parameters (e.g. ambient lighting), various post-processing effects (e.g. SSAO, DOF, Tonemapping), and how to draw the background (e.g. solid color, skybox). Usually, these are added in order to improve the realism/color balance of the scene.

## Tutorials

- [Environment and post-processing](../tutorials/3d/environment_and_post_processing.md)

- [3D Material Testers Demo](https://store.godotengine.org/asset/godot-foundation/material-testers-demo/)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [CameraAttributes](class_cameraattributes.md) | [camera_attributes](class_worldenvironment.md) |
| --- | --- |
| [Compositor](class_compositor.md) | [compositor](class_worldenvironment.md) |
| [Environment](class_environment.md) | [environment](class_worldenvironment.md) |

----

## Property Descriptions

[CameraAttributes](class_cameraattributes.md) **camera_attributes** [🔗](class_worldenvironment.md)

- |void| **set_camera_attributes**(value\: [CameraAttributes](class_cameraattributes.md))
- [CameraAttributes](class_cameraattributes.md) **get_camera_attributes**()

The default [CameraAttributes](class_cameraattributes.md) resource to use if none set on the [Camera3D](class_camera3d.md).

----

[Compositor](class_compositor.md) **compositor** [🔗](class_worldenvironment.md)

- |void| **set_compositor**(value\: [Compositor](class_compositor.md))
- [Compositor](class_compositor.md) **get_compositor**()

The default [Compositor](class_compositor.md) resource to use if none set on the [Camera3D](class_camera3d.md).

----

[Environment](class_environment.md) **environment** [🔗](class_worldenvironment.md)

- |void| **set_environment**(value\: [Environment](class_environment.md))
- [Environment](class_environment.md) **get_environment**()

The [Environment](class_environment.md) resource used by this **WorldEnvironment**, defining the default properties.
