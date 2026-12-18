---
title: "AnimationClip"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AnimationClip.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AnimationClip.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AnimationClip
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 165b2b7ecc1ec7e7d25270979fa7de357ff6aec3c8f736ef11b652c44440f08e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationClip

Represents all types of animation data that the Roblox animation system can
consume.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** CurveAnimation, KeyframeSequence

## Description

The non-creatable [`Class.AnimationClip`](AnimationClip.md) instance type represents abstract
animation data that can be fed to the Roblox animation system.
[`Class.KeyframeSequence`](KeyframeSequence.md) and [`Class.CurveAnimation`](CurveAnimation.md) are two current instance
types that inherit from [`Class.AnimationClip`](AnimationClip.md).

There are different ways to represent animation data. To simplify the use of
Roblox's animation system, all such representations are their own instance
types but inherit from the [`Class.AnimationClip`](AnimationClip.md) instance. Animation clips
published to Roblox via the [Animation Editor](../../../animation/editor.md)
can be loaded into the Roblox Engine using an [`Class.Animation`](Animation.md) instance.

## Properties

### AnimationClip.Length

The length in seconds of this clip. Returns `0` until the animation has
fully loaded.

The read-only length, in seconds, of this [`Class.AnimationClip`](AnimationClip.md), computed
from the timing of the underlying animation data (its keyframes or
curves).

Because a clip's animation data may still be downloading when the property
is first accessed, `Length` returns `0` until the animation has fully
loaded. Poll for a non-zero value if you need the duration right away.

[`Class.AnimationTrack`](AnimationTrack.md) instances load an [`Class.AnimationClip`](AnimationClip.md) when an
[`Class.Animation`](Animation.md) is requested via its
[`AnimationId`](Animation.md), and
[`Class.AnimationTrack.Length`](AnimationTrack.md) reflects the underlying
[`Class.AnimationClip`](AnimationClip.md) value.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Animation

### AnimationClip.Loop

Determines whether the animation stored in this [`Class.AnimationClip`](AnimationClip.md) is
intended to loop.

Determines whether the animation stored in this [`Class.AnimationClip`](AnimationClip.md) is
intended to loop. When set to true, the animation will continuously repeat
each time it finishes.

Note that [`Class.AnimationTrack`](AnimationTrack.md) instances internally load an
[`Class.AnimationClip`](AnimationClip.md) when an [`Class.Animation`](Animation.md) is requested via its
[`AnimationId`](Animation.md), and the
[`Class.AnimationTrack.Looped`](AnimationTrack.md) property will default to the original
[`Class.AnimationClip`](AnimationClip.md) value. Note also that this value can be overwritten.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### AnimationClip.Priority

Determines which clip takes priority when multiple animations are playing
simultaneously.

Determines which clip takes priority when multiple animations are playing
simultaneously. Multiple playing animations look to this property to
figure out which [`Class.Keyframe`](Keyframe.md) poses should be played over one another.

Note that [`Class.AnimationTrack`](AnimationTrack.md) instances internally load an
[`Class.AnimationClip`](AnimationClip.md) when an [`Class.Animation`](Animation.md) is requested via its
[`AnimationId`](Animation.md), and the
[`Class.AnimationTrack.Priority`](AnimationTrack.md) property will default to the original
[`Class.AnimationClip`](AnimationClip.md) value. Note also that this value can be overwritten.

- **Type:** `AnimationPriority`
- **Code samples:** KeyframeSequence-Instantiation
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
