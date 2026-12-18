---
title: "IKControl"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/IKControl.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/IKControl.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/IKControl
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8f691362d0960b58e6c1b481a13d1f419ce602e40a6695236794a3d23e06a9ab
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# IKControl

Specifies a control to generate a procedural animation pose using Inverse
Kinematics.

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** Instance
- **Code samples:** IKControl-Setup

## Description

**IKControl** instances generate procedural animation poses using Inverse
Kinematics (IK). They allow you to make characters respond realistically to
their environment.

For example, you can make a character place its hand on a door handle exactly,
and the character will do so independently of its position.
[`IKControls`](IKControl.md) provide the advantage of needing to create much
fewer animations for your game while giving your experience a more realistic
and polished feel.

[`IKControls`](IKControl.md) must be a child of a [`Class.Humanoid`](Humanoid.md) or
[`Class.AnimationController`](AnimationController.md) with an [`Class.Animator`](Animator.md) and have all of their
required properties set properly, otherwise they don't have any effect. The
required properties are [`Type`](IKControl.md),
[`EndEffector`](IKControl.md), [`Target`](IKControl.md),
[`ChainRoot`](IKControl.md). As soon as those are set, the
[`Class.IKControl`](IKControl.md) modifies the pose of your character as you specify. The
following code sample demonstrates how to set up your first [`Class.IKControl`](IKControl.md)
and get started with creating more realistic animations for your game.

You can use [`IKControls`](IKControl.md) to make a character:

- Rotate its head and torso to look at a point of interest in the world.
- Modify its feet positions to respond to dynamic terrain. Adjust its legs and
  feet to place them accordingly on terrain with rocks and slopes.
- Hold a gun and place its hands appropriately on the grip without needing to
  create animations for each gun in the game.
- Aim at a point in the world, so that the tip of the gun point exactly at
  what you want to shoot. Especially useful in third person shooters.
- Place its hands on the steering wheel of a car and follow it when it
  rotates.
- Much more!

[`Class.IKControl`](IKControl.md) will override the animation for all the parts between the
[`ChainRoot`](IKControl.md) and the
[`EndEffector`](IKControl.md). You can enable/disable it using
[`Enabled`](IKControl.md) or change how much they have an effect over
the underlying animation using the [`Weight`](IKControl.md). Be
careful: if you do not set up your [`IKControls`](IKControl.md) correctly, you
might generate bad and unrealistic poses!

## Properties

### IKControl.ChainRoot

The last part that you are interested in moving your character. For
example, the upper arm. Must be an ancestor of
[`EndEffector`](IKControl.md) and be a [`Class.BasePart`](BasePart.md) or a
[`Class.Bone`](Bone.md) in your character.

By specifying a [`ChainRoot`](IKControl.md) and an
[`EndEffector`](IKControl.md), you instruct the
[`Class.IKControl`](IKControl.md) that it's allowed to move and rotate all parts between
the two to move the [`EndEffector`](IKControl.md) to the
[`Target`](IKControl.md). For example, if you specify the LeftHand
as [`EndEffector`](IKControl.md) and LeftUpperArm as the
[`ChainRoot`](IKControl.md), the control moves 3 parts: the
LeftHand, the LeftLowerArm, and the LeftUpperArm. Avoid setting
[`ChainRoot`](IKControl.md) as the actual root of the character
because that produces unrealistic results.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
- **simulationAccess:** true

### IKControl.Enabled

Toggles the control on and off. True by default.

This property allows you to toggle the IK control on and off. It's on by
default. When [`Enabled`](IKControl.md) is false, the IK control
is off and isn't resolved by the underlying solver.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
- **simulationAccess:** true

### IKControl.EndEffector

The part that you are interested in moving to reach the
[`Target`](IKControl.md). For example, the hand of your character.
Must be a descendant of [`ChainRoot`](IKControl.md) and be a
[`Class.BasePart`](BasePart.md) or a [`Class.Bone`](Bone.md) in your character.

The [`EndEffector`](IKControl.md) describes the last part in
the chain of your character that you want to affect. For example, it could
be the hand when you want to move the whole arm to reach a point. It can
be a [`Class.BasePart`](BasePart.md) on a character, that has a [`Class.Motor6D`](Motor6D.md) as its
child, a [`Class.Motor6D`](Motor6D.md) directly, a [`Class.Bone`](Bone.md), or a
[`Class.Attachment`](Attachment.md). The pivot of the selected
[`EndEffector`](IKControl.md) moves to the
[`Target`](IKControl.md), so you can use
[`Attachments`](Attachment.md) to modify which point of a [`Class.BasePart`](BasePart.md)
should reach the [`Target`](IKControl.md).

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
- **simulationAccess:** true

