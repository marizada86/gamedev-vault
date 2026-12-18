---
title: "CanvasItemMaterial"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_canvasitemmaterial.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_canvasitemmaterial.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_canvasitemmaterial.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1d365f65901da4600909601bea69753742afe44dc0eb9c4b6ab0943fb1a3363c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CanvasItemMaterial

**Inherits:** [Material](class_material.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A material for [CanvasItem](class_canvasitem.md)s.

## Description

**CanvasItemMaterial**s provide a means of modifying the textures associated with a CanvasItem. They specialize in describing blend and lighting behaviors for textures. Use a [ShaderMaterial](class_shadermaterial.md) to more fully customize a material's interactions with a [CanvasItem](class_canvasitem.md).

## Properties

| [BlendMode](class_canvasitemmaterial.md) | [blend_mode](class_canvasitemmaterial.md) | `0` |
| --- | --- | --- |
| [LightMode](class_canvasitemmaterial.md) | [light_mode](class_canvasitemmaterial.md) | `0` |
| [int](class_int.md) | [particles_anim_h_frames](class_canvasitemmaterial.md) |  |
| [bool](class_bool.md) | [particles_anim_loop](class_canvasitemmaterial.md) |  |
| [int](class_int.md) | [particles_anim_v_frames](class_canvasitemmaterial.md) |  |
| [bool](class_bool.md) | [particles_animation](class_canvasitemmaterial.md) | `false` |

----

## Enumerations

enum **BlendMode**: [🔗](class_canvasitemmaterial.md)

[BlendMode](class_canvasitemmaterial.md) **BLEND_MODE_MIX** = `0`

Mix blending mode. Colors are assumed to be independent of the alpha (opacity) value.

[BlendMode](class_canvasitemmaterial.md) **BLEND_MODE_ADD** = `1`

Additive blending mode.

[BlendMode](class_canvasitemmaterial.md) **BLEND_MODE_SUB** = `2`

Subtractive blending mode.

[BlendMode](class_canvasitemmaterial.md) **BLEND_MODE_MUL** = `3`

Multiplicative blending mode.

[BlendMode](class_canvasitemmaterial.md) **BLEND_MODE_PREMULT_ALPHA** = `4`

Mix blending mode. Colors are assumed to be premultiplied by the alpha (opacity) value.

----

enum **LightMode**: [🔗](class_canvasitemmaterial.md)

[LightMode](class_canvasitemmaterial.md) **LIGHT_MODE_NORMAL** = `0`

Render the material using both light and non-light sensitive material properties.

[LightMode](class_canvasitemmaterial.md) **LIGHT_MODE_UNSHADED** = `1`

Render the material as if there were no light.

[LightMode](class_canvasitemmaterial.md) **LIGHT_MODE_LIGHT_ONLY** = `2`

Render the material as if there were only light.

----

## Property Descriptions

[BlendMode](class_canvasitemmaterial.md) **blend_mode** = `0` [🔗](class_canvasitemmaterial.md)

- |void| **set_blend_mode**(value\: [BlendMode](class_canvasitemmaterial.md))
- [BlendMode](class_canvasitemmaterial.md) **get_blend_mode**()

The manner in which a material's rendering is applied to underlying textures.

----

[LightMode](class_canvasitemmaterial.md) **light_mode** = `0` [🔗](class_canvasitemmaterial.md)

- |void| **set_light_mode**(value\: [LightMode](class_canvasitemmaterial.md))
- [LightMode](class_canvasitemmaterial.md) **get_light_mode**()

The manner in which material reacts to lighting.

----

[int](class_int.md) **particles_anim_h_frames** [🔗](class_canvasitemmaterial.md)

- |void| **set_particles_anim_h_frames**(value\: [int](class_int.md))
- [int](class_int.md) **get_particles_anim_h_frames**()

The number of columns in the spritesheet assigned as [Texture2D](class_texture2d.md) for a [GPUParticles2D](class_gpuparticles2d.md) or [CPUParticles2D](class_cpuparticles2d.md).

**Note:** This property is only used and visible in the editor if [particles_animation](class_canvasitemmaterial.md) is `true`.

----

[bool](class_bool.md) **particles_anim_loop** [🔗](class_canvasitemmaterial.md)

- |void| **set_particles_anim_loop**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particles_anim_loop**()

If `true`, the particles animation will loop.

**Note:** This property is only used and visible in the editor if [particles_animation](class_canvasitemmaterial.md) is `true`.

----

[int](class_int.md) **particles_anim_v_frames** [🔗](class_canvasitemmaterial.md)

- |void| **set_particles_anim_v_frames**(value\: [int](class_int.md))
- [int](class_int.md) **get_particles_anim_v_frames**()

The number of rows in the spritesheet assigned as [Texture2D](class_texture2d.md) for a [GPUParticles2D](class_gpuparticles2d.md) or [CPUParticles2D](class_cpuparticles2d.md).

**Note:** This property is only used and visible in the editor if [particles_animation](class_canvasitemmaterial.md) is `true`.

----

[bool](class_bool.md) **particles_animation** = `false` [🔗](class_canvasitemmaterial.md)

- |void| **set_particles_animation**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particles_animation**()

If `true`, enable spritesheet-based animation features when assigned to [GPUParticles2D](class_gpuparticles2d.md) and [CPUParticles2D](class_cpuparticles2d.md) nodes. The [ParticleProcessMaterial.anim_speed_max](class_particleprocessmaterial.md) or [CPUParticles2D.anim_speed_max](class_cpuparticles2d.md) should also be set to a positive value for the animation to play.

This property (and other `particles_anim_*` properties that depend on it) has no effect on other types of nodes.
