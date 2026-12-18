---
title: "Material"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_material.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_material.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_material.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ed970d3721e017591c9e5bc42033a3d40fc03160637b31cf33474d66c6d75a51
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Material

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [BaseMaterial3D](class_basematerial3d.md), [BlitMaterial](class_blitmaterial.md), [CanvasItemMaterial](class_canvasitemmaterial.md), [FogMaterial](class_fogmaterial.md), [PanoramaSkyMaterial](class_panoramaskymaterial.md), [ParticleProcessMaterial](class_particleprocessmaterial.md), [PhysicalSkyMaterial](class_physicalskymaterial.md), [PlaceholderMaterial](class_placeholdermaterial.md), [ProceduralSkyMaterial](class_proceduralskymaterial.md), [ShaderMaterial](class_shadermaterial.md)

Virtual base class for applying visual properties to an object, such as color and roughness.

## Description

**Material** is a base resource used for coloring and shading geometry. All materials inherit from it and almost all [VisualInstance3D](class_visualinstance3d.md) derived nodes carry a **Material**. A few flags and parameters are shared between all material types and are configured here.

Importantly, you can inherit from **Material** to create your own custom material type in script or in GDExtension.

## Tutorials

- [3D Material Testers Demo](https://store.godotengine.org/asset/godot-foundation/material-testers-demo/)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [Material](class_material.md) | [next_pass](class_material.md) |
| --- | --- |
| [int](class_int.md) | [render_priority](class_material.md) |

## Methods

| [bool](class_bool.md) | [_can_do_next_pass](class_material.md)() \|virtual\| \|const\| |
| --- | --- |
| [bool](class_bool.md) | [_can_use_render_priority](class_material.md)() \|virtual\| \|const\| |
| [Mode](class_shader.md) | [_get_shader_mode](class_material.md)() \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_get_shader_rid](class_material.md)() \|virtual\| \|required\| \|const\| |
| [Resource](class_resource.md) | [create_placeholder](class_material.md)() \|const\| |
| \|void\| | [inspect_native_shader_code](class_material.md)() |

----

## Constants

**RENDER_PRIORITY_MAX** = `127` [🔗](class_material.md)

Maximum value for the [render_priority](class_material.md) parameter.

**RENDER_PRIORITY_MIN** = `-128` [🔗](class_material.md)

Minimum value for the [render_priority](class_material.md) parameter.

----

## Property Descriptions

[Material](class_material.md) **next_pass** [🔗](class_material.md)

- |void| **set_next_pass**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_next_pass**()

Sets the **Material** to be used for the next pass. This renders the object again using a different material.

**Note:** [next_pass](class_material.md) materials are not necessarily drawn immediately after the source **Material**. Draw order is determined by material properties, [render_priority](class_material.md), and distance to camera.

**Note:** This only applies to [StandardMaterial3D](class_standardmaterial3d.md)s and [ShaderMaterial](class_shadermaterial.md)s with type "Spatial".

----

[int](class_int.md) **render_priority** [🔗](class_material.md)

- |void| **set_render_priority**(value\: [int](class_int.md))
- [int](class_int.md) **get_render_priority**()

Sets the render priority for objects in 3D scenes. Higher priority objects will be sorted in front of lower priority objects. In other words, all objects with [render_priority](class_material.md) `1` will render on top of all objects with [render_priority](class_material.md) `0`.

**Note:** This only applies to [StandardMaterial3D](class_standardmaterial3d.md)s and [ShaderMaterial](class_shadermaterial.md)s with type "Spatial".

**Note:** This will not impact how transparent objects are sorted relative to opaque objects or how dynamic meshes will be sorted relative to other opaque meshes. This is because all transparent objects are drawn after all opaque objects and all dynamic opaque meshes are drawn before other opaque meshes.

----

## Method Descriptions

[bool](class_bool.md) **_can_do_next_pass**() |virtual| |const| [🔗](class_material.md)

Only exposed for the purpose of overriding. You cannot call this function directly. Used internally to determine if [next_pass](class_material.md) should be shown in the editor or not.

----

[bool](class_bool.md) **_can_use_render_priority**() |virtual| |const| [🔗](class_material.md)

Only exposed for the purpose of overriding. You cannot call this function directly. Used internally to determine if [render_priority](class_material.md) should be shown in the editor or not.

----

[Mode](class_shader.md) **_get_shader_mode**() |virtual| |required| |const| [🔗](class_material.md)

Only exposed for the purpose of overriding. You cannot call this function directly. Used internally by various editor tools.

----

[RID](class_rid.md) **_get_shader_rid**() |virtual| |required| |const| [🔗](class_material.md)

Only exposed for the purpose of overriding. You cannot call this function directly. Used internally by various editor tools. Used to access the RID of the **Material**'s [Shader](class_shader.md).

----

[Resource](class_resource.md) **create_placeholder**() |const| [🔗](class_material.md)

Creates a placeholder version of this resource ([PlaceholderMaterial](class_placeholdermaterial.md)).

----

|void| **inspect_native_shader_code**() [🔗](class_material.md)

Only available when running in the editor. Opens a popup that visualizes the generated shader code, including all variants and internal shader code. See also [Shader.inspect_native_shader_code()](class_shader.md).
