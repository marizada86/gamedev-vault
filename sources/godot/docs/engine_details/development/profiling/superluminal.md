---
title: "Superluminal"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/profiling/superluminal.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/profiling/superluminal.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/profiling/superluminal.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f13506bc834f2a30550c1ec214159726415422ec76a7006268c4229a04e76b09
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Superluminal

> **See also**
> Please see the [sampling profiler instructions](index.md) for more information on
>
> how to set up Godot to work with sampling profilers like Superluminal.

Superluminal is a commercial profiler with many features and a special focus on game development. It has support for
profiling on Windows, Linux, Xbox, and Playstation.

While it does not have a free version, it has more advanced features that aren't available in the open source profilers.

Here are the steps to use it:

- Open Superluminal. Set the **Application** field to the Godot executable path.
  Set the **Working Directory** to the project path.

- Set the **Commandline Arguments** field based on your needs. Use `--editor` if you want to profile
  the editor, for instance. You can leave it empty for profiling a running project.

*[image not included]*

- If needed, you can adjust the **Capture Options**. The defaults are usually fine.
  You can use this to enable child process profiling, which allows for profiling the editor
  and running the game from it on the same session.

- Click on the **Run** button to start profiling. The software will ask for elevated privileges
  which are necessary to capture the information.

- Perform the actions you need to profile on the running process.

- Once done, you can close the executable, or click on the **Start Analyzing** button (which will
  kill the executable process).

*[image not included]*

- The results will be shown on screen. For more information on how to use this, see the
  [Superluminal documentation](https://www.superluminal.eu/docs/documentation.html#navigating_ui).
