---
title: "Pose"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Pose.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Pose.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Pose
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 663ea1eac1c1ebefee93d926170391320e23d484527d9b90073f6562bbf7837e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Pose

Holds the [`Datatype.CFrame`](../datatypes/CFrame.md) applied to the [`Class.Motor6D`](Motor6D.md) connected to its
associated [`Class.BasePart`](BasePart.md). The part which is controlled depends on the name
of the Pose.

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** PoseBase
- **Code samples:** Keyframe-Generate-Poses, Keyframe-Reset-Poses

## Description

A Pose holds the [`Datatype.CFrame`](../datatypes/CFrame.md) applied to the [`Class.Motor6D`](Motor6D.md) connected to
its associated [`Class.BasePart`](BasePart.md). The part which is controlled depends on the
name of the Pose.

Poses are the fundamental building blocks of animations and, with `Keyframes`,
make up `KeyframeSequences`.

#### Poses, joints and hierarchy

Although a Pose is assigned to a [`Class.BasePart`](BasePart.md) by name, the object
manipulated during animation playback is actually the [`Class.Motor6D`](Motor6D.md)
connected to this part. Animation rigs branch out from the model's root part
through such joints.

In an
[R15 character rig](../../../avatar/character-bodies/specifications.md#rigging),
the root part is the HumanoidRootPart. The LowerTorso is connected to the
HumanoidRootPart by the a motor named 'Root'. Therefore, the [`Datatype.CFrame`](../datatypes/CFrame.md)
of a Pose named 'LowerTorso' in a [`Class.Keyframe`](Keyframe.md) would be applied to the
motor named 'Root', and not the LowerTorso itself.

Poses are arranged in a [`Class.Keyframe`](Keyframe.md) based on joint hierarchy. This means,
the Pose's [`Datatype.CFrame`](../datatypes/CFrame.md) is applied to the motor connecting the part
associated with the pose to the part associated with the pose's parent. See
below for a visual example of the structure of Poses on a R15 character.

#### Pose CFrame

The Roblox animation system applies [`Class.Pose.CFrame`](Pose.md) to the corresponding
[`Class.Motor6D`](Motor6D.md) by manipulating the relative transformation of the motor, the
[`Class.Motor6D.Transform`](Motor6D.md) property. The original [`C0`](JointInstance.md)
and [`C1`](JointInstance.md) values are not changed.

## Properties

### Pose.CFrame

This [`Datatype.CFrame`](../datatypes/CFrame.md) applies to the [`Class.Motor6D`](Motor6D.md) corresponding with
the [`Class.Pose`](Pose.md) when the [`Class.Motor6D.Transform`](Motor6D.md) is changed.

This [`Datatype.CFrame`](../datatypes/CFrame.md) applies to the [`Class.Motor6D`](Motor6D.md) corresponding with
the [`Class.Pose`](Pose.md) when the [`Class.Motor6D.Transform`](Motor6D.md) is changed. The
original [`Class.Motor6D.C0`](Motor6D.md) and [`Class.Motor6D.C1`](Motor6D.md) values are not changed.

[`Class.Pose`](Pose.md) objects are arranged in a [`Class.Keyframe`](Keyframe.md) based on joint
hierarchy. This means, that the [`Class.Pose.CFrame`](Pose.md) is applied to the
motor connecting the part associated with the pose to the part associated
with the pose's parent.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### Pose.MaskWeight

- **Type:** `float`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is deprecated. Use the [`Class.AnimationTrack:AdjustWeight()`](AnimationTrack.md)
function when blending multiple animations.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Animation

## Methods

### Pose:AddSubPose

Adds a sub [`Class.Pose`](Pose.md) to the [`Class.Pose`](Pose.md) by parenting it.

Adds a sub [`Class.Pose`](Pose.md) to the [`Class.Pose`](Pose.md) by parenting it to it. It is
functionally identical to setting the new pose's [`Class.Instance.Parent`](Instance.md)
to the pose.

Note, this function will not error when an instance other than a
[`Class.Pose`](Pose.md) is given as the pose parameter and will parent it
successfully.

- **Code samples:** Keyframe-Add-Remove-Pose
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `pose` (`Instance`) — The [`Class.Pose`](Pose.md) to be added.

**Returns**

- `()`

### Pose:GetSubPoses

Returns an array containing all sub [`Poses`](Pose.md) that have been
added to a [`Class.Pose`](Pose.md).

Returns an array containing all sub [`Poses`](Pose.md) that have been
added to a [`Class.Pose`](Pose.md). This is functionally the same as using the
[`Class.Instance:GetChildren()`](Instance.md) function on the [`Class.Pose`](Pose.md).

Note: this function returns all children of the [`Class.Pose`](Pose.md), including
non [`Class.Pose`](Pose.md) [`Instances`](Instance.md) if any are present.

- **Code samples:** Keyframe-Reset-Poses
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `Instances` — An array of sub [`Poses`](Pose.md).

### Pose:RemoveSubPose

Removes a sub [`Class.Pose`](Pose.md) from the [`Class.Pose`](Pose.md) by parenting it to `nil`.

Removes a sub [`Class.Pose`](Pose.md) from the [`Class.Pose`](Pose.md) by parenting it to `nil`.
This is functionally identical to setting the new pose's
[`Class.Instance.Parent`](Instance.md) to `nil`.

Note: If an [`Class.Instance`](Instance.md) other than [`Class.Pose`](Pose.md) is used as a
[`Class.Pose`](Pose.md) parameter, this function removes that [`Class.Instance`](Instance.md) and
does not provide an error.

- **Code samples:** Keyframe-Add-Remove-Pose
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `pose` (`Instance`) — The [`Class.Pose`](Pose.md) to be removed.

**Returns**

- `()`
