---
title: "Motor6D"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Motor6D.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Motor6D.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Motor6D
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 950d1c225a065ca5cea63a4c9c8b348a94c504a10ea4b5a148a30bd951a61683
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Motor6D

Creates an animatable joint between two [`BaseParts`](BasePart.md). Superseded
by [`Class.AnimationConstraint`](AnimationConstraint.md) for avatar/character rigs. Motor6D is no longer
used by default for player characters when
[`AvatarJointUpgrade`](StarterPlayer.md) is enabled.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Motor

## Description

###### Description

**Motor6D** joins two [`BaseParts`](BasePart.md)
([`Part0`](JointInstance.md) and [`Part1`](JointInstance.md))
together in an animatable way. The [`Transform`](Motor6D.md)
property determines the offset between these parts. This can be set manually
using [`Class.RunService.PreSimulation`](RunService.md) or through an [`Class.Animator`](Animator.md).

Models whose parts are joined by [`Class.Motor6D`](Motor6D.md) are usually referred to as
**rigs**, typically for [`Humanoids`](Humanoid.md). Motor6D remains
appropriate for non-avatar mechanical rigs (doors, turrets, vehicles) where
physical simulation is not needed.

###### Transitioning to AnimationConstraint for Avatar rigs

As of the
[Avatar Joint Upgrade](https://devforum.roblox.com/t/avatar-joint-upgrade-for-physically-simulated-character-movement-is-now-live/4298561),
R15 player characters spawn with
[`AnimationConstraints`](AnimationConstraint.md) instead of Motor6Ds when
[`AvatarJointUpgrade`](StarterPlayer.md) is enabled (the
default for new experiences). Code that assumes character joints are Motor6Ds
— such as `character:FindFirstChildOfClass("Motor6D")` or
`joint:IsA("Motor6D")` — will not find joints on upgraded characters. Use
[`Class.AnimationConstraint`](AnimationConstraint.md) for new avatar rig code. See the migration notes
on the [`Class.AnimationConstraint`](AnimationConstraint.md) page.

## Properties

### Motor6D.ChildName

Read-only name of the joint's child part, mirroring the
[`Name`](Instance.md) of [`Part1`](JointInstance.md).

A read-only string that reflects the [`Name`](Instance.md) of the
part assigned to [`Part1`](JointInstance.md) (the joint's child).
The value is derived from `Part1`, so writing to it has no effect. When
[`Part1`](JointInstance.md) is not set, this property is an empty
string.

The animation system uses this name to match the joint against the
corresponding pose channel in an animation, so a rig's part names must
line up with the names authored in its animations.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animatable
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Physics

### Motor6D.ParentName

Read-only name of the joint's parent part, mirroring the
[`Name`](Instance.md) of [`Part0`](JointInstance.md).

A read-only string that reflects the [`Name`](Instance.md) of the
part assigned to [`Part0`](JointInstance.md) (the joint's parent).
The value is derived from `Part0`, so writing to it has no effect. When
[`Part0`](JointInstance.md) is not set, this property is an empty
string.

The animation system uses this name to match the joint against the
corresponding pose channel in an animation, so a rig's part names must
line up with the names authored in its animations.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animatable
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Physics

### Motor6D.Transform

Describes the current animation offset of the [`Class.Motor6D`](Motor6D.md) joint.

The internal [`Datatype.CFrame`](../datatypes/CFrame.md) that is manipulated when a [`Class.Motor6D`](Motor6D.md)
is being animated. It is recommended to use this property for custom
animations rather than [`Class.JointInstance.C0`](JointInstance.md) and
[`Class.JointInstance.C1`](JointInstance.md).

###### Timing

[`Class.Motor6D`](Motor6D.md) transforms are not applied immediately, unlike updating
[`C0`](JointInstance.md) and [`C1`](JointInstance.md), but rather as
a batch in a parallel job after [`Class.RunService.PreSimulation`](RunService.md),
immediately before physics steps. The deferred batch update is much more
efficient than many immediate updates.

If the [`Class.Motor6D`](Motor6D.md) is part of an animated model with an
[`Class.Animator`](Animator.md), then [`Class.Motor6D.Transform`](Motor6D.md) will usually be
overwritten every frame by the [`Class.Animator`](Animator.md) after
[`Class.RunService.PreAnimation`](RunService.md) and before
[`Class.RunService.PreSimulation`](RunService.md).

- **Type:** `CFrame`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Physics
- **simulationAccess:** true
