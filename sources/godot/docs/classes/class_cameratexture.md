---
title: "CameraTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_cameratexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_cameratexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_cameratexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b08c7e34c1dd4bc738f21216ee9f44828d83f00660d15b8f89cac616814f5d76
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CameraTexture

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Texture provided by a [CameraFeed](class_camerafeed.md).

## Description

This texture gives access to the camera texture provided by a [CameraFeed](class_camerafeed.md).

**Note:** Many cameras supply YCbCr images which need to be converted in a shader.

## Properties

| [int](class_int.md) | [camera_feed_id](class_cameratexture.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [camera_is_active](class_cameratexture.md) | `false` |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| [FeedImage](class_cameraserver.md) | [which_feed](class_cameratexture.md) | `0` |

----

## Property Descriptions

[int](class_int.md) **camera_feed_id** = `0` [🔗](class_cameratexture.md)

- |void| **set_camera_feed_id**(value\: [int](class_int.md))
- [int](class_int.md) **get_camera_feed_id**()

The ID of the [CameraFeed](class_camerafeed.md) for which we want to display the image.

----

[bool](class_bool.md) **camera_is_active** = `false` [🔗](class_cameratexture.md)

- |void| **set_camera_active**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_camera_active**()

Convenience property that gives access to the active property of the [CameraFeed](class_camerafeed.md).

----

[FeedImage](class_cameraserver.md) **which_feed** = `0` [🔗](class_cameratexture.md)

- |void| **set_which_feed**(value\: [FeedImage](class_cameraserver.md))
- [FeedImage](class_cameraserver.md) **get_which_feed**()

Which image within the [CameraFeed](class_camerafeed.md) we want access to, important if the camera image is split in a Y and CbCr component.
