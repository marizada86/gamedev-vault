---
title: "Fog shaders"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/shaders/shader_reference/fog_shader.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/shaders/shader_reference/fog_shader.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/shaders/shader_reference/fog_shader.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 058d28619036f06aef734ce89cfd8ea148c30504168f1e0c6d474d769afc73e5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Fog shaders

Fog shaders are used to define how fog is added to (or subtracted from) a scene in
a given area. Fog shaders are always used together with
[FogVolumes](../../../classes/class_fogvolume.md) and volumetric fog. Fog shaders only have
one processing function, the `fog()` function.

The resolution of the fog shaders depends on the resolution of the
volumetric fog froxel grid. Accordingly, the level of detail that a fog shader
can add depends on how close the [FogVolume](../../../classes/class_fogvolume.md) is to the
camera.

Fog shaders are a special form of compute shader that is called once for
every froxel that is touched by an axis-aligned bounding box of the associated
[FogVolume](../../../classes/class_fogvolume.md). This means that froxels that just barely
touch a given [FogVolume](../../../classes/class_fogvolume.md) will still be used.

## Built-ins

Values marked as `in` are read-only. Values marked as `out` can optionally
be written to and will not necessarily contain sensible values. Samplers cannot
be written to so they are not marked.

## Global built-ins

Global built-ins are available everywhere, including in custom functions.

| Built-in | Description |
| --- | --- |
| in float **TIME** | Global time since the engine has started, in seconds. It repeats after every `3,600` seconds (which can be changed with the [rollover](../../../classes/class_projectsettings.md) setting). It's affected by [time_scale](../../../classes/class_engine.md) but not by pausing. If you need a `TIME` variable that is not affected by time scale, add your own [global shader uniform](shading_language.md) and update it each frame. |
| in float **PI** | A `PI` constant (`3.141592`). The ratio of a circle's circumference to its diameter and the number of radians in a half turn. |
| in float **TAU** | A `TAU` constant (`6.283185`). Equivalent to `PI * 2` and the number of radians in a full turn. |
| in float **E** | An `E` constant (`2.718281`). Euler's number, the base of the natural logarithm. |

## Fog built-ins

All of the output values of fog volumes overlap one another. This allows
[FogVolumes](../../../classes/class_fogvolume.md) to be rendered efficiently as they can all
be drawn at once.

| Built-in | Description |
| --- | --- |
| in vec3 **WORLD_POSITION** | Position of current froxel cell in world space. |
| in vec3 **OBJECT_POSITION** | Position of the center of the current [FogVolume](../../../classes/class_fogvolume.md) in world space. |
| in vec3 **UVW** | 3-dimensional UV, used to map a 3D texture to the current [FogVolume](../../../classes/class_fogvolume.md). |
| in vec3 **SIZE** | Size of the current [FogVolume](../../../classes/class_fogvolume.md) when its [shape](../../../classes/class_fogvolume.md) has a size. |
| in vec3 **SDF** | Signed distance field to the surface of the [FogVolume](../../../classes/class_fogvolume.md). Negative if inside volume, positive otherwise. |
| out vec3 **ALBEDO** | Output base color value, interacts with light to produce final color. Only written to fog volume if used. |
| out float **DENSITY** | Output density value. Can be negative to allow subtracting one volume from another. Density must be used for fog shader to write anything at all. |
| out vec3 **EMISSION** | Output emission color value, added to color during light pass to produce final color. Only written to fog volume if used. |

