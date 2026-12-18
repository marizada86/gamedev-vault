---
title: "AnimationNodeAnimation"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodeanimation.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodeanimation.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodeanimation.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 764040e3d7ec4b8bf47349356209f1d0d229b7757cdd67a55e040d908b841c74
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeAnimation

**Inherits:** [AnimationRootNode](class_animationrootnode.md) **<** [AnimationNode](class_animationnode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An input animation for an [AnimationNodeBlendTree](class_animationnodeblendtree.md).

## Description

A resource to add to an [AnimationNodeBlendTree](class_animationnodeblendtree.md). Only has one output port using the [animation](class_animationnodeanimation.md) property. Used as an input for [AnimationNode](class_animationnode.md)s that blend animations together.

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)

- [3D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-3d-demo/)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [bool](class_bool.md) | [advance_on_start](class_animationnodeanimation.md) | `false` |
| --- | --- | --- |
| [StringName](class_stringname.md) | [animation](class_animationnodeanimation.md) | `&""` |
| [LoopMode](class_animation.md) | [loop_mode](class_animationnodeanimation.md) |  |
| [PlayMode](class_animationnodeanimation.md) | [play_mode](class_animationnodeanimation.md) | `0` |
| [float](class_float.md) | [start_offset](class_animationnodeanimation.md) |  |
| [bool](class_bool.md) | [stretch_time_scale](class_animationnodeanimation.md) |  |
| [float](class_float.md) | [timeline_length](class_animationnodeanimation.md) |  |
| [bool](class_bool.md) | [use_custom_timeline](class_animationnodeanimation.md) | `false` |

----

## Enumerations

enum **PlayMode**: [🔗](class_animationnodeanimation.md)

[PlayMode](class_animationnodeanimation.md) **PLAY_MODE_FORWARD** = `0`

Plays animation in forward direction.

[PlayMode](class_animationnodeanimation.md) **PLAY_MODE_BACKWARD** = `1`

Plays animation in backward direction.

----

## Property Descriptions

[bool](class_bool.md) **advance_on_start** = `false` [🔗](class_animationnodeanimation.md)

- |void| **set_advance_on_start**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_advance_on_start**()

If `true`, on receiving a request to play an animation from the start, the first frame is not drawn, but only processed, and playback starts from the next frame.

See also the notes of [AnimationPlayer.play()](class_animationplayer.md).

----

[StringName](class_stringname.md) **animation** = `&""` [🔗](class_animationnodeanimation.md)

- |void| **set_animation**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_animation**()

Animation to use as an output. It is one of the animations provided by [AnimationTree.anim_player](class_animationtree.md).

----

[LoopMode](class_animation.md) **loop_mode** [🔗](class_animationnodeanimation.md)

- |void| **set_loop_mode**(value\: [LoopMode](class_animation.md))
- [LoopMode](class_animation.md) **get_loop_mode**()

If [use_custom_timeline](class_animationnodeanimation.md) is `true`, override the loop settings of the original [Animation](class_animation.md) resource with the value.

**Note:** If the [Animation.loop_mode](class_animation.md) isn't set to looping, the [Animation.track_set_interpolation_loop_wrap()](class_animation.md) option will not be respected. If you cannot get the expected behavior, consider duplicating the [Animation](class_animation.md) resource and changing the loop settings.

----

[PlayMode](class_animationnodeanimation.md) **play_mode** = `0` [🔗](class_animationnodeanimation.md)

- |void| **set_play_mode**(value\: [PlayMode](class_animationnodeanimation.md))
- [PlayMode](class_animationnodeanimation.md) **get_play_mode**()

Determines the playback direction of the animation.

----

[float](class_float.md) **start_offset** [🔗](class_animationnodeanimation.md)

- |void| **set_start_offset**(value\: [float](class_float.md))
- [float](class_float.md) **get_start_offset**()

If [use_custom_timeline](class_animationnodeanimation.md) is `true`, offset the start position of the animation.

This is useful for adjusting which foot steps first in 3D walking animations.

----

[bool](class_bool.md) **stretch_time_scale** [🔗](class_animationnodeanimation.md)

- |void| **set_stretch_time_scale**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_stretching_time_scale**()

If `true`, scales the time so that the length specified in [timeline_length](class_animationnodeanimation.md) is one cycle.

This is useful for matching the periods of walking and running animations.

If `false`, the original animation length is respected. If you set the loop to [loop_mode](class_animationnodeanimation.md), the animation will loop in [timeline_length](class_animationnodeanimation.md).

----

[float](class_float.md) **timeline_length** [🔗](class_animationnodeanimation.md)

- |void| **set_timeline_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_timeline_length**()

The length of the custom timeline.

If [stretch_time_scale](class_animationnodeanimation.md) is `true`, scales the animation to this length.

----

[bool](class_bool.md) **use_custom_timeline** = `false` [🔗](class_animationnodeanimation.md)

- |void| **set_use_custom_timeline**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_custom_timeline**()

If `true`, [AnimationNode](class_animationnode.md) provides an animation based on the [Animation](class_animation.md) resource with some parameters adjusted.
