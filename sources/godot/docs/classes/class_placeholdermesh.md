---
title: "PlaceholderMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_placeholdermesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_placeholdermesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_placeholdermesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2730151d1e9a3a2fda7fc44b19b35f02a463c7539b7dbd8653c50aa51c147ca5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PlaceholderMesh

**Inherits:** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Placeholder class for a mesh.

## Description

This class is used when loading a project that uses a [Mesh](class_mesh.md) subclass in 2 conditions:

- When running the project exported in dedicated server mode, only the texture's dimensions are kept (as they may be relied upon for gameplay purposes or positioning of other elements). This allows reducing the exported PCK's size significantly.

- When this subclass is missing due to using a different engine version or build (e.g. modules disabled).

## Properties

| [AABB](class_aabb.md) | [aabb](class_placeholdermesh.md) | `AABB(0, 0, 0, 0, 0, 0)` |
| --- | --- | --- |

----

## Property Descriptions

[AABB](class_aabb.md) **aabb** = `AABB(0, 0, 0, 0, 0, 0)` [🔗](class_placeholdermesh.md)

- |void| **set_aabb**(value\: [AABB](class_aabb.md))
- [AABB](class_aabb.md) **get_aabb**()

The smallest [AABB](class_aabb.md) enclosing this mesh in local space.
