---
title: "VerySleepy"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/profiling/very_sleepy.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/profiling/very_sleepy.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/profiling/very_sleepy.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5ff3f6ea67c68da9cde8c523900d948c08aa14ca699dc7a30a1bf0ec83cf00db
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VerySleepy

> **See also**
> Please see the [sampling profiler instructions](index.md) for more information.
>

- Start the Godot editor or your project first.
  If you start the Project Manager, make sure to edit or run a project first.
  Otherwise, the profiler will not track the child process since the Project Manager
  will spawn a child process for every project edited or run.
- Open [VerySleepy](https://github.com/VerySleepy/verysleepy) and
  select the Godot executable in the list of processes on the left:

*[image not included]*

- Click the **Profile All** button on the right to start profiling.
- Perform the actions you wish to profile in the editor or project. When you're done, click **Stop** (*not* Abort).
- Wait for the results window to appear.
- Once the results window appears, filter the view to remove external modules (such as the graphics driver).
  You can filter by module by finding a line whose **Module** matches the Godot
  executable name, right-clicking that line then choosing
  **Filter Module to <Godot executable name>** in the dropdown that appears.
- Your results window should now look something like this:

*[image not included]*
