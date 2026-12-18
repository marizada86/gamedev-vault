---
title: "ExternalTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_externaltexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_externaltexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_externaltexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6d0536d5499ae00827455faf30ad95ddbb3d7703c8bd8a49855deb5b0587ff87
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ExternalTexture

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Texture which displays the content of an external buffer.

## Description

Displays the content of an external buffer provided by the platform.

Requires the [OES_EGL_image_external](https://registry.khronos.org/OpenGL/extensions/OES/OES_EGL_image_external.txt) extension (OpenGL) or [VK_ANDROID_external_memory_android_hardware_buffer](https://registry.khronos.org/vulkan/specs/1.1-extensions/html/vkspec.html#VK_ANDROID_external_memory_android_hardware_buffer) extension (Vulkan).

**Note:** This is currently only supported in Android builds.

## Properties

| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [size](class_externaltexture.md) | `Vector2(256, 256)` |

## Methods

| [int](class_int.md) | [get_external_texture_id](class_externaltexture.md)() \|const\| |
| --- | --- |
| \|void\| | [set_external_buffer_id](class_externaltexture.md)(external_buffer_id\: [int](class_int.md)) |

----

## Property Descriptions

[Vector2](class_vector2.md) **size** = `Vector2(256, 256)` [🔗](class_externaltexture.md)

- |void| **set_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_size**()

External texture size.

----

## Method Descriptions

[int](class_int.md) **get_external_texture_id**() |const| [🔗](class_externaltexture.md)

Returns the external texture ID.

Depending on your use case, you may need to pass this to platform APIs, for example, when creating an `android.graphics.SurfaceTexture` on Android.

----

|void| **set_external_buffer_id**(external_buffer_id\: [int](class_int.md)) [🔗](class_externaltexture.md)

Sets the external buffer ID.

Depending on your use case, you may need to call this with data received from a platform API, for example, `SurfaceTexture.getHardwareBuffer()` on Android.
