---
title: "Building from source"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/compiling/index.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/compiling/index.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/compiling/
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a36a7131b49d7aa24ab3270632f008f7db161bdb6b56dadf6ddfaeb9e6091417
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Building from source

Godot prides itself on being very easy to build, by C++ project standards.
[Godot uses the SCons build system](../../../about/faq.md), and after the initial
setup compiling the engine for your current platform should be as easy as running:

```
scons
```

But you will probably need to use at least some of the available options to configure
the build to match your specific needs, be it a custom engine fork, a lightweight build
stripped of extra modules, or an executable targeting engine development.

The articles below should help you navigate the configuration options available, as well as
prerequisites required to compile Godot exactly the way you need.

Basics of building Godot

Let's start with basics, and learn how to get Godot's source code, and then which options
to use to compile it regardless of your target platform.

Building for target platforms

Below you can find instructions for compiling the engine for your specific target platform.
Note that Godot supports cross-compilation, which means you can compile it for a target platform
that doesn't match your current platform (say, target Linux while being on Windows). The guides
will try their best to cover all possible situations.

Other compilation targets and options

Some additional universal compilation options require further setup. Namely, while Godot
does have C#/.NET support as a part of its main codebase, it does not get compiled by
default to reduce the executable size for users who don't need C# for their projects.

Articles below explain how to configure the buildsystem for cases like this, and also
cover some optimization techniques.
