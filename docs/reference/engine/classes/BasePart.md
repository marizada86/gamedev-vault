---
title: "BasePart"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BasePart.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BasePart.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BasePart
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: db65bde126508eb6291759400824f72836c2070b7609cc44145556d5d1bcc15d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BasePart

The abstract base class for in-world objects that physically interact.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** PVInstance
- **Tags:** NotCreatable, NotBrowsable
- **Code samples:** SmoothDamp-CFrame
- **Descendants:** Terrain, CornerWedgePart, FormFactorPart, TriangleMeshPart, TrussPart, VehicleSeat

## Description

[`Class.BasePart`](BasePart.md) is an abstract base class for in-world objects that render
and are physically simulated while in the [`Class.Workspace`](Workspace.md). There are several
implementations of [`Class.BasePart`](BasePart.md), the most common being [`Class.Part`](Part.md) and
[`Class.MeshPart`](MeshPart.md). Others include [`Class.WedgePart`](WedgePart.md), [`Class.SpawnLocation`](SpawnLocation.md), and
the singleton [`Class.Terrain`](Terrain.md) object. Generally, when documentation refers to
a "part," most [`Class.BasePart`](BasePart.md) implementations will work and not just
[`Class.Part`](Part.md).

For information on how [`BaseParts`](BasePart.md) are grouped into simulated
rigid bodies, see [Assemblies](../../../physics/assemblies.md).

There are many different objects that interact with [`Class.BasePart`](BasePart.md) (other
than [`Class.Terrain`](Terrain.md)), including:

- Several [`BaseParts`](BasePart.md) may be grouped within a [`Class.Model`](Model.md) and
  moved at the same time using [`Class.PVInstance:PivotTo()`](PVInstance.md). See
  [Models](../../../parts/models.md).
- A [`Class.Decal`](Decal.md) applies a stretched image texture to the faces of a
  [`Class.BasePart`](BasePart.md), while a [`Class.Texture`](Texture.md) applies a tiled image texture to
  the faces. See [Textures and Decals](../../../parts/textures-decals.md).
- A [`Class.SurfaceGui`](SurfaceGui.md) renders [`GuiObjects`](GuiObject.md) on the face of a
  part. See
  [In-Experience UI Containers](../../../ui/in-experience-containers.md).
- [`Attachments`](Attachment.md) can be added to a [`Class.BasePart`](BasePart.md) to specify
  [`CFrames`](../datatypes/CFrame.md) relative to the part. These are often used by
  physical [`Class.Constraint`](Constraint.md) objects as outlined in
  [Mechanical Constraints](../../../physics/mechanical-constraints.md) and
  [Mover Constraints](../../../physics/mover-constraints.md).
- [`Class.ParticleEmitter`](ParticleEmitter.md) objects emit particles uniformly in the volume of
  the [`Class.BasePart`](BasePart.md) to which they are parented. See
  [Particle Emitters](../../../effects/particle-emitters.md).
- Light objects like [`Class.PointLight`](PointLight.md) emit light from the center of a
  [`Class.BasePart`](BasePart.md) as illustrated in
  [Light Sources](../../../effects/light-sources.md).
- If parented to a [`Class.Tool`](Tool.md) and given the name **Handle**, a
  [`Class.BasePart`](BasePart.md) can be held by characters. See
  [In-Experience Tools](../../../players/tools.md).

## Properties

### BasePart.Anchored

Determines whether a part is immovable by physics.

The `Anchored` property determines whether the part will be immovable by
physics. When enabled, a part will never change position due to gravity,
other part collisions, overlapping other parts, or any other
physics-related causes. As a result, two anchored parts will never fire
the [`Touched`](BasePart.md) event on each other.

An anchored part may still be moved by changing its
[`CFrame`](BasePart.md) or [`Position`](BasePart.md), and
it still may have a nonzero
[`AssemblyLinearVelocity`](BasePart.md) and
[`AssemblyAngularVelocity`](BasePart.md).

Finally, if an unanchored part is joined with an anchored part through an
object like a [`Class.Weld`](Weld.md), it too will act anchored. If such a joint
breaks, the part may be affected by physics again. See
[Assemblies](../../../physics/assemblies.md) for more details.

Network ownership cannot be set on anchored parts. If a part's anchored
status changes on the server, the network ownership of that part will be
affected.

- **Type:** `boolean`
- **Code samples:** Part-Anchored-Toggle
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.AssemblyAngularVelocity

The angular velocity of the part's assembly.

The angular velocity vector of this part's assembly. It's the rate of
change of orientation in radians per second.

Angular velocity is the same at every point of the assembly.

Setting the velocity directly may lead to unrealistic motion. Using
[`Class.Torque`](Torque.md) or [`Class.AngularVelocity`](AngularVelocity.md) constraint is preferred, or use
[`ApplyAngularImpulse()`](BasePart.md) if you want
instantaneous change in velocity.

If the part is [owned](../../../physics/network-ownership.md) by the
server, this property must be changed from a server [`Class.Script`](Script.md) (not
from a [`Class.LocalScript`](LocalScript.md) or a [`Class.Script`](Script.md) with
[`RunContext`](BaseScript.md) set to [`Enum.RunContext.Client`](../enums/RunContext.md)).
If the part is owned by a client through **automatic** ownership, this
property can be changed from either a client script **or** a server
script; changing it from a client script for a server-owned part will have
no effect.

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Assembly
- **serialization:** `{"can_load":true,"can_save":false}`
- **simulationAccess:** true

### BasePart.AssemblyCenterOfMass

The center of mass of the part's assembly in world space.

A position calculated via the [`Mass`](BasePart.md) and
[`Position`](BasePart.md) of all the parts in the assembly.

If the assembly has an anchored part, that part's center of mass will be
the assembly's center of mass, and the assembly will have infinite mass.

Knowing the center of mass can help the assembly maintain stability. A
force applied to the center of mass will not cause angular acceleration,
only linear. An assembly with a low center of mass will have a better time
staying upright under the effect of gravity.

- **Type:** `Vector3`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Assembly
- **serialization:** `{"can_load":false,"can_save":false}`
- **simulationAccess:** true

### BasePart.AssemblyLinearVelocity

The linear velocity of the part's assembly.

The linear velocity vector of this part's assembly. It's the rate of
change in position of
[`AssemblyCenterOfMass`](BasePart.md) in studs per
second.

If you want to know the velocity at a point other than the assembly's
center of mass, use
[`GetVelocityAtPosition()`](BasePart.md).

Setting the velocity directly may lead to unrealistic motion. Using a
[`Class.VectorForce`](VectorForce.md) constraint is preferred, or use
[`ApplyImpulse()`](BasePart.md) if you want instantaneous
change in velocity.

If the part is [owned](../../../physics/network-ownership.md) by the
server, this property must be changed from a server [`Class.Script`](Script.md) (not
from a [`Class.LocalScript`](LocalScript.md) or a [`Class.Script`](Script.md) with
[`RunContext`](BaseScript.md) set to [`Enum.RunContext.Client`](../enums/RunContext.md)).
If the part is owned by a client through **automatic** ownership, this
property can be changed from either a client script **or** a server
script; changing it from a client script for a server-owned part will have
no effect.

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Assembly
- **serialization:** `{"can_load":true,"can_save":false}`
- **simulationAccess:** true

### BasePart.AssemblyMass

The total mass of the part's assembly.

The sum of the mass of all the [`BaseParts`](BasePart.md) in this part's
assembly. Parts that are [`Massless`](BasePart.md) and are not
the assembly's root part will not contribute to the `AssemblyMass`.

If the assembly has an anchored part, the assembly's mass is considered
infinite. Constraints and other physical interactions between unanchored
assemblies with a large difference in mass may cause instabilities.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Assembly
- **serialization:** `{"can_load":false,"can_save":false}`
- **simulationAccess:** true

### BasePart.AssemblyRootPart

A reference to the root part of the assembly.

This property indicates the [`Class.BasePart`](BasePart.md) automatically chosen to
represent the assembly's root part. If the part is not parented to the
[`Class.Workspace`](Workspace.md), this property will be `nil`.

The root part can be changed by changing the
[`RootPriority`](BasePart.md) of the parts in the assembly.

Parts that all share the same `AssemblyRootPart` are in the same assembly.

For more information on root parts, see
[Assemblies](../../../physics/assemblies.md).

- **Type:** `BasePart`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Assembly
- **serialization:** `{"can_load":false,"can_save":false}`
- **simulationAccess:** true

### BasePart.AudioCanCollide

Determines whether the part will physically interact with audio
simulation, similar to [`CastShadow`](BasePart.md) for
lighting.

`AudioCanCollide` determines whether the part will physically interact
with audio simulation, similar to [`CastShadow`](BasePart.md)
for lighting.

When disabled, audio passes through the part; it is not occluded or
reflected.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Collision
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.BackParamA

Determines the first parameter for the SurfaceType on the Back face of a
part.

The `BackParamA` property is relevant when a part's
[`Class.BasePart.BackSurface`](BasePart.md) is set to Motor or SteppingMotor and
[`Class.BasePart.BackSurfaceInput`](BasePart.md) is set to Sin. It determines the
**amplitude** of the motor's rotational velocity.

- **Type:** `float`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.BackParamB

Determines the second parameter for the SurfaceType on the Back face of a
part.

The `BackParamB` property is relevant when a part's
[`Class.BasePart.BackSurface`](BasePart.md) is set to Motor or SteppingMotor and
[`Class.BasePart.BackSurfaceInput`](BasePart.md) is set to Constant or Sin. For Constant,
it determines the constant rotational velocity of the motor. For Sin, it
determines the **frequency** of the motor's rotational velocity.

- **Type:** `float`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.BackSurface

Determines the type of surface for the back face of a part.

The `BackSurface` property determines the type of surface used for the
positive **Z** direction of a part. When two parts' faces are placed next
to each other, they may create a joint between them.

