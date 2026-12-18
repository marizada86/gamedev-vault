---
title: "What is GDExtension?"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/engine_api/gdextension/what_is_gdextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/engine_api/gdextension/what_is_gdextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/engine_api/gdextension/what_is_gdextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 34766eb8f261b9a88842a1dd20584a5a64e97e9d45d8e435e642208f7e479731
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# What is GDExtension?

**GDExtension** is a Godot-specific technology that lets the engine interact with
native [shared libraries](https://en.wikipedia.org/wiki/Shared_library)
at runtime. You can use it to run native code without compiling it with the engine.

There are three primary methods with which this is achieved:

* `gdextension_interface.h`: A set of C functions that Godot and a GDExtension can use to communicate.
* `extension_api.json`: A list of C functions that are exposed from Godot APIs ([Core Features](../../../tutorials/scripting/index.md)).
* [*.gdextension](gdextension_file.md): A file format read by Godot to load a GDExtension.

Most people create GDExtensions with some existing language binding, such as [godot-cpp (for C++)](../../../tutorials/scripting/cpp/index.md),
or one of the [community-made ones](../../../tutorials/scripting/other_languages.md).

## Version compatibility

See [godot-cpp Version Compatibility](../../../tutorials/scripting/cpp/about_godot_cpp.md), which applies to all GDExtensions.
