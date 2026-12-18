---
title: "TextServerAdvanced"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_textserveradvanced.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_textserveradvanced.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_textserveradvanced.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f60f8fba86aa6b4a550e2ecb7ebd9565375d538146cd0d246e1cd2b19ba045c7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextServerAdvanced

**Inherits:** [TextServerExtension](class_textserverextension.md) **<** [TextServer](class_textserver.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An advanced text server with support for BiDi, complex text layout, and contextual OpenType features. Used in Godot by default.

## Description

An implementation of [TextServer](class_textserver.md) that uses HarfBuzz, ICU and SIL Graphite to support BiDi, complex text layouts and contextual OpenType features. This is Godot's default primary [TextServer](class_textserver.md) interface.
