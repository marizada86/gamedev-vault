---
title: "CubemapArray"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_cubemaparray.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_cubemaparray.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_cubemaparray.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9f00344e6bf74495138ee7e0d0eec479fbf849a600f3ea64844678e26be69d8d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CubemapArray

**Inherits:** [ImageTextureLayered](class_imagetexturelayered.md) **<** [TextureLayered](class_texturelayered.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An array of [Cubemap](class_cubemap.md)s, stored together and with a single reference.

## Description

**CubemapArray**s are made of an array of [Cubemap](class_cubemap.md)s. Like [Cubemap](class_cubemap.md)s, they are made of multiple textures, the amount of which must be divisible by 6 (one for each face of the cube).

The primary benefit of **CubemapArray**s is that they can be accessed in shader code using a single texture reference. In other words, you can pass multiple [Cubemap](class_cubemap.md)s into a shader using a single **CubemapArray**. [Cubemap](class_cubemap.md)s are allocated in adjacent cache regions on the GPU, which makes **CubemapArray**s the most efficient way to store multiple [Cubemap](class_cubemap.md)s.

Godot uses **CubemapArray**s internally for many effects, including the [Sky](class_sky.md) if you set [ProjectSettings.rendering/reflections/sky_reflections/texture_array_reflections](class_projectsettings.md) to `true`.

To create such a texture file yourself, reimport your image files using the Godot Editor import presets. To create a CubemapArray from code, use [ImageTextureLayered.create_from_images()](class_imagetexturelayered.md) on an instance of the CubemapArray class.

The expected image order is X+, X-, Y+, Y-, Z+, Z- (in Godot's coordinate system, so Y+ is "up" and Z- is "forward"). You can use one of the following templates as a base:

- [2×3 cubemap template (default layout option)](https://raw.githubusercontent.com/godotengine/godot-docs/master/tutorials/assets_pipeline/img/cubemap_template_2x3.webp)

- [3×2 cubemap template](https://raw.githubusercontent.com/godotengine/godot-docs/master/tutorials/assets_pipeline/img/cubemap_template_3x2.webp)

- [1×6 cubemap template](https://raw.githubusercontent.com/godotengine/godot-docs/master/tutorials/assets_pipeline/img/cubemap_template_1x6.webp)

- [6×1 cubemap template](https://raw.githubusercontent.com/godotengine/godot-docs/master/tutorials/assets_pipeline/img/cubemap_template_6x1.webp)

Multiple layers are stacked on top of each other when using the default vertical import option (with the first layer at the top). Alternatively, you can choose a horizontal layout in the import options (with the first layer at the left).

**Note:** **CubemapArray** is not supported in the Compatibility renderer due to graphics API limitations.

## Methods

| [Resource](class_resource.md) | [create_placeholder](class_cubemaparray.md)() \|const\| |
| --- | --- |

----

## Method Descriptions

[Resource](class_resource.md) **create_placeholder**() |const| [🔗](class_cubemaparray.md)

Creates a placeholder version of this resource ([PlaceholderCubemapArray](class_placeholdercubemaparray.md)).
