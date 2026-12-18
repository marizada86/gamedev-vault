---
title: "WeldConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/WeldConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/WeldConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/WeldConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 344f634a90c8e7d414d6b5bf448e4c86b2d3d2124285d4fad99a5c4cddcd2b8c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WeldConstraint

Connects two [`BaseParts`](BasePart.md) together such that their relative
position and orientation remain the same.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Instance

## Description

**WeldConstraint** connects two [`BaseParts`](BasePart.md) and ensures they
stay in the same relative position/orientation to each other, meaning that if
one part moves, the other moves the same amount. Even if the two parts are not
touching, they can be welded together.

The most common way to create a weld constraint is by selecting **Weld**
through Studio's **Create** menu in the toolbar's **Model** tab.

Note that this tool behaves differently depending on how many
[`BaseParts`](BasePart.md) are selected when the tool is activated:

- If no [`BaseParts`](BasePart.md) are selected, the next two
  [`BaseParts`](BasePart.md) clicked will be connected by a new
  [`Class.WeldConstraint`](WeldConstraint.md). If the same [`Class.BasePart`](BasePart.md) is clicked twice, no
  constraint will be created.
- If one [`Class.BasePart`](BasePart.md) is already selected, the next [`Class.BasePart`](BasePart.md)
  clicked will be connected to the selected one with a new
  [`Class.WeldConstraint`](WeldConstraint.md).
- If multiple [`BaseParts`](BasePart.md) are selected, those which are
  touching or overlapping will be automatically welded together by new
  [`WeldConstraints`](WeldConstraint.md).

###### Repositioning Behavior

Moving a welded [`Class.BasePart`](BasePart.md) behaves differently depending on whether the
part was moved through its [`Position`](BasePart.md) or through its
[`Datatype.CFrame`](../datatypes/CFrame.md).

- If a welded part's [`Position`](BasePart.md) is updated, that part
  will move but none of the connected parts will move with it. The weld will
  recalculate the offset from the other parts based on the moved part's new
  position.

- If a welded part's [`Datatype.CFrame`](../datatypes/CFrame.md) is updated, that part will move **and**
  all of the connected parts will also move, ensuring they maintain the same
  offset as when the weld was created.

## Properties

### WeldConstraint.Active

Indicates if the WeldConstraint is currently active in the world.

True if the WeldConstraint is currently active in the world.

If the WeldConstraint or one of its parts is not in [`Class.Workspace`](Workspace.md) the
weld will be inactive.

Rigid joints like [`Class.Weld`](Weld.md), [`Class.Snap`](Snap.md), [`Class.WeldConstraint`](WeldConstraint.md),
[`Class.Motor`](Motor.md), or [`Class.Motor6D`](Motor6D.md) may also be disabled due to conflicts
with other rigid joints, such as joints between the same two parts or
indirect cycles in the weld graph. Joints disabled this way may be
re-enabled later when another joint or part is added or removed.

Duplicate WeldConstraints do not conflict because WeldConstraints derive
their internal CFrames from the relative positions of their parts when
they are enabled and all update when [`Class.BasePart.Position`](BasePart.md) or
[`Class.BasePart.Orientation`](BasePart.md) is set on a part. The spanning tree may still
disable them if they are redundant or form a cycle.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### WeldConstraint.Enabled

Toggles the constraint on and off.

The **Enabled** property of a [`Class.WeldConstraint`](WeldConstraint.md) sets whether the
constraint is active or not. When this property is set to true, if the
constraint's [`Class.WeldConstraint.Part0`](WeldConstraint.md) and [`Class.WeldConstraint.Part1`](WeldConstraint.md)
properties are set, then the constraint will ensure that its two connected
parts will be locked together.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics
- **simulationAccess:** true

### WeldConstraint.Part0

The first part connected by the constraint.

The `Part0` and [`Class.WeldConstraint.Part1`](WeldConstraint.md) properties of a
[`Class.WeldConstraint`](WeldConstraint.md) set which two [`Class.BasePart`](BasePart.md) the weld connects.
As soon as both properties are set and the weld is
[`Class.WeldConstraint.Enabled`](WeldConstraint.md), the weld will lock the two parts together.

If `Part0` or `Part1` are ever set to new parts, then the `WeldConstraint`
will instantly link the new part. The old part will no longer be
constrained.

- **Type:** `BasePart`
- **Tags:** NotReplicated
- **Code samples:** WeldConstraint-Part0
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Parts
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics
- **simulationAccess:** true

### WeldConstraint.Part1

The second part connected by the constraint.

The [`Class.WeldConstraint.Part0`](WeldConstraint.md) and `Part1` properties of a
[`Class.WeldConstraint`](WeldConstraint.md) set which two [`Class.BasePart`](BasePart.md) the weld connects.
As soon as both properties are set and the weld is
[`Class.WeldConstraint.Enabled`](WeldConstraint.md), the weld will lock the two parts together.

If `Part0` or `Part1` are ever set to new parts, then the `WeldConstraint`
will instantly link the new part. The old part will no longer be
constrained.

- **Type:** `BasePart`
- **Tags:** NotReplicated
- **Code samples:** WeldConstraint-Part1
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Parts
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics
- **simulationAccess:** true
