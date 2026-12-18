---
title: "VisualShaderNodeCubemapParameter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodecubemapparameter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodecubemapparameter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodecubemapparameter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 361334f0052ca3194f2d1bb145a23d78e4226eed6b119f04b185366460872de7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeCubemapParameter

**Inherits:** [VisualShaderNodeTextureParameter](class_visualshadernodetextureparameter.md) **<** [VisualShaderNodeParameter](class_visualshadernodeparameter.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Cubemap](class_cubemap.md) parameter node to be used within the visual shader graph.

## Description

Translated to `uniform samplerCube` in the shader language. The output value can be used as port for [VisualShaderNodeCubemap](class_visualshadernodecubemap.md).
