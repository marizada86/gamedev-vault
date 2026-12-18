---
title: "ShaderMaterial"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_shadermaterial.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_shadermaterial.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_shadermaterial.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f9c16502fadcc7561cfaafb6a36befc20bd521250449d76201147da8e0931258
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ShaderMaterial

**Inherits:** [Material](class_material.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A material defined by a custom [Shader](class_shader.md) program and the values of its shader parameters.

## Description

A material that uses a custom [Shader](class_shader.md) program to render visual items (canvas items, meshes, skies, fog), or to process particles. Compared to other materials, **ShaderMaterial** gives deeper control over the generated shader code. For more information, see the shaders documentation index below.

Multiple **ShaderMaterial**s can use the same shader and configure different values for the shader uniforms.

**Note:** For performance reasons, the [Resource.changed](class_resource.md) signal is only emitted when the [Resource.resource_name](class_resource.md) changes. Only in editor, it is also emitted for [shader](class_shadermaterial.md) changes.

## Tutorials

- [Shaders documentation index](../tutorials/shaders/index.md)

## Properties

| [Shader](class_shader.md) | [shader](class_shadermaterial.md) |
| --- | --- |

## Methods

| [Variant](class_variant.md) | [get_shader_parameter](class_shadermaterial.md)(param\: [StringName](class_stringname.md)) \|const\| |
| --- | --- |
| \|void\| | [set_shader_parameter](class_shadermaterial.md)(param\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |

----

## Property Descriptions

[Shader](class_shader.md) **shader** [🔗](class_shadermaterial.md)

- |void| **set_shader**(value\: [Shader](class_shader.md))
- [Shader](class_shader.md) **get_shader**()

The [Shader](class_shader.md) program used to render this material.

----

## Method Descriptions

[Variant](class_variant.md) **get_shader_parameter**(param\: [StringName](class_stringname.md)) |const| [🔗](class_shadermaterial.md)

Returns the current value set for this material of a uniform in the shader.

----

|void| **set_shader_parameter**(param\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_shadermaterial.md)

Changes the value set for this material of a uniform in the shader.

**Note:** `param` is case-sensitive and must match the name of the uniform in the code exactly (not the capitalized name in the inspector).

**Note:** Changes to the shader uniform will be effective on all instances using this **ShaderMaterial**. To prevent this, use per-instance uniforms with [CanvasItem.set_instance_shader_parameter()](class_canvasitem.md), [GeometryInstance3D.set_instance_shader_parameter()](class_geometryinstance3d.md) or duplicate the **ShaderMaterial** resource using [Resource.duplicate()](class_resource.md). Per-instance uniforms allow for better shader reuse and are therefore faster, so they should be preferred over duplicating the **ShaderMaterial** when possible.
