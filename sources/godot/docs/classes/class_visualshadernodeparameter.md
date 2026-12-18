---
title: "VisualShaderNodeParameter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeparameter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeparameter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeparameter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f5818f05ae64211cb9e3c222504293b9a689249064b20da37cce8b2e14515ca4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeParameter

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VisualShaderNodeBooleanParameter](class_visualshadernodebooleanparameter.md), [VisualShaderNodeColorParameter](class_visualshadernodecolorparameter.md), [VisualShaderNodeFloatParameter](class_visualshadernodefloatparameter.md), [VisualShaderNodeIntParameter](class_visualshadernodeintparameter.md), [VisualShaderNodeTextureParameter](class_visualshadernodetextureparameter.md), [VisualShaderNodeTransformParameter](class_visualshadernodetransformparameter.md), [VisualShaderNodeUIntParameter](class_visualshadernodeuintparameter.md), [VisualShaderNodeVec2Parameter](class_visualshadernodevec2parameter.md), [VisualShaderNodeVec3Parameter](class_visualshadernodevec3parameter.md), [VisualShaderNodeVec4Parameter](class_visualshadernodevec4parameter.md)

A base type for the parameters within the visual shader graph.

## Description

A parameter represents a variable in the shader which is set externally, i.e. from the [ShaderMaterial](class_shadermaterial.md). Parameters are exposed as properties in the [ShaderMaterial](class_shadermaterial.md) and can be assigned from the Inspector or from a script.

## Properties

| [int](class_int.md) | [instance_index](class_visualshadernodeparameter.md) | `0` |
| --- | --- | --- |
| [String](class_string.md) | [parameter_name](class_visualshadernodeparameter.md) | `""` |
| [Qualifier](class_visualshadernodeparameter.md) | [qualifier](class_visualshadernodeparameter.md) | `0` |

----

## Enumerations

enum **Qualifier**: [🔗](class_visualshadernodeparameter.md)

[Qualifier](class_visualshadernodeparameter.md) **QUAL_NONE** = `0`

The parameter will be tied to the [ShaderMaterial](class_shadermaterial.md) using this shader.

[Qualifier](class_visualshadernodeparameter.md) **QUAL_GLOBAL** = `1`

The parameter will use a global value, defined in Project Settings.

[Qualifier](class_visualshadernodeparameter.md) **QUAL_INSTANCE** = `2`

The parameter will be tied to the node with attached [ShaderMaterial](class_shadermaterial.md) using this shader.

[Qualifier](class_visualshadernodeparameter.md) **QUAL_INSTANCE_INDEX** = `3`

The parameter will be tied to the node with attached [ShaderMaterial](class_shadermaterial.md) using this shader. Enables setting a [instance_index](class_visualshadernodeparameter.md) property.

[Qualifier](class_visualshadernodeparameter.md) **QUAL_MAX** = `4`

Represents the size of the [Qualifier](class_visualshadernodeparameter.md) enum.

----

## Property Descriptions

[int](class_int.md) **instance_index** = `0` [🔗](class_visualshadernodeparameter.md)

- |void| **set_instance_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_instance_index**()

The index within 0-15 range, which is used to avoid clashes when shader used on multiple materials.

----

[String](class_string.md) **parameter_name** = `""` [🔗](class_visualshadernodeparameter.md)

- |void| **set_parameter_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_parameter_name**()

Name of the parameter, by which it can be accessed through the [ShaderMaterial](class_shadermaterial.md) properties.

----

[Qualifier](class_visualshadernodeparameter.md) **qualifier** = `0` [🔗](class_visualshadernodeparameter.md)

- |void| **set_qualifier**(value\: [Qualifier](class_visualshadernodeparameter.md))
- [Qualifier](class_visualshadernodeparameter.md) **get_qualifier**()

Defines the scope of the parameter.
