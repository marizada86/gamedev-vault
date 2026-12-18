---
title: "Debugging"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/debugging/index.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/debugging/index.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/debugging/
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 617daab4fb084fdecba05db58ebdd35f5b2c6da3a7cb9198ad2c4a6c9fce9d2e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Debugging

This section contains pages that provide guidance if you're looking at the
engine code trying to find an underlying issue or an optimization possibility.

## Debugging the editor

When working on the Godot editor keep in mind that by default the executable
will start in the Project Manager mode. Opening a project from the Project
Manager spawns a new process, which stops the debugging session. To avoid that
you should launch directly into the project using `-e` and `--path` launch
options.

For example, using `gdb` directly, you may do this:

```none
gdb godot
> run -e --path ~/myproject
```

You can also run the editor directly from your project's folder. In that case,
only the `-e` option is required.

```none
cd ~/myproject
gdb godot
> run -e
```

You can learn more about these launch options and other command line arguments
in the [command line tutorial](../../../tutorials/editor/command_line_tutorial.md).

If you're using a code editor or an IDE to debug Godot, check out our
[configuration guides](../configuring_an_ide/index.md), which cover the setup
process for building and debugging with your particular editor.
