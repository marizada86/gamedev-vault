---
title: "VisualShaderNodeReroute"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodereroute.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodereroute.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodereroute.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bd75861fced9fea0dd0e7e652a8a35757b1edbaf778b8c1a6c42bfbceadd4885
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeReroute

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A node that allows rerouting a connection within the visual shader graph.

## Description

Automatically adapts its port type to the type of the incoming connection and ensures valid connections.

## Methods

| [PortType](class_visualshadernode.md) | [get_port_type](class_visualshadernodereroute.md)() \|const\| |
| --- | --- |

----

## Method Descriptions

[PortType](class_visualshadernode.md) **get_port_type**() |const| [🔗](class_visualshadernodereroute.md)

Returns the port type of the reroute node.
