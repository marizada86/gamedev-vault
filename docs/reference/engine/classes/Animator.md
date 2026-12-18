---
title: "Animator"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Animator.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Animator.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Animator
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 50007c07a12924dde194fcb57afdf95db1fab19d414b32b1e4c14338dfe6e46b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Animator

Responsible for the playback and replication of [`Animations`](Animation.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

`Animator` is the main class responsible for the playback and replication of
[`Animations`](Animation.md). All replication of playing
[`AnimationTracks`](AnimationTrack.md) is handled through the `Animator`
instance.

See [Animation in Roblox](../../../animation/) to learn how to create and add
pre-built or custom animations to your game.

## Properties

### Animator.EvaluationThrottled

Indicates whether animation evaluation was throttled (skipped) this frame
for this [`Class.Animator`](Animator.md).

A read-only property that indicates whether animation evaluation was
throttled (skipped) on this frame. When `true`, the [`Class.Animator`](Animator.md)
reused the pose from the previous frame instead of evaluating fresh
animation data.

This property is useful when layering procedural animation on top of
[`Transform`](AnimationConstraint.md) — if evaluation was
throttled, applying procedural offsets would fight the stale pose and
should be skipped:

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Animator-EvaluationThrottled
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Safe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Animation

### Animator.PreferLodEnabled

Controls whether animation LOD throttling is allowed for this
[`Class.Animator`](Animator.md). When set to `false`, animations always evaluate at full
fidelity.

When `true` (the default), the engine may reduce animation evaluation
frequency for remotely-simulated characters based on distance, screen
coverage, and frame budget. When set to `false`, LOD-based throttling is
disabled and this [`Class.Animator`](Animator.md) always evaluates at full fidelity.

Setting this to `false` is useful for important NPCs or characters that
must always animate smoothly regardless of distance. However, disabling
LOD for many animators simultaneously can impact performance.

Note that this property only controls per-animator LOD throttling. The
workspace-level [`Class.Workspace.ClientAnimatorThrottlingMode`](Workspace.md) setting can
independently disable or enable throttling for all animators.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

## Methods

### Animator:ApplyJointVelocities

Computes relative velocities between parts and applies them to
[`Class.Motor6D.Part1`](Motor6D.md).

Given the current set of [`AnimationTracks`](AnimationTrack.md) playing
and their current times and play speeds, this method computes relative
velocities between the parts and applies them to [`Class.Motor6D.Part1`](Motor6D.md)
(the part which `Animator` considers the "child" part). These relative
velocity calculations and assignments happen in the order provided.

This method doesn't apply velocities for a given joint if both of the
joint's parts are currently part of the same assembly; for example, if
they are still connected directly or indirectly by motors or welds.

Note that this method doesn't disable or remove the joints for you. You
must disable or otherwise remove the rigid joints from the assembly before
calling this method.

The given [`Motor6Ds`](Motor6D.md) are not required to be descendants of
the [`Class.DataModel`](DataModel.md). Removing the joints from the [`Class.DataModel`](DataModel.md)
before calling this method is supported.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `motors` (`Variant`) — An array of [`Class.Motor6D`](Motor6D.md) instances to compute and apply velocities for.

**Returns**

- `()`

### Animator:GetPlayingAnimationTracks

Returns the list of currently active
[`AnimationTracks`](AnimationTrack.md).

Returns the list of currently active
[`AnimationTracks`](AnimationTrack.md) on this [`Class.Animator`](Animator.md). This
includes tracks that are fading out and does **not** depend on
[`Class.AnimationTrack.IsPlaying`](AnimationTrack.md) being `true`; as a result,
[`GetTrackByAnimationId()`](Animator.md) may be a
better option to get a specific [`Class.AnimationTrack`](AnimationTrack.md) by its asset ID.
Fading tracks are automatically stopped and removed from this list once
their blend weight reaches zero.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation
- **simulationAccess:** true

**Returns**

- `Array` — An array of currently active [`AnimationTracks`](AnimationTrack.md) on this [`Class.Animator`](Animator.md), including tracks that are fading out.

### Animator:GetTrackByAnimationId

Returns an existing [`Class.AnimationTrack`](AnimationTrack.md) on this [`Class.Animator`](Animator.md) that
was loaded from an [`Class.Animation`](Animation.md) with the given animation ID. Unlike
[`LoadAnimation()`](Animator.md), this method does not
create a new [`Class.AnimationTrack`](AnimationTrack.md) instance.

Returns an existing [`Class.AnimationTrack`](AnimationTrack.md) on this [`Class.Animator`](Animator.md) that
was loaded from an [`Class.Animation`](Animation.md) with the given animation ID. Unlike
[`LoadAnimation()`](Animator.md), this method does **not**
create a new [`Class.AnimationTrack`](AnimationTrack.md) instance; it only looks up a track
that was previously loaded.

If multiple tracks have been loaded for the same animation ID, this method
returns the first match. If no matching track exists, it returns `nil`.

- **Code samples:** Animator-GetTrackByAnimationId
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation
- **simulationAccess:** true

**Parameters**

- `animationId` (`ContentId`) — The asset ID of the [`Class.Animation`](Animation.md) whose loaded track should be retrieved.

**Returns**

- `AnimationTrack?` — The first [`Class.AnimationTrack`](AnimationTrack.md) on this `Animator` that was loaded from the given animation ID, or `nil` if none has been loaded.

### Animator:LoadAnimation

Loads an [`Class.Animation`](Animation.md) onto an `Animator`, returning an
[`Class.AnimationTrack`](AnimationTrack.md).

This method loads the given [`Class.Animation`](Animation.md) onto this `Animator`,
returning a playable [`Class.AnimationTrack`](AnimationTrack.md). When called on an `Animator`
within models that the client has network ownership of, for example the
local player's character or from [`Class.BasePart:SetNetworkOwner()`](BasePart.md), this
method also loads the animation for the server as well.

Note that the `Animator` must be in the [`Class.Workspace`](Workspace.md) before making a
call to `LoadAnimation()` or else it will be unable to retrieve the
[`Class.AnimationClipProvider`](AnimationClipProvider.md) service and throw an error.

###### Warning

Do **not** use `LoadAnimation()` in an attempt to retrieve an existing
track. Calling `LoadAnimation()` always creates a **new**
[`Class.AnimationTrack`](AnimationTrack.md) instance which may impact game performance if
overused. Instead, use
[`GetTrackByAnimationId()`](Animator.md) when you
need to look up a track that was already loaded.

###### Loading an Animation on Client or Server

In order for [`AnimationTracks`](AnimationTrack.md) to replicate
correctly, it's important to know when they should be loaded on the client
or on the server:

- If an `Animator` is a descendant of a [`Class.Humanoid`](Humanoid.md) or
  [`Class.AnimationController`](AnimationController.md) in a player's [`Class.Player.Character`](Player.md),
  animations started on that player's client will be replicated to the
  server and other clients.

- If the `Animator` is **not** a descendant of a player character, its
  animations must be loaded and started on the server to replicate.

The `Animator` object must be initially created on the server and
replicated to clients for animation replication to work at all. If an
`Animator` is created locally, then [`AnimationTracks`](AnimationTrack.md)
loaded with that `Animator` will not replicate.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation
- **simulationAccess:** true

**Parameters**

- `animation` (`Animation`) — The [`Class.Animation`](Animation.md) to be used.

**Returns**

- `AnimationTrack` — A new [`Class.AnimationTrack`](AnimationTrack.md) linked to the given [`Class.Animation`](Animation.md).

### Animator:StepAnimations

Increments the [`Class.AnimationTrack.TimePosition`](AnimationTrack.md) of all playing
[`AnimationTracks`](AnimationTrack.md) that are loaded onto the
`Animator`, applying the offsets to the model associated with the
`Animator`. For use in the command bar or by plugins only.

Increments the [`Class.AnimationTrack.TimePosition`](AnimationTrack.md) of all playing
[`AnimationTracks`](AnimationTrack.md) that are loaded onto the
`Animator`, applying the offsets to the model associated with the
`Animator`. For use in the command bar or by plugins only.

The `deltaTime` parameter determines the number of seconds to increment on
the animation's progress. Typically this method will be called in a loop
to preview the length of an animation (see example).

Note that once animations have stopped playing, the model's joints will
need to be manually reset to their original positions (see example).

###### Access

This method requires Plugin-level security. It can only be called from the
Studio command bar or from a [`Class.Plugin`](Plugin.md). Regular [`Class.Script`](Script.md) and
[`Class.LocalScript`](LocalScript.md) instances cannot call this method.

- **Code samples:** Animator-StepAnimations
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation, PluginOrOpenCloud

**Parameters**

- `deltaTime` (`float`) — The amount of time in seconds animation playback is to be incremented. by.

**Returns**

- `()`

## Events

### Animator.AnimationPlayed

Fires when the `Animator` starts playing an [`Class.AnimationTrack`](AnimationTrack.md).

Fires for all [`Class.AnimationTrack:Play()`](AnimationTrack.md) calls on
[`AnimationTracks`](AnimationTrack.md) created and owned by the
`Animator`.

- **security:** None
- **capabilities:** Animation

**Parameters**

- `animationTrack` (`AnimationTrack`) — The [`Class.AnimationTrack`](AnimationTrack.md) that began playing.
