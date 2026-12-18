---
title: "ImageTexture3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_imagetexture3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_imagetexture3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_imagetexture3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bada7e5b2bf8f118fd0910e705a7c79a7d80a130c1c02cf06b5b5215cda0a7fe
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ImageTexture3D

**Inherits:** [Texture3D](class_texture3d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Texture with 3 dimensions.

## Description

**ImageTexture3D** is a 3-dimensional [ImageTexture](class_imagetexture.md) that has a width, height, and depth. See also [ImageTextureLayered](class_imagetexturelayered.md).

3D textures are typically used to store density maps for [FogMaterial](class_fogmaterial.md), color correction LUTs for [Environment](class_environment.md), vector fields for [GPUParticlesAttractorVectorField3D](class_gpuparticlesattractorvectorfield3d.md) and collision maps for [GPUParticlesCollisionSDF3D](class_gpuparticlescollisionsdf3d.md). 3D textures can also be used in custom shaders.

## Methods

| [Error](class_@globalscope.md) | [create](class_imagetexture3d.md)(format\: [Format](class_image.md), width\: [int](class_int.md), height\: [int](class_int.md), depth\: [int](class_int.md), use_mipmaps\: [bool](class_bool.md), data\: [Array](class_array.md)\[[Image](class_image.md)\]) |
| --- | --- |
| \|void\| | [update](class_imagetexture3d.md)(data\: [Array](class_array.md)\[[Image](class_image.md)\]) |

----

## Method Descriptions

[Error](class_@globalscope.md) **create**(format\: [Format](class_image.md), width\: [int](class_int.md), height\: [int](class_int.md), depth\: [int](class_int.md), use_mipmaps\: [bool](class_bool.md), data\: [Array](class_array.md)\[[Image](class_image.md)\]) [🔗](class_imagetexture3d.md)

Creates the **ImageTexture3D** with specified `format`, `width`, `height`, and `depth`. If `use_mipmaps` is `true`, generates mipmaps for the **ImageTexture3D**.

----

|void| **update**(data\: [Array](class_array.md)\[[Image](class_image.md)\]) [🔗](class_imagetexture3d.md)

Replaces the texture's existing data with the layers specified in `data`. The size of `data` must match the parameters that were used for [create()](class_imagetexture3d.md). In other words, the texture cannot be resized or have its format changed by calling [update()](class_imagetexture3d.md).
