---
title: "VisualShaderNodeParticleConeVelocity"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeparticleconevelocity.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeparticleconevelocity.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeparticleconevelocity.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2db9a06ec9d6051a538b11a6f10f7a6da715907d110c3ccfe9e56ae6b43bc36f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeParticleConeVelocity

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A visual shader node that makes particles move in a cone shape.

## Description

This node can be used in "start" step of particle shader. It defines the initial velocity of the particles, making them move in cone shape starting from the center, with a given spread.
