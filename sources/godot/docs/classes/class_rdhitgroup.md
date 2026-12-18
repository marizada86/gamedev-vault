---
title: "RDHitGroup"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdhitgroup.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdhitgroup.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdhitgroup.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b929db5628ef51ec38f37547aa7a6a1e16ae30d5ebe36f84a3dc0431cd447bee
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDHitGroup

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Hit group (used by [RenderingDevice](class_renderingdevice.md)).

## Description

Defines a hit group for use with [RenderingDevice.raytracing_pipeline_create()](class_renderingdevice.md).

A hit group combines shaders that are executed when a ray intersects geometry. It may include a closest-hit shader, any-hit shader, and intersection shader.

Hit groups are referenced by index when populating hit shader binding tables using [RenderingDevice.hit_sbt_range_update()](class_renderingdevice.md).

## Properties

| [RDPipelineShader](class_rdpipelineshader.md) | [any_hit_shader](class_rdhitgroup.md) |
| --- | --- |
| [RDPipelineShader](class_rdpipelineshader.md) | [closest_hit_shader](class_rdhitgroup.md) |
| [RDPipelineShader](class_rdpipelineshader.md) | [intersection_shader](class_rdhitgroup.md) |

----

## Property Descriptions

[RDPipelineShader](class_rdpipelineshader.md) **any_hit_shader** [🔗](class_rdhitgroup.md)

- |void| **set_any_hit_shader**(value\: [RDPipelineShader](class_rdpipelineshader.md))
- [RDPipelineShader](class_rdpipelineshader.md) **get_any_hit_shader**()

Any-hit shader for this hit group. Executed for each potential intersection. Can be `null`.

----

[RDPipelineShader](class_rdpipelineshader.md) **closest_hit_shader** [🔗](class_rdhitgroup.md)

- |void| **set_closest_hit_shader**(value\: [RDPipelineShader](class_rdpipelineshader.md))
- [RDPipelineShader](class_rdpipelineshader.md) **get_closest_hit_shader**()

Closest-hit shader for this hit group. Executed for the closest intersection. Can be `null`.

----

[RDPipelineShader](class_rdpipelineshader.md) **intersection_shader** [🔗](class_rdhitgroup.md)

- |void| **set_intersection_shader**(value\: [RDPipelineShader](class_rdpipelineshader.md))
- [RDPipelineShader](class_rdpipelineshader.md) **get_intersection_shader**()

Intersection shader for this hit group. Required for non-triangle geometry. Must be `null` when using for triangle geometry.
