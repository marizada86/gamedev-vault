---
title: "ControllerBase"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ControllerBase.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ControllerBase.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ControllerBase
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4f4375099624b9bb552249b8d81c981b1249b9c284763b7a73638f6802dc4efa
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ControllerBase

Abstract base class for the controllers that a [`Class.ControllerManager`](ControllerManager.md) uses
to move its character.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** AirController, ClimbController, GroundController, SwimController

## Description

[`Class.ControllerBase`](ControllerBase.md) is the abstract base class for the controllers that a
[`Class.ControllerManager`](ControllerManager.md) uses to move its assigned character:
[`Class.GroundController`](GroundController.md), [`Class.AirController`](AirController.md), [`Class.SwimController`](SwimController.md), and
[`Class.ClimbController`](ClimbController.md). Each controller is parented to a
[`Class.ControllerManager`](ControllerManager.md) and supplies the movement and balance behavior for
one locomotion state, and the manager activates one controller at a time. This
class isn't created directly; instead create one of its derived controllers.
It defines the balance and movement properties shared by all of them.

## Properties

### ControllerBase.Active

Whether this controller is currently the active controller of its
[`Class.ControllerManager`](ControllerManager.md).

Indicates whether this controller is the one currently driving its parent
[`Class.ControllerManager`](ControllerManager.md). The manager activates the controller referenced
by its [`Class.ControllerManager.ActiveController`](ControllerManager.md) property and sets that
controller's `Active` to `true`; when the controller is no longer the
active one, it is deactivated and `Active` returns to `false`. This
property is read-only and defaults to `false`.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **simulationAccess:** true

### ControllerBase.BalanceRigidityEnabled

Whether the controller holds its balance orientation rigidly instead of
with a spring response.

Controls how the controller keeps its character oriented while active.
When `false` (the default), the balance constraint is compliant and
corrects orientation with a spring-damper response tuned by the
controller's balance properties, such as its balance torque and balance
speed. When `true`, the constraint instead holds the target orientation
rigidly, and those balance-tuning properties no longer apply. Defaults to
`false`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Balance
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### ControllerBase.MoveSpeedFactor

The value multiplied by the [`Class.ControllerManager.BaseMoveSpeed`](ControllerManager.md).

The value multiplied by the [`Class.ControllerManager.BaseMoveSpeed`](ControllerManager.md) to
determine the final desired linear velocity while this controller is
active.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Movement
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true