### IKControl.EndEffectorOffset

An additional offset applied on top of the
[`EndEffector`](IKControl.md) in its local space to change
where it moves.

The end-effector offset is an additional [`Datatype.CFrame`](../datatypes/CFrame.md) applied on top
of the [`Target`](IKControl.md) [`Datatype.CFrame`](../datatypes/CFrame.md) that produces the
final [`Datatype.CFrame`](../datatypes/CFrame.md) used to place the
[`EndEffector`](IKControl.md). By default, it's the identity
CFrame, so if you don't set it, it has no effect and the
[`EndEffector`](IKControl.md) uses the
[`Target`](IKControl.md) [`Datatype.CFrame`](../datatypes/CFrame.md) directly, which is
specified in the local space of the
[`EndEffector`](IKControl.md).

Alternatively, you can use Attachments by setting an Attachment as
[`EndEffector`](IKControl.md), which moves it to the
[`Target`](IKControl.md) instead of the parts it's attached to,
effectively obtaining the same result.

You can also use [`EndEffectorOffset`](IKControl.md) to
modify which axis of the [`EndEffector`](IKControl.md) should
point at the [`Target`](IKControl.md) when using `LookAt` as
[`Type`](IKControl.md).

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### IKControl.Offset

An additional offset applied on top of the [`Target`](IKControl.md)
to change where the [`EndEffector`](IKControl.md) moves.

The offset is an additional [`Datatype.CFrame`](../datatypes/CFrame.md) applied on top of the
[`Target`](IKControl.md) [`Datatype.CFrame`](../datatypes/CFrame.md) that produces the final
[`Datatype.CFrame`](../datatypes/CFrame.md) used to place the
[`EndEffector`](IKControl.md). It's identity by default, so if
you don't set it, it has no effect and the
[`EndEffector`](IKControl.md) will use the
[`Target`](IKControl.md) [`Datatype.CFrame`](../datatypes/CFrame.md) directly. You can
animate it to create procedural animations such as typing on a keyboard.
It's useful when the [`Target`](IKControl.md) and
[`EndEffector`](IKControl.md) aren't aligned and you need to
fix it with an additional rotation or translation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### IKControl.Pole

An optional instance that determines which way the chain bends. You can
use this to specify which way an elbow or knee bends.

The [`Pole`](IKControl.md) is an optional [`Class.Instance`](Instance.md) that gives
you control over how intermediate parts in your character should bend. It
can be anything that has a position in the world, such as
[`Class.BasePart`](BasePart.md), [`Class.Attachment`](Attachment.md), [`Class.Bone`](Bone.md), [`Class.Motor6D`](Motor6D.md). It is
by default `nil`. When you specify it, the underlying solver will make the
parts bend towards it. When it is `nil`, the solver will try to make
elbows and knees bend appropriately based on the limb of the character.
The limb will be "Arm" when you select as
[`EndEffector`](IKControl.md) either the _LeftHand_ or
_RightHand_ and as [`ChainRoot`](IKControl.md) the corresponding
_LeftUpperArm_ or _RightUpperArm_, and it will be "Leg" when you select as
[`EndEffector`](IKControl.md) either the _LeftFoot_ or
_RightFoot_ and as [`ChainRoot`](IKControl.md) the corresponding
_LeftUpperLeg_ or _RightUpperLeg_. In all other cases, if you don't
specify a pole, the chain might not bend as you expect.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### IKControl.Priority

Specifies the order in which controls are solved. Higher values have
higher priority.

When multiple controls are active on a character, the order in which they
are solved by the underlying system affects the final generated pose. By
changing this value, you specify the ordering in which controls are
satisfied. Higher values have higher priority, and higher-priority
controls are resolved later because their result might override the
previous result of other controls. If you have multiple IK controls on a
character and one is more important than the other, specify a lower
priority for it. It is 0 by default, meaning all controls have the same
priority.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### IKControl.SmoothTime

Specifies the average number of seconds that it takes for the
[`EndEffector`](IKControl.md) to smoothly reach the
[`Target`](IKControl.md).

This value specifies the average number of seconds that it takes for the
[`EndEffector`](IKControl.md) to reach the
[`Target`](IKControl.md). The behavior is that of a
critically-damped spring, where the rate of change is proportional to the
distance to the target and no oscillations are present when approaching
the target. Smaller values create a quicker convergence, and larger values
create a slower convergence. A value of 0 disables smoothing. The default
value is 0.05 to provide a very slight smoothing that makes the motion
feel realistic.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### IKControl.Target

