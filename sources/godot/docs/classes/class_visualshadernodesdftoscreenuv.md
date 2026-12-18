---
title: "VisualShaderNodeSDFToScreenUV"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodesdftoscreenuv.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodesdftoscreenuv.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodesdftoscreenuv.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d682938fb050a6c3dfc3bc666ae0d3922b1adcac7a621175f7632c755859bb3a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeSDFToScreenUV

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A function to convert an SDF (signed-distance field) to screen UV, to be used within the visual shader graph.

## Description

Translates to `sdf_to_screen_uv(sdf_pos)` in the shader language.
