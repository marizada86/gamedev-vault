---
title: "Keyframe"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Keyframe.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Keyframe.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Keyframe
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f8a53291884390a95c492283e737db48c50a27e5cc52fc9f07f3355f72bdc0c3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Keyframe

A Keyframe holds the [`Poses`](Pose.md) applied to joints in a [`Class.Model`](Model.md)
at a given point of time in an animation. [`Keyframes`](Keyframe.md) are
interpolated between during animation playback.

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** Instance
- **Code samples:** Keyframe-Generate-Poses

## Description

A Keyframe holds the [`Poses`](Pose.md) applied to joints in a [`Class.Model`](Model.md)
at a given point of time in an animation. [`Keyframes`](Keyframe.md) are
interpolated between during animation playback.

Note, in most cases developers do not need to manipulate
[`KeyframeSequences`](KeyframeSequence.md) as the animation editor covers most
animation functionality. However, in some cases a developer may wish to
generate an animation from a [`Class.Script`](Script.md) or build their own plugin.

#### Structure

Keyframes are held within a [`Class.KeyframeSequence`](KeyframeSequence.md) and contain [`Class.Pose`](Pose.md)
objects. The poses are named in accordance with the [`BaseParts`](BasePart.md)
they correspond to and are structured in terms of joint hierarchy. This means
each [`Class.Pose`](Pose.md) is parented to the [`Class.Pose`](Pose.md) corresponding to the part it
is attached to.

Note, as [`Poses`](Pose.md) are named in accordance with the
[`BaseParts`](BasePart.md) they correspond to, animations require distinct
part names to play correctly.

#### Interpolation

During animation playback the poses in different keyframes are interpolated
between. This allows a smooth animation to be created without needing to
define every frame. Note, the style of interpolation is determined in the
[`Class.Pose`](Pose.md) object. The Keyframe object merely holds the [`Poses`](Pose.md)
at a defined point of time in the animation ([`Class.Keyframe.Time`](Keyframe.md)).

## Properties

### Keyframe.Time

The [`Class.Keyframe`](Keyframe.md) time position (in seconds) in an animation. This
determines the time at which the [`Poses`](Pose.md) inside the keyframe
will be shown.

This property gives the [`Class.Keyframe`](Keyframe.md) time position (in seconds) in an
animation. This determines the time at which the [`Poses`](Pose.md) inside
the keyframe will be shown.

Note the [`Class.Keyframe`](Keyframe.md) with the highest time value in a
[`Class.KeyframeSequence`](KeyframeSequence.md) is used to determine the length of the animation.

- **Type:** `float`
- **Code samples:** Get-KeyframeSequence-Length
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

## Methods

### Keyframe:AddMarker

Adds a [`Class.KeyframeMarker`](KeyframeMarker.md) to the [`Class.Keyframe`](Keyframe.md) by parenting it to
the keyframe.

This function adds a [`Class.KeyframeMarker`](KeyframeMarker.md) to the [`Class.Keyframe`](Keyframe.md) by
parenting it to the keyframe. It is functionally identical to setting the
marker's [`Class.Instance.Parent`](Instance.md) to the Keyframe.

Note, this function will not error when an instance other than a
KeyframeMarker is given as the parameter and will parent it successfully.

###### More about Keyframes

[`Class.Keyframe`](Keyframe.md) names do not need to be unique. For example, if an
Animation has three keyframes named "Particles" the connected event
returned by [`Class.AnimationTrack:GetMarkerReachedSignal()`](AnimationTrack.md) will fire each
time one of these keyframes is reached.

[`Class.Keyframe`](Keyframe.md) names can be set in the Roblox Animation Editor when
creating or editing an animation. They cannot however be set by a
[`Class.Script`](Script.md) on an existing animation prior to playing it.

See also:

- [`Class.Keyframe:RemoveMarker()`](Keyframe.md)
- [`Class.Keyframe:GetMarkers()`](Keyframe.md)
- [`Class.AnimationTrack:GetMarkerReachedSignal()`](AnimationTrack.md)

- **Code samples:** add-marker-remove-marker
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `marker` (`Instance`) — The [`Class.KeyframeMarker`](KeyframeMarker.md) being parented to the [`Class.Keyframe`](Keyframe.md).

**Returns**

- `()`

### Keyframe:AddPose

Adds a [`Class.Pose`](Pose.md) to the [`Class.Keyframe`](Keyframe.md) by parenting it to the
keyframe.

This function adds a [`Class.Pose`](Pose.md) to the [`Class.Keyframe`](Keyframe.md) by parenting it
to the keyframe. It is functionally identical to setting the pose's
[`Class.Instance.Parent`](Instance.md) to the keyframe.

