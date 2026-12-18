---
title: "TextServerFallback"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_textserverfallback.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_textserverfallback.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_textserverfallback.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 26590ed9ff2675eb41c7d69dc462be46fc0d2d3b0f22cf113a61459efabb9b92
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextServerFallback

**Inherits:** [TextServerExtension](class_textserverextension.md) **<** [TextServer](class_textserver.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A fallback implementation of Godot's text server, without support for BiDi and complex text layout.

## Description

A fallback implementation of Godot's text server. This fallback is faster than [TextServerAdvanced](class_textserveradvanced.md) for processing a lot of text, but it does not support BiDi and complex text layout.

**Note:** This text server is not part of official Godot binaries. If you want to use it, compile the engine with the option `module_text_server_fb_enabled=yes`. When building with **TextServerFallback**, consider also disabling [TextServerAdvanced](class_textserveradvanced.md) with `module_text_server_adv_enabled=no` to reduce binary size.
