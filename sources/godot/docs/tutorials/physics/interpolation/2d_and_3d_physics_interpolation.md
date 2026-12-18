---
title: "2D and 3D physics interpolation"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/physics/interpolation/2d_and_3d_physics_interpolation.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/physics/interpolation/2d_and_3d_physics_interpolation.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/physics/interpolation/2d_and_3d_physics_interpolation.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 76cbfaff7ab8823292e758c2fdb2e57da18843e475fead9a60a9ac2b33a093f7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# 2D and 3D physics interpolation

Generally 2D and 3D physics interpolation work in very similar ways. However, there
are a few differences, which will be described here.

## 2D Particles

Currently only `CPUParticles2D` are supported for physics interpolation in 2D. It
is recommended to use a physics tick rate of at least 20-30 ticks per second to
keep particles looking fluid.

`Particles2D` (GPU particles) are not yet interpolated, so for now it is
recommended to convert to `CPUParticles2D` (but keep a backup of your
`Particles2D` in case we get these working).

## Other

- `get_global_transform_interpolated()` is currently only available for 3D.
- `MultiMeshes` are supported in both 2D and 3D.
- Physics interpolation in 2D is implemented on the server side, which means it's
  effective on physics bodies created using [low-level servers](../../performance/using_servers.md).
  In contrast, physics interpolation in 3D is implemented on the scene side.
  This means it does not affect physics bodies created using servers. These must be
  interpolated manually instead. See the
  [pull request description](https://github.com/godotengine/godot/pull/104269)
  for the rationale on this design decision.
