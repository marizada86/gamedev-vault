---
title: "RDShaderSPIRV"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdshaderspirv.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdshaderspirv.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdshaderspirv.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7798dcb3a731b3ce7a4b0a78a19e8c2d8ecdc5b53a2e47885c1bfa15a0f8e8bf
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDShaderSPIRV

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

SPIR-V intermediate representation as part of an [RDShaderFile](class_rdshaderfile.md) (used by [RenderingDevice](class_renderingdevice.md)).

## Description

**RDShaderSPIRV** represents an [RDShaderFile](class_rdshaderfile.md)'s [SPIR-V](https://www.khronos.org/spir/) code for various shader stages, as well as possible compilation error messages. SPIR-V is a low-level intermediate shader representation. This intermediate representation is not used directly by GPUs for rendering, but it can be compiled into binary shaders that GPUs can understand. Unlike compiled shaders, SPIR-V is portable across GPU models and driver versions.

This object is used by [RenderingDevice](class_renderingdevice.md).

## Properties

| [PackedByteArray](class_packedbytearray.md) | [bytecode_any_hit](class_rdshaderspirv.md) | `PackedByteArray()` |
| --- | --- | --- |
| [PackedByteArray](class_packedbytearray.md) | [bytecode_closest_hit](class_rdshaderspirv.md) | `PackedByteArray()` |
| [PackedByteArray](class_packedbytearray.md) | [bytecode_compute](class_rdshaderspirv.md) | `PackedByteArray()` |
| [PackedByteArray](class_packedbytearray.md) | [bytecode_fragment](class_rdshaderspirv.md) | `PackedByteArray()` |
| [PackedByteArray](class_packedbytearray.md) | [bytecode_intersection](class_rdshaderspirv.md) | `PackedByteArray()` |
| [PackedByteArray](class_packedbytearray.md) | [bytecode_miss](class_rdshaderspirv.md) | `PackedByteArray()` |
| [PackedByteArray](class_packedbytearray.md) | [bytecode_raygen](class_rdshaderspirv.md) | `PackedByteArray()` |
| [PackedByteArray](class_packedbytearray.md) | [bytecode_tesselation_control](class_rdshaderspirv.md) | `PackedByteArray()` |
| [PackedByteArray](class_packedbytearray.md) | [bytecode_tesselation_evaluation](class_rdshaderspirv.md) | `PackedByteArray()` |
| [PackedByteArray](class_packedbytearray.md) | [bytecode_vertex](class_rdshaderspirv.md) | `PackedByteArray()` |
| [String](class_string.md) | [compile_error_any_hit](class_rdshaderspirv.md) | `""` |
| [String](class_string.md) | [compile_error_closest_hit](class_rdshaderspirv.md) | `""` |
| [String](class_string.md) | [compile_error_compute](class_rdshaderspirv.md) | `""` |
| [String](class_string.md) | [compile_error_fragment](class_rdshaderspirv.md) | `""` |
| [String](class_string.md) | [compile_error_intersection](class_rdshaderspirv.md) | `""` |
| [String](class_string.md) | [compile_error_miss](class_rdshaderspirv.md) | `""` |
| [String](class_string.md) | [compile_error_raygen](class_rdshaderspirv.md) | `""` |
| [String](class_string.md) | [compile_error_tesselation_control](class_rdshaderspirv.md) | `""` |
| [String](class_string.md) | [compile_error_tesselation_evaluation](class_rdshaderspirv.md) | `""` |
| [String](class_string.md) | [compile_error_vertex](class_rdshaderspirv.md) | `""` |

## Methods

| [PackedByteArray](class_packedbytearray.md) | [get_stage_bytecode](class_rdshaderspirv.md)(stage\: [ShaderStage](class_renderingdevice.md)) \|const\| |
| --- | --- |
| [String](class_string.md) | [get_stage_compile_error](class_rdshaderspirv.md)(stage\: [ShaderStage](class_renderingdevice.md)) \|const\| |
| \|void\| | [set_stage_bytecode](class_rdshaderspirv.md)(stage\: [ShaderStage](class_renderingdevice.md), bytecode\: [PackedByteArray](class_packedbytearray.md)) |
| \|void\| | [set_stage_compile_error](class_rdshaderspirv.md)(stage\: [ShaderStage](class_renderingdevice.md), compile_error\: [String](class_string.md)) |

----

## Property Descriptions

[PackedByteArray](class_packedbytearray.md) **bytecode_any_hit** = `PackedByteArray()` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md), bytecode\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The SPIR-V bytecode for the any hit shader stage.

----

[PackedByteArray](class_packedbytearray.md) **bytecode_closest_hit** = `PackedByteArray()` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md), bytecode\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The SPIR-V bytecode for the closest hit shader stage.

----

[PackedByteArray](class_packedbytearray.md) **bytecode_compute** = `PackedByteArray()` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md), bytecode\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The SPIR-V bytecode for the compute shader stage.

----

[PackedByteArray](class_packedbytearray.md) **bytecode_fragment** = `PackedByteArray()` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md), bytecode\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The SPIR-V bytecode for the fragment shader stage.

----

[PackedByteArray](class_packedbytearray.md) **bytecode_intersection** = `PackedByteArray()` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md), bytecode\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The SPIR-V bytecode for the intersection shader stage.

----

[PackedByteArray](class_packedbytearray.md) **bytecode_miss** = `PackedByteArray()` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md), bytecode\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The SPIR-V bytecode for the miss shader stage.

----

