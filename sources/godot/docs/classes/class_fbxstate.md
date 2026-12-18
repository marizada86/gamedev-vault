---
title: "FBXState"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_fbxstate.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_fbxstate.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_fbxstate.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e4af314859b1aec593baf43bc41e655fdd60992f753714613abfd137240c3bf3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FBXState

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [GLTFState](class_gltfstate.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

## Description

The FBXState handles the state data imported from FBX files.

## Properties

| [bool](class_bool.md) | [allow_geometry_helper_nodes](class_fbxstate.md) | `false` |
| --- | --- | --- |

----

## Property Descriptions

[bool](class_bool.md) **allow_geometry_helper_nodes** = `false` [🔗](class_fbxstate.md)

- |void| **set_allow_geometry_helper_nodes**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_allow_geometry_helper_nodes**()

If `true`, the import process used auxiliary nodes called geometry helper nodes. These nodes help preserve the pivots and transformations of the original 3D model during import.
