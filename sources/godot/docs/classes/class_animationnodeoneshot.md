---
title: "AnimationNodeOneShot"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodeoneshot.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodeoneshot.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodeoneshot.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9d4248da86b229060bc816eb1337d53ac57e959ca4a1707613636589fe208c46
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeOneShot

**Inherits:** [AnimationNodeSync](class_animationnodesync.md) **<** [AnimationNode](class_animationnode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Plays an animation once in an [AnimationNodeBlendTree](class_animationnodeblendtree.md).

## Description

A resource to add to an [AnimationNodeBlendTree](class_animationnodeblendtree.md). This animation node will execute a sub-animation and return once it finishes. Blend times for fading in and out can be customized, as well as filters.

After setting the request and changing the animation playback, the one-shot node automatically clears the request on the next process frame by setting its `request` value to [ONE_SHOT_REQUEST_NONE](class_animationnodeoneshot.md).

```gdscript
# Play child animation connected to "shot" port.
animation_tree.set("parameters/OneShot/request", AnimationNodeOneShot.ONE_SHOT_REQUEST_FIRE)
# Alternative syntax (same result as above).
animation_tree["parameters/OneShot/request"] = AnimationNodeOneShot.ONE_SHOT_REQUEST_FIRE

# Abort child animation connected to "shot" port.
animation_tree.set("parameters/OneShot/request", AnimationNodeOneShot.ONE_SHOT_REQUEST_ABORT)
# Alternative syntax (same result as above).
animation_tree["parameters/OneShot/request"] = AnimationNodeOneShot.ONE_SHOT_REQUEST_ABORT

# Abort child animation with fading out connected to "shot" port.
animation_tree.set("parameters/OneShot/request", AnimationNodeOneShot.ONE_SHOT_REQUEST_FADE_OUT)
# Alternative syntax (same result as above).
animation_tree["parameters/OneShot/request"] = AnimationNodeOneShot.ONE_SHOT_REQUEST_FADE_OUT

# Get current state (read-only).
animation_tree.get("parameters/OneShot/active")
# Alternative syntax (same result as above).
animation_tree["parameters/OneShot/active"]

# Get current internal state (read-only).
animation_tree.get("parameters/OneShot/internal_active")
# Alternative syntax (same result as above).
animation_tree["parameters/OneShot/internal_active"]
```

```csharp
// Play child animation connected to "shot" port.
animationTree.Set("parameters/OneShot/request", (int)AnimationNodeOneShot.OneShotRequest.Fire);

// Abort child animation connected to "shot" port.
animationTree.Set("parameters/OneShot/request", (int)AnimationNodeOneShot.OneShotRequest.Abort);

// Abort child animation with fading out connected to "shot" port.
animationTree.Set("parameters/OneShot/request", (int)AnimationNodeOneShot.OneShotRequest.FadeOut);

// Get current state (read-only).
animationTree.Get("parameters/OneShot/active");

// Get current internal state (read-only).
animationTree.Get("parameters/OneShot/internal_active");
```

Optionally, signals can be used by setting an [AnimationNodeObserverOneShot](class_animationnodeobserveroneshot.md) through [AnimationTree](class_animationtree.md).

```gdscript
var observer = tree.get("parameters/OneShot/observer")
observer.started.connect(on_one_shot_started)
```

```csharp
var observer = animationTree.Get("parameters/OneShot/observer").As<AnimationNodeObserverOneShot>();
observer.Started += OnOneShotStarted;
```

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [bool](class_bool.md) | [abort_on_reset](class_animationnodeoneshot.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [autorestart](class_animationnodeoneshot.md) | `false` |
| [float](class_float.md) | [autorestart_delay](class_animationnodeoneshot.md) | `1.0` |
| [float](class_float.md) | [autorestart_random_delay](class_animationnodeoneshot.md) | `0.0` |
| [bool](class_bool.md) | [break_loop_at_end](class_animationnodeoneshot.md) | `false` |
| [Curve](class_curve.md) | [fadein_curve](class_animationnodeoneshot.md) |  |
| [float](class_float.md) | [fadein_time](class_animationnodeoneshot.md) | `0.0` |
| [Curve](class_curve.md) | [fadeout_curve](class_animationnodeoneshot.md) |  |
| [float](class_float.md) | [fadeout_time](class_animationnodeoneshot.md) | `0.0` |
| [MixMode](class_animationnodeoneshot.md) | [mix_mode](class_animationnodeoneshot.md) | `0` |

----

## Enumerations

enum **OneShotRequest**: [🔗](class_animationnodeoneshot.md)

[OneShotRequest](class_animationnodeoneshot.md) **ONE_SHOT_REQUEST_NONE** = `0`

The default state of the request. Nothing is done.

[OneShotRequest](class_animationnodeoneshot.md) **ONE_SHOT_REQUEST_FIRE** = `1`

The request to play the animation connected to "shot" port.

[OneShotRequest](class_animationnodeoneshot.md) **ONE_SHOT_REQUEST_ABORT** = `2`

The request to stop the animation connected to "shot" port.

[OneShotRequest](class_animationnodeoneshot.md) **ONE_SHOT_REQUEST_FADE_OUT** = `3`

The request to fade out the animation connected to "shot" port.

----

enum **MixMode**: [🔗](class_animationnodeoneshot.md)

[MixMode](class_animationnodeoneshot.md) **MIX_MODE_BLEND** = `0`

Blends two animations. See also [AnimationNodeBlend2](class_animationnodeblend2.md).

[MixMode](class_animationnodeoneshot.md) **MIX_MODE_ADD** = `1`

Blends two animations additively. See also [AnimationNodeAdd2](class_animationnodeadd2.md).

----

## Property Descriptions

[bool](class_bool.md) **abort_on_reset** = `false` [🔗](class_animationnodeoneshot.md)

- |void| **set_abort_on_reset**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_aborted_on_reset**()

If `true`, the sub-animation will abort if resumed with a reset after a prior interruption.

----

[bool](class_bool.md) **autorestart** = `false` [🔗](class_animationnodeoneshot.md)

- |void| **set_autorestart**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_autorestart**()

If `true`, the sub-animation will restart automatically after finishing.

In other words, to start auto restarting, the animation must be played once with the [ONE_SHOT_REQUEST_FIRE](class_animationnodeoneshot.md) request. The [ONE_SHOT_REQUEST_ABORT](class_animationnodeoneshot.md) request stops the auto restarting, but it does not disable the [autorestart](class_animationnodeoneshot.md) itself. So, the [ONE_SHOT_REQUEST_FIRE](class_animationnodeoneshot.md) request will start auto restarting again.

----

[float](class_float.md) **autorestart_delay** = `1.0` [🔗](class_animationnodeoneshot.md)

- |void| **set_autorestart_delay**(value\: [float](class_float.md))
- [float](class_float.md) **get_autorestart_delay**()

The delay after which the automatic restart is triggered, in seconds.

----

[float](class_float.md) **autorestart_random_delay** = `0.0` [🔗](class_animationnodeoneshot.md)

- |void| **set_autorestart_random_delay**(value\: [float](class_float.md))
- [float](class_float.md) **get_autorestart_random_delay**()

If [autorestart](class_animationnodeoneshot.md) is `true`, a random additional delay (in seconds) between 0 and this value will be added to [autorestart_delay](class_animationnodeoneshot.md).

----

[bool](class_bool.md) **break_loop_at_end** = `false` [🔗](class_animationnodeoneshot.md)

- |void| **set_break_loop_at_end**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_loop_broken_at_end**()

If `true`, breaks the loop at the end of the loop cycle for transition, even if the animation is looping.

----

[Curve](class_curve.md) **fadein_curve** [🔗](class_animationnodeoneshot.md)

- |void| **set_fadein_curve**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_fadein_curve**()

Determines how cross-fading between animations is eased. If empty, the transition will be linear. Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **fadein_time** = `0.0` [🔗](class_animationnodeoneshot.md)

- |void| **set_fadein_time**(value\: [float](class_float.md))
- [float](class_float.md) **get_fadein_time**()

The fade-in duration. For example, setting this to `1.0` for a 5 second length animation will produce a cross-fade that starts at 0 second and ends at 1 second during the animation.

**Note:** **AnimationNodeOneShot** transitions the current state after the fading has finished.

----

[Curve](class_curve.md) **fadeout_curve** [🔗](class_animationnodeoneshot.md)

- |void| **set_fadeout_curve**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_fadeout_curve**()

Determines how cross-fading between animations is eased. If empty, the transition will be linear. Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **fadeout_time** = `0.0` [🔗](class_animationnodeoneshot.md)

- |void| **set_fadeout_time**(value\: [float](class_float.md))
- [float](class_float.md) **get_fadeout_time**()

The fade-out duration. For example, setting this to `1.0` for a 5 second length animation will produce a cross-fade that starts at 4 second and ends at 5 second during the animation.

**Note:** **AnimationNodeOneShot** transitions the current state after the fading has finished.

----

[MixMode](class_animationnodeoneshot.md) **mix_mode** = `0` [🔗](class_animationnodeoneshot.md)

- |void| **set_mix_mode**(value\: [MixMode](class_animationnodeoneshot.md))
- [MixMode](class_animationnodeoneshot.md) **get_mix_mode**()

The blend type.
