---
title: "RDPipelineDepthStencilState"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdpipelinedepthstencilstate.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdpipelinedepthstencilstate.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdpipelinedepthstencilstate.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 22b1918fa7ac0e49ba93e589185e4b563b010bf86ca3041c709955a4f7c76245
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDPipelineDepthStencilState

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Pipeline depth/stencil state (used by [RenderingDevice](class_renderingdevice.md)).

## Description

**RDPipelineDepthStencilState** controls the way depth and stencil comparisons are performed when sampling those values using [RenderingDevice](class_renderingdevice.md).

## Properties

| [CompareOperator](class_renderingdevice.md) | [back_op_compare](class_rdpipelinedepthstencilstate.md) | `7` |
| --- | --- | --- |
| [int](class_int.md) | [back_op_compare_mask](class_rdpipelinedepthstencilstate.md) | `0` |
| [StencilOperation](class_renderingdevice.md) | [back_op_depth_fail](class_rdpipelinedepthstencilstate.md) | `1` |
| [StencilOperation](class_renderingdevice.md) | [back_op_fail](class_rdpipelinedepthstencilstate.md) | `1` |
| [StencilOperation](class_renderingdevice.md) | [back_op_pass](class_rdpipelinedepthstencilstate.md) | `1` |
| [int](class_int.md) | [back_op_reference](class_rdpipelinedepthstencilstate.md) | `0` |
| [int](class_int.md) | [back_op_write_mask](class_rdpipelinedepthstencilstate.md) | `0` |
| [CompareOperator](class_renderingdevice.md) | [depth_compare_operator](class_rdpipelinedepthstencilstate.md) | `7` |
| [float](class_float.md) | [depth_range_max](class_rdpipelinedepthstencilstate.md) | `0.0` |
| [float](class_float.md) | [depth_range_min](class_rdpipelinedepthstencilstate.md) | `0.0` |
| [bool](class_bool.md) | [enable_depth_range](class_rdpipelinedepthstencilstate.md) | `false` |
| [bool](class_bool.md) | [enable_depth_test](class_rdpipelinedepthstencilstate.md) | `false` |
| [bool](class_bool.md) | [enable_depth_write](class_rdpipelinedepthstencilstate.md) | `false` |
| [bool](class_bool.md) | [enable_stencil](class_rdpipelinedepthstencilstate.md) | `false` |
| [CompareOperator](class_renderingdevice.md) | [front_op_compare](class_rdpipelinedepthstencilstate.md) | `7` |
| [int](class_int.md) | [front_op_compare_mask](class_rdpipelinedepthstencilstate.md) | `0` |
| [StencilOperation](class_renderingdevice.md) | [front_op_depth_fail](class_rdpipelinedepthstencilstate.md) | `1` |
| [StencilOperation](class_renderingdevice.md) | [front_op_fail](class_rdpipelinedepthstencilstate.md) | `1` |
| [StencilOperation](class_renderingdevice.md) | [front_op_pass](class_rdpipelinedepthstencilstate.md) | `1` |
| [int](class_int.md) | [front_op_reference](class_rdpipelinedepthstencilstate.md) | `0` |
| [int](class_int.md) | [front_op_write_mask](class_rdpipelinedepthstencilstate.md) | `0` |

----

## Property Descriptions

[CompareOperator](class_renderingdevice.md) **back_op_compare** = `7` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_back_op_compare**(value\: [CompareOperator](class_renderingdevice.md))
- [CompareOperator](class_renderingdevice.md) **get_back_op_compare**()

The method used for comparing the previous back stencil value and [back_op_reference](class_rdpipelinedepthstencilstate.md).

----

[int](class_int.md) **back_op_compare_mask** = `0` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_back_op_compare_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_back_op_compare_mask**()

Selects which bits from the back stencil value will be compared.

----

[StencilOperation](class_renderingdevice.md) **back_op_depth_fail** = `1` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_back_op_depth_fail**(value\: [StencilOperation](class_renderingdevice.md))
- [StencilOperation](class_renderingdevice.md) **get_back_op_depth_fail**()

The operation to perform on the stencil buffer for back pixels that pass the stencil test but fail the depth test.

----

[StencilOperation](class_renderingdevice.md) **back_op_fail** = `1` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_back_op_fail**(value\: [StencilOperation](class_renderingdevice.md))
- [StencilOperation](class_renderingdevice.md) **get_back_op_fail**()

The operation to perform on the stencil buffer for back pixels that fail the stencil test.

----

