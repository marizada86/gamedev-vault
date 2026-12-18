---
title: "VisualShaderNodeGroupInput"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodegroupinput.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodegroupinput.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodegroupinput.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 72ecc22878409a90fe22cdcce9eb3e5c439709662f4e87fa2c9c1cebf57b8618
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeGroupInput

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents the input ports of a [VisualShaderGroup](class_visualshadergroup.md) within its graph.

## Description

This node is automatically created inside each [VisualShaderGroup](class_visualshadergroup.md). It has no input ports and its output ports correspond to the input ports defined on the parent [VisualShaderGroup](class_visualshadergroup.md).
