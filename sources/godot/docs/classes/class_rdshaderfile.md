---
title: "RDShaderFile"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdshaderfile.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdshaderfile.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdshaderfile.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 76014474064dd762e8b6c36e0a2d07522f00dcf427d40cb49dc13eac9932969f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDShaderFile

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Compiled shader file in SPIR-V form (used by [RenderingDevice](class_renderingdevice.md)). Not to be confused with Godot's own [Shader](class_shader.md).

## Description

Compiled shader file in SPIR-V form.

See also [RDShaderSource](class_rdshadersource.md). **RDShaderFile** is only meant to be used with the [RenderingDevice](class_renderingdevice.md) API. It should not be confused with Godot's own [Shader](class_shader.md) resource, which is what Godot's various nodes use for high-level shader programming.

## Properties

| [String](class_string.md) | [base_error](class_rdshaderfile.md) | `""` |
| --- | --- | --- |

## Methods

| [RDShaderSPIRV](class_rdshaderspirv.md) | [get_spirv](class_rdshaderfile.md)(version\: [StringName](class_stringname.md) = &"") \|const\| |
| --- | --- |
| [Array](class_array.md)\[[StringName](class_stringname.md)\] | [get_version_list](class_rdshaderfile.md)() \|const\| |
| \|void\| | [set_bytecode](class_rdshaderfile.md)(bytecode\: [RDShaderSPIRV](class_rdshaderspirv.md), version\: [StringName](class_stringname.md) = &"") |

----

## Property Descriptions

[String](class_string.md) **base_error** = `""` [🔗](class_rdshaderfile.md)

- |void| **set_base_error**(value\: [String](class_string.md))
- [String](class_string.md) **get_base_error**()

The base compilation error message, which indicates errors not related to a specific shader stage if non-empty. If empty, shader compilation is not necessarily successful (check [RDShaderSPIRV](class_rdshaderspirv.md)'s error message members).

----

## Method Descriptions

[RDShaderSPIRV](class_rdshaderspirv.md) **get_spirv**(version\: [StringName](class_stringname.md) = &"") |const| [🔗](class_rdshaderfile.md)

Returns the SPIR-V intermediate representation for the specified shader `version`.

----

[Array](class_array.md)\[[StringName](class_stringname.md)\] **get_version_list**() |const| [🔗](class_rdshaderfile.md)

Returns the list of compiled versions for this shader.

----

|void| **set_bytecode**(bytecode\: [RDShaderSPIRV](class_rdshaderspirv.md), version\: [StringName](class_stringname.md) = &"") [🔗](class_rdshaderfile.md)

Sets the SPIR-V `bytecode` that will be compiled for the specified `version`.
