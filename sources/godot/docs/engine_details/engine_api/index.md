---
title: "Engine extension APIs"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/engine_api/index.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/engine_api/index.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/engine_api/
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ad0e566a1abbadd646add10c07e38de06f5964eabe80dcb2750bdfae13d4a3af
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Engine extension APIs

This section introduces various ways in which you can extend the engine with C++ code.
You can use these APIs by creating a [module](custom_modules_in_cpp.md).
Note that you can change the engine in many more ways than presented here — this section just presents
a subselection of common and useful ways to do it.

Alternatively, some of the functions presented here are also available through the
[GDExtension](gdextension/what_is_gdextension.md) API.
You can use them in C++ by creating a [godot-cpp](../../tutorials/scripting/cpp/about_godot_cpp.md) based GDExtension,
or with any of the [community-created GDExtension implementations](../../tutorials/scripting/other_languages.md). Note though
that some aspects of the code or directory structures may be different in GDExtension compared to the module APIs.
