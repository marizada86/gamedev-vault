---
title: "EditorSceneFormatImporterUFBX"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorsceneformatimporterufbx.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorsceneformatimporterufbx.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorsceneformatimporterufbx.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3d2a135cbefa93475c5ed46914bdf165e361eea8883544bb76435cc3e817dda4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorSceneFormatImporterUFBX

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [EditorSceneFormatImporter](class_editorsceneformatimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Import FBX files using the ufbx library.

## Description

EditorSceneFormatImporterUFBX is designed to load FBX files and supports both binary and ASCII FBX files from version 3000 onward. This class supports various 3D object types like meshes, skins, blend shapes, materials, and rigging information. The class aims for feature parity with the official FBX SDK and supports FBX 7.4 specifications.