The object that the [`EndEffector`](IKControl.md) reaches for
or points at. It can be anything that has a position in the world, such as
[`Class.BasePart`](BasePart.md), [`Class.Attachment`](Attachment.md), [`Class.Bone`](Bone.md), or [`Class.Motor6D`](Motor6D.md).

The [`Target`](IKControl.md) represents a point ([`Datatype.CFrame`](../datatypes/CFrame.md))
in the world that you want your [`EndEffector`](IKControl.md)
to reach. The exact behavior of reaching can be set via the
[`Type`](IKControl.md) property, and an additional
[`Offset`](IKControl.md) can be applied on top of it to modify it.
If you set a [`Target`](IKControl.md) that will be moved either by
physics or a script, at each frame the [`Class.IKControl`](IKControl.md) will try to
satisfy it, automatically updating the point to reach.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
- **simulationAccess:** true

### IKControl.Type

Specifies how the solver satisfies this control.

By changing the [`Type`](IKControl.md), you can change the behavior
of the control. These are the available options:

- Transform: it's a full 6-DoF constraint. Aligns the
  [`EndEffector`](IKControl.md) [`Datatype.CFrame`](../datatypes/CFrame.md) to that of
  the [`Target`](IKControl.md).
- Position: aligns the [`EndEffector`](IKControl.md) position
  to that of the [`Target`](IKControl.md).
- Rotation: aligns the [`EndEffector`](IKControl.md) rotation
  to that of the [`Target`](IKControl.md).
- LookAt: moves and orients the whole chain to make an axis (by default
  the forward axis) on the [`EndEffector`](IKControl.md) point
  at a position in the world specified by [`Target`](IKControl.md).

