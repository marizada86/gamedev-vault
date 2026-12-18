---
title: "JointInstance"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/JointInstance.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/JointInstance.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/JointInstance
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7d47c6bab25bc8f5a517c2e3a29f0c176f5bf397c73218a86a66d806af28380c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# JointInstance

The base class for joints.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** DynamicRotate, Glue, ManualSurfaceJointInstance, Motor, Rotate, Snap, VelocityMotor, Weld

## Description

`JointInstance` is the base class for joints such as [`Welds`](Weld.md) and
[`Motors`](Motor.md).

[`Class.Weld`](Weld.md), [`Class.WeldConstraint`](WeldConstraint.md), [`Class.Motor`](Motor.md), and [`Class.Motor6D`](Motor6D.md) all
combine multiple parts into the same
[assembly](../../../physics/assemblies.md). Every assembly has a root part
([`Class.BasePart:GetRootPart()`](BasePart.md)) and when
[`C0`](JointInstance.md)/[`C1`](JointInstance.md) of a
[`Class.JointInstance`](JointInstance.md) is modified, the root part will stay where it was.

Welds do not have any directionality. You can imagine rigid joints forming a
tree branching down from the root part. All the parts down the tree from root
will move, and their welded "children" in this tree will move with them.

## Properties

### JointInstance.Active

Determines if the joint is currently active in the world.

This property determines if the joint is currently active in the world.

If the [`Class.JointInstance`](JointInstance.md) is not in [`Class.Workspace`](Workspace.md) or
[`Class.JointsService`](JointsService.md), or one of its parts is not in [`Class.Workspace`](Workspace.md),
the joint will be inactive.

Rigid joints like [`Class.Weld`](Weld.md), [`Class.Snap`](Snap.md), [`Class.WeldConstraint`](WeldConstraint.md),
[`Class.Motor`](Motor.md), or [`Class.Motor6D`](Motor6D.md) may also be disabled due to conflicts
with other rigid joints, such as joints between the same two parts or
indirect cycles in the weld graph. Joints disabled this way may be
re-enabled later when another joint or part is added or removed.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Physics

### JointInstance.C0

Determines how the offset point is attached to
[`Class.JointInstance.Part0`](JointInstance.md).

`C0` is the position aspect of the orientation between two parts in a
weld. [`Part0`](JointInstance.md) and
[`Part1`](JointInstance.md) move accordingly to this value, which
denotes their respective positions.

When animating a [`Class.Motor6D`](Motor6D.md), it's recommended to tween its
[`Transform`](Motor6D.md) property instead of `C0`.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### JointInstance.C1

Subtracted from the [`C0`](JointInstance.md) property to create an
offset point for [`Part1`](JointInstance.md).

This property is subtracted from the [`C0`](JointInstance.md) property
to create an offset point for [`Part1`](JointInstance.md).

When animating a [`Class.Motor6D`](Motor6D.md), it's recommended to tween its
[`Transform`](Motor6D.md) property instead of `C1`.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### JointInstance.Enabled

Sets whether the joint is active or not.

This property sets whether the joint is active or not.

When this property is set to `true` and the joint's
[`Part0`](JointInstance.md) and [`Part1`](JointInstance.md)
properties are set, the joint will ensure that its two parts will be
connected and behave according to joint type.

See also [`Active`](JointInstance.md) which determines if the joint
is currently active in the world.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### JointInstance.Part0

The first [`Class.BasePart`](BasePart.md) that the joint connects.

This property indicates the first [`Class.BasePart`](BasePart.md) that the joint
connects.

- **Type:** `BasePart`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### JointInstance.Part1

The second [`Class.BasePart`](BasePart.md) that the joint connects.

This property indicates the second [`Class.BasePart`](BasePart.md) that the joint
connects.

- **Type:** `BasePart`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### JointInstance.part1

- **Type:** `BasePart`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This deprecated property is a variant of [`Part1`](JointInstance.md)
which should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Physics
