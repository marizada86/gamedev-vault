---
title: "Explosion"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Explosion.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Explosion.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Explosion
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7dbfbf638c1d190e0fbc8de99092b9ab43a01ee379166d357df8c7110fa67b05
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Explosion

Applies force to [`BaseParts`](BasePart.md) within the explosion's
[`Class.Explosion.BlastRadius`](Explosion.md). Breaks [`JointInstances`](JointInstance.md) and
[`WeldConstraints`](WeldConstraint.md) between parts and kills
[`Class.Humanoid`](Humanoid.md) characters not protected by a [`Class.ForceField`](ForceField.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** Explosion-Instantiation

## Description

An Explosion applies force to [`BaseParts`](BasePart.md) within the
explosion's [`BlastRadius`](Explosion.md). This force breaks
[`JointInstances`](JointInstance.md) and
[`WeldConstraints`](WeldConstraint.md) between parts and kills
[`Class.Humanoid`](Humanoid.md) characters not protected by a [`Class.ForceField`](ForceField.md).
[`Constraints`](Constraint.md) will not be broken by an explosion.

If an [`Class.Explosion`](Explosion.md) is parented anywhere in the data model while the
experience is running, it immediately sets off and, within a few seconds, it
becomes unparented. It is not destroyed with [`Class.Instance:Destroy()`](Instance.md) in
this case, so connections do not get disconnected and the parent is not
locked. As with all instances, keeping a strong reference an [`Class.Explosion`](Explosion.md)
will prevent it from being garbage collected.

Note that an [`Class.Explosion`](Explosion.md) must be a descendant of [`Class.Workspace`](Workspace.md) for
the explosion visuals to play and the physical/damaging effects to have an
impact.

###### Explosion Effects

[`Humanoids`](Humanoid.md) are killed by explosions, as the explosion breaks
the character [`Class.Model`](Model.md) neck joint. Parenting a [`Class.ForceField`](ForceField.md) to a
model will protect all of its children from the explosion kill effect.

If you do not want joints between [`BaseParts`](BasePart.md) to be broken, or
you want to implement your own formula for damaging
[`Humanoids`](Humanoid.md), it's recommended that you set
[`DestroyJointRadiusPercent`](Explosion.md) to 0 and
use the [`Hit`](Explosion.md) event to handle the result of the explosion.

Explosions can also be configured to damage [`Class.Terrain`](Terrain.md), creating craters,
as configured through the [`ExplosionType`](Explosion.md)
property.

Note that the effect of an explosion is **not** disrupted by obstacles,
meaning that parts/terrain shielded behind other parts/terrain will still be
affected.

## Properties

### Explosion.BlastPressure

Used to determine the amount of force applied to
[`BaseParts`](BasePart.md) caught in the [`Class.Explosion.BlastRadius`](Explosion.md).

Used to determine the amount of force applied to
[`BaseParts`](BasePart.md) caught in the [`Class.Explosion.BlastRadius`](Explosion.md).

Currently this level of force applied does not vary based on distance from
[`Class.Explosion.Position`](Explosion.md). Unanchored `BaseParts` will accelerate equally
away from the origin regardless of distance provided they are within the
blast radius.

The blast pressure determines the acceleration of parts due to an
explosion. It does not determine the degree to which joints are broken.
When [`Class.Explosion.DestroyJointRadiusPercent`](Explosion.md) is equal to 1 all joints
between parts in the [`Class.Explosion.BlastRadius`](Explosion.md) will be destroyed
provided BlastPressure is greater than 0.

The BlastPressure also does not determine the amount of damage given to
[`Class.Terrain`](Terrain.md). Provided BlastPressure is greater than 0 and
[`Class.Explosion.ExplosionType`](Explosion.md) isn't set to Enum.ExplosionType.NoCraters
the size of the crater created is determined exclusively by the
[`Class.Explosion.BlastRadius`](Explosion.md).

Setting BlastPressure to 0 eliminates the effect of the explosion and is
useful when developers want to program their own custom behavior for
explosions using the [`Class.Explosion.Hit`](Explosion.md) event.

- **Type:** `float`
- **Code samples:** Custom-Explosion
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior

### Explosion.BlastRadius

This property determines the radius of the [`Class.Explosion`](Explosion.md), in studs.
This radius determines the area of effect of the explosion, not the size
of the explosion's visuals.

This property determines the radius of the [`Class.Explosion`](Explosion.md), in studs.
This property accepts any value between 0 and 100.

This radius determines the area of effect of the Explosion, not the size
of the Explosion's visuals. The size of the Explosion's visual effect is
the same regardless of BlastRadius (even if BlastRadius is 0).

[`BaseParts`](BasePart.md) within the BlastRadius will be affected by the
explosion. Meaning, if [`Class.Explosion.BlastPressure`](Explosion.md) is greater than 0,
force will be applied to parts. The degree to which joints are broken
within the BlastRadius depends on
[`Class.Explosion.DestroyJointRadiusPercent`](Explosion.md). [`Class.Explosion.Hit`](Explosion.md) will
fire for any every [`Class.BasePart`](BasePart.md) within the radius.

[`BaseParts`](BasePart.md) are considered within
[`Class.Explosion.BlastRadius`](Explosion.md) even if they are only partially in range.

- **Type:** `float`
- **Code samples:** Explosion-Instantiation
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior

### Explosion.DestroyJointRadiusPercent

Used to set the proportion of the [`Class.Explosion.BlastRadius`](Explosion.md), between 0
and 1, within which all joints will be destroyed. Anything outside of this
range will only have the [`Class.Explosion`](Explosion.md) force applied to it.

Used to set the proportion of the [`Class.Explosion.BlastRadius`](Explosion.md), between 0
and 1, within which all joints will be destroyed. Anything outside of this
range will only have the [`Class.Explosion`](Explosion.md) force applied to it.

For example, if [`Class.Explosion.BlastRadius`](Explosion.md) is set to 100 and
DestroyJointRadiusPercent is set to 0.5, any joints within a radius of 50
studs would be broken. Any joints between the ranges of 50 and 100 studs
wouldn't be destroyed, but the [`Class.Explosion`](Explosion.md) force would still be
applied to the [`BaseParts`](BasePart.md).

This property allows developers to make [`Explosions`](Explosion.md)
'non-lethal' to [`Humanoids`](Humanoid.md) by setting
DestroyJointRadiusPercent to 0. This means the neck joint will not be
broken when characters come into contact with the [`Class.Explosion`](Explosion.md).

- **Type:** `float`
- **Code samples:** Explosion-DestroyJointRadiusPercent, Custom-Explosion
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior

### Explosion.ExplosionType

This property determines how the [`Class.Explosion`](Explosion.md) will interact with
[`Class.Terrain`](Terrain.md). Used to set if explosions will cause damage to the
terrain or not.

This property determines how the [`Class.Explosion`](Explosion.md) will interact with
[`Class.Terrain`](Terrain.md). It is an Enum.ExplosionType value and can be set to one
of three options.

- **NoCraters** - Explosions will not damage Terrain
- **Craters** - Explosions will create craters in Terrain
- **CratersAndDebris** - Redundant, behaves the same as Craters

If ExplosionType is set to create craters in [`Class.Terrain`](Terrain.md), the radius
of the crater will be roughly equal to the [`Class.Explosion.BlastRadius`](Explosion.md).
Craters are created in all [`Class.Terrain`](Terrain.md) materials other than water. The
size of the crater is not influenced by the material, although some
materials create rougher edges than others.

- **Type:** `ExplosionType`
- **Code samples:** Explosion-ExplosionType
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior

### Explosion.LocalTransparencyModifier

A multiplier for the transparency of the [`Class.Explosion`](Explosion.md) visual effect
that is only visible to the local client.

A client-local multiplier for the transparency of the [`Class.Explosion`](Explosion.md)
visual effect. It does not replicate from client to server and is useful
when the explosion visual should appear differently for a specific client.

A value of `0`, the default, has no effect on the explosion's appearance,
while a value of `1` makes the visual effect completely invisible to the
local client. Values are clamped between `0` and `1`.

This property does not alter the explosion's physical or damaging effects.
To hide the visual effect for all clients while retaining force and
damage, set [`Visible`](Explosion.md) to `false` instead.

- **Type:** `float`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarBehavior

### Explosion.Position

This property is the position of the center of the [`Class.Explosion`](Explosion.md). It
is defined in world-space and not influenced by the [`Class.Explosion`](Explosion.md)
parent.

This property is the position of the center of the [`Class.Explosion`](Explosion.md). It
is defined in world-space and not influenced by the [`Class.Explosion`](Explosion.md)
parent.

[`BaseParts`](BasePart.md) will be influenced by the [`Class.Explosion`](Explosion.md) if
they are within [`Class.Explosion.BlastRadius`](Explosion.md) studs of the explosion's
position.

The effect of an explosion is instantaneous. This means that although the
position of an explosion can be changed after it has been set it cannot
affect two different areas. Once an explosion has been 'detonated',
shortly after parenting it to a descendant of the [`Class.Workspace`](Workspace.md), it
will not do so again. In some cases the visual effect of the explosion
will move but it will have no effect.

For this reason a new Explosion should be created if the developer wants
an explosion to appear at a different position.

- **Type:** `Vector3`
- **Code samples:** Explosion-Instantiation
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior

### Explosion.TimeScale

Value between 0 and 1 that controls the speed of the particle effect.

A value between 0 and 1 that controls the speed of the particle effect. At
1 it runs at normal speed, at 0.5 it runs at half speed, and at 0 it
freezes time.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior

### Explosion.Visible

This property determines whether or not the visual effect of an
[`Class.Explosion`](Explosion.md) is shown or not.

This property determines whether or not the visual effect of an
[`Class.Explosion`](Explosion.md) is shown or not.

When Visible is set to false, the explosion will still affect
[`BaseParts`](BasePart.md) in its [`Class.Explosion.BlastRadius`](Explosion.md), the only
difference is it will not be seen.

One use for this property would be for a developer to make their own
custom explosion effects using a [`Class.ParticleEmitter`](ParticleEmitter.md), while retaining
the default [`Class.Explosion`](Explosion.md) functionality.

- **Type:** `boolean`
- **Code samples:** Explosion-Visible
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior

## Events

### Explosion.Hit

Fires when the [`Class.Explosion`](Explosion.md) hits a [`Class.BasePart`](BasePart.md) within its
[`Class.Explosion.BlastRadius`](Explosion.md). Returns the part hit along with the
distance of the part from [`Class.Explosion.Position`](Explosion.md).

Fires when the [`Class.Explosion`](Explosion.md) hits a [`Class.BasePart`](BasePart.md) within its
[`Class.Explosion.BlastRadius`](Explosion.md). Returns the part hit along with the
distance of the part from [`Class.Explosion.Position`](Explosion.md).

Note that the effect of an [`Class.Explosion`](Explosion.md) is not disrupted by
obstacles, this means parts shielded behind other parts will still be hit,
even if the [`Class.BasePart`](BasePart.md) they are shielded behind is anchored.

This event will also fire when [`Class.Explosion.BlastPressure`](Explosion.md) is equal to
zero. This means developers can program their own custom behavior for
explosions by eliminating the explosion's influence on
[`BaseParts`](BasePart.md) and [`Class.Terrain`](Terrain.md).

Note that this event will fire for every [`Class.BasePart`](BasePart.md) hit. This means
it can fire multiple times for the same player character (as the character
[`Class.Model`](Model.md) is made up of multiple parts). For this reason when dealing
custom damage using the [`Class.Explosion.Hit`](Explosion.md) event it's recommended to
implement a check to see if the character has already been hit by the
[`Class.Explosion`](Explosion.md).

- **Code samples:** Custom-Explosion
- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `part` (`BasePart`) — The [`Class.BasePart`](BasePart.md) hit by the [`Class.Explosion`](Explosion.md).
- `distance` (`float`) — The distance of the hit from [`Class.Explosion.Position`](Explosion.md).
