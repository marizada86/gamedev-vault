---
title: "VisualShaderNodeParticleMultiplyByAxisAngle"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeparticlemultiplybyaxisangle.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeparticlemultiplybyaxisangle.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeparticlemultiplybyaxisangle.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bb832053b5ea3064ec88030078e3feeee72521b79c8b6a8010c21c433711fe86
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeParticleMultiplyByAxisAngle

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A visual shader helper node for multiplying position and rotation of particles.

## Description

This node helps to multiply a position input vector by rotation using specific axis. Intended to work with emitters.

## Properties

| [bool](class_bool.md) | [degrees_mode](class_visualshadernodeparticlemultiplybyaxisangle.md) | `true` |
| --- | --- | --- |

----

## Property Descriptions

[bool](class_bool.md) **degrees_mode** = `true` [🔗](class_visualshadernodeparticlemultiplybyaxisangle.md)

- |void| **set_degrees_mode**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_degrees_mode**()

If `true`, the angle will be interpreted in degrees instead of radians.
