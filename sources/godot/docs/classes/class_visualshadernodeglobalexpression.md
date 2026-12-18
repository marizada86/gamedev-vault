---
title: "VisualShaderNodeGlobalExpression"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeglobalexpression.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeglobalexpression.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeglobalexpression.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f7c2007d1e8b7c9368bc5c7dd42eb160a42474edeaecae95b859fa18ff3c381b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeGlobalExpression

**Inherits:** [VisualShaderNodeExpression](class_visualshadernodeexpression.md) **<** [VisualShaderNodeGroupBase](class_visualshadernodegroupbase.md) **<** [VisualShaderNodeResizableBase](class_visualshadernoderesizablebase.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A custom global visual shader graph expression written in Godot Shading Language.

## Description

Custom Godot Shader Language expression, which is placed on top of the generated shader. You can place various function definitions inside to call later in [VisualShaderNodeExpression](class_visualshadernodeexpression.md)s (which are injected in the main shader functions). You can also declare varyings, uniforms and global constants.
