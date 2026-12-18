---
title: "Importing 3D scenes"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/assets_pipeline/importing_3d_scenes/index.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/assets_pipeline/importing_3d_scenes/index.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/assets_pipeline/importing_3d_scenes/
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7fd88824f4eec1e62c93309aca78fe788c33838a3ffc562a8fbc4150caeb54d9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Importing 3D scenes

Godot supports importing 3D scenes from various file formats.
This documentation section describes what those formats are, and how to use
them, including exporting with the correct conventions and best practices,
and how to customize the node type using a suffix in the node name.
The import configuration article describes how to customize the
imported data using the import dock, the advanced import settings
dialog, and inherited scenes.

> **See also**
> 3D scenes can be loaded at runtime using
> [runtime file loading and saving](../../io/runtime_file_loading_and_saving.md),
> including from an exported project.
