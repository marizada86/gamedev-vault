---
title: "ForceField"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ForceField.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ForceField.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ForceField
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5ddb115808524ea906193bf83f25523ac8028af339002d5b81e93469b2923261
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ForceField

Protects a [`Class.Humanoid`](Humanoid.md) from taking damage dealt through the
[`Class.Humanoid:TakeDamage()`](Humanoid.md) method and protects [`BaseParts`](BasePart.md)
from having their joints broken due to an [`Class.Explosion`](Explosion.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** ForceField-Instantiation

## Description

A **ForceField** protects a [`Class.Humanoid`](Humanoid.md) from taking damage dealt through
the [`Class.Humanoid:TakeDamage()`](Humanoid.md) method and protects
[`BaseParts`](BasePart.md) from having their joints broken due to an
[`Class.Explosion`](Explosion.md). A new **ForceField** is created when a character spawns on
a [`Class.SpawnLocation`](SpawnLocation.md) and the [`Class.SpawnLocation.Duration`](SpawnLocation.md) property is
greater than zero.

###### Damage and Joints

A **ForceField** influences the instance it's parented to. When parented to a
[`Class.Model`](Model.md), it protects all of the [`BaseParts`](BasePart.md) descending
from that model. If parented to a [`Class.BasePart`](BasePart.md), the part's joints will
only be protected if both the part and the part it's connected to also contain
a **ForceField**.

**ForceField** only protects [`Humanoids`](Humanoid.md) from damage dealt by
the [`Class.Humanoid:TakeDamage()`](Humanoid.md) method. Humanoids can still be damaged by
setting [`Class.Humanoid.Health`](Humanoid.md) directly. For this reason, it's advised that
you use [`Class.Humanoid:TakeDamage()`](Humanoid.md) to assign damage while accounting for
force field protection.

###### Visualization

When [`Class.ForceField.Visible`](ForceField.md) is set to true, a particle effect is created.
A number of rules determine where this effect will be emitted from:

- When parented to a [`Class.Model`](Model.md), if the model includes a [`Class.Humanoid`](Humanoid.md)
  named **Humanoid** with [`Class.Humanoid.RigType`](Humanoid.md) set to R15, the effect will
  be emitted from the part named **UpperTorso**. Otherwise, the effect will be
  emitted from the part named **Torso**.
- When parented to a [`Class.BasePart`](BasePart.md) the effect will be emitted from the
  part's [`Class.BasePart.Position`](BasePart.md).

## Properties

### ForceField.Visible

Determines whether or not the [`Class.ForceField`](ForceField.md) particle effect is
visible.

Determines whether or not the [`Class.ForceField`](ForceField.md) particle effect is
visible. Setting this to `false` lets you replace the default particle
effect with a custom effect as demonstrated in the following code sample.

- **Type:** `boolean`
- **Code samples:** Custom-ForceField
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