- **Type:** `SurfaceType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.BackSurfaceInput

Determines the kind of input for the Back face of a part.

The `BackSurfaceInput` property determines the kind of input provided to a
part's [`Class.BasePart.BackSurface`](BasePart.md). This is only relevant for Motor or
SteppingMotor SurfaceTypes. This property determines how
[`Class.BasePart.BackParamA`](BasePart.md) and [`Class.BasePart.BackParamB`](BasePart.md) are used. For
brevity, these properties will be referred to as ParamA and ParamB,
respectively.

- By default, this is set to NoInput. This stops the motor altogether.
- For Constant, the motor rotates at a constant velocity equal to
  `ParamB`.
- For Sin, the motor rotates at a velocity equal to
  `ParamA * math.sin(workspace.DistributedGameTime * ParamB)`. See
  [`Class.Workspace.DistributedGameTime`](Workspace.md).

- **Type:** `InputType`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.BottomParamA

Determines the first parameter for the SurfaceType on the Bottom face of a
part.

The `BottomParamA` property is relevant when a part's
[`Class.BasePart.BottomSurface`](BasePart.md) is set to Motor or SteppingMotor and
[`Class.BasePart.BottomSurfaceInput`](BasePart.md) is set to Sin. It determines the
**amplitude** of the motor's rotational velocity.

- **Type:** `float`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.BottomParamB

Determines the second parameter for the SurfaceType on the Bottom face of
a part.

The `BottomParamB` property is relevant when a part's
[`Class.BasePart.BottomSurface`](BasePart.md) is set to Motor or SteppingMotor and
[`Class.BasePart.BottomSurfaceInput`](BasePart.md) is set to Constant or Sin. For
Constant, it determines the constant rotational velocity of the motor. For
Sin, it determines the **frequency** of the motor's rotational velocity.

- **Type:** `float`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.BottomSurface

Determines the type of surface for the bottom face of a part.

The `BottomSurface` property determines the type of surface used for the
negative **Y** direction of a part. When two parts' faces are placed next
to each other, they may create a joint between them.

- **Type:** `SurfaceType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.BottomSurfaceInput

Determines the kind of input for the Bottom face of a part.

The `BottomSurfaceInput` property determines the kind of input provided to
a part's [`Class.BasePart.BottomSurface`](BasePart.md). This is only relevant for Motor
or SteppingMotor SurfaceTypes. This property determines how
[`Class.BasePart.BottomParamA`](BasePart.md) and [`Class.BasePart.BottomParamB`](BasePart.md) are used.
For brevity, these properties will be referred to as ParamA and ParamB,
respectively.

- By default, this is set to NoInput. This stops the motor altogether.
- For Constant, the motor rotates at a constant velocity equal to
  `ParamB`.
- For Sin, the motor rotates at a velocity equal to
  `ParamA * math.sin(workspace.DistributedGameTime * ParamB)`. See
  [`Class.Workspace.DistributedGameTime`](Workspace.md).

- **Type:** `InputType`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.BrickColor

Determines the color of a part.

This property determines the color of a part. If the part has a
[`Material`](BasePart.md), this also determines the color used
when rendering the material texture. For more control over the color, the
[`Color`](BasePart.md) property can be used and this property will
use the closest `BrickColor`.

Other visual properties of a part are determined by
[`Transparency`](BasePart.md) and
[`Reflectance`](BasePart.md).

- **Type:** `BrickColor`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`

### BasePart.brickColor

- **Type:** `BrickColor`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This deprecated property is an old Camel Case variant of the Pascal Case
[`Class.BasePart.BrickColor`](BasePart.md), which should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`

### BasePart.CanCollide

Determines whether a part may collide with other parts.

`CanCollide` determines whether a part will physically interact with other
parts. When disabled, other parts can pass through the part uninterrupted.
Parts used for **decoration** usually have `CanCollide` disabled, as they
need not be considered by the physics engine.

If a part is not [`Anchored`](BasePart.md) and has `CanCollide`
disabled, it may fall out of the world to be eventually destroyed by
[`Class.Workspace.FallenPartsDestroyHeight`](Workspace.md).

When `CanCollide` is disabled, parts may still fire the
[`Touched`](BasePart.md) event (as well the other parts touching
them). You can disable this with [`CanTouch`](BasePart.md).

For more information on collisions, see
[Collisions](../../../workspace/collisions.md).

- **Type:** `boolean`
- **Code samples:** Fade-Door
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Collision
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.CanQuery

Determines whether the part is considered during spatial query operations.

This property determines whether the part is considered during spatial
query operations, such as
[`GetPartBoundsInBox`](WorldRoot.md) or
[`Raycast`](WorldRoot.md). Note that
[`CanCollide`](BasePart.md) must be disabled for `CanQuery` to
take effect, and spatial query functions will never include parts with
`CanQuery` of `false`.

Beyond this property, it is also possible to exclude parts which are
descendants of a given list of parts using an [`Datatype.OverlapParams`](../datatypes/OverlapParams.md) or
[`Datatype.RaycastParams`](../datatypes/RaycastParams.md) object when calling the spatial query functions.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Collision
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.CanTouch

Determines if [`Touched`](BasePart.md) and
[`TouchEnded`](BasePart.md) events fire on the part.

This property determines if [`Touched`](BasePart.md) and
[`TouchEnded`](BasePart.md) events fire on the part. If `true`,
other touching parts must also have `CanTouch` set to `true` for touch
events to fire. If `false`, touch events cannot be set up for the part and
attempting to do so will throw an error. Similarly, if the property is set
to `false` after a touch event is connected, the event will be
disconnected and the [`Class.TouchTransmitter`](TouchTransmitter.md) removed.

