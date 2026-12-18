---
title: "RDPipelineShader"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdpipelineshader.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdpipelineshader.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdpipelineshader.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c426e5ea5f68d3d0b75dc8ff379460ae821e66704307e0e2492470077d00112f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDPipelineShader

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Pipeline shader (used by [RenderingDevice](class_renderingdevice.md)).

## Description

Wraps a shader resource and allows specialization constants to be applied at pipeline creation time.

Used by [RenderingDevice.raytracing_pipeline_create()](class_renderingdevice.md) for ray generation, miss, and hit shaders. The pipeline selects the required shader stage automatically.

## Properties

| [RID](class_rid.md) | [shader](class_rdpipelineshader.md) | `RID()` |
| --- | --- | --- |
| [Array](class_array.md)\[[RDPipelineSpecializationConstant](class_rdpipelinespecializationconstant.md)\] | [specialization_constants](class_rdpipelineshader.md) | `[]` |

----

## Property Descriptions

[RID](class_rid.md) **shader** = `RID()` [🔗](class_rdpipelineshader.md)

- |void| **set_shader**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_shader**()

Shader resource. The required stage is selected by the pipeline.

----

[Array](class_array.md)\[[RDPipelineSpecializationConstant](class_rdpipelinespecializationconstant.md)\] **specialization_constants** = `[]` [🔗](class_rdpipelineshader.md)

- |void| **set_specialization_constants**(value\: [Array](class_array.md)\[[RDPipelineSpecializationConstant](class_rdpipelinespecializationconstant.md)\])
- [Array](class_array.md)\[[RDPipelineSpecializationConstant](class_rdpipelinespecializationconstant.md)\] **get_specialization_constants**()

Specialization constants applied to the selected shader stage at pipeline creation time.
