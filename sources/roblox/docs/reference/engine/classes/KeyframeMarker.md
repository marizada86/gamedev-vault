---
title: "KeyframeMarker"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/KeyframeMarker.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/KeyframeMarker.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/KeyframeMarker
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e155571b29e59275954c685c3bb40f67900443823d67201e92d72635de2a8c6c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# KeyframeMarker

An instance meant to represent an event that will eventually be fired when a
[`Class.Keyframe`](Keyframe.md) is hit.

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** Instance
- **Code samples:** get-keyframe-markers-attached-to-a-keyframe, listening-to-keyframemarkers

## Description

A KeyframeMarker is an instance meant to represent an event that will
eventually be fired when a [`Class.Keyframe`](Keyframe.md) is hit.

#### Using a KeyframeMarker

KeyframeMarkers should always be parented to a Keyframe via setting the parent
directly or using the [`Class.Keyframe:AddMarker()`](Keyframe.md) function of Keyframe.
KeyframeMarkers can also be removed directly or using the
[`Class.Keyframe:RemoveMarker()`](Keyframe.md) function, and polled to check which markers
are attached to a specific Keyframe using [`Class.Keyframe:GetMarkers()`](Keyframe.md).

Whenever a Keyframe is detected as an animation is running, there will be an
event fired for each KeyframeMarker that is parented to the Keyframe. These
events are identifiable by the name of the KeyframeMarker. You can retrieve
and listen to these events using the
[`Class.AnimationTrack.GetKeyframeMarkerReached`](AnimationTrack.md) function. Optionally, you may
set the [`Class.KeyframeMarker.Value`](KeyframeMarker.md) property of the KeyframeMarker in order
to pass along a value with the event being fired.

It inherits the [`Keyframe.Name`](Instance.md) property from
[`Class.Instance`](Instance.md) and behaves identically. Names are used for identification
and do not need to be unique. When multiple `KeyframeMarker` instances with
the same name are attached to a [`Class.Keyframe`](Keyframe.md), events such as the one
returned by [`Class.AnimationTrack:GetMarkerReachedSignal()`](AnimationTrack.md) will fire for
every marker.

See also:

- [`Class.Keyframe`](Keyframe.md), holds the [`Poses`](Pose.md) applied to joints in a
  [`Class.Model`](Model.md) at a given point of time in an animation
- [`Class.AnimationTrack`](AnimationTrack.md), controls the playback of an animation on a
  [`Class.Humanoid`](Humanoid.md) or [`Class.AnimationController`](AnimationController.md)
- [`Class.Animation`](Animation.md), holds a reference to animation data required to play
  custom animations on characters or other models using the Roblox animation
  system

## Properties

### KeyframeMarker.Value

A value that is specified for a [`Class.KeyframeMarker`](KeyframeMarker.md).

A value that is specified for a [`Class.KeyframeMarker`](KeyframeMarker.md). Whenever the
signal created from [`Class.AnimationTrack:GetMarkerReachedSignal()`](AnimationTrack.md) gets
fired, this value will be passed into the connected function.

See also:

- [`Class.Keyframe`](Keyframe.md), holds the [`Poses`](Pose.md) applied to joints in a
  [`Class.Model`](Model.md) at a given point of time in an animation
- [`Class.AnimationTrack`](AnimationTrack.md), controls the playback of an animation on a
  [`Class.Humanoid`](Humanoid.md) or [`Class.AnimationController`](AnimationController.md)

- **Type:** `string`
- **Code samples:** get-keyframe-markers-attached-to-a-keyframe, add-marker-remove-marker
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