[StencilOperation](class_renderingdevice.md) **back_op_pass** = `1` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_back_op_pass**(value\: [StencilOperation](class_renderingdevice.md))
- [StencilOperation](class_renderingdevice.md) **get_back_op_pass**()

The operation to perform on the stencil buffer for back pixels that pass the stencil test.

----

[int](class_int.md) **back_op_reference** = `0` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_back_op_reference**(value\: [int](class_int.md))
- [int](class_int.md) **get_back_op_reference**()

The value the previous back stencil value will be compared to.

----

[int](class_int.md) **back_op_write_mask** = `0` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_back_op_write_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_back_op_write_mask**()

Selects which bits from the back stencil value will be changed.

----

[CompareOperator](class_renderingdevice.md) **depth_compare_operator** = `7` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_depth_compare_operator**(value\: [CompareOperator](class_renderingdevice.md))
- [CompareOperator](class_renderingdevice.md) **get_depth_compare_operator**()

The method used for comparing the previous and current depth values.

----

[float](class_float.md) **depth_range_max** = `0.0` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_depth_range_max**(value\: [float](class_float.md))
- [float](class_float.md) **get_depth_range_max**()

The maximum depth that returns `true` for [enable_depth_range](class_rdpipelinedepthstencilstate.md).

----

[float](class_float.md) **depth_range_min** = `0.0` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_depth_range_min**(value\: [float](class_float.md))
- [float](class_float.md) **get_depth_range_min**()

The minimum depth that returns `true` for [enable_depth_range](class_rdpipelinedepthstencilstate.md).

----

[bool](class_bool.md) **enable_depth_range** = `false` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_enable_depth_range**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_depth_range**()

If `true`, each depth value will be tested to see if it is between [depth_range_min](class_rdpipelinedepthstencilstate.md) and [depth_range_max](class_rdpipelinedepthstencilstate.md). If it is outside of these values, it is discarded.

----

[bool](class_bool.md) **enable_depth_test** = `false` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_enable_depth_test**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_depth_test**()

If `true`, enables depth testing which allows objects to be automatically occluded by other objects based on their depth. This also allows objects to be partially occluded by other objects. If `false`, objects will appear in the order they were drawn (like in Godot's 2D renderer).

----

[bool](class_bool.md) **enable_depth_write** = `false` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_enable_depth_write**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_depth_write**()

If `true`, writes to the depth buffer whenever the depth test returns `true`. Only works when enable_depth_test is also `true`.

----

[bool](class_bool.md) **enable_stencil** = `false` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_enable_stencil**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_stencil**()

If `true`, enables stencil testing. There are separate stencil buffers for front-facing triangles and back-facing triangles. See properties that begin with "front_op" and properties with "back_op" for each.

----

[CompareOperator](class_renderingdevice.md) **front_op_compare** = `7` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_front_op_compare**(value\: [CompareOperator](class_renderingdevice.md))
- [CompareOperator](class_renderingdevice.md) **get_front_op_compare**()

The method used for comparing the previous front stencil value and [front_op_reference](class_rdpipelinedepthstencilstate.md).

----

[int](class_int.md) **front_op_compare_mask** = `0` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_front_op_compare_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_front_op_compare_mask**()

Selects which bits from the front stencil value will be compared.

----

[StencilOperation](class_renderingdevice.md) **front_op_depth_fail** = `1` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_front_op_depth_fail**(value\: [StencilOperation](class_renderingdevice.md))
- [StencilOperation](class_renderingdevice.md) **get_front_op_depth_fail**()

The operation to perform on the stencil buffer for front pixels that pass the stencil test but fail the depth test.

----

[StencilOperation](class_renderingdevice.md) **front_op_fail** = `1` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_front_op_fail**(value\: [StencilOperation](class_renderingdevice.md))
- [StencilOperation](class_renderingdevice.md) **get_front_op_fail**()

The operation to perform on the stencil buffer for front pixels that fail the stencil test.

----

[StencilOperation](class_renderingdevice.md) **front_op_pass** = `1` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_front_op_pass**(value\: [StencilOperation](class_renderingdevice.md))
- [StencilOperation](class_renderingdevice.md) **get_front_op_pass**()

The operation to perform on the stencil buffer for front pixels that pass the stencil test.

----

[int](class_int.md) **front_op_reference** = `0` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_front_op_reference**(value\: [int](class_int.md))
- [int](class_int.md) **get_front_op_reference**()

The value the previous front stencil value will be compared to.

----

[int](class_int.md) **front_op_write_mask** = `0` [🔗](class_rdpipelinedepthstencilstate.md)

- |void| **set_front_op_write_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_front_op_write_mask**()

Selects which bits from the front stencil value will be changed.
