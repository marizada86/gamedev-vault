---
title: "C#/.NET"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/scripting/c_sharp/index.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/scripting/c_sharp/index.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/scripting/c_sharp/
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cefe2ee840787fdac88760f3d37bb397e18289a8c7abaf0a26bfe02fe65385a3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# C#/.NET

C# is a high-level programming language developed by Microsoft. Godot supports
C# as an option for a scripting language, alongside Godot's own
[GDScript](../gdscript/index.md).

The standard Godot executable does not contain C# support out of the box. Instead,
to enable C# support for your project you need to [download a .NET version](https://godotengine.org/download/)
of the editor from the Godot website.

## Godot API for C#

As a general purpose game engine Godot offers some high-level features as a part
of its API. Articles below explain how these features integrate into C# and how
C# API may be different from GDScript.

## C# platform support

> **See also**
> See [System requirements](../../../about/system_requirements.md) for hardware and software version
> requirements for the Godot engine.

> **Note**
> Since C# projects use the .NET runtime, also check the system requirements
> for the version of .NET that you'll be using.
> See [supported OS](https://github.com/dotnet/core/tree/main/release-notes#supported-os).

Since Godot 4.2, projects written in C# support all desktop platforms (Windows, Linux,
and macOS), as well as Android and iOS.

Android support is currently experimental.

iOS support is currently experimental and has a few limitations.

- The official export templates for the iOS simulator only supports the `x64` architecture.

- Exporting to iOS can only be done from a macOS device.

Currently, projects written in C# cannot be exported to the web platform. To use C#
on that platform, consider Godot 3 instead.
