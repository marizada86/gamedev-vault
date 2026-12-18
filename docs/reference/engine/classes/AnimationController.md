---
title: "AnimationController"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AnimationController.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AnimationController.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AnimationController
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c62b4fe7b959444463e0a3f01dde8f8b5a734e3d11939b288340550ecd05e31b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationController

Allows animations to be loaded and applied to a character or model in place of
a [`Class.Humanoid`](Humanoid.md).

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** Instance
- **Code samples:** AnimationController

## Description

An object which allows animations to be loaded and applied to a character or
model in place of a [`Class.Humanoid`](Humanoid.md). Creates an [`Class.Animator`](Animator.md) and loads
animations to update [`Motor6Ds`](Motor6D.md) of said character to react in
the way that is described within the animation asset referenced by an
[`Class.Animation`](Animation.md) object.

Note that the [`LoadAnimation()`](AnimationController.md)
method of this class has been deprecated. Instead, you should call
[`Class.Animator:LoadAnimation()`](Animator.md) directly from an [`Class.Animator`](Animator.md) which can
be created manually in Studio and directly referenced in scripts. When the
deprecated method is called from an [`Class.AnimationController`](AnimationController.md), the
controller itself does nothing regarding the animation intended to be loaded,
except to automatically generate an [`Class.Animator`](Animator.md), onto which the loading
call and animation ID are transferred. In this way, the
[`Class.AnimationController`](AnimationController.md) can be thought of as nothing more than an empty
shell for a child [`Class.Animator`](Animator.md) object which handles any actual
functionality regarding animations.

## Methods

### AnimationController:GetPlayingAnimationTracks

Returns an array of all [`AnimationTracks`](AnimationTrack.md) that are
currently being played by the [`Class.AnimationController`](AnimationController.md).

Returns an array of all [`AnimationTracks`](AnimationTrack.md) that are
currently being played by the [`Class.AnimationController`](AnimationController.md).

A typical use for this function is stopping currently playing tracks using
[`Class.AnimationTrack:Stop()`](AnimationTrack.md).

Note this function will not return [`AnimationTracks`](AnimationTrack.md)
that have loaded but are not playing. If the developer wishes to track
these they will need to index them manually. See below for one example of
how this could be achieved:

- **Tags:** Deprecated
- **Code samples:** GetPlayingAnimationTracks, AnimationController-GetPlayingAnimationTracks
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `Array` — An array of playing [`AnimationTracks`](AnimationTrack.md).

### AnimationController:LoadAnimation

Loads an [`Class.Animation`](Animation.md) onto an [`Class.AnimationController`](AnimationController.md), returning
an [`Class.AnimationTrack`](AnimationTrack.md) that can be used for playback.

This function loads an [`Class.Animation`](Animation.md) onto an
[`Class.AnimationController`](AnimationController.md), returning an [`Class.AnimationTrack`](AnimationTrack.md) that can
be used for playback.

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated in favor of using
[`Class.Animator:LoadAnimation()`](Animator.md) directly (the [`Class.Animator`](Animator.md) may be
created while editing or at runtime).
- **Code samples:** AnimationController
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `animation` (`Animation`) — The [`Class.Animation`](Animation.md) to be used.

**Returns**

- `AnimationTrack`

## Events

### AnimationController.AnimationPlayed

Fires whenever the [`Class.AnimationController`](AnimationController.md) begins playing an
animation. It returns the [`Class.AnimationTrack`](AnimationTrack.md) playing.

This event fires whenever the [`Class.AnimationController`](AnimationController.md) begins playing
an animation. It returns the [`Class.AnimationTrack`](AnimationTrack.md) playing.

The [`Class.AnimationTrack`](AnimationTrack.md) can be used to access the animation's playback
functions and events. It will only fire for animations playing on the
specific [`Class.AnimationController`](AnimationController.md).

See [`Class.Humanoid.AnimationPlayed`](Humanoid.md) for the [`Class.Humanoid`](Humanoid.md) variant of
this function.

- **Tags:** Deprecated
- **security:** None
- **capabilities:** Animation

**Parameters**

- `animationTrack` (`AnimationTrack`) — The [`Class.AnimationTrack`](AnimationTrack.md) that was played.
