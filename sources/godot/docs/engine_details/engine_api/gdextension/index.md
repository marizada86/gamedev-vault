---
title: "The GDExtension system"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/engine_api/gdextension/index.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/engine_api/gdextension/index.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/engine_api/gdextension/
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 31386d851b29012f2ecb1e6370cc85699c65938c251f06d6f44ae55f30932972
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# The GDExtension system

**GDExtension** is a Godot-specific technology that lets the engine interact with
native [shared libraries](https://en.wikipedia.org/wiki/Shared_library)
at runtime. You can use it to run native code without compiling it with the engine.

> **Note**
> GDExtension is *not* a scripting language and has no relation to
>

This section describes how GDExtension works, and is generally aimed at people wanting to make a GDExtension from
scratch, for example to create language bindings. If you want to use existing language bindings, please refer to other
articles instead, such as the articles about [C++ (godot-cpp)](../../../tutorials/scripting/cpp/index.md) or one of the
[community-made ones](../../../tutorials/scripting/other_languages.md).
