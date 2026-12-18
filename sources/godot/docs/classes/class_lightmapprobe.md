---
title: "LightmapProbe"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_lightmapprobe.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_lightmapprobe.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_lightmapprobe.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0284d6408d8c1065670715b081ceb6ecae880b02aa40acfb5e0a483d9bcbd261
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# LightmapProbe

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Represents a single manually placed probe for dynamic object lighting with [LightmapGI](class_lightmapgi.md).

## Description

**LightmapProbe** represents the position of a single manually placed probe for dynamic object lighting with [LightmapGI](class_lightmapgi.md). Lightmap probes affect the lighting of [GeometryInstance3D](class_geometryinstance3d.md)-derived nodes that have their [GeometryInstance3D.gi_mode](class_geometryinstance3d.md) set to [GeometryInstance3D.GI_MODE_DYNAMIC](class_geometryinstance3d.md).

Typically, [LightmapGI](class_lightmapgi.md) probes are placed automatically by setting [LightmapGI.generate_probes_subdiv](class_lightmapgi.md) to a value other than [LightmapGI.GENERATE_PROBES_DISABLED](class_lightmapgi.md). By creating **LightmapProbe** nodes before baking lightmaps, you can add more probes in specific areas for greater detail, or disable automatic generation and rely only on manually placed probes instead.

**Note:** **LightmapProbe** nodes that are placed after baking lightmaps are ignored by dynamic objects. You must bake lightmaps again after creating or modifying **LightmapProbe**s for the probes to be effective.
