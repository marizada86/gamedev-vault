---
title: "CurveAnimation"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CurveAnimation.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CurveAnimation.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CurveAnimation
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4a1bc39397f3204fa67f4ef017dea1cebe2db9924983433de4dd3249fa9b50c8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CurveAnimation

Stores animation data in the form of curves for each individual channel to
animate.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** AnimationClip

## Description

`CurveAnimation` is a subtype of [`Class.AnimationClip`](AnimationClip.md) consumed by Roblox's
animation system. It stores animation data for each animated channel in a rig
as a separate, individual curve. For example, `CurveAnimation` stores the
position channel for an articulated joint as a [`Class.Vector3Curve`](Vector3Curve.md), and it
might store the rotation channel as a [`Class.EulerRotationCurve`](EulerRotationCurve.md) or
[`Class.RotationCurve`](RotationCurve.md).

###### Structure

`CurveAnimation` stores curves in a hierarchical manner, matching the
hierarchy of the structure of [`Motor6Ds`](Motor6D.md) or [`Bones`](Bone.md)
in the animated model. Under each `CurveAnimation` instance lies a hierarchy
of [`Class.Folder`](Folder.md) instances representing animated joints in the model. Under
each such folder instance, several possible instances may exist. An instance
named `Position` of type [`Class.Vector3Curve`](Vector3Curve.md) can drive the local translation
of the [`Class.Motor6D`](Motor6D.md) or [`Class.Bone`](Bone.md) on the animated model, while an
instance named `Rotation` of type [`Class.EulerRotationCurve`](EulerRotationCurve.md) or
[`Class.RotationCurve`](RotationCurve.md) can drive the local rotation of the [`Class.Motor6D`](Motor6D.md) or
[`Class.Bone`](Bone.md) on the animated model.

###### Partial matching of hierarchy

You can match partial hierarchies to a model when playing a `CurveAnimation`
in Roblox's animation system. This means that not all joints need to be
present in the hierarchy for the existing joints to apply properly.
Furthermore, you can match hierarchies in a "relative" manner. For example,
the first child [`Class.Folder`](Folder.md) instance root can be `UpperTorso` and the
animation system matches that to any existing sub-hierarchies in the model.

###### Animating miscellaneous channels

`CurveAnimation` can also animate other numerical values in a model. For
example, you can animate FACS controls for facial animations by creating a
[`Class.Folder`](Folder.md) under the `CurveAnimation` instance named after an existing
[`Class.FaceControls`](FaceControls.md) instance in the model. Then, to animate individual facial
controllers, you can store individual [`Class.FloatCurve`](FloatCurve.md) instances named after
the animated [`Class.FaceControls`](FaceControls.md) property.

###### Usage when making animations

As with other [`Class.AnimationClip`](AnimationClip.md) types such as [`Class.KeyframeSequence`](KeyframeSequence.md),
you must first upload `CurveAnimation` instances to Roblox before playing
them. If you want to preview an animation before uploading it to Roblox, you
can generate a temporary ID using
[`Class.AnimationClipProvider:RegisterAnimationClip()`](AnimationClipProvider.md); this generates a hash
ID that you can use for localized animation testing.

If you want to download the `CurveAnimation` corresponding to an existing
uploaded animation using Luau scripts, use
[`Class.AnimationClipProvider:GetAnimationClipAsync()`](AnimationClipProvider.md).
