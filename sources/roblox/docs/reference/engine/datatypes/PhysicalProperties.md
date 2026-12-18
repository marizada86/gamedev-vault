---
title: "PhysicalProperties"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/PhysicalProperties.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/PhysicalProperties.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/PhysicalProperties
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dc07e98bc18e6d7e1e279ca32242304d30f62b4bcf4b2d09e484fa5836e51a18
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PhysicalProperties

Describes properties that affect the physical behavior of a [`Class.BasePart`](../classes/BasePart.md).

- **Kind:** datatype

## Description

The [`Datatype.PhysicalProperties`](PhysicalProperties.md) data type describes several physical
properties of a [`Class.BasePart`](../classes/BasePart.md):
[`Density`](PhysicalProperties.md),
[`Elasticity`](PhysicalProperties.md), and
[`Friction`](PhysicalProperties.md). It is used in the
similarly-named [`Class.BasePart.CustomPhysicalProperties`](../classes/BasePart.md) property.

###### Weighting Behavior

[`Datatype.PhysicalProperties`](PhysicalProperties.md) also provides weightings properties,
[`ElasticityWeight`](PhysicalProperties.md) and
[`FrictionWeight`](PhysicalProperties.md). When two parts
interact, the friction and elasticity between them are determined in the same
way by the following pairwise weighted average function:

```lua
local function getActualFriction(partA, partB)
	return (partA.Friction * partA.FrictionWeight + partB.Friction * partB.FrictionWeight) / (partA.FrictionWeight + partB.FrictionWeight)
end
```

Although the formula above refers to the
[`Friction`](PhysicalProperties.md) and
[`FrictionWeight`](PhysicalProperties.md) of two parts,
**A** and **B**, the formula is used in the same manner when determining
[`Elasticity`](PhysicalProperties.md). Generally, when the
weight of **A** is much greater than that of **B**, the actual value will be
closer to **A**. If the weights are similar, the actual value will be close to
the midpoint between their individual values.

## Constructors

### PhysicalProperties.new

Returns a [`Datatype.PhysicalProperties`](PhysicalProperties.md) with the default properties for
the given material.

Returns a [`Datatype.PhysicalProperties`](PhysicalProperties.md) container, with the density,
friction, and elasticity specified for this material.

**Parameters**

- `material` (`Material`) — The [`Enum.Material`](../enums/Material.md) for which to retrieve default physical properties.

### PhysicalProperties.new

Returns a [`Datatype.PhysicalProperties`](PhysicalProperties.md) with the specified density,
friction, and elasticity.

Returns a [`Datatype.PhysicalProperties`](PhysicalProperties.md) container, with the specified
density, friction, and elasticity.

**Parameters**

- `density` (`number`) — The mass per unit volume of the part, clamped to the range [0.0001, 100].
- `friction` (`number`) — The coefficient of friction opposing sliding motion, clamped to [0, 2].
- `elasticity` (`number`) — The coefficient of restitution (bounciness) applied on collision, clamped to [0, 1].

### PhysicalProperties.new

Creates a [`Datatype.PhysicalProperties`](PhysicalProperties.md) container with the specified
density, friction, elasticity, weight of friction, and weight of
elasticity.

Creates a [`Datatype.PhysicalProperties`](PhysicalProperties.md) container with the specified
density, friction, elasticity, weight of friction, and weight of
elasticity.

**Parameters**

- `density` (`number`) — The mass per unit volume of the part, clamped to the range [0.0001, 100].
- `friction` (`number`) — The coefficient of friction opposing sliding motion, clamped to [0, 2].
- `elasticity` (`number`) — The coefficient of restitution (bounciness) applied on collision, clamped to [0, 1].
- `frictionWeight` (`number`) — The weight of this part's friction in the pairwise weighted average, clamped to [0, 100].
- `elasticityWeight` (`number`) — The weight of this part's elasticity in the pairwise weighted average, clamped to [0, 100].

### PhysicalProperties.new

Creates a [`Datatype.PhysicalProperties`](PhysicalProperties.md) container with the specified
density, friction, elasticity, weight of friction, weight of elasticity,
and acoustic absorption.

Creates a [`Datatype.PhysicalProperties`](PhysicalProperties.md) container with the specified
density, friction, elasticity, weight of friction, weight of elasticity,
and acoustic absorption.

**Parameters**

- `density` (`number`) — The mass per unit volume of the part, clamped to the range [0.0001, 100].
- `friction` (`number`) — The coefficient of friction opposing sliding motion, clamped to [0, 2].
- `elasticity` (`number`) — The coefficient of restitution (bounciness) applied on collision, clamped to [0, 1].
- `frictionWeight` (`number`) — The weight of this part's friction in the pairwise weighted average, clamped to [0, 100].
- `elasticityWeight` (`number`) — The weight of this part's elasticity in the pairwise weighted average, clamped to [0, 100].
- `acousticAbsorption` (`number`) — How much sound energy the surface absorbs during acoustic simulation, clamped to [0, 1].

## Properties

### PhysicalProperties.AcousticAbsorption

A value between `0` and `1` denoting how absorbent the material is to
[`AudioEmitters`](../classes/AudioEmitter.md).

A value between `0` and `1` denoting how absorbent the material is to
[`AudioEmitters`](../classes/AudioEmitter.md). When using acoustic simulation,
surfaces with higher absorption will result in less reverb than surfaces
with lower absorption.

Note that this does not affect the degree to which audio transmits
**through** surfaces; for that, see
[`Density`](PhysicalProperties.md).

- **Type:** `number`

### PhysicalProperties.Density

The mass per unit volume of the part.

Density is defined as the amount of mass per unit volume. The more dense a
part is, the more force it takes to accelerate it. Acceptable range is
`0.0001` to `100.0` and values outside this range will be clamped.

When using acoustic simulation, parts with higher density will muffle
occluded [`AudioEmitters`](../classes/AudioEmitter.md) more.

- **Type:** `number`

### PhysicalProperties.Friction

The deceleration of the part when rubbing against another part.

Friction is defined as the force that opposes the relative lateral motion
of two solid surfaces in contact. The greater the friction on a part, the
quicker it will decelerate when it rubs against another part with
friction. Acceptable range is `0.0` to `2.0` and values outside this range
will be clamped.

- **Type:** `number`

### PhysicalProperties.Elasticity

The amount of energy retained when colliding with another part.

Elasticity refers to a part's tendency to retain energy when colliding
with another part. An [`Elasticity`](PhysicalProperties.md)
of 1 indicates that the part bounces with the same energy it had before a
collision. Acceptable range is `0.0` to `1.0` and values outside this
range will be clamped.

- **Type:** `number`

### PhysicalProperties.FrictionWeight

The importance of the part's
[`Friction`](PhysicalProperties.md) property when calculating
the friction with the colliding part.

The friction weight of two parts rubbing together creates a ratio used to
calculate the actual friction between the two parts. The higher a part's
[`FrictionWeight`](PhysicalProperties.md), the more its
[`Friction`](PhysicalProperties.md) is used. Acceptable range
is `0.0` to `100.0` and values outside this range will be clamped.

- **Type:** `number`

### PhysicalProperties.ElasticityWeight

The importance of the part's
[`Elasticity`](PhysicalProperties.md) property when
calculating the elasticity with the colliding part.

The elasticity weight of two parts colliding creates a ratio used to
calculate the actual elasticity between the two parts. The higher a part's
[`ElasticityWeight`](PhysicalProperties.md), the more
its [`Elasticity`](PhysicalProperties.md) is used.
Acceptable range is `0.0` to `100.0` and values outside this range will be
clamped.

- **Type:** `number`
