---
title: "EditorSceneFormatImporterFBX2GLTF"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorsceneformatimporterfbx2gltf.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorsceneformatimporterfbx2gltf.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorsceneformatimporterfbx2gltf.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6879ed46abe32910127dad00045c9f466646f6561c7bc4cc178121cfb713d4c6
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorSceneFormatImporterFBX2GLTF

**Inherits:** [EditorSceneFormatImporter](class_editorsceneformatimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Importer for the `.fbx` scene file format.

## Description

Imports Autodesk FBX 3D scenes by way of converting them to glTF 2.0 using the FBX2glTF command line tool.

The location of the FBX2glTF binary is set via the [EditorSettings.filesystem/import/fbx/fbx2gltf_path](class_editorsettings.md) editor setting.

This importer is only used if [ProjectSettings.filesystem/import/fbx2gltf/enabled](class_projectsettings.md) is set to `true`.
