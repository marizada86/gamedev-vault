---
title: "Compiling for visionOS"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/compiling/compiling_for_visionos.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/compiling/compiling_for_visionos.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/compiling/compiling_for_visionos.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 94c702f5dfcbf8a53b71f54d859103aa9cb57ca53ea0b21adc0ab459489e61c8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Compiling for visionOS

> **See also**
> This page describes how to compile visionOS export template binaries from source.
> If you're looking to export your project to visionOS instead, see [Exporting for visionOS](../../../tutorials/export/exporting_for_visionos.md).

Compiling instructions for visionOS are currently identical to
[Compiling for iOS](compiling_for_ios.md), except you should replace instances of
`platform=ios` with `platform=visionos` in the SCons options.
See the linked page for details.
