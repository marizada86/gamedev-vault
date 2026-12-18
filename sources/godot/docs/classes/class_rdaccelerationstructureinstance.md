---
title: "RDAccelerationStructureInstance"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdaccelerationstructureinstance.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdaccelerationstructureinstance.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdaccelerationstructureinstance.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1a2105128083e5521b5d167dc9fd56ac93f41608d6c05de8b7869d5fb7fd586f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDAccelerationStructureInstance

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Acceleration structure instance (used by [RenderingDevice](class_renderingdevice.md)).

## Description

**RDAccelerationStructureInstance** describes an instance of a Bottom-Level Acceleration Structure (BLAS) used in the [RenderingDevice.tlas_build()](class_renderingdevice.md) method.

## Properties

| [RID](class_rid.md) | [blas](class_rdaccelerationstructureinstance.md) | `RID()` |
| --- | --- | --- |
| \|bitfield\|\[[AccelerationStructureInstanceFlagBits](class_renderingdevice.md)\] | [flags](class_rdaccelerationstructureinstance.md) | `0` |
| [int](class_int.md) | [hit_sbt_range](class_rdaccelerationstructureinstance.md) | `0` |
| [int](class_int.md) | [id](class_rdaccelerationstructureinstance.md) | `0` |
| [int](class_int.md) | [mask](class_rdaccelerationstructureinstance.md) | `255` |
| [Transform3D](class_transform3d.md) | [transform](class_rdaccelerationstructureinstance.md) | `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` |

----

## Property Descriptions

[RID](class_rid.md) **blas** = `RID()` [🔗](class_rdaccelerationstructureinstance.md)

- |void| **set_blas**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_blas**()

The BLAS referenced by this instance. If `null`, the instance is treated as a placeholder but still contributes to `gl_InstanceIndex` in GLSL.

----

|bitfield|\[[AccelerationStructureInstanceFlagBits](class_renderingdevice.md)\] **flags** = `0` [🔗](class_rdaccelerationstructureinstance.md)

- |void| **set_flags**(value\: |bitfield|\[[AccelerationStructureInstanceFlagBits](class_renderingdevice.md)\])
- |bitfield|\[[AccelerationStructureInstanceFlagBits](class_renderingdevice.md)\] **get_flags**()

Flags for the instance.

----

[int](class_int.md) **hit_sbt_range** = `0` [🔗](class_rdaccelerationstructureinstance.md)

- |void| **set_hit_sbt_range**(value\: [int](class_int.md))
- [int](class_int.md) **get_hit_sbt_range**()

Hit shader binding table range used for this instance, allocated using the [RenderingDevice.hit_sbt_range_alloc()](class_renderingdevice.md) method.

----

[int](class_int.md) **id** = `0` [🔗](class_rdaccelerationstructureinstance.md)

- |void| **set_id**(value\: [int](class_int.md))
- [int](class_int.md) **get_id**()

Custom instance ID that can be accessed in GLSL using `gl_InstanceCustomIndexEXT`.

----

[int](class_int.md) **mask** = `255` [🔗](class_rdaccelerationstructureinstance.md)

- |void| **set_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_mask**()

Visibility mask used to control which rays can intersect this instance.

----

[Transform3D](class_transform3d.md) **transform** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_rdaccelerationstructureinstance.md)

- |void| **set_transform**(value\: [Transform3D](class_transform3d.md))
- [Transform3D](class_transform3d.md) **get_transform**()

Transform applied to the referenced BLAS for this instance.
