---
title: "Configuring an IDE"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/configuring_an_ide/index.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/configuring_an_ide/index.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/configuring_an_ide/
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 647b52121ba102f8188a063651a81baa0a364ed2cccd118977c12f1616ec8bf8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Configuring an IDE

We assume that you have already [cloned](https://github.com/godotengine/godot)
and `compiled` Godot.

You can easily develop Godot with any text editor and by invoking `scons`
on the command line, but if you want to work with an IDE (Integrated
Development Environment), here are setup instructions for some popular ones:

It is possible to use other IDEs, but their setup is not documented yet.

If your editor supports the [language server protocol](https://microsoft.github.io/language-server-protocol/),
you can use [clangd](https://clangd.llvm.org) for completion, diagnostics, and more.
You can generate a compilation database for use with clangd one of two ways:

```shell
# Generate compile_commands.json while compiling
scons compiledb=yes

# Generate compile_commands.json without compiling
scons compiledb=yes compile_commands.json
```
