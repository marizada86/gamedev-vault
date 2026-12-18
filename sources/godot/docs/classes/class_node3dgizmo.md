---
title: "Node3DGizmo"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_node3dgizmo.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_node3dgizmo.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_node3dgizmo.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bc7eeb00b7dece9729351ec1deb6b869ea3a7906d62aecd08025ef3e050f9dea
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Node3DGizmo

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [EditorNode3DGizmo](class_editornode3dgizmo.md)

Abstract class to expose editor gizmos for [Node3D](class_node3d.md).

## Description

This abstract class helps connect the [Node3D](class_node3d.md) scene with the editor-specific [EditorNode3DGizmo](class_editornode3dgizmo.md) class.

**Node3DGizmo** by itself has no exposed API, refer to [Node3D.add_gizmo()](class_node3d.md) and pass it an [EditorNode3DGizmo](class_editornode3dgizmo.md) instance.