[PackedByteArray](class_packedbytearray.md) **bytecode_raygen** = `PackedByteArray()` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md), bytecode\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The SPIR-V bytecode for the ray generation shader stage.

----

[PackedByteArray](class_packedbytearray.md) **bytecode_tesselation_control** = `PackedByteArray()` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md), bytecode\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The SPIR-V bytecode for the tessellation control shader stage.

----

[PackedByteArray](class_packedbytearray.md) **bytecode_tesselation_evaluation** = `PackedByteArray()` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md), bytecode\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The SPIR-V bytecode for the tessellation evaluation shader stage.

----

[PackedByteArray](class_packedbytearray.md) **bytecode_vertex** = `PackedByteArray()` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md), bytecode\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The SPIR-V bytecode for the vertex shader stage.

----

[String](class_string.md) **compile_error_any_hit** = `""` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md), compile_error\: [String](class_string.md))
- [String](class_string.md) **get_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The compilation error message for the any hit shader stage (set by the SPIR-V compiler and Godot). If empty, shader compilation was successful.

----

[String](class_string.md) **compile_error_closest_hit** = `""` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md), compile_error\: [String](class_string.md))
- [String](class_string.md) **get_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The compilation error message for the closest hit shader stage (set by the SPIR-V compiler and Godot). If empty, shader compilation was successful.

----

[String](class_string.md) **compile_error_compute** = `""` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md), compile_error\: [String](class_string.md))
- [String](class_string.md) **get_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The compilation error message for the compute shader stage (set by the SPIR-V compiler and Godot). If empty, shader compilation was successful.

----

[String](class_string.md) **compile_error_fragment** = `""` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md), compile_error\: [String](class_string.md))
- [String](class_string.md) **get_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The compilation error message for the fragment shader stage (set by the SPIR-V compiler and Godot). If empty, shader compilation was successful.

----

[String](class_string.md) **compile_error_intersection** = `""` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md), compile_error\: [String](class_string.md))
- [String](class_string.md) **get_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The compilation error message for the intersection shader stage (set by the SPIR-V compiler and Godot). If empty, shader compilation was successful.

----

[String](class_string.md) **compile_error_miss** = `""` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md), compile_error\: [String](class_string.md))
- [String](class_string.md) **get_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The compilation error message for the miss shader stage (set by the SPIR-V compiler and Godot). If empty, shader compilation was successful.

----

[String](class_string.md) **compile_error_raygen** = `""` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md), compile_error\: [String](class_string.md))
- [String](class_string.md) **get_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The compilation error message for the ray generation shader stage (set by the SPIR-V compiler and Godot). If empty, shader compilation was successful.

----

[String](class_string.md) **compile_error_tesselation_control** = `""` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md), compile_error\: [String](class_string.md))
- [String](class_string.md) **get_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The compilation error message for the tessellation control shader stage (set by the SPIR-V compiler and Godot). If empty, shader compilation was successful.

----

[String](class_string.md) **compile_error_tesselation_evaluation** = `""` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md), compile_error\: [String](class_string.md))
- [String](class_string.md) **get_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The compilation error message for the tessellation evaluation shader stage (set by the SPIR-V compiler and Godot). If empty, shader compilation was successful.

----

[String](class_string.md) **compile_error_vertex** = `""` [🔗](class_rdshaderspirv.md)

- |void| **set_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md), compile_error\: [String](class_string.md))
- [String](class_string.md) **get_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md)) |const|

The compilation error message for the vertex shader stage (set by the SPIR-V compiler and Godot). If empty, shader compilation was successful.

----

## Method Descriptions

[PackedByteArray](class_packedbytearray.md) **get_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md)) |const| [🔗](class_rdshaderspirv.md)

Equivalent to getting one of [bytecode_compute](class_rdshaderspirv.md), [bytecode_fragment](class_rdshaderspirv.md), [bytecode_tesselation_control](class_rdshaderspirv.md), [bytecode_tesselation_evaluation](class_rdshaderspirv.md), [bytecode_vertex](class_rdshaderspirv.md).

----

[String](class_string.md) **get_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md)) |const| [🔗](class_rdshaderspirv.md)

Returns the compilation error message for the given shader `stage`. Equivalent to getting one of [compile_error_compute](class_rdshaderspirv.md), [compile_error_fragment](class_rdshaderspirv.md), [compile_error_tesselation_control](class_rdshaderspirv.md), [compile_error_tesselation_evaluation](class_rdshaderspirv.md), [compile_error_vertex](class_rdshaderspirv.md).

----

|void| **set_stage_bytecode**(stage\: [ShaderStage](class_renderingdevice.md), bytecode\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_rdshaderspirv.md)

Sets the SPIR-V `bytecode` for the given shader `stage`. Equivalent to setting one of [bytecode_compute](class_rdshaderspirv.md), [bytecode_fragment](class_rdshaderspirv.md), [bytecode_tesselation_control](class_rdshaderspirv.md), [bytecode_tesselation_evaluation](class_rdshaderspirv.md), [bytecode_vertex](class_rdshaderspirv.md).

----

|void| **set_stage_compile_error**(stage\: [ShaderStage](class_renderingdevice.md), compile_error\: [String](class_string.md)) [🔗](class_rdshaderspirv.md)

Sets the compilation error message for the given shader `stage` to `compile_error`. Equivalent to setting one of [compile_error_compute](class_rdshaderspirv.md), [compile_error_fragment](class_rdshaderspirv.md), [compile_error_tesselation_control](class_rdshaderspirv.md), [compile_error_tesselation_evaluation](class_rdshaderspirv.md), [compile_error_vertex](class_rdshaderspirv.md).
