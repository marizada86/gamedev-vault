---
title: "JointLimitationCone3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_jointlimitationcone3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_jointlimitationcone3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_jointlimitationcone3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6e065c5e9938014e7e82fba5744a6be7839663b85a54c93bef109a6a27625dec
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# JointLimitationCone3D

**Inherits:** [JointLimitation3D](class_jointlimitation3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A cone shape limitation that interacts with [ChainIK3D](class_chainik3d.md).

## Description

A cone shape limitation that interacts with [ChainIK3D](class_chainik3d.md).

## Properties

| [float](class_float.md) | [angle](class_jointlimitationcone3d.md) | `1.5707964` |
| --- | --- | --- |

----

## Property Descriptions

[float](class_float.md) **angle** = `1.5707964` [🔗](class_jointlimitationcone3d.md)

- |void| **set_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_angle**()

The radius range of the hole made by the cone.

`0` degrees makes a sphere without hole, `180` degrees makes a hemisphere, and `360` degrees become empty (no limitation).
