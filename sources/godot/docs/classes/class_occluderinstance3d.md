---
title: "OccluderInstance3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_occluderinstance3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_occluderinstance3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_occluderinstance3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 26fb692c3d030669b54b4fa8c0636a7203e98ec7aa048625a68f2fc5a07bd723
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OccluderInstance3D

**Inherits:** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Provides occlusion culling for 3D nodes, which improves performance in closed areas.

## Description

Occlusion culling can improve rendering performance in closed/semi-open areas by hiding geometry that is occluded by other objects.

The occlusion culling system is mostly static. **OccluderInstance3D**s can be moved or hidden at run-time, but doing so will trigger a background recomputation that can take several frames. It is recommended to only move **OccluderInstance3D**s sporadically (e.g. for procedural generation purposes), rather than doing so every frame.

The occlusion culling system works by rendering the occluders on the CPU in parallel using [Embree](https://www.embree.org/), drawing the result to a low-resolution buffer then using this to cull 3D nodes individually. In the 3D editor, you can preview the occlusion culling buffer by choosing **Perspective > Display Advanced... > Occlusion Culling Buffer** in the top-left corner of the 3D viewport. The occlusion culling buffer quality can be adjusted in the Project Settings.

**Baking:** Select an **OccluderInstance3D** node, then use the **Bake Occluders** button at the top of the 3D editor. Only opaque materials will be taken into account; transparent materials (alpha-blended or alpha-tested) will be ignored by the occluder generation.

**Note:** Occlusion culling is only effective if [ProjectSettings.rendering/occlusion_culling/use_occlusion_culling](class_projectsettings.md) is `true`. Enabling occlusion culling has a cost on the CPU. Only enable occlusion culling if you actually plan to use it. Large open scenes with few or no objects blocking the view will generally not benefit much from occlusion culling. Large open scenes generally benefit more from mesh LOD and visibility ranges ([GeometryInstance3D.visibility_range_begin](class_geometryinstance3d.md) and [GeometryInstance3D.visibility_range_end](class_geometryinstance3d.md)) compared to occlusion culling.

**Note:** Due to memory constraints, occlusion culling is not supported by default in Web export templates. It can be enabled by compiling custom Web export templates with `module_raycast_enabled=yes`.

## Tutorials

- [Occlusion culling](../tutorials/3d/occlusion_culling.md)

## Properties

| [int](class_int.md) | [bake_mask](class_occluderinstance3d.md) | `4294967295` |
| --- | --- | --- |
| [float](class_float.md) | [bake_simplification_distance](class_occluderinstance3d.md) | `0.1` |
| [Occluder3D](class_occluder3d.md) | [occluder](class_occluderinstance3d.md) |  |

## Methods

| [bool](class_bool.md) | [get_bake_mask_value](class_occluderinstance3d.md)(layer_number\: [int](class_int.md)) \|const\| |
| --- | --- |
| \|void\| | [set_bake_mask_value](class_occluderinstance3d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |

----

## Property Descriptions

[int](class_int.md) **bake_mask** = `4294967295` [🔗](class_occluderinstance3d.md)

- |void| **set_bake_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_bake_mask**()

The visual layers to account for when baking for occluders. Only [MeshInstance3D](class_meshinstance3d.md)s whose [VisualInstance3D.layers](class_visualinstance3d.md) match with this [bake_mask](class_occluderinstance3d.md) will be included in the generated occluder mesh. By default, all objects with *opaque* materials are taken into account for the occluder baking.

To improve performance and avoid artifacts, it is recommended to exclude dynamic objects, small objects and fixtures from the baking process by moving them to a separate visual layer and excluding this layer in [bake_mask](class_occluderinstance3d.md).

----

[float](class_float.md) **bake_simplification_distance** = `0.1` [🔗](class_occluderinstance3d.md)

- |void| **set_bake_simplification_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_bake_simplification_distance**()

The simplification distance to use for simplifying the generated occluder polygon (in 3D units). Higher values result in a less detailed occluder mesh, which improves performance but reduces culling accuracy.

The occluder geometry is rendered on the CPU, so it is important to keep its geometry as simple as possible. Since the buffer is rendered at a low resolution, less detailed occluder meshes generally still work well. The default value is fairly aggressive, so you may have to decrease it if you run into false negatives (objects being occluded even though they are visible by the camera). A value of `0.01` will act conservatively, and will keep geometry *perceptually* unaffected in the occlusion culling buffer. Depending on the scene, a value of `0.01` may still simplify the mesh noticeably compared to disabling simplification entirely.

Setting this to `0.0` disables simplification entirely, but vertices in the exact same position will still be merged. The mesh will also be re-indexed to reduce both the number of vertices and indices.

**Note:** This uses the [meshoptimizer](https://meshoptimizer.org/) library under the hood, similar to LOD generation.

----

[Occluder3D](class_occluder3d.md) **occluder** [🔗](class_occluderinstance3d.md)

- |void| **set_occluder**(value\: [Occluder3D](class_occluder3d.md))
- [Occluder3D](class_occluder3d.md) **get_occluder**()

The occluder resource for this **OccluderInstance3D**. You can generate an occluder resource by selecting an **OccluderInstance3D** node then using the **Bake Occluders** button at the top of the editor.

You can also draw your own 2D occluder polygon by adding a new [PolygonOccluder3D](class_polygonoccluder3d.md) resource to the [occluder](class_occluderinstance3d.md) property in the Inspector.

Alternatively, you can select a primitive occluder to use: [QuadOccluder3D](class_quadoccluder3d.md), [BoxOccluder3D](class_boxoccluder3d.md) or [SphereOccluder3D](class_sphereoccluder3d.md).

----

## Method Descriptions

[bool](class_bool.md) **get_bake_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_occluderinstance3d.md)

Returns whether or not the specified layer of the [bake_mask](class_occluderinstance3d.md) is enabled, given a `layer_number` between 1 and 32.

----

|void| **set_bake_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_occluderinstance3d.md)

Based on `value`, enables or disables the specified layer in the [bake_mask](class_occluderinstance3d.md), given a `layer_number` between 1 and 32.
