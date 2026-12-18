---
title: "Exporting 3D scenes"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/assets_pipeline/exporting_3d_scenes.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/assets_pipeline/exporting_3d_scenes.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/assets_pipeline/exporting_3d_scenes.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 601f70a247a84ebe804d95c339948e99312f20ae2c2c85a7fa5b555c0c928859
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Exporting 3D scenes

## Overview

In Godot, it is possible to export 3D scenes as a glTF 2.0 file. You can
export as a glTF binary (`.glb` file) or glTF embedded with textures
(`gltf` + `.bin` + textures). This allows you to create scenes in Godot,
such as a CSG mesh blockout for a level, export it to clean it up in a
program such as Blender, and then bring it back into Godot.

> **Note**
> Only Blender 2.83 and newer can import glTF files exported by Godot.

To export a scene in the editor go to **Scene > Export As... > glTF 2.0 Scene...**

*[image not included]*

## Limitations

There are several limitations with glTF export.

* No support for exporting particles since their implementation varies across engines.
* ShaderMaterials cannot be exported.
* No support for exporting 2D scenes.

> **See also**
> 3D scenes can be saved at runtime using
> [runtime file loading and saving](../io/runtime_file_loading_and_saving.md),
> including from an exported project.
