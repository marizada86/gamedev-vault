---
title: "VisualShaderNodeGroupOutput"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodegroupoutput.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodegroupoutput.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodegroupoutput.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ef6e0fca1d6bf49e7e23719f2508afed5289c001c15297fb5b6ebacdaf85c42f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeGroupOutput

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents the output ports of a [VisualShaderGroup](class_visualshadergroup.md) within its graph.

## Description

This node is automatically created inside each [VisualShaderGroup](class_visualshadergroup.md). It has no output ports and its input ports correspond to the output ports defined on the parent [VisualShaderGroup](class_visualshadergroup.md).
