---
title: "Quick start guide"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/physics/interpolation/physics_interpolation_quick_start_guide.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/physics/interpolation/physics_interpolation_quick_start_guide.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/physics/interpolation/physics_interpolation_quick_start_guide.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1c7e3c469385727ab9930277e55e754a04ef8c68f37bd6d21c1ab50bab95f5bc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Quick start guide

- Turn on physics interpolation: [Project Settings > Physics > Common > Physics Interpolation](../../../classes/class_projectsettings.md)
- Make sure you move objects and run your game logic in `_physics_process()`
  rather than `_process()`. This includes moving objects directly *and
  indirectly* (by e.g. moving a parent, or using another mechanism to automatically
  move nodes).
- Be sure to call [Node.reset_physics_interpolation](../../../classes/class_node.md)
  on nodes *after* you first position or teleport them, to prevent "streaking".
- Temporarily try setting [Project Settings > Physics > Common > Physics Ticks per Second](../../../classes/class_projectsettings.md)
  to 10 to see the difference with and without interpolation.
