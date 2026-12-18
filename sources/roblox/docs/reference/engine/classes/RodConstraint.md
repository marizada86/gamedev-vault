---
title: "RodConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RodConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RodConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RodConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7adfa83863da663efc1cd4215932ff55aaf5243ca76ffa8ae51c56c3238bab25
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RodConstraint

Keeps two attachments separated by its defined
[`Length`](RodConstraint.md).

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

A **RodConstraint** keeps two attachments separated by its defined
[`Length`](RodConstraint.md). By default, both attachments can rotate
freely, although you can enable limits to restrict rotational tilt.

Note that if this constraint attaches one part (**A**) to another part (**B**)
that is anchored or connected to an anchored part (**Z**), part **A** will not
be locally simulated when interacting with a player.

###### Limits

You can limit rotation of the attachments within a cone, independently of each
other, by enabling the [`LimitsEnabled`](RodConstraint.md)
property and setting [`LimitAngle0`](RodConstraint.md) and
[`LimitAngle1`](RodConstraint.md) respectively.

## Properties

### RodConstraint.CurrentDistance

The current distance between the constraint's
[`Attachments`](Attachment.md).

The current distance between the constraint's
[`Attachments`](Attachment.md).

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RodConstraint.Length

The distance apart at which the constraint attempts to keep its
[`Attachments`](Attachment.md).

The distance apart at which the constraint attempts to keep its
[`Attachments`](Attachment.md). Measured in studs.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Rod
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RodConstraint.LimitAngle0

The maximum angle between the rod and
[`Attachment0`](Constraint.md) when
[`LimitsEnabled`](RodConstraint.md) is true.

This property determines the maximum angle between the rod and
[`Attachment0`](Constraint.md) when
[`LimitsEnabled`](RodConstraint.md) is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RodConstraint.LimitAngle1

The maximum angle between the rod and
[`Attachment1`](Constraint.md) when
[`LimitsEnabled`](RodConstraint.md) is true.

This property determines the maximum angle between the rod and
[`Attachment1`](Constraint.md) when
[`LimitsEnabled`](RodConstraint.md) is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RodConstraint.LimitsEnabled

Determines whether [`LimitAngle0`](RodConstraint.md) and
[`LimitAngle1`](RodConstraint.md) control the angles between
the rod and the respective attachments.

This property determines whether the
[`LimitAngle0`](RodConstraint.md) and
[`LimitAngle1`](RodConstraint.md) properties control the
angles between the rod and the respective attachments.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Rod
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RodConstraint.Thickness

The visualized thickness of the [`Class.RodConstraint`](RodConstraint.md).

The visualized thickness of the [`Class.RodConstraint`](RodConstraint.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
