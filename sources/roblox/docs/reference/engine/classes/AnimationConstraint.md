---
title: "AnimationConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AnimationConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AnimationConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AnimationConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ac6408c5217f72d1140fa4509eb54bf354fb3ee88c563e3509b918ab0067109c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationConstraint

Aligns two [`BaseParts`](BasePart.md) with an animate-able kinematic or
force-based joint that supports physical simulation (ragdoll, arm strength).
The default joint type for R15 avatar rigs.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

###### Replaces Motor6D for Avatar rigs

As part of the
[Avatar Joint Upgrade](https://devforum.roblox.com/t/avatar-joint-upgrade-for-physically-simulated-character-movement-is-now-live/4298561),
`AnimationConstraint` is the **replacement for [`Class.Motor6D`](Motor6D.md)** in
[R15 player character rigs](../../../avatar/character-bodies/specifications.md#rigging).
When [`AvatarJointUpgrade`](StarterPlayer.md) is enabled
(the default for new experiences), player characters spawn with
AnimationConstraints instead of Motor6Ds. Unlike Motor6D, AnimationConstraint
supports both kinematic animation and force-based physical simulation —
enabling ragdoll physics, arm strength, and other physically simulated
character movement without rebuilding the rig.

###### Migrating from Motor6D

If you have existing code that uses Motor6D for character rigs, note these key
differences. See also the
[Phase 2 migration recommendations](https://devforum.roblox.com/t/avatar-joint-upgrade-aju-phase-2-rollout-updated-migration-recommendations/4656414).

- **Finding joints**: Use `:FindFirstChildWhichIsA("AnimationConstraint")`
  instead of `:FindFirstChildOfClass("Motor6D")`. For code that must support
  both old and new rigs, check for AnimationConstraint first, then fall back
  to Motor6D.
- **C0, C1, Part0, Part1**: These properties exist on AnimationConstraint as
  **read-only** aliases for backwards compatibility. They map to
  `Attachment0.CFrame`, `Attachment1.CFrame`, `Attachment0.Parent`, and
  `Attachment1.Parent` respectively. Do not attempt to write to them.
- **Do not modify RigAttachment.CFrame directly** — this disrupts animation
  retargeting and causes performance issues.
- **Transform**: Works identically to [`Class.Motor6D.Transform`](Motor6D.md) — the
  [`Class.Animator`](Animator.md) writes to it each frame. Layer procedural animations by
  multiplying into `Transform` during [`Class.RunService.PreSimulation`](RunService.md), which
  stacks with active animation tracks without breaking retargeting.
- **IsKinematic**: When `true` (default), behavior is equivalent to Motor6D.
  Set to `false` to enable force-based physical simulation.
- **Type checks**: `animConstraint:IsA("Motor6D")` returns `false`. Update any
  `IsA("Motor6D")` guards to also accept `"AnimationConstraint"`.
- **Server replication**: Instead of setting C0 on the server, use client-side
  animation evaluation and synchronize data through custom Attributes or
  [`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md).

###### Example: Procedural neck rotation

```lua
-- Before (Motor6D): writing to C0 directly
local originalC0 = neck.C0
RunService.RenderStepped:Connect(function()
    neck.C0 = originalC0 * computeNeckRotation()
end)

-- After (AnimationConstraint): multiplying into Transform during PreSimulation
RunService.PreSimulation:Connect(function()
    if not animator.EvaluationThrottled then
        neck.Transform = computeNeckRotation() * neck.Transform
    end
end)
```

###### Description

An `AnimationConstraint` constrains its [`Attachments`](Attachment.md) so that
they're offset by [`Transform`](AnimationConstraint.md). When
[`IsKinematic`](AnimationConstraint.md) is `true`, the parts
follow the transform perfectly (identical to Motor6D behavior). When `false`,
the constraint applies forces and torques limited by
[`MaxForce`](AnimationConstraint.md) and
[`MaxTorque`](AnimationConstraint.md), enabling physically simulated
character movement.

## Properties

### AnimationConstraint.AngularDamping

Damping ratio for the rotational part of the constraint. Higher values
reduce oscillation around the target orientation.

The damping ratio (ζ) applied to the rotational part of the constraint.
Only used if [`IsKinematic`](AnimationConstraint.md) is
`false`.

A value of `1` corresponds to **critical damping**, where the constraint
reaches its target orientation as fast as possible without overshoot in
the absence of other forces or constraints. Values less than `1` are
under-damped and oscillate around the target before settling. Values
greater than `1` are over-damped and approach the target more slowly
without oscillation. A value of `0` applies no angular damping, causing
the constraint to oscillate.

Even with this property set to `1`, an `AnimationConstraint` at the root
of a multi-body mechanism may still exhibit low-frequency oscillation
because it does not "see" the full effective mass of the downstream chain.
You can compensate by increasing both
[`AngularStrength`](AnimationConstraint.md) and
`AngularDamping` beyond their defaults.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Compliance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Animation
- **simulationAccess:** true

### AnimationConstraint.AngularStrength

Controls how rigidly the constraint enforces the rotational part of its
target [`Transform`](AnimationConstraint.md). Higher values
track the target orientation more stiffly.

Controls how rigidly the constraint enforces the rotational part of its
target [`Transform`](AnimationConstraint.md). Only used if
[`IsKinematic`](AnimationConstraint.md) is `false`. The
resulting torque is capped by
[`MaxTorque`](AnimationConstraint.md).

`AngularStrength` is defined as a normalized natural frequency,
`AngularStrength = f / 60`, where `f` is the target natural frequency in
Hz. The default value of `1` corresponds to a target frequency of 60 Hz
and produces strong tracking of the target orientation. A value of `0`
applies no torque. Values less than `1` produce a softer, more compliant
rotational response, and values greater than `1` produce a stiffer
response.

Use values significantly greater than `1` with caution, as they may cause
the simulation to become unstable.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Compliance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Animation
- **simulationAccess:** true

### AnimationConstraint.IsKinematic

Toggles whether the constraint is kinematic or physically simulated.

When `true`, the connected parts follow the
[`Transform`](AnimationConstraint.md) perfectly without
participating in physics simulation. When `false`, the connected parts
follow the trajectory using forces and torques limited by
[`MaxForce`](AnimationConstraint.md) and
[`MaxTorque`](AnimationConstraint.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Animation
- **simulationAccess:** true

### AnimationConstraint.LinearDamping

Damping ratio for the translational part of the constraint. Higher values
reduce oscillation around the target position.

The damping ratio (ζ) applied to the translational part of the constraint.
Only used if [`IsKinematic`](AnimationConstraint.md) is
`false`.

A value of `1` corresponds to **critical damping**, where the constraint
reaches its target position as fast as possible without overshoot in the
absence of other forces or constraints. Values less than `1` are
under-damped and oscillate around the target before settling. Values
greater than `1` are over-damped and approach the target more slowly
without oscillation. A value of `0` applies no linear damping, causing the
constraint to oscillate.

`LinearDamping` has no effect when
[`LinearStrength`](AnimationConstraint.md) is `0`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Compliance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Animation
- **simulationAccess:** true

### AnimationConstraint.LinearStrength

Controls how rigidly the constraint enforces the translational part of its
target [`Transform`](AnimationConstraint.md). Higher values
track the target position more stiffly.

Controls how rigidly the constraint enforces the translational part of its
target [`Transform`](AnimationConstraint.md). Only used if
[`IsKinematic`](AnimationConstraint.md) is `false`. The
resulting force is capped by
[`MaxForce`](AnimationConstraint.md).

`LinearStrength` uses the same normalized natural frequency definition as
[`AngularStrength`](AnimationConstraint.md),
`LinearStrength = f / 60`, where `f` is the target natural frequency in
Hz. The default value of `1` corresponds to a target frequency of 60 Hz
and produces strong tracking of the target position. A value of `0`
applies no force. Values less than `1` produce a softer, more compliant
positional response, and values greater than `1` produce a stiffer
response.

Splitting angular and linear parameters lets you make orientation tracking
stiff while keeping positional tracking soft, or vice-versa. As with
[`AngularStrength`](AnimationConstraint.md), use values
significantly greater than `1` with caution, as they may cause the
simulation to become unstable.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Compliance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Animation
- **simulationAccess:** true

### AnimationConstraint.MaxForce

Maximum force magnitude the constraint can apply to achieve its goal.

Maximum force magnitude the constraint can apply to achieve its goal. Only
used if [`IsKinematic`](AnimationConstraint.md) is `false`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Compliance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Animation
- **simulationAccess:** true

### AnimationConstraint.MaxTorque

Maximum torque the constraint can apply to reach its goal.

Maximum torque the constraint can use to reach its goal. Only used if
[`IsKinematic`](AnimationConstraint.md) is `false`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Compliance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Animation
- **simulationAccess:** true

### AnimationConstraint.Transform

Describes the current animation offset of the constraint joint.

The internal [`Datatype.CFrame`](../datatypes/CFrame.md) that is manipulated when the constraint is
being animated.

Note that `AnimationConstraint` transforms are not applied immediately,
but rather as a batch in a parallel job after
[`Class.RunService.PreSimulation`](RunService.md), immediately before physics steps. The
deferred batch update is much more efficient than many immediate updates.
If the `AnimationConstraint` is part of an animated model with an
[`Class.Animator`](Animator.md), then [`Transform`](AnimationConstraint.md) is
usually overwritten every frame by the [`Class.Animator`](Animator.md) after
[`Class.RunService.PreAnimation`](RunService.md) and before
[`Class.RunService.PreSimulation`](RunService.md).

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Animation
- **simulationAccess:** true
