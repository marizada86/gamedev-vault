---
title: "TweenBase"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TweenBase.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TweenBase.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TweenBase
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e20237eb6219bdeea711c39311abd6e5e69a3d9cb3557fb23988760f1d24fd29
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TweenBase

Abstract base class for in-between interpolation handlers. [`Class.Tween`](Tween.md)
inherits from [`Class.TweenBase`](TweenBase.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotBrowsable
- **Descendants:** Tween

## Description

Abstract base class for in-between interpolation handlers; parent class of
[`Class.Tween`](Tween.md).

## Properties

### TweenBase.PlaybackState

Read-only property that shows the current state for the [`Class.Tween`](Tween.md)
animation.

Read-only property that shows the current stage for the [`Class.Tween`](Tween.md)
animation. See [`Enum.PlaybackState`](../enums/PlaybackState.md) for descriptions of each state. Change
using functions like [`Class.Tween:Play()`](Tween.md).

- **Type:** `PlaybackState`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Tween-PlaybackState
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":true}`

## Methods

### TweenBase:Cancel

Halts playback and resets the tween variables. If you then call
[`Class.TweenBase:Play()`](TweenBase.md), the properties of the tween resume interpolating
towards their destination, but take the full length of the animation to do
so.

Halts playback of a [`Class.Tween`](Tween.md) and resets the tween variables.

Only resets the tween variables, not the properties being changed by the
tween. If you cancel a tween halfway through its animation, the properties
do not reset to their original values. Differs from
[`Class.TweenBase:Pause()`](TweenBase.md) in that once resumed, it takes the full duration
of the tween to complete the animation.

- **Code samples:** Tween-Cancel
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### TweenBase:Pause

Halts playback of the tween. Doesn't reset its progress variables, meaning
that if you call [`Class.TweenBase:Play()`](TweenBase.md), the tween resumes playback from
the moment it was paused.

Halts playback of the tween. Doesn't reset its progress variables, meaning
that if you call [`Class.TweenBase:Play()`](TweenBase.md), the tween resumes playback from
the moment it was paused.

If you want to reset the progress variables of the tween, use
[`Class.TweenBase:Cancel()`](TweenBase.md).

You can only pause tweens that are in the
[`PlaybackState`](TweenBase.md) of
`Enum. PlaybackState.Playing`; tweens in other states won't pause. If a
tween is in a different [`PlaybackState`](TweenBase.md) such
as `Enum. PlaybackState.Delayed` (as a result of its
[`Datatype.TweenInfo.DelayTime`](../datatypes/TweenInfo.md) being greater than 0), attempting to pause
the tween will fail and the tween will play following its specified delay
time.

- **Code samples:** Tween-Pausing
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### TweenBase:Play

Starts playback of a tween. Note that if playback has already started,
calling `Play()` has no effect unless the tween has finished or is stopped
(either by [`Class.TweenBase:Cancel()`](TweenBase.md) or [`Class.TweenBase:Pause()`](TweenBase.md)).

Starts playback of a tween. Note that if playback has already started,
calling `Play()` has no effect unless the tween has finished or is stopped
(either by [`Class.TweenBase:Cancel()`](TweenBase.md) or [`Class.TweenBase:Pause()`](TweenBase.md)).

Multiple tweens can be played on the same object at the same time, but
they must not animate the same property. If two tweens attempt to modify
the same property, the initial tween is cancelled and overwritten by the
most recent tween (see examples).

- **Code samples:** Tween-Creation, Tween-Conflict
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

## Events

### TweenBase.Completed

Fires when the tween finishes playing or when stopped with
[`Class.TweenBase:Cancel()`](TweenBase.md).

Fires when the tween finishes playing or when stopped with
[`Class.TweenBase:Cancel()`](TweenBase.md).

Passes the [`Enum.PlaybackState`](../enums/PlaybackState.md) of the tween to any connected functions to
give an indication of why the tween ended. Note that calling
[`Class.TweenBase:Pause()`](TweenBase.md) does not fire the `Completed` event.

- **Code samples:** Tween-Completed, Tween-Conflict, Tween-Completed-2
- **security:** None

**Parameters**

- `playbackState` (`PlaybackState`) — The [`Enum.PlaybackState`](../enums/PlaybackState.md) of the tween upon completion.
