---
title: "ResourceImporterShaderFile"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimportershaderfile.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimportershaderfile.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimportershaderfile.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 45e1966f066a8411416b90abf6563c66f52d121c263c777a1b7105ac3e01a405
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterShaderFile

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports native GLSL shaders (not Godot shaders) as an [RDShaderFile](class_rdshaderfile.md).

## Description

This imports native GLSL shaders as [RDShaderFile](class_rdshaderfile.md) resources, for use with low-level [RenderingDevice](class_renderingdevice.md) operations. This importer does *not* handle `.gdshader` files.