- **Type:** `IKControlType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
- **simulationAccess:** true

### IKControl.Weight

Specifies the weight of the IK control target. Should be in the [0, 1]
range.

You can control how much a given control affects the character pose by
using this property. Values should be in the [0, 1] range. 0 means no
effect, and 1 means full effect of the IK control. Values outside this
range are truncated. Smoothly varying this value allows you to blend in or
out a specific control to avoid jarring motion. It is 1 by default.

The weight determines the interpolation factor between the End-Effector
and the IK target. Setting the weight to 0 doesn't disable the IK Control
because other factors, including the SmoothTime smoothing factor and Pole,
can still change the pose. To truly disable the IK Control, turn the
[`Enabled`](IKControl.md) property to false.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
- **simulationAccess:** true

## Methods

### IKControl:GetChainCount

Returns the number of segments in the IK chain between the
[`ChainRoot`](IKControl.md) and the
[`EndEffector`](IKControl.md).

Returns the number of segments in the IK chain, meaning the number of
parent-child links between the [`ChainRoot`](IKControl.md) and
the [`EndEffector`](IKControl.md). A chain of three parts has
a count of `2`.

The chain always has one more node than it has segments, so the valid
indices for [`GetNodeWorldCFrame()`](IKControl.md)
and [`GetNodeLocalCFrame()`](IKControl.md) range from
`1` to the returned count plus `1`. This returns `0` when the
[`Class.IKControl`](IKControl.md) doesn't resolve to a valid chain, such as when its
required properties aren't set.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `int` — The number of segments in the chain, or `0` if the chain isn't valid.

### IKControl:GetChainLength

Returns the total length, in studs, of the IK chain between the
[`ChainRoot`](IKControl.md) and the
[`EndEffector`](IKControl.md).

Returns the total length of the IK chain in studs, computed as the sum of
the world-space distances between each consecutive part from the
[`EndEffector`](IKControl.md) up to the
[`ChainRoot`](IKControl.md). This is the maximum reach of the
chain: a [`Target`](IKControl.md) placed farther than this distance
from the chain's base can't be reached, and the chain extends toward it as
far as it can.

This returns `0` when the [`Class.IKControl`](IKControl.md) doesn't resolve to a valid
chain, such as when its required properties aren't set.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `float` — The combined length of the chain in studs, or `0` if the chain isn't valid.

### IKControl:GetNodeLocalCFrame

Returns the [`Datatype.CFrame`](../datatypes/CFrame.md) of the chain node at the given index,
relative to its parent node in the chain.

Returns the [`Datatype.CFrame`](../datatypes/CFrame.md) of the node at the given `index` in the
solved IK chain, relative to its parent node. Nodes are ordered from the
[`ChainRoot`](IKControl.md) at index `1` to the
[`EndEffector`](IKControl.md) at
[`GetChainCount()`](IKControl.md) plus `1`.

This reflects the pose most recently produced by the solver. Use
[`GetNodeWorldCFrame()`](IKControl.md) for the same
node in world space. If the `index` is outside the valid range, or the
[`Class.IKControl`](IKControl.md) hasn't resolved a valid chain, this returns the identity
[`Datatype.CFrame`](../datatypes/CFrame.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `index` (`int`) — The 1-based position of the node in the chain, from `1` (the [`ChainRoot`](IKControl.md)) up to [`GetChainCount()`](IKControl.md) plus `1` (the [`EndEffector`](IKControl.md)).

**Returns**

- `CFrame` — The node's [`Datatype.CFrame`](../datatypes/CFrame.md) in the local space of its parent node, or the identity [`Datatype.CFrame`](../datatypes/CFrame.md) if the index is out of range or the chain hasn't been solved.

### IKControl:GetNodeWorldCFrame

Returns the world-space [`Datatype.CFrame`](../datatypes/CFrame.md) of the chain node at the given
index.

Returns the world-space [`Datatype.CFrame`](../datatypes/CFrame.md) of the node at the given `index`
in the solved IK chain. Nodes are ordered from the
[`ChainRoot`](IKControl.md) at index `1` to the
[`EndEffector`](IKControl.md) at
[`GetChainCount()`](IKControl.md) plus `1`.

This reflects the pose most recently produced by the solver. Use
[`GetNodeLocalCFrame()`](IKControl.md) for the same
node relative to its parent. If the `index` is outside the valid range, or
the [`Class.IKControl`](IKControl.md) hasn't resolved a valid chain, this returns the
identity [`Datatype.CFrame`](../datatypes/CFrame.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `index` (`int`) — The 1-based position of the node in the chain, from `1` (the [`ChainRoot`](IKControl.md)) up to [`GetChainCount()`](IKControl.md) plus `1` (the [`EndEffector`](IKControl.md)).

**Returns**

- `CFrame` — The node's world-space [`Datatype.CFrame`](../datatypes/CFrame.md), or the identity [`Datatype.CFrame`](../datatypes/CFrame.md) if the index is out of range or the chain hasn't been solved.

### IKControl:GetRawFinalTarget

Returns the world-space target [`Datatype.CFrame`](../datatypes/CFrame.md) the solver aims for
before [`SmoothTime`](IKControl.md) smoothing is applied.

Returns the [`Datatype.CFrame`](../datatypes/CFrame.md) that the solver aims the
[`EndEffector`](IKControl.md) at on the current frame, before
[`SmoothTime`](IKControl.md) smoothing is applied. This is the
[`Target`](IKControl.md) after [`Weight`](IKControl.md),
[`Offset`](IKControl.md), and
[`EndEffectorOffset`](IKControl.md) are factored in. For
a `LookAt` [`Type`](IKControl.md), it's the world position the chain
is oriented toward.

Compare with
[`GetSmoothedFinalTarget()`](IKControl.md), which
returns the same target after smoothing. The two are equal when
[`SmoothTime`](IKControl.md) is `0`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `CFrame` — The final target [`Datatype.CFrame`](../datatypes/CFrame.md), in world space, before smoothing.

### IKControl:GetSmoothedFinalTarget

Returns the world-space target [`Datatype.CFrame`](../datatypes/CFrame.md) the solver aims for after
[`SmoothTime`](IKControl.md) smoothing is applied.

Returns the [`Datatype.CFrame`](../datatypes/CFrame.md) that the solver aims the
[`EndEffector`](IKControl.md) at on the current frame, after
[`SmoothTime`](IKControl.md) smoothing has been applied to the
raw target from [`GetRawFinalTarget()`](IKControl.md).
Smoothing uses a critically damped spring that eases toward the raw value
over roughly [`SmoothTime`](IKControl.md) seconds.

Because [`SmoothTime`](IKControl.md) defaults to `0.05`, this
value trails [`GetRawFinalTarget()`](IKControl.md)
slightly while the target moves. When `SmoothTime` is `0`, this returns
the same [`Datatype.CFrame`](../datatypes/CFrame.md) as `GetRawFinalTarget`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `CFrame` — The final target [`Datatype.CFrame`](../datatypes/CFrame.md), in world space, after smoothing.
