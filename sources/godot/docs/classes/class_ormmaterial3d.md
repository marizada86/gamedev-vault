---
title: "ORMMaterial3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_ormmaterial3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_ormmaterial3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_ormmaterial3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 97f7eaa9936542869392917981944943b2e79b47b45ed7d2d2f702581f3aca06
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ORMMaterial3D

**Inherits:** [BaseMaterial3D](class_basematerial3d.md) **<** [Material](class_material.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A PBR (Physically Based Rendering) material to be used on 3D objects. Uses an ORM texture.

## Description

ORMMaterial3D's properties are inherited from [BaseMaterial3D](class_basematerial3d.md). Unlike [StandardMaterial3D](class_standardmaterial3d.md), ORMMaterial3D uses a single texture for ambient occlusion, roughness and metallic maps, known as an ORM texture.

## Tutorials

- [Standard Material 3D and ORM Material 3D](../tutorials/3d/standard_material_3d.md)
