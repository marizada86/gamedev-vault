---
title: "Shader"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_shader.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_shader.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_shader.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 19462f57ae5a279abdbe9c41ce91fbca7f1d818583cb54cdef425a66bef38d73
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Shader

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VisualShader](class_visualshader.md)

A shader implemented in the Godot shading language.

## Description

A custom shader program implemented in the Godot shading language, saved with the `.gdshader` extension.

This class is used by a [ShaderMaterial](class_shadermaterial.md) and allows you to write your own custom behavior for rendering visual items or updating particle information. For a detailed explanation and usage, please see the tutorials linked below.

## Tutorials

- [Shaders documentation index](../tutorials/shaders/index.md)

## Properties

| [String](class_string.md) | [code](class_shader.md) | `""` |
| --- | --- | --- |

## Methods

| [Texture](class_texture.md) | [get_default_texture_parameter](class_shader.md)(name\: [StringName](class_stringname.md), index\: [int](class_int.md) = 0) \|const\| |
| --- | --- |
| [Mode](class_shader.md) | [get_mode](class_shader.md)() \|const\| |
| [Array](class_array.md) | [get_shader_uniform_list](class_shader.md)(get_groups\: [bool](class_bool.md) = false) |
| \|void\| | [inspect_native_shader_code](class_shader.md)() |
| \|void\| | [set_default_texture_parameter](class_shader.md)(name\: [StringName](class_stringname.md), texture\: [Texture](class_texture.md), index\: [int](class_int.md) = 0) |
| \|void\| | [set_include_path](class_shader.md)(path\: [String](class_string.md)) |

----

## Enumerations

enum **Mode**: [🔗](class_shader.md)

[Mode](class_shader.md) **MODE_SPATIAL** = `0`

Mode used to draw all 3D objects.

[Mode](class_shader.md) **MODE_CANVAS_ITEM** = `1`

Mode used to draw all 2D objects.

[Mode](class_shader.md) **MODE_PARTICLES** = `2`

Mode used to calculate particle information on a per-particle basis. Not used for drawing.

[Mode](class_shader.md) **MODE_SKY** = `3`

Mode used for drawing skies. Only works with shaders attached to [Sky](class_sky.md) objects.

[Mode](class_shader.md) **MODE_FOG** = `4`

Mode used for setting the color and density of volumetric fog effect.

[Mode](class_shader.md) **MODE_TEXTURE_BLIT** = `5`

Mode used for drawing to DrawableTexture resources via blit calls.

----

## Property Descriptions

[String](class_string.md) **code** = `""` [🔗](class_shader.md)

- |void| **set_code**(value\: [String](class_string.md))
- [String](class_string.md) **get_code**()

Returns the shader's code as the user has written it, not the full generated code used internally.

----

## Method Descriptions

[Texture](class_texture.md) **get_default_texture_parameter**(name\: [StringName](class_stringname.md), index\: [int](class_int.md) = 0) |const| [🔗](class_shader.md)

Returns the texture that is set as default for the specified parameter.

**Note:** `name` must match the name of the uniform in the code exactly.

**Note:** If the sampler array is used use `index` to access the specified texture.

----

[Mode](class_shader.md) **get_mode**() |const| [🔗](class_shader.md)

Returns the shader mode for the shader.

----

[Array](class_array.md) **get_shader_uniform_list**(get_groups\: [bool](class_bool.md) = false) [🔗](class_shader.md)

Returns the list of shader uniforms that can be assigned to a [ShaderMaterial](class_shadermaterial.md), for use with [ShaderMaterial.set_shader_parameter()](class_shadermaterial.md) and [ShaderMaterial.get_shader_parameter()](class_shadermaterial.md). The parameters returned are contained in dictionaries in a similar format to the ones returned by [Object.get_property_list()](class_object.md).

If argument `get_groups` is `true`, parameter grouping hints are also included in the list.

----

|void| **inspect_native_shader_code**() [🔗](class_shader.md)

Only available when running in the editor. Opens a popup that visualizes the generated shader code, including all variants and internal shader code. See also [Material.inspect_native_shader_code()](class_material.md).

----

|void| **set_default_texture_parameter**(name\: [StringName](class_stringname.md), texture\: [Texture](class_texture.md), index\: [int](class_int.md) = 0) [🔗](class_shader.md)

Sets the default texture to be used with a texture uniform. The default is used if a texture is not set in the [ShaderMaterial](class_shadermaterial.md).

**Note:** `name` must match the name of the uniform in the code exactly.

**Note:** If the sampler array is used use `index` to access the specified texture.

----

|void| **set_include_path**(path\: [String](class_string.md)) [🔗](class_shader.md)

Sets the include path for this shader. Used only if the shader does not have a resource path set, for example when created by code.