Note that this collision logic can be set to respect
[collision groups](../../../workspace/collisions.md#collision-filtering)
through the [`Class.Workspace.TouchesUseCollisionGroups`](Workspace.md) property. If
`true`, parts in non-colliding groups will ignore both collisions **and**
touch events, thereby making this property irrelevant.

###### Performance

There is a small performance gain on parts that have both `CanTouch` and
[`CanCollide`](BasePart.md) set to `false`, as these parts will
never need to compute any kind of part to part collisions. However, they
can still be hit by [`Raycasts`](WorldRoot.md) and
[`Datatype.OverlapParams`](../datatypes/OverlapParams.md) queries.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Collision
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.CastShadow

Determines whether or not a part casts a shadow.

Determines whether or not a part casts a shadow. Disabling this property
for a given part can cause visual artifacts on the shadows cast upon that
part.

This property is not designed for performance enhancement, but in complex
scenes, strategically disabling it on certain parts can improve
performance. Due to the possibility of visual artifacts, we recommend
leaving it enabled on all parts in most situations.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.CenterOfMass

Describes the local position of a part's center of mass, relative to its
[`CFrame`](BasePart.md).

The `CenterOfMass` property describes the **local** position of a part's
center of mass. If this is a single part assembly, this is the
[`AssemblyCenterOfMass`](BasePart.md) converted from
world space to local. On simple [`Parts`](Part.md), the center of mass is
always `(0, 0, 0)`, but it can vary for [`Class.WedgePart`](WedgePart.md) or
[`Class.MeshPart`](MeshPart.md).

- **Type:** `Vector3`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":false,"can_save":false}`
- **simulationAccess:** true

### BasePart.CFrame

Determines the position and orientation of the [`Class.BasePart`](BasePart.md) in the
world.

The `CFrame` property determines both the position and orientation of the
[`Class.BasePart`](BasePart.md) in the world. It acts as an arbitrary reference location
on the geometry, but [`ExtentsCFrame`](BasePart.md)
represents the actual [`Datatype.CFrame`](../datatypes/CFrame.md) of its physical center.

When setting `CFrame` on a part, other joined parts are also moved
relative to the part, but it is recommended that you use
[`Class.PVInstance:PivotTo()`](PVInstance.md) to move an entire model, such as when
teleporting a player's character.

Unlike setting [`Class.BasePart.Position`](BasePart.md), setting `CFrame` will always
move the part to the exact given [`Datatype.CFrame`](../datatypes/CFrame.md); in other words: **no
overlap checking is done** and the physics solver will attempt to resolve
any overlap unless both parts are [`Anchored`](BasePart.md).

For keeping track of positions relative to a part's [`Datatype.CFrame`](../datatypes/CFrame.md), an
[`Class.Attachment`](Attachment.md) may be useful.

- **Type:** `CFrame`
- **Code samples:** Setting-Part-CFrame
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.CollisionGroup

Describes the name of a part's collision group.

The `CollisionGroup` property describes the name of the part's collision
group (maximum of 100 characters). Parts start off in the default group
whose name is `"Default"`. This value cannot be empty.

Although this property itself is non-replicated, the engine internally
replicates the value through another private property to solve backward
compatibility issues.

- **Type:** `string`
- **Tags:** NotReplicated
- **Code samples:** WorldRoot-RegisterCollisionGroup
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Collision
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.CollisionGroupId

Describes the automatically set ID number of a part's collision group.

The [`Class.BasePart.CollisionGroupId`](BasePart.md) property describes the ID number of
the part's collision group. Parts start off in the `"Default"` group whose
ID is 0. If a part is unregistered, the value becomes -1. This value
cannot be less than -1 and it cannot exceed
[`Class.WorldRoot:GetMaxCollisionGroups()`](WorldRoot.md). Invalid IDs are clamped.

Although this property can be directly changed, it's recommended that you
specify the collision group by setting [`Class.BasePart.CollisionGroup`](BasePart.md) to
the collision group's **name**.

- **Type:** `int`
- **Tags:** NotReplicated, Deprecated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Collision
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.Color

Determines the color of a part.

The `Color` property determines the color of a part. If the part has a
[`Material`](BasePart.md), this also determines the color used
when rendering the material texture.

If this property is set, [`BrickColor`](BasePart.md) will use
the closest match to this `Color` value.

Other visual properties of a part are determined by
[`Transparency`](BasePart.md) and
[`Reflectance`](BasePart.md).

- **Type:** `Color3`
- **Tags:** NotReplicated
- **Code samples:** Character-Health-Body-Color
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`

### BasePart.CurrentPhysicalProperties

Indicates the current physical properties of the part.

`CurrentPhysicalProperties` indicates the current physical properties of
the part. You can set custom values for the physical properties per part,
[custom material](../../../parts/materials.md), and material override. The
Roblox engine prioritizes more granular definitions when determining the
effective physical properties of a part. The values in the following list
are in order from highest to lowest priority:

- Custom physical properties of the part
- Custom physical properties of the part's custom material
- Custom physical properties of the material override of the part's
  material
- Default physical properties of the part's material

- **Type:** `PhysicalProperties`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":false,"can_save":false}`

### BasePart.CustomPhysicalProperties

Determines several physical properties of a part.

`CustomPhysicalProperties` lets you customize various physical aspects of
a part, such as its density, friction, and elasticity.

If enabled, this property let's you configure these physical properties.
If disabled, these physical properties are determined by the
[`Material`](BasePart.md) of the part.

- **Type:** `PhysicalProperties`
- **Code samples:** Set-CustomPhysicalProperties
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.Elasticity

Used to control the Elasticity of the part, but it no longer does
anything.

The Elasticity of a part is now determined by either its [`Enum.Material`](../enums/Material.md)
or its `CustomPhysicalProperties`.

- **Type:** `float`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This is only one of multiple physics-related properties. It has been
deprecated in favor of [`Class.BasePart.CustomPhysicalProperties`](BasePart.md), which
combines these properties into one.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":true,"can_save":false}`

### BasePart.EnableFluidForces

Used to enable or disable aerodynamic forces on parts and assemblies.

When `true`, and when [`Class.Workspace.FluidForces`](Workspace.md) is enabled, causes the
physics engine to compute aerodynamic forces on this [`Class.BasePart`](BasePart.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.ExtentsCFrame

The [`Datatype.CFrame`](../datatypes/CFrame.md) of the physical extents of the [`Class.BasePart`](BasePart.md).

The [`Datatype.CFrame`](../datatypes/CFrame.md) of the physical extents of the [`Class.BasePart`](BasePart.md),
representing its physical center.

- **Type:** `CFrame`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **simulationAccess:** true

### BasePart.ExtentsSize

The actual physical size of the [`Class.BasePart`](BasePart.md) as regarded by the
physics engine.

The actual physical size of the [`Class.BasePart`](BasePart.md) as regarded by the
physics engine, for example in
[collision detection](../../../workspace/collisions.md).

- **Type:** `Vector3`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **simulationAccess:** true

### BasePart.Friction

Used to control the Friction of the part, but now it no longer does
anything.

Used to control the Friction of the part, but now it no longer does
anything. The Friction of a part is now determined by either its
[`Material`](BasePart.md) or its
[`CustomPhysicalProperties`](BasePart.md).

- **Type:** `float`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This is only one of multiple physics-related properties. It has been
deprecated in favor of [`Class.BasePart.CustomPhysicalProperties`](BasePart.md), which
combines these properties into one.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":true,"can_save":false}`

### BasePart.FrontParamA

Determines the first parameter for the SurfaceType on the Front face of a
part.

The `FrontParamA` property is relevant when a part's
[`Class.BasePart.FrontSurface`](BasePart.md) is set to Motor or SteppingMotor and
[`Class.BasePart.FrontSurfaceInput`](BasePart.md) is set to Sin. It determines the
**amplitude** of the motor's rotational velocity.

- **Type:** `float`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.FrontParamB

Determines the second parameter for the SurfaceType on the Front face of a
part.

The `FrontParamB` property is relevant when a part's
[`Class.BasePart.FrontSurface`](BasePart.md) is set to Motor or SteppingMotor and
[`Class.BasePart.FrontSurfaceInput`](BasePart.md) is set to Constant or Sin. For
Constant, it determines the constant rotational velocity of the motor. For
Sin, it determines the **frequency** of the motor's rotational velocity.

- **Type:** `float`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.FrontSurface

Determines the type of surface for the front face of a part.

The `FrontSurface` property determines the type of surface used for the
negative **Z** direction of a part. When two parts' faces are placed next
to each other, they may create a joint between them.

- **Type:** `SurfaceType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.FrontSurfaceInput

Determines the kind of input for the Front face of a part (-Z direction).

The `FrontSurfaceInput` property determines the kind of input provided to
a part's [`Class.BasePart.FrontSurface`](BasePart.md). This is only relevant for Motor or
SteppingMotor SurfaceTypes. This property determines how
[`Class.BasePart.FrontParamA`](BasePart.md) and [`Class.BasePart.FrontParamB`](BasePart.md) are used.
For brevity, these properties will be referred to as ParamA and ParamB,
respectively.

- By default, this is set to NoInput. This stops the motor altogether.
- For Constant, the motor rotates at a constant velocity equal to
  `ParamB`.
- For Sin, the motor rotates at a velocity equal to
  `ParamA * math.sin(workspace.DistributedGameTime * ParamB)`. See
  [`Class.Workspace.DistributedGameTime`](Workspace.md).

- **Type:** `InputType`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.LeftParamA

Determines the first parameter for the SurfaceType on the Left face of a
part.

The `LeftParamA` property is relevant when a part's
[`Class.BasePart.LeftSurface`](BasePart.md) is set to Motor or SteppingMotor and
[`Class.BasePart.LeftSurfaceInput`](BasePart.md) is set to Sin. It determines the
**amplitude** of the motor's rotational velocity.

- **Type:** `float`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.LeftParamB

Determines the second parameter for the SurfaceType on the Left face of a
part.

The LeftParamB property is relevant when a part's
[`Class.BasePart.LeftSurface`](BasePart.md) is set to Motor or SteppingMotor and
[`Class.BasePart.LeftSurfaceInput`](BasePart.md) is set to Constant or Sin. For Constant,
it determines the constant rotational velocity of the motor. For Sin, it
determines the **frequency** of the motor's rotational velocity.

- **Type:** `float`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.LeftSurface

Determines the type of surface for the left face of a part.

The `LeftSurface` property determines the type of surface used for the
negative **X** direction of a part. When two parts' faces are placed next
to each other, they may create a joint between them.

- **Type:** `SurfaceType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.LeftSurfaceInput

Determines the kind of input for the Left face of a part.

The `LeftSurfaceInput` property determines the kind of input provided to a
part's [`Class.BasePart.LeftSurface`](BasePart.md). This is only relevant for Motor or
SteppingMotor SurfaceTypes. This property determines how
[`Class.BasePart.LeftParamA`](BasePart.md) and [`Class.BasePart.LeftParamB`](BasePart.md) are used. For
brevity, these properties will be referred to as ParamA and ParamB,
respectively.

- By default, this is set to NoInput. This stops the motor altogether.
- For Constant, the motor rotates at a constant velocity equal to
  `ParamB`.
- For Sin, the motor rotates at a velocity equal to
  `ParamA * math.sin(workspace.DistributedGameTime * ParamB)`. See
  [`Class.Workspace.DistributedGameTime`](Workspace.md).

- **Type:** `InputType`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.LocalTransparencyModifier

Determines a multiplier for [`Class.BasePart.Transparency`](BasePart.md) that is only
visible to the local client.

The `LocalTransparencyModifier` property is a multiplier to
[`Transparency`](BasePart.md) that is only visible to the
local client. It does not replicate from client to server and is useful
for when a part should not render for a specific client, such as how the
player does not see their character's body parts when they zoom into first
person mode.

This property modifies the local part's transparency through the following
formula, with resulting values clamped between `0` and `1`.

`1` - ((`1` - [`Transparency`](BasePart.md)) &times; (`1` -
`LocalTransparencyModifier`))

<table size="small">
<thead>
<tr>
  <th><code>Class.BasePart.Transparency|Transparency</code></th>
  <th><code>LocalTransparencyModifier</code></th>
  <th>Server-Side</th>
  <th>Client-Side</th>
</tr>
</thead>
<tbody>
  <tr>
    <td><code>0.5</code></td>
    <td><code>0</code></td>
    <td><code>0.5</code></td>
    <td><code>0.5</code></td>
  </tr>
  <tr>
    <td><code>0.5</code></td>
    <td><code>0.25</code></td>
    <td><code>0.5</code></td>
    <td><code>0.625</code></td>
  </tr>
  <tr>
    <td><code>0.5</code></td>
    <td><code>0.5</code></td>
    <td><code>0.5</code></td>
    <td><code>0.75</code></td>
  </tr>
  <tr>
    <td><code>0.5</code></td>
    <td><code>0.75</code></td>
    <td><code>0.5</code></td>
    <td><code>0.875</code></td>
  </tr>
  <tr>
    <td><code>0.5</code></td>
    <td><code>1</code></td>
    <td><code>0.5</code></td>
    <td><code>1</code></td>
  </tr>
</tbody>
</table>

- **Type:** `float`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### BasePart.Locked

Determines whether a part is selectable in Studio.

The `Locked` property determines whether a part (or a [`Class.Model`](Model.md) it is
contained within) may be selected in Studio by clicking on it. This
property is most often enabled on parts within environment models that
aren't being edited at the moment.

- **Type:** `boolean`
- **Code samples:** Recursive-Unlock
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.Mass

Describes the mass of the part, the product of its density and volume.

`Mass` is a read-only property that describes the product of a part's
volume and density. It is returned by the
[`GetMass()`](BasePart.md) function.

- The volume of a part is determined by its [`Size`](BasePart.md) and
  its [`Shape`](Part.md), which varies depending on the kind of
  [`Class.BasePart`](BasePart.md) used, such as [`Class.WedgePart`](WedgePart.md).
- The density of a part is determined by its
  [`Material`](BasePart.md) or
  [`CustomPhysicalProperties`](BasePart.md), if
  specified.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":false,"can_save":false}`
- **simulationAccess:** true

### BasePart.Massless

Determines whether the part contributes to the total mass or inertia of
its rigid body.

If this property is enabled, the part will not contribute to the total
mass or inertia of its assembly as long as it is welded to another part
that has mass.

If the part is its own root part according to
[`AssemblyRootPart`](BasePart.md), this will be ignored
for that part, and it will still contribute mass and inertia to its
assembly like a normal part. Parts that are massless should never become
an assembly root part unless all other parts in the assembly are also
massless.

This might be useful for things like optional accessories on vehicles that
you don't want to affect the handling of the car or a massless render mesh
welded to a simpler collision mesh.

See also [Assemblies](../../../physics/assemblies.md), an article
documenting what root parts are and how to use them.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.Material

Determines the texture and default physical properties of a part.

The `Material` property allows you to set a part's texture and default
physical properties (in the case that
[`CustomPhysicalProperties`](BasePart.md) is
unset). The default [`Plastic`](../enums/Material.md) material has a very light
texture, while the [`SmoothPlastic`](../enums/Material.md) material has no texture
at all. Some material textures like [`DiamondPlate`](../enums/Material.md) and
[`Granite`](../enums/Material.md) have very visible textures. Each material's
texture reflects sunlight differently, especially [`Foil`](../enums/Material.md).

Setting this property then enabling
[`CustomPhysicalProperties`](BasePart.md) will
use the default physical properties of a material. For instance,
[`DiamondPlate`](../enums/Material.md) is a very dense material while
[`Wood`](../enums/Material.md) is very light. A part's density determines whether it
will float in terrain water.

The [`Glass`](../enums/Material.md) material changes rendering behavior on moderate
graphics settings by applying a bit of reflectiveness (similar to
[`Reflectance`](BasePart.md)) and perspective distortion. The
effect is especially pronounced on sphere-shaped parts. Semi‑transparent
parts behind [`Glass`](../enums/Material.md) parts are not visible.

- **Type:** `Material`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.MaterialVariant

The name of [`Class.MaterialVariant`](MaterialVariant.md).

The system searches the [`Class.MaterialVariant`](MaterialVariant.md) instance with the
specified `MaterialVariant` name and [`Material`](BasePart.md)
type. If it successfully finds a matching [`Class.MaterialVariant`](MaterialVariant.md)
instance, it uses that instance to replace the default material. The
default material can be the built-in material or an override
[`Class.MaterialVariant`](MaterialVariant.md) specified in [`Class.MaterialService`](MaterialService.md).

- **Type:** `string`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **simulationAccess:** true

### BasePart.Orientation

Describes the rotation of the part in the world.

The `Orientation` property describes the part's rotation in degrees around
the **X**, **Y**, and **Z** axes using a [`Datatype.Vector3`](../datatypes/Vector3.md). The rotations
are applied in **Y**&nbsp;⟩&nbsp;**X**&nbsp;⟩&nbsp;**Z** order. This
differs from proper [Euler][1] angles and is instead [Tait-Bryan][2]
angles which describe **yaw**, **pitch**, and **roll**.

It is also worth noting how this property differs from the
[`Datatype.CFrame.Angles()`](../datatypes/CFrame.md) constructor which applies rotations in a
different order (**Z**&nbsp;⟩&nbsp;**Y**&nbsp;⟩&nbsp;**X**). For better
control over the rotation of a part, it's recommended that
[`CFrame`](BasePart.md) is set instead.

[1]: https://en.wikipedia.org/wiki/Euler_angles
[2]: https://en.wikipedia.org/wiki/Euler_angles#Tait-Bryan_angles

When setting this property, any [`Welds`](Weld.md) or
[`Motor6Ds`](Motor6D.md) connected to this part will have the matching
[`C0`](JointInstance.md) or [`C1`](JointInstance.md) property
updated to allow the part to move relative to any other parts it is joined
to. [`WeldConstraints`](WeldConstraint.md) will also be temporarily
disabled and re-enabled during the move.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **Code samples:** Part-Spinner
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **simulationAccess:** true

### BasePart.PivotOffset

Specifies the offset of the part's pivot from its [`Datatype.CFrame`](../datatypes/CFrame.md).

This property specifies the offset of the part's pivot from its
[`Datatype.CFrame`](../datatypes/CFrame.md), that is [`Class.BasePart:GetPivot()`](BasePart.md) is the same as
[`Class.BasePart.CFrame`](BasePart.md) multiplied by [`Class.BasePart.PivotOffset`](BasePart.md).

This is convenient for setting the pivot to a location in **local** space,
but setting a part's pivot to a location in **world** space can be done as
follows:

- **Type:** `CFrame`
- **Code samples:** reset-pivot, clock-hands, BasePart-PivotOffset
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Pivot
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.Position

Describes the position of the part in the world.

The `Position` property describes the coordinates of a part using a
[`Datatype.Vector3`](../datatypes/Vector3.md). It reflects the position of the part's
[`CFrame`](BasePart.md), however it can also be set.

When setting this property, any [`Welds`](Weld.md) or
[`Motor6Ds`](Motor6D.md) connected to this part will have the matching
[`C0`](JointInstance.md) or [`C1`](JointInstance.md) property
updated to allow the part to move relative to any other parts it is joined
to. [`WeldConstraints`](WeldConstraint.md) will also be temporarily
disabled and re-enabled during the move.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **simulationAccess:** true

### BasePart.ReceiveAge

Time since last recorded physics update.

Indicates the time in seconds since the part's physics were last updated
on the local client or the server. This value will be `0` when the part
has no physics ([`Anchored`](BasePart.md) is `true`).

- **Type:** `float`
- **Tags:** Hidden, ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":false,"can_save":false}`

### BasePart.Reflectance

Determines how much a part reflects the skybox.

The `Reflectance` property determines how much a part reflects the sky. A
value of `0` indicates the part is not reflective at all, and a value of
`1` indicates the part should fully reflect.

Reflectance is not affected by [`Transparency`](BasePart.md)
unless the part is fully transparent, in which case reflectance will not
render at all. Reflectance may or may not be ignored depending on the
[`Material`](BasePart.md) of the part.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.ResizeableFaces

Describes the faces on which a part may be resized.

The `ResizeableFaces` property uses a [`Datatype.Faces`](../datatypes/Faces.md) object to describe
the different faces on which a part may be resized. For most
implementations of [`Class.BasePart`](BasePart.md), such as [`Class.Part`](Part.md) and
[`Class.WedgePart`](WedgePart.md), this property includes all faces. However,
[`Class.TrussPart`](TrussPart.md) will set its `ResizeableFaces` set to only two faces
since those kinds of parts must have two [`Size`](BasePart.md)
dimensions of length `2`.

This property is most commonly used with tools for building and
manipulating parts and has little use outside of that context. The
[`Class.Handles`](Handles.md) class, which has the [`Class.Handles.Faces`](Handles.md) property, can
be used in conjunction with this property to display only the handles on
faces that can be resized on a part.

- **Type:** `Faces`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Resize-Handles
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### BasePart.ResizeIncrement

Describes the smallest change in size allowable by the
[`Resize()`](BasePart.md) method.

The `ResizeIncrement` property is a read-only property that describes the
smallest change in size allowable by the
[`Resize()`](BasePart.md) method. It differs between
implementations of the [`Class.BasePart`](BasePart.md) abstract class; for instance,
[`Class.Part`](Part.md) has this set to `1` while [`Class.TrussPart`](TrussPart.md) has this set to
`2` since individual truss sections are 2&times;2&times;2 in size.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### BasePart.RightParamA

Determines the first parameter for the SurfaceType on the Right face of a
part.

The `RightParamA` property is relevant when a part's
[`Class.BasePart.RightSurface`](BasePart.md) is set to Motor or SteppingMotor and
[`Class.BasePart.RightSurfaceInput`](BasePart.md) is set to Sin. It determines the
**amplitude** of the motor's rotational velocity.

- **Type:** `float`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.RightParamB

Determines the second parameter for the SurfaceType on the Right face of a
part.

The `RightParamB` property is relevant when a part's
[`Class.BasePart.RightSurface`](BasePart.md) is set to Motor or SteppingMotor and
[`Class.BasePart.RightSurfaceInput`](BasePart.md) is set to Constant or Sin. For
Constant, it determines the constant rotational velocity of the motor. For
Sin, it determines the **frequency** of the motor's rotational velocity.

- **Type:** `float`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.RightSurface

Determines the type of surface for the right face of a part.

The `RightSurface` property determines the type of surface used for the
positive **X** direction of a part. When two parts' faces are placed next
to each other, they may create a joint between them.

- **Type:** `SurfaceType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.RightSurfaceInput

Determines the kind of input for the Right face of a part (-X direction).

The RightSurfaceInput property determines the kind of input provided to a

- For Sin, the motor rotates at a velocity equal to
  `ParamA * math.sin(workspace.DistributedGameTime * ParamB)`. See
  [`Class.Workspace.DistributedGameTime`](Workspace.md).

- **Type:** `InputType`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.RootPriority

The main rule in determining the root part of an assembly.

This property is an integer between `-127` and `127` that takes precedence
over all other rules for root part sort. When considering multiple parts
that are not [`Anchored`](BasePart.md) and which share the same
[`Massless`](BasePart.md) value, a part with a higher
`RootPriority` will take priority over those with lower `RootPriority`.

You can use this property to control which part of an assembly is the root
part and keep the root part stable if size changes.

See also [Assemblies](../../../physics/assemblies.md), an article
documenting what root parts are and how to use them.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.Rotation

The rotation of the part in degrees for the three axes.

The rotation of the part in degrees for the three axes.

When setting this property, any [`Welds`](Weld.md) or
[`Motor6Ds`](Motor6D.md) connected to this part will have the matching
[`C0`](JointInstance.md) or [`C1`](JointInstance.md) property
updated to allow the part to move relative to any other parts it is joined
to. [`WeldConstraints`](WeldConstraint.md) will also be temporarily
disabled and re-enabled during the move.

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **simulationAccess:** true

### BasePart.RotVelocity

Determines a part's change in orientation over time.

The `RotVelocity` of a [`part`](BasePart.md) describes how its
[`Class.BasePart.Orientation`](BasePart.md) is presently changing. In other words, this
property describes how the fast part is rotating. The part only rotates if
it is not anchored.

The unit of this property is **radians per second**.

Using this in conjunction with [`Class.AlignOrientation`](AlignOrientation.md) allows for aligned
parts to have matching RotVelocity and Orientation values.

- **Type:** `Vector3`
- **Tags:** Hidden, Deprecated
- **Deprecated:** This property is deprecated. Use `AssemblyAngularVelocity` instead.
- **Code samples:** rotating-a-part-with-rotvelocity
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### BasePart.Size

Determines the dimensions of a part (length, height, width).

A part's `Size` property determines its **visual** dimensions, while
[`ExtentsSize`](BasePart.md) represents the actual size used
by the physics engine, such as in
[collision detection](../../../workspace/collisions.md). The individual
dimensions (length, height, width) can be as low as `0.001` and as high as
`2048`. Size dimensions below `0.05` will be **physically** simulated as
if the part's dimensions are `0.05`, while visual rendering preserves the
actual size.

A part's `Size` is used in a variety of additional ways:

- To influence its mass as given by [`GetMass()`](BasePart.md).
- By [`Class.ParticleEmitter`](ParticleEmitter.md) to determine the area from which particles
  are spawned.
- By [`Class.BlockMesh`](BlockMesh.md) to partially determine the rendered rectangular
  prism.
- By [`Class.SpecialMesh`](SpecialMesh.md) for certain
  [`MeshTypes`](SpecialMesh.md) to determine the size of the
  rendered mesh.
- By [`Class.SurfaceLight`](SurfaceLight.md) to determine the space to illuminate.

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **Code samples:** Pyramid-Builder
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":true,"can_save":false}`
- **simulationAccess:** true

### BasePart.SpecificGravity

The ratio of the part's density to the density of water determined by the
[`Class.BasePart.Material`](BasePart.md).

The ratio of the part's density to the density of water determined by the
[`Class.BasePart.Material`](BasePart.md). Effects the part's behavior when in a water
terrain cell. Essentially, SpecificGravity refers to how many times more
dense a part is than water.

<table>
	<thead>
		<tr>
			<th>Material</th>
			<th>SpecificGravity</th>
		</tr>
		<tr>
			<td>Plastic</td>
			<td>0.7</td>
		</tr>
		<tr>
			<td>Wood</td>
			<td>0.35</td>
		</tr>
		<tr>
			<td>Slate</td>
			<td>2.7</td>
		</tr>
		<tr>
			<td>Concrete</td>
			<td>2.4</td>
		</tr>
		<tr>
			<td>CorrodedMetal</td>
			<td>7.85</td>
		</tr>
		<tr>
			<td>DiamondMetal</td>
			<td>7.85</td>
		</tr>
		<tr>
			<td>Foil</td>
			<td>7.6</td>
		</tr>
		<tr>
			<td>Grass</td>
			<td>0.9</td>
		</tr>
		<tr>
			<td>Ice</td>
			<td>0.91</td>
		</tr>
		<tr>
			<td>Marble</td>
			<td>2.56</td>
		</tr>
		<tr>
			<td>Granite</td>
			<td>2.7</td>
		</tr>
		<tr>
			<td>Brick</td>
			<td>1.92</td>
		</tr>
		<tr>
			<td>Pebble</td>
			<td>2.4</td>
		</tr>
		<tr>
			<td>Sand</td>
			<td>1.6</td>
		</tr>
		<tr>
			<td>Fabric</td>
			<td>0.7</td>
		</tr>
		<tr>
			<td>SmoothPlastic</td>
			<td>0.7</td>
		</tr>
		<tr>
			<td>Metal</td>
			<td>7.85</td>
		</tr>
		<tr>
			<td>WoodPlanks</td>
			<td>0.35</td>
		</tr>
		<tr>
			<td>Cobblestone</td>
			<td>2.7</td>
		</tr>
	</thead>
</table>

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This item is deprecated. See [`Class.BasePart.CustomPhysicalProperties`](BasePart.md) to
see how to configure the physical properties of BaseParts. Do not use it
for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### BasePart.TopParamA

Determines the first parameter for the SurfaceType on the Top face of a
part.

The TopParamA property is relevant when a part's
[`Class.BasePart.TopSurface`](BasePart.md) is set to Motor or SteppingMotor and
[`Class.BasePart.TopSurfaceInput`](BasePart.md) is set to Sin. It determines the
**amplitude** of the motor's rotational velocity.

- **Type:** `float`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.TopParamB

Determines the second parameter for the SurfaceType on the Top face of a
part.

The TopParamB property is relevant when a part's
[`Class.BasePart.TopSurface`](BasePart.md) is set to Motor or SteppingMotor and
[`Class.BasePart.TopSurfaceInput`](BasePart.md) is set to Constant or Sin. For Constant,
it determines the constant rotational velocity of the motor. For Sin, it
determines the **frequency** of the motor's rotational velocity.

- **Type:** `float`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.TopSurface

Determines the type of surface for the top face of a part.

The `TopSurface` property determines the type of surface used for the
positive **Y** direction of a part. When two parts' faces are placed next
to each other, they may create a joint between them.

- **Type:** `SurfaceType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.TopSurfaceInput

Determines the kind of input for the Top face of a part (+Y direction).

The `TopSurfaceInput` property determines the kind of input provided to a
part's [`Class.BasePart.TopSurface`](BasePart.md). This is only relevant for Motor or
SteppingMotor SurfaceTypes. This property determines how
[`Class.BasePart.TopParamA`](BasePart.md) and [`Class.BasePart.TopParamB`](BasePart.md) are used. For
brevity, these properties will be referred to as ParamA and ParamB,
respectively.

- By default, this is set to NoInput. This stops the motor altogether,
- For Constant, the motor rotates at a constant velocity equal to
  `ParamB`.
- For Sin, the motor rotates at a velocity equal to
  `ParamA * math.sin(workspace.DistributedGameTime * ParamB)`. See
  [`Class.Workspace.DistributedGameTime`](Workspace.md).

- **Type:** `InputType`
- **Tags:** Hidden, Deprecated
- **Code samples:** Motor-Control
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Surface Inputs
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.Transparency

Determines how much a part can be seen through (the inverse of part
opacity).

The `Transparency` property controls the visibility of a part on a scale
of `0` to `1` where `0` is completely visible (opaque) and `1` is
completely invisible (not rendered at all).

While fully transparent parts are not rendered at all, partially
transparent objects have some significant rendering costs. Having many
translucent parts may impact performance.

When transparent parts overlap, render order may act unpredictably, so you
should avoid semi-transparent parts from overlapping.

See also
[`LocalTransparencyModifier`](BasePart.md) as a
multiplier to `Transparency` that's only visible to the local client.

- **Type:** `float`
- **Code samples:** Fade-Door
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`

### BasePart.Velocity

Determines a part's change in position over time.

The Velocity of a part describes how its [`Class.BasePart.Position`](BasePart.md) is
presently changing. The unit of this property is **studs per second**. For
reference, the default Roblox character moves at 16 studs per second via
[`Class.Humanoid.WalkSpeed`](Humanoid.md). The acceleration due to gravity is found in
[`Class.Workspace.Gravity`](Workspace.md) (by default, -196.2 studs per second per
second).

Setting the Velocity of a part that is [`Class.BasePart.Anchored`](BasePart.md) will
cause it to act like a conveyor belt. Any object that touches the part
will begin to move in accordance with the Velocity.

Some [`Class.BodyMover`](BodyMover.md) objects will apply forces and thus change the
Velocity of a part over time. The simplest of these is a [`Class.BodyForce`](BodyForce.md)
which can be used to counteract the acceleration due to gravity on a
single part (set the +Y axis of the [`Class.BodyForce.Force`](BodyForce.md) to the product
of the mass ([`Class.BasePart:GetMass()`](BasePart.md)) and the gravity constant).

- **Type:** `Vector3`
- **Tags:** Hidden, Deprecated
- **Deprecated:** This property is deprecated. Use `AssemblyLinearVelocity` instead.
- **Code samples:** Projectile-Firing
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

## Methods

### BasePart:AngularAccelerationToTorque

Returns the torque needed to achieve a given angular acceleration on this
part's assembly, optionally accounting for gyroscopic effects.

Returns the world-space torque vector that must be applied to the part's
assembly to achieve the specified angular acceleration. This result can be
used to determine the torque that should be applied via a [`Class.Torque`](Torque.md)
instance or [`Class.BasePart:ApplyAngularImpulse()`](BasePart.md).

The calculation uses Euler's rotation equation where _I_ is the assembly's
world-space inertia tensor, _α_ is the desired angular acceleration, and
_ω_ is the angular velocity.

_τ = I · α + ω × (I · ω)_

If the part is not a descendant of [`Class.Workspace`](Workspace.md), this method returns
a vector of infinity. If the assembly is anchored, it similarly returns a
vector of infinity.

###### Gyroscopic Effects

When a spinning assembly has an asymmetric inertia tensor, the torque
required to achieve a specified angular acceerlation is augmented due to
the changing orientation of the body. The optional `angVelocity` parameter
accounts for these gyroscopic effects. If omitted, these gyroscopic
effects are omitted from the calculation.

- **Code samples:** BasePart-AngularAccelerationToTorque
- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `angAcceleration` (`Vector3`) — The desired angular acceleration vector in world space.
- `angVelocity` (`Vector3`, default `0, 0, 0`) — The current angular velocity of the assembly in world space. Defaults to `(0, 0, 0)`. Supply the assembly's angular velocity to account for gyroscopic effects.

**Returns**

- `Vector3` — A [`Datatype.Vector3`](../datatypes/Vector3.md) representing the world-space torque required to produce the specified angular acceleration.

### BasePart:ApplyAngularImpulse

Apply an angular impulse to the assembly.

Applies an instant angular force impulse to this part's assembly, causing
the assembly to spin.

The resulting angular velocity from the impulse relies on the assembly's
[`mass`](BasePart.md). So a higher impulse is required to
move more massive assemblies. Impulses are useful for cases where you want
a force applied instantly, such as an explosion or collision.

If the part is [owned](../../../physics/network-ownership.md) by the
server, this function must be called from a server [`Class.Script`](Script.md) (not
from a [`Class.LocalScript`](LocalScript.md) or a [`Class.Script`](Script.md) with
[`RunContext`](BaseScript.md) set to [`Enum.RunContext.Client`](../enums/RunContext.md)).
If the part is owned by a client through **automatic** ownership, this
function can be called from either a client script **or** a server script;
calling it from a client script for a server-owned part will have no
effect.

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `impulse` (`Vector3`) — An angular impulse vector to be applied to the assembly.

**Returns**

- `()`

### BasePart:ApplyImpulse

Apply an impulse to the assembly at the assembly's
[`center of mass`](BasePart.md).

This function applies an instant force impulse to this part's assembly.

The force is applied at the assembly's
[`center of mass`](BasePart.md), so the resulting
movement will only be linear.

The resulting velocity from the impulse relies on the assembly's
[`mass`](BasePart.md). So a higher impulse is required to
move more massive assemblies. Impulses are useful for cases where you want
a force applied instantly, such as an explosion or collision.

If the part is [owned](../../../physics/network-ownership.md) by the
server, this function must be called from a server [`Class.Script`](Script.md) (not
from a [`Class.LocalScript`](LocalScript.md) or a [`Class.Script`](Script.md) with
[`RunContext`](BaseScript.md) set to [`Enum.RunContext.Client`](../enums/RunContext.md)).
If the part is owned by a client through **automatic** ownership, this
function can be called from either a client script **or** a server script;
calling it from a client script for a server-owned part will have no
effect.

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `impulse` (`Vector3`) — A linear impulse vector to be applied to the assembly.

**Returns**

- `()`

### BasePart:ApplyImpulseAtPosition

Apply an impulse to the assembly at specified position.

This function applies an instant force impulse to this part's assembly, at
the specified position in world space.

If the position is not at the assembly's
[`center of mass`](BasePart.md), the impulse will
cause a positional and rotational movement.

The resulting velocity from the impulse relies on the assembly's
[`mass`](BasePart.md). So a higher impulse is required to
move more massive assemblies. Impulses are useful for cases where
developers want a force applied instantly, such as an explosion or
collision.

If the part is [owned](../../../physics/network-ownership.md) by the
server, this function must be called from a server [`Class.Script`](Script.md) (not
from a [`Class.LocalScript`](LocalScript.md) or a [`Class.Script`](Script.md) with
[`RunContext`](BaseScript.md) set to [`Enum.RunContext.Client`](../enums/RunContext.md)).
If the part is owned by a client through **automatic** ownership, this
function can be called from either a client script **or** a server script;
calling it from a client script for a server-owned part will have no
effect.

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `impulse` (`Vector3`) — An impulse vector to be applied to the assembly.
- `position` (`Vector3`) — The position, in world space, to apply the impulse.

**Returns**

- `()`

### BasePart:BindToCollisionSummaries

Subscribes to detailed per-frame contact data for the collisions this part
is involved in.

Subscribes `callback` to the contact data that the physics engine
generates for this part while detecting collisions. Once per frame, after
the simulation has stepped, `callback` receives an array of summaries
describing every contact patch this part was involved in during that
frame. Each summary reports where the contact occurred, which direction it
faced, and how fast the two parts were moving relative to each other at
that point.

This method is a separate mechanism from [`Class.BasePart.Touched`](BasePart.md).

Throws an error if `callback` is `nil`, or if the part is not a descendant
of [`Class.Workspace`](Workspace.md).

###### Summary Fields

Each entry in the array passed to `callback` is a table with the following
keys:

<table size="small">
<thead>
  <tr>
    <th>Key</th>
    <th>Type</th>
    <th>Summary</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td><code>Time</code></td>
    <td><code>number</code></td>
    <td>Simulation time, in seconds, of the physics substep that produced this summary.</td>
  </tr>
  <tr>
    <td><code>Part0</code></td>
    <td><code>Class.BasePart</code></td>
    <td>The subscribed part.</td>
  </tr>
  <tr>
    <td><code>Part1</code></td>
    <td><code>Class.BasePart</code></td>
    <td>The other part in the pair, which may be <code>Class.Terrain</code>.</td>
  </tr>
  <tr>
    <td><code>Point</code></td>
    <td><code>Datatype.Vector3</code></td>
    <td>Contact point in world space, averaged across the points in the patch.</td>
  </tr>
  <tr>
    <td><code>Normal</code></td>
    <td><code>Datatype.Vector3</code></td>
    <td>Unit contact normal for the patch, oriented relative to the subscribed part.</td>
  </tr>
  <tr>
    <td><code>RelativeVelocity</code></td>
    <td><code>Datatype.Vector3</code></td>
    <td>Velocity of <code>Part1</code> relative to <code>Part0</code> at the contact point.</td>
  </tr>
  <tr>
    <td><code>Area</code></td>
    <td><code>number</code></td>
    <td>Estimated area of the contact patch, in square studs. <code>0</code> for a patch of fewer than three points, such as an edge or corner contact.</td>
  </tr>
</tbody>
</table>

`Normal` is oriented relative to the subscribed part rather than to
whichever part the engine happened to list first, so if both parts of a
pair are subscribed, each subscription receives its own summary with
itself as `Part0` and the normal flipped to match.

`RelativeVelocity` is the velocity of `Part1` relative to `Part0`, so the
magnitude of its projection onto `Normal` is the speed at which the two
parts are approaching or separating head-on, and the component tangential
to `Normal` describes sliding and glancing contact.

###### Reporting Behavior

- Contact recording is enabled only while at least one subscription exists
  anywhere in the [`Class.Workspace`](Workspace.md), and the cost of it scales with the
  number of subscribed parts rather than with the total number of
  collisions in the scene.
- Contacts between multiple sleeping parts do not produce summaries.
- Contacts from Parts with [`Class.BasePart.CanCollide`](BasePart.md) set to `false` do
  not produce summaries.
- Physics may run several substeps per frame, so a pair that stays in
  contact across several of them produces up to one summary per patch per
  substep, all delivered in the same invocation of `callback`. Use `Time`
  to order them.
- Non-convex collision geometry produces one summary per pair of touching
  convex hulls, and contact with [`Class.Terrain`](Terrain.md) is split further by
  contact normal, so either can yield several summaries for the same pair
  within one substep.
- Nothing is replicated. Each client generates summaries for the
  collisions it owns. See
  [network ownership](../../../physics/network-ownership.md).
- Destroying the part disconnects its subscriptions.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `callback` (`Function`) — Invoked with an array of summary tables, at most once per frame, if the part was involved in a collision.

**Returns**

- `RBXScriptConnection` — A [`Datatype.RBXScriptConnection`](../datatypes/RBXScriptConnection.md) that ends the subscription when disconnected.

### BasePart:BreakJoints

Breaks any surface connection with any adjacent part, including
[`Class.Weld`](Weld.md) and other [`Class.JointInstance`](JointInstance.md).

Breaks any surface connection with any adjacent part, including
[`Class.Weld`](Weld.md) and other [`Class.JointInstance`](JointInstance.md).

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated. To break specific joints, iterate over the
part's connections using [`Class.BasePart:GetJoints()`](BasePart.md) and call
[`Class.Instance:Destroy()`](Instance.md) on the joints you want to remove.
- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Returns**

- `()`

### BasePart:breakJoints

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.BasePart:BreakJoints()`](BasePart.md)
which should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### BasePart:CanCollideWith

Returns whether the parts can collide with each other.

Returns whether the parts can collide with each other or not. This
function takes into account the collision groups of the two parts. This
function will error if the specified part is not a BasePart.

- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `part` (`BasePart`) — The specified part being checked for collidability.

**Returns**

- `boolean` — Whether the parts can collide with each other.

### BasePart:CanSetNetworkOwnership

Checks whether you can set a part's network ownership.

The CanSetNetworkOwnership function checks whether you can set a part's
network ownership.

The function's return value verifies whether or not you can call
[`Class.BasePart:SetNetworkOwner()`](BasePart.md) or
[`Class.BasePart:SetNetworkOwnershipAuto()`](BasePart.md) without encountering an error.
It returns true if you can modify/read the network ownership, or returns
false and the reason you can't, as a string.

- **Code samples:** BasePart-CanSetNetworkOwnership1
- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Returns**

- `Tuple` — Whether you can modify or read the network ownership and the reason.

### BasePart:GetClosestPointOnSurface

Returns the closest point on the part's surface to the given point.

Returns the closest point on the part's surface to the given world-space
position. If the provided position is inside the part, it is returned
as-is.

For [`Class.MeshPart`](MeshPart.md) and [`Class.PartOperation`](PartOperation.md) instances, this method
respects the part's [`Enum.CollisionFidelity`](../enums/CollisionFidelity.md) value. Return values can
differ based on whether the mesh is being treated as a box, a hull, or a
more complex shape.

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `position` (`Vector3`) — The world-space point to find the closest surface point to.

**Returns**

- `Vector3` — The closest point on the part's surface in world space.

### BasePart:GetConnectedParts

Returns a table of parts connected to the object by any kind of rigid
joint.

Returns a table of parts connected to the object by any kind of rigid
joint.

If `recursive` is true this function will return all of the parts in the
assembly rigidly connected to the BasePart.

###### Rigid Joints

When a joint connects two parts together `(Part0 → Part1)`, a joint is
**rigid** if the physics of `Part1` are completely locked down by `Part0`.
This only applies to the following joint types:

- [`Class.Weld`](Weld.md)
- [`Class.Snap`](Snap.md)
- [`Class.ManualWeld`](ManualWeld.md)
- [`Class.Motor`](Motor.md)
- [`Class.Motor6D`](Motor6D.md)
- [`Class.WeldConstraint`](WeldConstraint.md)

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `recursive` (`boolean`, default `false`) — A table of parts connected to the object by any kind of [`joint`](JointInstance.md).

**Returns**

- `List<BasePart>` — An array of [`BaseParts`](BasePart.md) connected to this part by rigid joints. If `recursive` is true, includes all parts in the assembly.

### BasePart:GetJoints

Returns all Joints or Constraints connected to this part that are active
in the simulation.

Returns an array of all [`Joints`](JointInstance.md) and
[`Constraints`](Constraint.md) connected to this part that are active in
the simulation.

A joint or constraint only becomes active once both of the parts it
connects are inside the **same** simulated container, such as
[`Class.Workspace`](Workspace.md) or a [`Class.WorldModel`](WorldModel.md). If one of the connected parts
is outside that container — for example, parented to
[`Class.ServerStorage`](ServerStorage.md), or in a different [`Class.WorldModel`](WorldModel.md) — the joint is
not activated. **GetJoints()** does not include that joint on either part,
even though the joint instance still exists in the data model.

- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Returns**

- `Instances` — An array of all [`Joints`](JointInstance.md) and [`Constraints`](Constraint.md) connected to the part that are active in the simulation.

### BasePart:GetMass

Returns the value of the [`Mass`](BasePart.md) property.

**GetMass** returns the value of the read-only [`Mass`](BasePart.md)
property.

This function predates the Mass property. It remains supported for
backward-compatibility; you should use the Mass property directly.

- **Code samples:** BasePart-GetMass1
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Returns**

- `float` — The part's mass.

### BasePart:getMass

- **Tags:** Deprecated
- **Deprecated:** This Camel Case property has been deprecated in favor of its Pascal Case
variant, [`Class.BasePart:GetMass()`](BasePart.md).
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `float`

### BasePart:GetNetworkOwner

Returns the current player who is the network owner of this part, or `nil`
in case of the server.

Returns the current player who is the network owner of this part, or `nil`
in case of the server.

- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Returns**

- `Instance` — The current player who is the network owner of this part, or `nil` in case of the server.

### BasePart:GetNetworkOwnershipAuto

Returns true if the game engine automatically decides the network owner
for this part.

Returns true if the game engine automatically decides the network owner
for this part.

- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Returns**

- `boolean` — Whether the game engine automatically decides the network owner for this part.

### BasePart:GetNoCollisionConstraints

Returns the enabled [`Class.NoCollisionConstraint`](NoCollisionConstraint.md) objects currently
registered for this part in its physics world.

Returns the enabled [`Class.NoCollisionConstraint`](NoCollisionConstraint.md) objects currently
registered for this part in its physics world. A
[`Class.NoCollisionConstraint`](NoCollisionConstraint.md) disables collisions between the two specific
parts it references, while each of those parts may still collide with the
rest of the world.

The returned array is empty if no such constraint is currently registered
for this part. The order of the returned constraints is not guaranteed.

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Returns**

- `Instances` — An array of the enabled [`Class.NoCollisionConstraint`](NoCollisionConstraint.md) objects currently registered for this part in its physics world.

### BasePart:GetRenderCFrame

OBSOLETE. Returns a CFrame describing where the part is being rendered at.

This function used to be relevant when Roblox's lag-compensating
interpolation of parts online was internal. The interpolation is now
applied to the [`Datatype.CFrame`](../datatypes/CFrame.md) directly.

- **Tags:** Deprecated
- **Deprecated:** This item is been deprecated since interpolation is now applied to the
[`Datatype.CFrame`](../datatypes/CFrame.md) directly. Do not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `CFrame` — The [`Datatype.CFrame`](../datatypes/CFrame.md) representing where the part is being rendered, which is now equivalent to the part's [`CFrame`](BasePart.md).

### BasePart:GetRootPart

Returns the base part of an assembly of parts.

Returns the base part of an assembly. When moving an assembly of parts
using a [`Datatype.CFrame`](../datatypes/CFrame.md). it is important to move this base part (this
will move all other parts connected to it accordingly). More information
is available in the [Assemblies](../../../physics/assemblies.md) article.

This function predates the
[`AssemblyRootPart`](BasePart.md) property. It remains
supported for backwards compatibility, but you should use
[`AssemblyRootPart`](BasePart.md) directly.

- **Tags:** Deprecated
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Returns**

- `Instance` — The base part of an assembly (a collection of parts connected together).

### BasePart:GetTouchingParts

Returns a table of all [`Class.BasePart.CanCollide`](BasePart.md) true parts that
intersect with this part.

Returns a table of all parts that are physically interacting with this
part. If the part itself has CanCollide set to false, then this function
returns an empty table unless the part has a
[`TouchInterest`](TouchTransmitter.md) object parented to it (meaning
something is connected to its Touched event). Parts that are adjacent but
not intersecting are not considered touching. This function predates the
[`Class.WorldRoot:GetPartsInPart()`](WorldRoot.md) function, which provides more
flexibility and avoids the special [`TouchInterest`](TouchTransmitter.md)
rules described above. Use [`Class.WorldRoot:GetPartsInPart()`](WorldRoot.md) instead.

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Returns**

- `Instances` — A table of all parts that intersect and can collide with this part.

### BasePart:GetVelocityAtPosition

Returns the linear velocity of the part's assembly at the given position
relative to this part.

Returns the linear velocity of the part's assembly at the given position
relative to this part. It can be used to identify the linear velocity of
parts in an assembly other than the root part. If the assembly has no
angular velocity, than the linear velocity will always be the same for
every position.

- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `position` (`Vector3`) — The world-space position at which to compute the assembly's linear velocity.

**Returns**

- `Vector3` — A [`Datatype.Vector3`](../datatypes/Vector3.md) representing the linear velocity of the assembly at the specified world-space position.

### BasePart:IntersectAsync

Creates a new [`Class.IntersectOperation`](IntersectOperation.md) from the overlapping geometry of
the part and the other parts in the given array.

Creates a new [`Class.IntersectOperation`](IntersectOperation.md) from the intersecting geometry of
the part and the other parts in the given array. Only [`Parts`](Part.md)
are supported, not [`Class.Terrain`](Terrain.md) or [`MeshParts`](MeshPart.md). Similar
to [`Clone()`](Instance.md), the returned object has no set
[`Parent`](Instance.md).

The following properties from the calling part are applied to the
resulting [`Class.IntersectOperation`](IntersectOperation.md):

- [`Color`](BasePart.md), [`Material`](BasePart.md),
  [`MaterialVariant`](BasePart.md),
  [`Reflectance`](BasePart.md),
  [`Transparency`](BasePart.md)
- [`CanCollide`](BasePart.md)
- [`Anchored`](BasePart.md), [`Density`](BasePart.md),
  [`Elasticity`](BasePart.md),
  [`ElasticityWeight`](BasePart.md),
  [`Friction`](BasePart.md),
  [`FrictionWeight`](BasePart.md)

###### Migration

It is highly recommended to use the newer
[`Class.GeometryService:IntersectAsync()`](GeometryService.md) instead of this method. As well
as having better performance and more features, the new method differs as
follows:

- The output is an array of instances rather than a single instance.
- The input parts do not need to be parented to the scene, allowing for
  background operations.
- When the `SplitApart` option is set to `true` (default), each distinct
  body will be returned in its own [`Class.PartOperation`](PartOperation.md).
- All the returned parts are in the coordinate space of the main part, so
  their [`Class.PVInstance.Origin`](PVInstance.md) positions are the same as the main
  part's. This keeps the vertices of the mesh in the same position
  relative to the object as before the operation, but it does also mean
  the `(0, 0, 0)` of a returned part is not necessarily at the center of
  its body.

###### Notes

- The original parts remain intact following a successful intersect
  operation. In most cases, you should [`Destroy()`](Instance.md)
  all of the original parts and parent the returned
  [`Class.IntersectOperation`](IntersectOperation.md) to the same place as the calling
  [`Class.BasePart`](BasePart.md).
- By default, the face colors of the resulting intersection are borrowed
  from the [`Color`](BasePart.md) property of the original parts. To
  change the entire intersection to a specific color, set its
  [`UsePartColor`](PartOperation.md) property to `true`.
- If an intersect operation would result in a part with more than 20,000
  triangles, it will be simplified to 20,000 triangles.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CSG

**Parameters**

- `parts` (`Instances`) — The objects taking part in the intersection.
- `collisionfidelity` (`CollisionFidelity`, default `Default`) — The [`Enum.CollisionFidelity`](../enums/CollisionFidelity.md) value for the resulting [`Class.IntersectOperation`](IntersectOperation.md).
- `renderFidelity` (`RenderFidelity`, default `Automatic`) — The [`Enum.RenderFidelity`](../enums/RenderFidelity.md) value of the resulting [`Class.PartOperation`](PartOperation.md).

**Returns**

- `Instance` — Resulting [`Class.IntersectOperation`](IntersectOperation.md) with default name **Intersect**.

### BasePart:IsGrounded

Returns true if the object is connected to a part that will hold it in
place (eg an [`Anchored`](BasePart.md) part), otherwise returns
false.

Returns true if the object is connected to a part that will hold it in
place (eg an [`Anchored`](BasePart.md) part), otherwise returns
false. In an assembly that has an [`Anchored`](BasePart.md) part,
every other part is grounded.

- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Returns**

- `boolean` — Whether the object is connected to a part that will hold it in place.

### BasePart:MakeJoints

Creates a joint on any side of the object that has a surface ID that can
make a joint.

Creates a joint on any side of the [`Part`](BasePart.md) that has a
[`Enum.SurfaceType`](../enums/SurfaceType.md) that can make a joint it will create a joint with any
adjacent parts.

Joints will be created between the sides and any planar touching surfaces,
depending on the sides' surfaces.

- Smooth surfaces will not create joints
- Glue surfaces will create a [`Class.Glue`](Glue.md) joint
- Weld will create a [`Class.Weld`](Weld.md) joint with any surface except for
  Unjoinable
- Studs, Inlet, or Universal will each create a [`Class.Snap`](Snap.md) joint with
  either of other the other two surfaces (e.g. Studs with Inlet and
  Universal)
- Hinge and Motor surfaces create [`Class.Rotate`](Rotate.md) and [`Class.RotateV`](RotateV.md) joint
  instances

Unlike [`Class.Model:MakeJoints()`](Model.md), this function requires an array of
parts as a parameter. This array is given as follows:

```
part:MakeJoints({part1, part2, part3})
```

Joints are broken if enough force is applied to them due to an
[`Class.Explosion`](Explosion.md), unless a [`Class.ForceField`](ForceField.md) object is parented to the
[`Class.BasePart`](BasePart.md) or ancestor [`Class.Model`](Model.md). For this reason, they are
often used to make simple destructible buildings and other models.

- **Tags:** Deprecated
- **Deprecated:** SurfaceType based joining is deprecated, do not use MakeJoints for new
projects. [`WeldConstraints`](WeldConstraint.md) and
[`HingeConstraints`](HingeConstraint.md) should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### BasePart:makeJoints

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.BasePart:MakeJoints()`](BasePart.md)
which should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### BasePart:Resize

Changes the size of an object just like using the Studio resize tool.

Changes the size of an object just like using the Studio resize tool.

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `normalId` (`NormalId`) — The side to resize.
- `deltaAmount` (`int`) — How much to grow/shrink on the specified side.

**Returns**

- `boolean` — Whether the part is resized.

### BasePart:resize

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.BasePart:Resize()`](BasePart.md) which
should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `normalId` (`NormalId`)
- `deltaAmount` (`int`)

**Returns**

- `boolean`

### BasePart:SetNetworkOwner

Sets the given player as network owner for this and all connected parts.

Sets the given player as network owner for this and all connected parts.
When playerInstance is `nil`, the server will be the owner instead of a
player.

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `playerInstance` (`Player`, default `nil`) — The player being given network ownership of the part.

**Returns**

- `()`

### BasePart:SetNetworkOwnershipAuto

Lets the game engine dynamically decide who will handle the part's physics
(one of the clients or the server).

Lets the game engine dynamically decide who will handle the part's physics
(one of the clients or the server).

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Returns**

- `()`

### BasePart:SubtractAsync

Creates a new [`Class.UnionOperation`](UnionOperation.md) from the part, minus the geometry
occupied by the parts in the given array.

Creates a new [`Class.UnionOperation`](UnionOperation.md) from the part, minus the geometry
occupied by the parts in the given array. Only [`Parts`](Part.md) are
supported, not [`Class.Terrain`](Terrain.md) or [`MeshParts`](MeshPart.md). Similar to
[`Clone()`](Instance.md), the returned object has no set
[`Parent`](Instance.md).

Note that the resulting union cannot be empty due to subtractions. If the
operation would result in completely empty geometry, it will fail.

###### Migration

It is highly recommended to use the newer
[`Class.GeometryService:SubtractAsync()`](GeometryService.md) instead of this method. As well as
having better performance and more features, the new method differs as
follows:

- The output is an array of instances rather than a single instance.
- The input parts do not need to be parented to the scene, allowing for
  background operations.
- When the `SplitApart` option is set to `true` (default), each distinct
  body will be returned in its own [`Class.PartOperation`](PartOperation.md).
- All the returned parts are in the coordinate space of the main part, so
  their [`Class.PVInstance.Origin`](PVInstance.md) positions are the same as the main
  part's. This keeps the vertices of the mesh in the same position
  relative to the object as before the operation, but it does also mean
  the `(0, 0, 0)` of a returned part is not necessarily at the center of
  its body.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CSG

**Parameters**

- `parts` (`Instances`) — The objects taking part in the subtraction.
- `collisionfidelity` (`CollisionFidelity`, default `Default`) — The [`Enum.CollisionFidelity`](../enums/CollisionFidelity.md) value for the resulting [`Class.UnionOperation`](UnionOperation.md).
- `renderFidelity` (`RenderFidelity`, default `Automatic`) — The [`Enum.RenderFidelity`](../enums/RenderFidelity.md) value of the resulting [`Class.PartOperation`](PartOperation.md).

**Returns**

- `Instance` — Resulting [`Class.UnionOperation`](UnionOperation.md) with default name **Union**.

### BasePart:TorqueToAngularAcceleration

Returns the angular acceleration that would result from applying a given
torque to this part's assembly, optionally accounting for gyroscopic
effects.

Returns the world-space angular acceleration that would result from
applying the specified torque to the part's assembly, optionally taking
into account gyroscopic effects.

This is the inverse of [`Class.BasePart:AngularAccelerationToTorque()`](BasePart.md). It
is useful for predicting how an assembly will respond to an applied
torque.

The calculation uses:

**α = I⁻¹ · (τ − ω × (I · ω))**

where **I** is the assembly's world-space inertia tensor, **τ** is the
applied torque, and **ω** is the angular velocity.

If the part is not a descendant of [`Class.Workspace`](Workspace.md), returns `(0, 0, 0)`.
If the assembly is anchored, returns `(0, 0, 0)`.

###### Gyroscopic Effects

When a spinning assembly has an asymmetric inertia tensor, the
acceleration resulting from an applied torque also depends on the current
angular velocity. The `angVelocity` parameter accounts for these
gyroscopic effects. If omitted (defaults to zero), the result neglects
this contribution from the result.

- **Code samples:** BasePart-TorqueToAngularAcceleration
- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `torque` (`Vector3`) — The torque vector applied to the assembly in world space.
- `angVelocity` (`Vector3`, default `0, 0, 0`) — The current angular velocity of the assembly in world space. Defaults to `(0, 0, 0)`. Supply the assembly's angular velocity to account for gyroscopic effects.

**Returns**

- `Vector3` — A [`Datatype.Vector3`](../datatypes/Vector3.md) representing the resulting angular acceleration in world space.

### BasePart:UnionAsync

Creates a new [`Class.UnionOperation`](UnionOperation.md) from the part, plus the geometry
occupied by the parts in the given array.

Creates a new [`Class.UnionOperation`](UnionOperation.md) from the part, plus the geometry
occupied by the parts in the given array. Only [`Parts`](Part.md) are
supported, not [`Class.Terrain`](Terrain.md) or [`MeshParts`](MeshPart.md). Similar to
[`Clone()`](Instance.md), the returned object has no set
[`Parent`](Instance.md).

The following properties from the calling part are applied to the
resulting [`Class.UnionOperation`](UnionOperation.md):

- [`Color`](BasePart.md), [`Material`](BasePart.md),
  [`MaterialVariant`](BasePart.md),
  [`Reflectance`](BasePart.md),
  [`Transparency`](BasePart.md)
- [`CanCollide`](BasePart.md)
- [`Anchored`](BasePart.md), [`Density`](BasePart.md),
  [`Elasticity`](BasePart.md),
  [`ElasticityWeight`](BasePart.md),
  [`Friction`](BasePart.md),
  [`FrictionWeight`](BasePart.md)

###### Migration

It is highly recommended to use the newer
[`Class.GeometryService:UnionAsync()`](GeometryService.md) instead of this method. As well as
having better performance and more features, the new method differs as
follows:

- The output is an array of instances rather than a single instance.
- The input parts do not need to be parented to the scene, allowing for
  background operations.
- When the `SplitApart` option is set to `true` (default), each distinct
  body will be returned in its own [`Class.PartOperation`](PartOperation.md).
- All the returned parts are in the coordinate space of the main part, so
  their [`Class.PVInstance.Origin`](PVInstance.md) positions are the same as the main
  part's. This keeps the vertices of the mesh in the same position
  relative to the object as before the operation, but it does also mean
  the `(0, 0, 0)` of a returned part is not necessarily at the center of
  its body.

###### Notes

- The original parts remain intact following a successful union operation.
  In most cases, you should [`Destroy()`](Instance.md) all of the
  original parts and parent the returned [`Class.UnionOperation`](UnionOperation.md) to the
  same place as the calling [`Class.BasePart`](BasePart.md).
- By default, the resulting union respects the
  [`Color`](BasePart.md) property of each of its parts. To change
  the entire union to a specific color, set its
  [`UsePartColor`](PartOperation.md) property to `true`.
- If a union operation would result in a part with more than 20,000
  triangles, it will be simplified to 20,000 triangles.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CSG

**Parameters**

- `parts` (`Instances`) — The objects taking part in the union with the calling part.
- `collisionfidelity` (`CollisionFidelity`, default `Default`) — The [`Enum.CollisionFidelity`](../enums/CollisionFidelity.md) value for the resulting [`Class.UnionOperation`](UnionOperation.md).
- `renderFidelity` (`RenderFidelity`, default `Automatic`) — The [`Enum.RenderFidelity`](../enums/RenderFidelity.md) value of the resulting [`Class.PartOperation`](PartOperation.md).

**Returns**

- `Instance` — Resulting [`Class.UnionOperation`](UnionOperation.md) with default name **Union**.

## Events

### BasePart.LocalSimulationTouched

Fires on the local client when another part comes in contact with this
part.

Fired when another part comes in contact with another object. This event
only sends data to the client notifying it that two parts have collided,
whereas [`Class.BasePart.Touched`](BasePart.md) sends data to the server.

- **Tags:** Deprecated
- **Deprecated:** This event is deprecated in favor of [`Class.BasePart.Touched`](BasePart.md).
- **Code samples:** BasePart-LocalSimulationTouched1
- **security:** None

**Parameters**

- `part` (`BasePart`) — The other part that came in contact with this part.

### BasePart.OutfitChanged

Fires when the part's appearance changes due to a [`Class.Shirt`](Shirt.md).

Fired if the part's appearance is affected by the [`Class.Shirt`](Shirt.md) class.

- **Tags:** Deprecated
- **Deprecated:** This event is deprecated. Do not use it for new work.
- **security:** None

### BasePart.StoppedTouching

Fires on the local client when a part stops touching another part.

Deprecated. Fires on the local client when a part stops touching another
part, under conditions similar to those of [`Class.BasePart.TouchEnded`](BasePart.md).
This event is the client-only counterpart to [`Class.BasePart.TouchEnded`](BasePart.md):
it only notifies the local client that the two parts have separated,
whereas [`Class.BasePart.TouchEnded`](BasePart.md) also sends data to the server. Use
[`Class.BasePart.TouchEnded`](BasePart.md) instead.

- **Tags:** Deprecated
- **Deprecated:** This event is deprecated in favor of [`Class.BasePart.TouchEnded`](BasePart.md), which
should be used instead.
- **security:** None

**Parameters**

- `otherPart` (`BasePart`) — The other part that stopped touching the given part.

### BasePart.Touched

Fires when a part touches another part as a result of physical movement.

The **Touched** event fires when a part comes in contact with another
part. For instance, if **PartA** bumps into **PartB**, then
[`PartA.Touched`](BasePart.md) fires with **PartB**, and
[`PartB.Touched`](BasePart.md) fires with **PartA**.

This event only fires as a result of physical movement, so it will not
fire if the [`CFrame`](BasePart.md) property was changed such that
the part overlaps another part. This also means that at least one of the
parts involved must **not** be [`Anchored`](BasePart.md) at the
time of the collision.

This event works in conjunction with
[`Class.Workspace.TouchesUseCollisionGroups`](Workspace.md) to specify whether
[collision groups](../../../workspace/collisions.md#collision-filtering)
are acknowledged for detection.

- **Code samples:** Touching-Parts-Count, Model-Touched
- **security:** None

**Parameters**

- `otherPart` (`BasePart`) — The other part that came in contact with the given part.

### BasePart.TouchEnded

Fires when a part stops touching another part as a result of physical
movement.

Fires when a part stops touching another part under similar conditions to
those of [`Class.BasePart.Touched`](BasePart.md).

This event works in conjunction with
[`Class.Workspace.TouchesUseCollisionGroups`](Workspace.md) to specify whether
[collision groups](../../../workspace/collisions.md#collision-filtering)
are acknowledged for detection.

- **Code samples:** Touching-Parts-Count
- **security:** None

**Parameters**

- `otherPart` (`BasePart`) — The other part that stopped touching this part.