Note, this function will not error when an instance other than a
[`Class.Pose`](Pose.md) is given as the pose parameter and will parent it
successfully.

- **Code samples:** Keyframe-Generate-Poses, Keyframe-Add-Remove-Pose
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `pose` (`Instance`) — The [`Class.Pose`](Pose.md) to be added.

**Returns**

- `()`

### Keyframe:GetMarkers

Returns an array containing all `KeyframeMarkers` that have been added to
the [`Class.Keyframe`](Keyframe.md).

This function returns an array containing all
[`KeyframeMarkers`](KeyframeMarker.md) that have been added to the
[`Class.Keyframe`](Keyframe.md). Note, this function will only return
[`instances`](Instance.md) of type KeyframeMarker.

###### More about Keyframes

[`Class.Keyframe`](Keyframe.md) names do not need to be unique. For example, if an
Animation has three keyframes named "Particles" the connected event
returned by [`Class.AnimationTrack:GetMarkerReachedSignal()`](AnimationTrack.md) will fire each
time one of these keyframes is reached.

[`Class.Keyframe`](Keyframe.md) names can be set in the Roblox Animation Editor when
creating or editing an animation. They cannot however be set by a
[`Class.Script`](Script.md) on an existing animation prior to playing it.

See also:

- [`Class.Keyframe:AddMarker()`](Keyframe.md)
- [`Class.Keyframe:RemoveMarker()`](Keyframe.md)
- [`Class.AnimationTrack:GetMarkerReachedSignal()`](AnimationTrack.md)

- **Code samples:** get-keyframe-markers-attached-to-a-keyframe
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `List<KeyframeMarker>` — An array containing all [`KeyframeMarkers`](KeyframeMarker.md) that have been added to the [`Class.Keyframe`](Keyframe.md).

### Keyframe:GetPoses

Returns an array containing all [`Poses`](Pose.md) that have been added to
a [`Class.Keyframe`](Keyframe.md).

This function returns an array containing all [`Poses`](Pose.md) that have
been added to a [`Class.Keyframe`](Keyframe.md).

- **Code samples:** Keyframe-Reset-Poses
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `List<Pose>` — An array of [`Poses`](Pose.md).

### Keyframe:RemoveMarker

Removes a [`Class.KeyframeMarker`](KeyframeMarker.md) from the [`Class.Keyframe`](Keyframe.md) by settings its
[`Class.Instance.Parent`](Instance.md) to `nil`.

This function removes a [`Class.KeyframeMarker`](KeyframeMarker.md) from the [`Class.Keyframe`](Keyframe.md)
by settings its [`Class.Instance.Parent`](Instance.md) to `nil`.

The KeyframeMarker's [`Class.Instance.Parent`](Instance.md) is set to `nil` but it is not
destroyed. This means, provided the marker is referenced it can be
re-parented later.

Note, this function will not error when an instance other than a
KeyframeMarker is given as the parameter.

###### More about Keyframes

[`Class.Keyframe`](Keyframe.md) names do not need to be unique. For example, if an
Animation has three keyframes named "Particles" the connected event
returned by [`Class.AnimationTrack:GetMarkerReachedSignal()`](AnimationTrack.md) will fire each
time one of these keyframes is reached.

[`Class.Keyframe`](Keyframe.md) names can be set in the Roblox Animation Editor when
creating or editing an animation. They cannot however be set by a
[`Class.Script`](Script.md) on an existing animation prior to playing it.

See also:

- [`Class.Keyframe:AddMarker()`](Keyframe.md)
- [`Class.Keyframe:GetMarkers()`](Keyframe.md)
- [`Class.AnimationTrack:GetMarkerReachedSignal()`](AnimationTrack.md)

- **Code samples:** add-marker-remove-marker
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `marker` (`Instance`) — The marker being removed from the [`Class.Keyframe`](Keyframe.md).

**Returns**

- `()`

### Keyframe:RemovePose

Removes a [`Class.Pose`](Pose.md) from the [`Class.Keyframe`](Keyframe.md) by setting its
[`Class.Instance.Parent`](Instance.md) to `nil`.

This function removes a [`Class.Pose`](Pose.md) from the [`Class.Keyframe`](Keyframe.md) by setting
its [`Class.Instance.Parent`](Instance.md) to `nil` without destroying it. This means the
provided the pose is referenced and it can be re-parented later.

Note, this function will not error when an instance other than a
[`Class.Pose`](Pose.md) is given as the pose parameter.

- **Code samples:** Keyframe-Add-Remove-Pose
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `pose` (`Instance`) — The [`Class.Pose`](Pose.md) to be removed.

**Returns**

- `()`
