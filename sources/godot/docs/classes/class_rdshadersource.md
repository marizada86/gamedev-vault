---
title: "RDShaderSource"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdshadersource.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdshadersource.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdshadersource.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ea96ff0aade12f352605b4b51f8f9b1b235216ea50ad87d3cb1bb9bb9683cd7f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDShaderSource

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Shader source code (used by [RenderingDevice](class_renderingdevice.md)).

## Description

Shader source code in text form.

See also [RDShaderFile](class_rdshaderfile.md). **RDShaderSource** is only meant to be used with the [RenderingDevice](class_renderingdevice.md) API. It should not be confused with Godot's own [Shader](class_shader.md) resource, which is what Godot's various nodes use for high-level shader programming.

## Properties

| [ShaderLanguage](class_renderingdevice.md) | [language](class_rdshadersource.md) | `0` |
| --- | --- | --- |
| [String](class_string.md) | [source_any_hit](class_rdshadersource.md) | `""` |
| [String](class_string.md) | [source_closest_hit](class_rdshadersource.md) | `""` |
| [String](class_string.md) | [source_compute](class_rdshadersource.md) | `""` |
| [String](class_string.md) | [source_fragment](class_rdshadersource.md) | `""` |
| [String](class_string.md) | [source_intersection](class_rdshadersource.md) | `""` |
| [String](class_string.md) | [source_miss](class_rdshadersource.md) | `""` |
| [String](class_string.md) | [source_raygen](class_rdshadersource.md) | `""` |
| [String](class_string.md) | [source_tesselation_control](class_rdshadersource.md) | `""` |
| [String](class_string.md) | [source_tesselation_evaluation](class_rdshadersource.md) | `""` |
| [String](class_string.md) | [source_vertex](class_rdshadersource.md) | `""` |

## Methods

| [String](class_string.md) | [get_stage_source](class_rdshadersource.md)(stage\: [ShaderStage](class_renderingdevice.md)) \|const\| |
| --- | --- |
| \|void\| | [set_stage_source](class_rdshadersource.md)(stage\: [ShaderStage](class_renderingdevice.md), source\: [String](class_string.md)) |

----

## Property Descriptions

[ShaderLanguage](class_renderingdevice.md) **language** = `0` [🔗](class_rdshadersource.md)

- |void| **set_language**(value\: [ShaderLanguage](class_renderingdevice.md))
- [ShaderLanguage](class_renderingdevice.md) **get_language**()

The language the shader is written in.

----

[String](class_string.md) **source_any_hit** = `""` [🔗](class_rdshadersource.md)

- |void| **set_stage_source**(stage\: [ShaderStage](class_renderingdevice.md), source\: [String](class_string.md))
- [String](class_string.md) **get_stage_source**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

Source code for the shader's any hit stage.

----

[String](class_string.md) **source_closest_hit** = `""` [🔗](class_rdshadersource.md)

- |void| **set_stage_source**(stage\: [ShaderStage](class_renderingdevice.md), source\: [String](class_string.md))
- [String](class_string.md) **get_stage_source**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

Source code for the shader's closest hit stage.

----

[String](class_string.md) **source_compute** = `""` [🔗](class_rdshadersource.md)

- |void| **set_stage_source**(stage\: [ShaderStage](class_renderingdevice.md), source\: [String](class_string.md))
- [String](class_string.md) **get_stage_source**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

Source code for the shader's compute stage.

----

[String](class_string.md) **source_fragment** = `""` [🔗](class_rdshadersource.md)

- |void| **set_stage_source**(stage\: [ShaderStage](class_renderingdevice.md), source\: [String](class_string.md))
- [String](class_string.md) **get_stage_source**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

Source code for the shader's fragment stage.

----

[String](class_string.md) **source_intersection** = `""` [🔗](class_rdshadersource.md)

- |void| **set_stage_source**(stage\: [ShaderStage](class_renderingdevice.md), source\: [String](class_string.md))
- [String](class_string.md) **get_stage_source**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

Source code for the shader's intersection stage.

----

[String](class_string.md) **source_miss** = `""` [🔗](class_rdshadersource.md)

- |void| **set_stage_source**(stage\: [ShaderStage](class_renderingdevice.md), source\: [String](class_string.md))
- [String](class_string.md) **get_stage_source**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

Source code for the shader's miss stage.

----

[String](class_string.md) **source_raygen** = `""` [🔗](class_rdshadersource.md)

- |void| **set_stage_source**(stage\: [ShaderStage](class_renderingdevice.md), source\: [String](class_string.md))
- [String](class_string.md) **get_stage_source**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

Source code for the shader's ray generation stage.

----

[String](class_string.md) **source_tesselation_control** = `""` [🔗](class_rdshadersource.md)

- |void| **set_stage_source**(stage\: [ShaderStage](class_renderingdevice.md), source\: [String](class_string.md))
- [String](class_string.md) **get_stage_source**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

Source code for the shader's tessellation control stage.

----

[String](class_string.md) **source_tesselation_evaluation** = `""` [🔗](class_rdshadersource.md)

- |void| **set_stage_source**(stage\: [ShaderStage](class_renderingdevice.md), source\: [String](class_string.md))
- [String](class_string.md) **get_stage_source**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

Source code for the shader's tessellation evaluation stage.

----

[String](class_string.md) **source_vertex** = `""` [🔗](class_rdshadersource.md)

- |void| **set_stage_source**(stage\: [ShaderStage](class_renderingdevice.md), source\: [String](class_string.md))
- [String](class_string.md) **get_stage_source**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

Source code for the shader's vertex stage.

----

## Method Descriptions

[String](class_string.md) **get_stage_source**(stage\: [ShaderStage](class_renderingdevice.md)) |const| [🔗](class_rdshadersource.md)

Returns source code for the specified shader `stage`. Equivalent to getting one of [source_compute](class_rdshadersource.md), [source_fragment](class_rdshadersource.md), [source_tesselation_control](class_rdshadersource.md), [source_tesselation_evaluation](class_rdshadersource.md) or [source_vertex](class_rdshadersource.md).

----

|void| **set_stage_source**(stage\: [ShaderStage](class_renderingdevice.md), source\: [String](class_string.md)) [🔗](class_rdshadersource.md)

Sets `source` code for the specified shader `stage`. Equivalent to setting one of [source_compute](class_rdshadersource.md), [source_fragment](class_rdshadersource.md), [source_tesselation_control](class_rdshadersource.md), [source_tesselation_evaluation](class_rdshadersource.md) or [source_vertex](class_rdshadersource.md).

**Note:** If you set the compute shader source code using this method directly, remember to remove the Godot-specific hint `#[compute]`.
