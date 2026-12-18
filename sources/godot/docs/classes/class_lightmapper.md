---
title: "Lightmapper"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_lightmapper.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_lightmapper.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_lightmapper.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 03c911f19917b449e626ee0bb7d264b2adce13300ce74858ede7ae5733d55540
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Lightmapper

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [LightmapperRD](class_lightmapperrd.md)

Abstract class extended by lightmappers, for use in [LightmapGI](class_lightmapgi.md).

## Description

This class should be extended by custom lightmapper classes. Lightmappers can then be used with [LightmapGI](class_lightmapgi.md) to provide fast baked global illumination in 3D.

Godot contains a built-in GPU-based lightmapper [LightmapperRD](class_lightmapperrd.md) that uses compute shaders, but custom lightmappers can be implemented by C++ modules.
