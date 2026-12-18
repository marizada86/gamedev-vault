---
title: "EditorSceneFormatImporterBlend"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorsceneformatimporterblend.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorsceneformatimporterblend.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorsceneformatimporterblend.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 25671c7c735f6abc2f6547ea882bfd3f089d4f876cd625c5165bc86acc41b538
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorSceneFormatImporterBlend

**Inherits:** [EditorSceneFormatImporter](class_editorsceneformatimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Importer for Blender's `.blend` scene file format.

## Description

Imports Blender scenes in the `.blend` file format through the glTF 2.0 3D import pipeline. This importer requires Blender to be installed by the user, so that it can be used to export the scene as glTF 2.0.

The location of the Blender binary is set via the [EditorSettings.filesystem/import/blender/blender_path](class_editorsettings.md) setting.

This importer is only used if [ProjectSettings.filesystem/import/blender/enabled](class_projectsettings.md) is enabled, otherwise `.blend` files present in the project folder are not imported.

Blend import requires Blender 3.0.

Internally, the EditorSceneFormatImporterBlend uses the Blender glTF "Use Original" mode to reference external textures.
