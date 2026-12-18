---
title: "FogVolume"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_fogvolume.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_fogvolume.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_fogvolume.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ec5f6644694a5ef3c5b014c38337f64d38dd9dc778e6202c04f459c4c2404d8a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FogVolume

**Inherits:** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A region that contributes to the default volumetric fog from the world environment.

## Description

**FogVolume**s are used to add localized fog into the global volumetric fog effect. **FogVolume**s can also remove volumetric fog from specific areas if using a [FogMaterial](class_fogmaterial.md) with a negative [FogMaterial.density](class_fogmaterial.md).

Performance of **FogVolume**s is directly related to their relative size on the screen and the complexity of their attached [FogMaterial](class_fogmaterial.md). It is best to keep **FogVolume**s relatively small and simple where possible.

**Note:** **FogVolume**s only have a visible effect if [Environment.volumetric_fog_enabled](class_environment.md) is `true`. If you don't want fog to be globally visible (but only within **FogVolume** nodes), set [Environment.volumetric_fog_density](class_environment.md) to `0.0`.

## Tutorials

- [Volumetric fog and fog volumes](../tutorials/3d/volumetric_fog.md)

## Properties

| [Material](class_material.md) | [material](class_fogvolume.md) |  |
| --- | --- | --- |
| [FogVolumeShape](class_renderingserver.md) | [shape](class_fogvolume.md) | `3` |
| [Vector3](class_vector3.md) | [size](class_fogvolume.md) | `Vector3(2, 2, 2)` |

----

## Property Descriptions

[Material](class_material.md) **material** [🔗](class_fogvolume.md)

- |void| **set_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material**()

The [Material](class_material.md) used by the **FogVolume**. Can be either a built-in [FogMaterial](class_fogmaterial.md) or a custom [ShaderMaterial](class_shadermaterial.md).

----

[FogVolumeShape](class_renderingserver.md) **shape** = `3` [🔗](class_fogvolume.md)

- |void| **set_shape**(value\: [FogVolumeShape](class_renderingserver.md))
- [FogVolumeShape](class_renderingserver.md) **get_shape**()

The shape of the **FogVolume**. This can be set to either [RenderingServer.FOG_VOLUME_SHAPE_ELLIPSOID](class_renderingserver.md), [RenderingServer.FOG_VOLUME_SHAPE_CONE](class_renderingserver.md), [RenderingServer.FOG_VOLUME_SHAPE_CYLINDER](class_renderingserver.md), [RenderingServer.FOG_VOLUME_SHAPE_BOX](class_renderingserver.md) or [RenderingServer.FOG_VOLUME_SHAPE_WORLD](class_renderingserver.md).

----

[Vector3](class_vector3.md) **size** = `Vector3(2, 2, 2)` [🔗](class_fogvolume.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The size of the **FogVolume** when [shape](class_fogvolume.md) is [RenderingServer.FOG_VOLUME_SHAPE_ELLIPSOID](class_renderingserver.md), [RenderingServer.FOG_VOLUME_SHAPE_CONE](class_renderingserver.md), [RenderingServer.FOG_VOLUME_SHAPE_CYLINDER](class_renderingserver.md) or [RenderingServer.FOG_VOLUME_SHAPE_BOX](class_renderingserver.md).

**Note:** Thin fog volumes may appear to flicker when the camera moves or rotates. This can be alleviated by increasing [ProjectSettings.rendering/environment/volumetric_fog/volume_depth](class_projectsettings.md) (at a performance cost) or by decreasing [Environment.volumetric_fog_length](class_environment.md) (at no performance cost, but at the cost of lower fog range). Alternatively, the **FogVolume** can be made thicker and use a lower density in the [material](class_fogvolume.md).

**Note:** If [shape](class_fogvolume.md) is [RenderingServer.FOG_VOLUME_SHAPE_CONE](class_renderingserver.md) or [RenderingServer.FOG_VOLUME_SHAPE_CYLINDER](class_renderingserver.md), the cone/cylinder will be adjusted to fit within the size. Non-uniform scaling of cone/cylinder shapes via the [size](class_fogvolume.md) property is not supported, but you can scale the **FogVolume** node instead.
