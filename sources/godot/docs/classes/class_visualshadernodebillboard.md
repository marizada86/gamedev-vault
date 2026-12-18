---
title: "VisualShaderNodeBillboard"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodebillboard.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodebillboard.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodebillboard.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c6d18c0f93b3f278e515af7078e9ec9a8b01e30f1a860ea3f29970d17b37df22
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeBillboard

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A node that controls how the object faces the camera to be used within the visual shader graph.

## Description

The output port of this node needs to be connected to `Model View Matrix` port of [VisualShaderNodeOutput](class_visualshadernodeoutput.md).

## Properties

| [BillboardType](class_visualshadernodebillboard.md) | [billboard_type](class_visualshadernodebillboard.md) | `1` |
| --- | --- | --- |
| [bool](class_bool.md) | [keep_scale](class_visualshadernodebillboard.md) | `false` |

----

## Enumerations

enum **BillboardType**: [🔗](class_visualshadernodebillboard.md)

[BillboardType](class_visualshadernodebillboard.md) **BILLBOARD_TYPE_DISABLED** = `0`

Billboarding is disabled and the node does nothing.

[BillboardType](class_visualshadernodebillboard.md) **BILLBOARD_TYPE_ENABLED** = `1`

A standard billboarding algorithm is enabled.

[BillboardType](class_visualshadernodebillboard.md) **BILLBOARD_TYPE_FIXED_Y** = `2`

A billboarding algorithm to rotate around Y-axis is enabled.

[BillboardType](class_visualshadernodebillboard.md) **BILLBOARD_TYPE_PARTICLES** = `3`

A billboarding algorithm designed to use on particles is enabled.

[BillboardType](class_visualshadernodebillboard.md) **BILLBOARD_TYPE_MAX** = `4`

Represents the size of the [BillboardType](class_visualshadernodebillboard.md) enum.

----

## Property Descriptions

[BillboardType](class_visualshadernodebillboard.md) **billboard_type** = `1` [🔗](class_visualshadernodebillboard.md)

- |void| **set_billboard_type**(value\: [BillboardType](class_visualshadernodebillboard.md))
- [BillboardType](class_visualshadernodebillboard.md) **get_billboard_type**()

Controls how the object faces the camera.

----

[bool](class_bool.md) **keep_scale** = `false` [🔗](class_visualshadernodebillboard.md)

- |void| **set_keep_scale_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_keep_scale_enabled**()

If `true`, the shader will keep the scale set for the mesh. Otherwise, the scale is lost when billboarding.
