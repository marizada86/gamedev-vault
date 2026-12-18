---
title: "Hotspot"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/profiling/hotspot.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/profiling/hotspot.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/profiling/hotspot.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 265dc5f7409c8c4d1052b7848316fd945bee083a2b71af25f7e94ec81caf6b34
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Hotspot

> **See also**
> Please see the [sampling profiler instructions](index.md) for more information.
>

- Open [Hotspot](https://github.com/KDAB/hotspot). Click **Record Data**:

*[image not included]*

- In the next window, specify the path to the Godot binary that includes debug symbols.
- Specify command line arguments to run a specific project, with or without the editor.
- The path to the working directory can be anything if an absolute path is used
  for the `--path` command line argument. Otherwise, it must be set so that
  the relative path to the project is valid.
- Make sure **Elevate Privileges** is checked if you have administrative privileges.
  While not essential for profiling Godot, this will ensure all events can be captured.
  Otherwise, some events may be missing from the capture.
  Your settings should now look something like this:

*[image not included]*

- Click **Start Recording** and perform the actions you wish to profile in the editor/project.
- Quit the editor/project normally or use the **Stop Profiling** button in Hotspot
  to stop profiling early. Stopping profiling early can result in cleaner profiles
  if you're not interested in the engine's shutdown procedure.
- Click **View Results** and wait for the profiling visualization to be generated:

*[image not included]*

- Use the tabs at the top to navigate between the different views. These views
  show the same data, but in different ways. The **Flame Graph** tab is a good
  way to see which functions take up the most time at a glance. These functions
  are therefore the most important ones to optimize, since optimizing them will
  improve performance the most.
- At the bottom of all tabs except **Summary**, you will also see a list of CPU threads
  started by the engine along with the CPU utilization for each thread.
  This lets you see threads that can be a bottleneck at a given point in time.

*[image not included]*

> **Note**
> If you don't want the startup procedure to be included in the profile, you
> can also attach Hotspot to a running process by clicking **Record Data**
> then setting the **Launch Application** dropdown option to **Attach To
> Process(es)**.
>
> This process attachment-based workflow is similar to the one used by VerySleepy.
