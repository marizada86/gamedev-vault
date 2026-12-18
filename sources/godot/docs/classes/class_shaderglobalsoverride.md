---
title: "ShaderGlobalsOverride"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_shaderglobalsoverride.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_shaderglobalsoverride.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_shaderglobalsoverride.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: aedcf01d73438917061abc9becaa77a867f483ee1d952355b2918f0805a78f78
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ShaderGlobalsOverride

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

A node used to override global shader parameters' values in a scene.

## Description

Similar to how a [WorldEnvironment](class_worldenvironment.md) node can be used to override the environment while a specific scene is loaded, **ShaderGlobalsOverride** can be used to override global shader parameters temporarily. Once the node is removed, the project-wide values for the global shader parameters are restored. See the [RenderingServer](class_renderingserver.md) `global_shader_parameter_*` methods for more information.

**Note:** Only one **ShaderGlobalsOverride** can be used per scene. If there is more than one **ShaderGlobalsOverride** node in the scene tree, only the first node (in tree order) will be taken into account.

**Note:** All **ShaderGlobalsOverride** nodes are made part of a `"shader_overrides_group"` group when they are added to the scene tree. The currently active **ShaderGlobalsOverride** node also has a `"shader_overrides_group_active"` group added to it. You can use this to check which **ShaderGlobalsOverride** node is currently active.

## Tutorials

- [Shading language](../tutorials/shaders/shader_reference/shading_language.md)
