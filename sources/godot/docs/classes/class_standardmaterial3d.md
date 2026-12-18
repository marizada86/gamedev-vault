---
title: "StandardMaterial3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_standardmaterial3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_standardmaterial3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_standardmaterial3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b921a4b9970b91d6df94b4fdda647c42da8bdfe7d75eb742ba813afcb7f8c095
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StandardMaterial3D

**Inherits:** [BaseMaterial3D](class_basematerial3d.md) **<** [Material](class_material.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A PBR (Physically Based Rendering) material to be used on 3D objects.

## Description

**StandardMaterial3D**'s properties are inherited from [BaseMaterial3D](class_basematerial3d.md). **StandardMaterial3D** uses separate textures for ambient occlusion, roughness and metallic maps. To use a single ORM map for all 3 textures, use an [ORMMaterial3D](class_ormmaterial3d.md) instead.

## Tutorials

- [Standard Material 3D and ORM Material 3D](../tutorials/3d/standard_material_3d.md)
