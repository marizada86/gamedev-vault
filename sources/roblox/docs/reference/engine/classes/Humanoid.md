---
title: "Humanoid"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Humanoid.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Humanoid.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Humanoid
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 096836895d5f9017ef1ca97354b17ec2e513e1d6fd2afed236f44b3774a302e2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Humanoid

A special object that gives models the functionality of a character.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** Walking-Camera-Bobble-Effect

## Description

The Humanoid is a special object that gives models the functionality of a
character. It grants the model with the ability to physically walk around and
interact with various components of a Roblox experience. Humanoids are always
parented inside of a [`Class.Model`](Model.md), and the model is expected to be an
assembly of [`Class.BasePart`](BasePart.md) and [`Class.Motor6D`](Motor6D.md); the root part of the
assembly is expected to be named `HumanoidRootPart`. It also expects a part
named `Head` to be connected to the character's torso part, either directly or
indirectly. By default, there are two official types of character rigs
supplied by Roblox, each with their own set of rules:

#### R6

- A basic character rig that uses 6 parts for limbs.
- The `Head` part must be attached to a part named `Torso`, or the Humanoid
  will die immediately.
- BodyPart appearances are applied using [`Class.CharacterMesh`](CharacterMesh.md) objects.
- Certain properties, such as [`Class.Humanoid.LeftLeg`](Humanoid.md) and
  [`Class.Humanoid.RightLeg`](Humanoid.md), only work with R6.

#### R15

- More complex than R6, but also far more flexible and robust.
- Uses 15 parts for limbs.
- The `Head` part must be attached to a part named `UpperTorso` or the
  Humanoid will die immediately.
- BodyPart appearances have to be assembled directly.
- Can be dynamically rescaled by using special [`Class.NumberValue`](NumberValue.md) objects
  parented inside of the Humanoid.
- The Humanoid will automatically create [`Class.Vector3Value`](Vector3Value.md) objects named
  `OriginalSize` inside of each limb.
- If a NumberValue is parented inside of the Humanoid and is named one of the
  following, it will be used to control the scaling functionality:
  - BodyDepthScale
  - BodyHeightScale
  - BodyWidthScale
  - HeadScale

## Properties

### Humanoid.AutoJumpEnabled

Sets whether the character will automatically jump when they hit an
obstacle as a player on a mobile device.

AutoJumpEnabled sets whether or not the [`Class.Humanoid`](Humanoid.md) will attempt to
automatically jump over an obstacle it is walking towards.

Currently, this property only works when the following conditions are
true:

- The Humanoid's character model is the [`Class.Player.Character`](Player.md) of a
  [`Class.Player`](Player.md).
- The Player in question is using touch controls.

When a player's character spawns, the property's value matches the
player's [`Class.Player.AutoJumpEnabled`](Player.md) property - which in turn matches
the [`Class.StarterPlayer.AutoJumpEnabled`](StarterPlayer.md) property.

- **Type:** `boolean`
- **Code samples:** Auto-Jump-Toggle
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Jump Settings
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.AutomaticScalingEnabled

When Enabled, AutomaticScalingEnabled causes the size of the character to
change in response to the values in the humanoid's child scale values
changing.

The Humanoid has six child scale values including `BodyDepthScale`,
`BodyHeightScale`, `BodyProportionScale`, `BodyTypeScale`,
`BodyWidthScale`, `HeadScale`. Changing the value of any of these causes
the character's body parts and accessories to change size, but only if
`AutomaticScalingEnabled` is true.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Game
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### Humanoid.AutoRotate

AutoRotate sets whether or not the Humanoid will automatically rotate to
face in the direction they are moving in.

The AutoRotate property describes whether or not the Humanoid will
automatically rotate to face in the direction they are moving. When set to
true, the character model will gradually turn to face their movement
direction as the Humanoid walks around. When set to false, the character
model will remain fixated in its current rotation, unless a rotating force
is applied to the _HumanoidRootPart_.

If the character model happens to be the character of a player, then the
behavior of the Humanoid's rotation is influenced by the UserGameSetting's
RotateType property.

When the AutoRotate property is set to true, the RotateType property has
the following effects on the Humanoid's rotation:

<table>
	<thead>
		<tr>
			<th>RotationType</th>
			<th>Behavior</th>
			<th>Context</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>MovementRelative</td>
			<td></td>
			<td></td>
		</tr>
		<tr>
			<td>CameraRelative</td>
			<td>Character will rotate to face in the direction of the camera.</td>
			<td>Player has their camera zoomed into first-person, or they are in shift-lock mode.</td>
		</tr>
	</tbody>
</table>

- **Type:** `boolean`
- **Code samples:** AutoRotate
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.BreakJointsOnDeath

Determines whether the humanoid's joints break when in the
[`Enum.HumanoidStateType.Dead`](../enums/HumanoidStateType.md) state.

Determines whether the humanoid's joints break when in the
[`Enum.HumanoidStateType.Dead`](../enums/HumanoidStateType.md) state. Defaults to true.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior

### Humanoid.CameraOffset

An offset applied to the Camera's subject position when its CameraSubject
is set to this Humanoid.

The CameraOffset property specifies an offset to the camera's subject
position when its [`Class.Camera.CameraSubject`](Camera.md) is set to this
[`Class.Humanoid`](Humanoid.md).

The offset is applied in object-space, relative to the orientation of the
Humanoid's _HumanoidRootPart_. For example, an offset [`Datatype.Vector3`](../datatypes/Vector3.md)
value of _(0, 10, 0)_ offsets the player's camera to 10 studs above the
player's humanoid.

- **Type:** `Vector3`
- **Code samples:** Walking-Camera-Bobble-Effect
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarBehavior

### Humanoid.CollisionType

Selects the [`Enum.HumanoidCollisionType`](../enums/HumanoidCollisionType.md) for R15 and Rthro non-player
characters.

This property selects the [`Enum.HumanoidCollisionType`](../enums/HumanoidCollisionType.md) for R15 and Rthro
non-player characters.

- **Type:** `HumanoidCollisionType`
- **Tags:** Deprecated
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Humanoid.DisplayDistanceType

Controls the distance behavior of the humanoid's name and health display.

The **DisplayDistanceType** property controls the distance behavior of the
humanoid's name and health display. This property is set using the
[`Enum.HumanoidDisplayDistanceType`](../enums/HumanoidDisplayDistanceType.md) enum with three available values, each
with their own set of rules:

- When set to [`Viewer`](../enums/HumanoidDisplayDistanceType.md), the humanoid sees
  the name/health of other humanoids within range of its own
  `NameDisplayDistance` and `HealthDisplayDistance`.
- When set to [`Subject`](../enums/HumanoidDisplayDistanceType.md), the humanoid
  takes **full control** over its own name and health display through its
  `NameDisplayDistance` and `HealthDisplayDistance` values.
- When set to [`None`](../enums/HumanoidDisplayDistanceType.md), the humanoid's name
  and health bar do not appear under any circumstances.

See
[Character Name/Health Display](../../../characters/name-health-display.md)
for an in-depth guide on controlling the appearance of character names and
health bars.

- **Type:** `HumanoidDisplayDistanceType`
- **Code samples:** displaying-a-humanoid-s-health-and-name
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### Humanoid.DisplayName

Sets the text of a Humanoid, displayed above their head.

`DisplayName` is a property that determines the Humanoid's name display
when visible. By default, a new Humanoid will have the value of an empty
string. If `DisplayName` is an empty string, the humanoid's name display
will default to the humanoid's parent's name property.

###### Player Character Loading

When players load their character, either automatically or through the use
of [`LoadCharacterAsync()`](Player.md), the Humanoid
that is created by the engine will have its `DisplayName` property set to
the player's `DisplayName` property.

###### StarterCharacter and StarterHumanoid

When a [`Class.Humanoid`](Humanoid.md) named `StarterHumanoid` is parented to
[`Class.StarterPlayer`](StarterPlayer.md), or when a Humanoid is present in a Model named
`StarterCharacter`, the DisplayName property will be respected when
Characters are loaded by Players in the game. The engine will only
override the `DisplayName` property of the Humanoid with the `DisplayName`
property of the player if the [`Class.Humanoid.DisplayName`](Humanoid.md) of
`StarterHumanoid` is an empty string.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### Humanoid.EvaluateStateMachine

Used to disable the internal physics and state machine of the Humanoid.

Used to disable the internal physics and state machine of the `Humanoid`.

###### What does turning this off do?

- **No forces** - The humanoid will not apply forces to any of its parts.
  The humanoid will not move the character in any way.
- **No sensors** - The humanoid will not run any spatial queries to detect
  floors, ladders, or other obstacles (such as auto-jump).
- **No collision changes** - The humanoid will not alter the collision
  state of any of the character parts. By default, only the torso and head
  have [`Class.Part.CanCollide`](Part.md) enabled.
- **No state transitions or replication** - The humanoid will not
  automatically update its state. You can still set humanoid state with a
  script, but it will not automatically replicate.

###### What does turning this off **not** do?

- **State events** - If manually setting humanoid states, the events for
  each of the humanoid's states and
  [`StateChanged`](Humanoid.md) will still fire, which means
  the Animate script will still receive them and animate the character
  based on its current humanoid state.
- **Appearance** - [`Class.HumanoidDescription`](HumanoidDescription.md), clothes, accessories and
  other humanoid rendering behavior.
- **Camera and player scripts** - The humanoid is still linked to
  [`Class.Players`](Players.md) and camera scripts, which ensures the camera will
  continue to follow the [`Class.Humanoid.RootPart`](Humanoid.md).
- **Player input handling** - The [`Class.Humanoid.MoveDirection`](Humanoid.md) property
  will still be updated via the [`Class.Humanoid:Move()`](Humanoid.md) function and
  [`Class.PlayerScripts`](PlayerScripts.md) for input.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.FloorMaterial

Describes the [`Enum.Material`](../enums/Material.md) that the [`Class.Humanoid`](Humanoid.md) is currently
standing on. If the [`Class.Humanoid`](Humanoid.md) isn't standing on anything, the value
of this property will be _Air_.

This is a read-only property that describes the [`Enum.Material`](../enums/Material.md) the
[`Class.Humanoid`](Humanoid.md) is currently standing on. It works with both regular
[`Parts`](BasePart.md) and [`Class.Terrain`](Terrain.md) voxels.

The code sample below demonstrates how to listen to when this property
changes using [`Class.Object:GetPropertyChangedSignal()`](Object.md). When the material
the humanoid is standing on changes, it will print a message indicating
the new material being stood on.

```lua
local Humanoid = route.to.humanoid

Humanoid:GetPropertyChangedSignal("FloorMaterial"):Connect(function()
	print("New value for FloorMaterial: " .. tostring(Humanoid.FloorMaterial))
end)
```

###### Caveats

- When the [`Class.Humanoid`](Humanoid.md) is not standing on a floor, the value of this
  property will be set to _Air_.
  - This occurs because Enum properties cannot have an empty value.
  - This can cause some confusion if a part has its material is set to
    Air, though in practice, parts are not supposed to use that material
    in the first place.
- The character model of the [`Class.Humanoid`](Humanoid.md) must be able to collide with
  the floor, or else it will not be detected.
  - You cannot test if the [`Class.Humanoid`](Humanoid.md) is swimming with this
    property. You should instead use its [`Class.Humanoid:GetState()`](Humanoid.md)
    function.

- **Type:** `Material`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.Health

Describes the current health of the Humanoid on the range [0,
[`Class.Humanoid.MaxHealth`](Humanoid.md)].

This property represents the current health of the [`Class.Humanoid`](Humanoid.md). The
value is restricted to the range between 0 and
[`MaxHealth`](Humanoid.md). If the humanoid is dead, this
property is continually set to 0.

Note that the [`TakeDamage()`](Humanoid.md) function may be
used to subtract from [`Health`](Humanoid.md) instead of setting
the property directly.

###### Health Regeneration

By default, a passive health regeneration script is automatically inserted
into humanoids. This causes non-dead player characters to regenerate 1% of
[`MaxHealth`](Humanoid.md) each second. To disable this
regeneration behavior, add an empty [`Class.Script`](Script.md) named **Health** to
[`Class.StarterCharacterScripts`](StarterCharacterScripts.md).

###### Health Bar Display

When [`Health`](Humanoid.md) is less than
[`MaxHealth`](Humanoid.md), a health bar is displayed
in-experience. The display behavior of the health bar is dependent on the
[`HealthDisplayDistance`](Humanoid.md) and
[`HealthDisplayType`](Humanoid.md).

See
[Character Name/Health Display](../../../characters/name-health-display.md)
for an in-depth guide on controlling the appearance of character names and
health bars.

###### Death

When the value of the character's health reaches 0, the [`Class.Humanoid`](Humanoid.md)
automatically transitions to the [`Enum.HumanoidStateType.Dead`](../enums/HumanoidStateType.md) state. In
this state, [`Health`](Humanoid.md) is locked to 0; however, there
is no error or warning for setting the [`Health`](Humanoid.md) of a
dead humanoid to a positive nonzero value.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Game
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarBehavior

### Humanoid.HealthDisplayDistance

Used in conjunction with the
[`DisplayDistanceType`](Humanoid.md) property to
control the distance from which a humanoid's health bar can be seen.

This property is a number used in conjunction with the
[`DisplayDistanceType`](Humanoid.md) property to
control the distance from which a humanoid's health bar can be seen.

See
[Character Name/Health Display](../../../characters/name-health-display.md)
for an in-depth guide on controlling the appearance of character names and
health bars.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### Humanoid.HealthDisplayType

Controls when the humanoid's health bar is allowed to be displayed.

This property controls when a humanoid's health bar is allowed to be
displayed. By default, this property is set to
[`DisplayWhenDamaged`](../enums/HumanoidHealthDisplayType.md), which makes the
health bar only display when a humanoid's [`Health`](Humanoid.md)
is less than its [`MaxHealth`](Humanoid.md). It can also be set
to [`AlwaysOn`](../enums/HumanoidHealthDisplayType.md), which makes the health bar
always display, or [`AlwaysOff`](../enums/HumanoidHealthDisplayType.md), which
prevents it from ever displaying.

Note that this property functions independently of the humanoid's
[`HealthDisplayDistance`](Humanoid.md) property
which is responsible for making the health bar fade out at certain
distances. If `Humanoid.HealthDisplayType|HealthDisplayType` is set to
[`AlwaysOn`](../enums/HumanoidHealthDisplayType.md), it will still fade out
depending the how
[`HealthDisplayDistance`](Humanoid.md) is
configured.

See
[Character Name/Health Display](../../../characters/name-health-display.md)
for an in-depth guide on controlling the appearance of character names and
health bars.

- **Type:** `HumanoidHealthDisplayType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### Humanoid.HipHeight

Determines the distance off the ground the [`Class.Humanoid.RootPart`](Humanoid.md)
should be.

Determines the distance (in studs) off the ground the
[`RootPart`](Humanoid.md) should be when the humanoid is
standing. The [`RigType`](Humanoid.md) influences the way this
property behaves.

For R15 rigs, a suitable hip height is preset to ensure the height of the
[`RootPart`](Humanoid.md) is correct. The height of the legs is
not used. The overall height of the humanoid can be described in the
following formula:

```lua
Height = (0.5 * RootPart.Size.Y) + HipHeight
```

For R6 rigs, [`HipHeight`](Humanoid.md) instead describes a
relative offset. The overall height of the humanoid can be described in
the following formula:

```lua
Height = LeftLeg.Size.Y + (0.5 * RootPart.Size.Y) + HipHeight
```

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Game
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance
- **simulationAccess:** true

### Humanoid.Jump

If `true`, the [`Class.Humanoid`](Humanoid.md) jumps with an upwards force.

If `true`, the [`Class.Humanoid`](Humanoid.md) jumps with an upwards force equal to the
value of [`Class.Humanoid.JumpPower`](Humanoid.md) or the height of
[`Class.Humanoid.JumpHeight`](Humanoid.md), depending on the value of
[`Class.Humanoid.UseJumpPower`](Humanoid.md).

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.JumpHeight

Provides control over the height that the [`Class.Humanoid`](Humanoid.md) jumps to.

Provides control over the height a [`Class.Humanoid`](Humanoid.md) jumps, in studs. The
starting value of this property is determined by the value of
[`Class.StarterPlayer.CharacterJumpHeight`](StarterPlayer.md) which defaults to 7.2.

Although setting this property to 0 will effectively prevent the humanoid
from jumping, it's recommended to disable jumping by disabling the
[`Enum.HumanoidStateType.Jumping`](../enums/HumanoidStateType.md) state through
[`Class.Humanoid:SetStateEnabled()`](Humanoid.md).

This property is only visible in the
[Properties](../../../studio/properties.md) window if
[`Class.Humanoid.UseJumpPower`](Humanoid.md) is set to **false**, as it is not relevant
otherwise (instead, [`Class.Humanoid.JumpPower`](Humanoid.md) is used).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Jump Settings
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.JumpPower

Determines how much upwards force is applied to the [`Class.Humanoid`](Humanoid.md) when
jumping.

Determines how much upwards force is applied to the [`Class.Humanoid`](Humanoid.md) when
jumping. The starting value of this property is determined by the value of
[`Class.StarterPlayer.CharacterJumpPower`](StarterPlayer.md) which defaults to 50 and is
constrained between 0 and 1000. Note that jumps are also influenced by the
[`Class.Workspace.Gravity`](Workspace.md) property which determines the acceleration due
to gravity.

Although setting this property to 0 will effectively prevent the humanoid
from jumping, it's recommended to disable jumping by disabling the
[`Enum.HumanoidStateType.Jumping`](../enums/HumanoidStateType.md) state through
[`Class.Humanoid:SetStateEnabled()`](Humanoid.md).

This property is only visible in the
[Properties](../../../studio/properties.md) window if
[`Class.Humanoid.UseJumpPower`](Humanoid.md) is set to **true**, as it is not relevant
otherwise (instead, [`Class.Humanoid.JumpHeight`](Humanoid.md) is used).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Jump Settings
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.LeftLeg

A reference to the humanoid's _Left Leg_ part.

A reference to the humanoid's _Left Leg_ part. The value of this property
will always be `nil` if the humanoid's [`RigType`](Humanoid.md) is
set to R15.

- **Type:** `BasePart`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This instance only works with the old R6 rig. It will not work with the
R15 rig and should not be used in new work not using the R6 rig.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarBehavior

### Humanoid.MaxHealth

The maximum value of a humanoid's [`Health`](Humanoid.md).

The maximum value of a humanoid's [`Health`](Humanoid.md).

The value of this property is used alongside the
[`Health`](Humanoid.md) property to size the default health bar
display. When a humanoid's [`Health`](Humanoid.md) reaches
[`MaxHealth`](Humanoid.md), its health bar may not be displayed,
depending on its [`HealthDisplayType`](Humanoid.md)
property.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Game
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior

### Humanoid.maxHealth

- **Type:** `float`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This deprecated property is a variant of [`Class.Humanoid.MaxHealth`](Humanoid.md) which
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Game
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarBehavior

### Humanoid.MaxSlopeAngle

The maximum slope angle that a humanoid can walk on without slipping.

This property determines the maximum slope angle that a humanoid can
climb. If the angle of a slope is greater than a humanoid's MaxSlopeAngle,
they will slide down the slope.

When a character spawns, this property is set according to the value of
[`Class.StarterPlayer.CharacterMaxSlopeAngle`](StarterPlayer.md).

The value of this property is constrained to values between 0° and 89°. It
defaults to 89°, so humanoids can climb pretty much any slope they want by
default.

- **Type:** `float`
- **Code samples:** limiting-the-slope-a-humanoid-can-walk-up
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Game
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior

### Humanoid.MoveDirection

Describes the direction that the [`Class.Humanoid`](Humanoid.md) is walking in.

**MoveDirection** is a read-only property that describes the direction a
[`Class.Humanoid`](Humanoid.md) is walking in, as a unit vector or zero length vector.
The direction is described in world space.

Because this property is read-only, it cannot be set by a [`Class.Script`](Script.md)
or [`Class.LocalScript`](LocalScript.md).

- **Type:** `Vector3`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Walking-Camera-Bobble-Effect
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.NameDisplayDistance

Used in conjunction with the [`Class.Humanoid.DisplayDistanceType`](Humanoid.md) property
to control the distance from which a humanoid's name can be seen.

The **NameDisplayDistance** property is a number used in conjunction with
the [`Class.Humanoid.DisplayDistanceType`](Humanoid.md) property to control the distance
from which a humanoid's name can be seen.

See
[Character Name/Health Display](../../../characters/name-health-display.md)
for an in-depth guide on controlling the appearance of character names and
health bars.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### Humanoid.NameOcclusion

Controls whether a humanoid's name and health bar can be seen behind walls
or other objects.

Controls whether a humanoid's name and health bar can be seen behind walls
or other objects. This property is a [`Enum.NameOcclusion`](../enums/NameOcclusion.md) value and can be
configured to occlude all names, enemy names, or disable occlusion
entirely.

In cases where the [`LocalPlayer`](Players.md) has no
[`Class.Humanoid`](Humanoid.md) associated with it, this property instead applies to the
subject [`Class.Humanoid`](Humanoid.md).

See
[Character Name/Health Display](../../../characters/name-health-display.md)
for an in-depth guide on controlling the appearance of character names and
health bars.

- **Type:** `NameOcclusion`
- **Code samples:** occlude-player-names
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### Humanoid.PlatformStand

Determines whether the [`Class.Humanoid`](Humanoid.md) is currently in the
[`Enum.HumanoidStateType.PlatformStanding`](../enums/HumanoidStateType.md) state.

Determines whether the [`Class.Humanoid`](Humanoid.md) is currently in the
[`Enum.HumanoidStateType.PlatformStanding`](../enums/HumanoidStateType.md) state. When true, the Humanoid
is in a state where it is free-falling and cannot move. This state behaves
similar to sitting, except that jumping does not free the humanoid from
the state.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarBehavior

### Humanoid.RequiresNeck

Allows developers to disable the behavior where a player
`Character|character` dies if the Neck [`Class.Motor6D`](Motor6D.md) is removed or
disconnected even momentarily.

Allows developers to disable the behavior where a player
`Character|character` dies if the Neck [`Class.Motor6D`](Motor6D.md) is removed or
disconnected even momentarily. This property defaults to true.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior

### Humanoid.RightLeg

A reference to the humanoid's _Right Leg_ part.

A reference to the humanoid's _Right Leg_ part. The value of this property
will always be `nil` if the humanoid's [`RigType`](Humanoid.md) is
set to R15.

- **Type:** `BasePart`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This instance only works with the old R6 rig. It will not work with the
R15 rig and should not be used in new work not using the R6 rig.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarBehavior

### Humanoid.RigType

Describes whether this [`Class.Humanoid`](Humanoid.md) is utilizing the legacy R6
character rig, or the new R15 character rig.

**RigType** describes whether a [`Class.Humanoid`](Humanoid.md) is utilizing the legacy
R6 character rig, or the newer R15 character rig.

The R6 rig uses 6 visible [`Parts`](Part.md) while the R15 rig uses 15
visible [`Parts`](Part.md). R15 rigs have more joints than R6 rigs, making
them much more versatile when being animated.

Note that if this property is set incorrectly, the [`Class.Humanoid`](Humanoid.md) will
not function correctly. For example, if a R15 humanoid's **RigType** is
set to R6, the [`Class.Humanoid`](Humanoid.md) will die as there is no [`Class.BasePart`](BasePart.md)
called **Torso** connected to a [`Class.BasePart`](BasePart.md) called **Head**.

- **Type:** `HumanoidRigType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### Humanoid.RootPart

A reference to the humanoid's `HumanoidRootPart` object.

A reference to the humanoid's `HumanoidRootPart` object. The
`HumanoidRootPart` is required for all assemblies that include a
[`Class.Humanoid`](Humanoid.md) and is the primary driving part of the [`Class.Humanoid`](Humanoid.md)
that controls a humanoid's movement through the 3D world. This part is
normally invisible and typically resides in the local origin center of the
character model.

The `HumanoidRootPart` is included in all platform-wide avatar characters,
and automatically created when a character model is imported into Studio.
It's possible to manually add a `HumanoidRootPart` to a model by adding a
[`Class.Part`](Part.md) named `HumanoidRootPart` and ensuring it's the root part of
the assembly.

Use this property to reference the specific `HumanoidRootPart` without
searching the model hierarchy. You can get or set the `Class.CFrame` of
this part to change position or reorient the entire character model.

For R15 or higher-fidelity characters, the [`Class.Model.PrimaryPart`](Model.md) of
the [`Class.Player.Character`](Player.md) model is also set to `HumanoidRootPart`.

While R6 characters also include a `HumanoidRootPart`, the R6 characters,
[`Class.Model.PrimaryPart`](Model.md) is set to the `Head` part.

- **Type:** `BasePart`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.SeatPart

A reference to the seat that a [`Class.Humanoid`](Humanoid.md) is currently sitting in,
if any.

SeatPart is a reference to the seat that a [`Class.Humanoid`](Humanoid.md) is currently
sitting in, if any. The value of this property can be either a
[`Class.Seat`](Seat.md), or a [`Class.VehicleSeat`](VehicleSeat.md). It will be _nil_ if the Humanoid
is not currently sitting in a seat.

Note:

- For a bool describing if the [`Class.Humanoid`](Humanoid.md) is currently sitting or
  not, see [`Class.Humanoid.Sit`](Humanoid.md)

- **Type:** `BasePart`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.Sit

Describes whether the [`Class.Humanoid`](Humanoid.md) is currently sitting.

The Sit property is a boolean that indicates whether the [`Class.Humanoid`](Humanoid.md)
is currently sitting. [`Humanoids`](Humanoid.md) can be forced into a
sitting state by setting this property's value to true. If the
[`Class.Humanoid`](Humanoid.md) isn't attached to a seat while in its sitting state, it
will trip over with no collision in its legs. A [`Class.Humanoid`](Humanoid.md) can
escape from the sitting state by jumping.

Note:

- The [`Class.Seat`](Seat.md) or [`Class.VehicleSeat`](VehicleSeat.md) the [`Class.Humanoid`](Humanoid.md) is sitting
  on can be obtained using the [`Class.Humanoid.SeatPart`](Humanoid.md) property
- It is possible to detect when a Humanoid sits by connecting to the
  [`Class.Humanoid.Seated`](Humanoid.md) event.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.TargetPoint

Describes the 3D position where the [`Class.Player`](Player.md) controlling the
[`Class.Humanoid`](Humanoid.md) last clicked in the world while using a [`Class.Tool`](Tool.md).

**Do not use** This property only works with Experimental Mode enabled,
which has been entirely discontinued.

This property describes a 3D position in space where the [`Class.Player`](Player.md)
controlling this [`Class.Humanoid`](Humanoid.md) last clicked with a [`Class.Tool`](Tool.md)
equipped.

This property is primarily used by classic tools to determine what a
humanoid is targeting when they activate a tool. If you give an NPC a
classic rocket launcher, set their **TargetPoint**, and then call the
tool's [`Class.Tool:Activate()`](Tool.md) function, you can make the NPC fire a
rocket at the target point.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarBehavior

### Humanoid.Torso

A reference to a humanoid's root driving part.

A reference to a humanoid's root driving part. Contrary to the name of
this property, it will only point to the Torso part if a humanoid doesn't
have a HumanoidRootPart.

- **Type:** `BasePart`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This instance only works with the old R6 rig. It will not work with the
R15 rig and should not be used in new work not using the R6 rig.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarBehavior

### Humanoid.UseJumpPower

Determines whether the [`JumpHeight`](Humanoid.md) (false) or
[`Class.Humanoid.JumpPower`](Humanoid.md) (true) property is used.

When a character spawns, this property is set according to the value of
[`Class.StarterPlayer.CharacterUseJumpPower`](StarterPlayer.md), which defaults to true.

When jumping, with this set to false, the [`Class.Humanoid.JumpHeight`](Humanoid.md)
value is used to ensure the humanoid jumps to that height. With this set
to true, the [`Class.Humanoid.JumpPower`](Humanoid.md) value is used to apply an upward
force.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Jump Settings
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.UsesAvatarCollider

Whether an avatar collider applied by Avatar Settings does all of the
character's colliding.

This property is `true` while an avatar collider applied by the Avatar
Settings collision rules, such as the one created by
[`SingleCollider`](../enums/AvatarSettingsCollisionMode.md), does all
of the character's colliding. While `true`, the character's body parts
(head, torso, limbs and `HumanoidRootPart`) shouldn't collide in any state
except [`Enum.HumanoidStateType.Dead`](../enums/HumanoidStateType.md), where
[`Class.Humanoid:GetCanCollideOnDeath()`](Humanoid.md) decides. Defaults to `false`.

The engine sets this property when it creates an avatar collider for the
character, and clears it when the colliders are removed, for example when
[`Class.Humanoid:ApplyAvatarRulesAsync()`](Humanoid.md) applies default collision rules.
It replicates from the server, isn't saved, and isn't copied by
[`Class.Instance:Clone()`](Instance.md). Scripts can read it but can't set it. A
sandboxed script needs the `AvatarBehavior` capability to read it.

The humanoid applies this collision itself only while
[`EvaluateStateMachine`](Humanoid.md) is `true`. A
script character controller that turns the state machine off can read this
property to leave body-part collisions off.

- **Type:** `boolean`
- **Tags:** Hidden
- **security:** `{"read":"None","write":"NotAccessibleSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.WalkSpeed

Describes the humanoid's maximum movement speed in studs per second.

This property describes how quickly the [`Class.Humanoid`](Humanoid.md) is able to walk,
in studs per second. It defaults to the value of
[`Class.StarterPlayer.CharacterWalkSpeed`](StarterPlayer.md) (`16`), meaning a player
character can move 16 studs in any direction each second.

###### Notes

- When controlled on a mobile device or a gamepad, a humanoid can walk
  slower than its [`WalkSpeed`](Humanoid.md) if the controlling
  thumbstick is moved just a gradual degree from center.
- You can freeze a humanoid in place by setting
  [`WalkSpeed`](Humanoid.md) to `0`, effectively preventing the
  controlling player from moving it through the default movement
  mechanisms. Note, however, that [`WalkSpeed`](Humanoid.md) is
  a client‑replicated property which can be modified locally, so it should
  **not** be used as a security mechanism or as the sole method for
  preventing humanoid movement.
- The default animation script scales a humanoid's movement animations
  based on how fast it is moving relative to the default speed of 16
  studs/second.
- The speed at which the [`Class.Humanoid`](Humanoid.md) is currently walking can be
  obtained using the [`Running`](Humanoid.md) event.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Game
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### Humanoid.WalkToPart

A reference to a part whose position is trying to be reached by a
humanoid.

`WalkToPart` is a reference to a [`Class.BasePart`](BasePart.md) that the humanoid is
trying to reach, after having been prompted to do so via the
[`MoveTo()`](Humanoid.md) method.

When `WalkToPart` is set and a humanoid is actively trying to reach the
part, it will keep updating its [`Datatype.Vector3`](../datatypes/Vector3.md) goal to be the position
of the part, plus the [`WalkToPoint`](Humanoid.md) translated
in object space relative to the rotation of the part. This can be
described in Luau as:

```lua
goal = humanoid.WalkToPart.CFrame:PointToObjectSpace(humanoid.WalkToPoint)
```

Note that simply setting the value of `WalkToPart` is not sufficient to
make a humanoid start "following" a part. Call
[`MoveTo()`](Humanoid.md) to initiate movement.

- **Type:** `BasePart`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarBehavior

### Humanoid.WalkToPoint

The position that a humanoid is trying to reach, after a call to
[`Class.Humanoid:MoveTo()`](Humanoid.md) is made.

`WalkToPoint` describes the 3D position in space that a humanoid is trying
to reach, after having been prompted to do so via the
[`MoveTo()`](Humanoid.md) method.

If a humanoid's [`WalkToPart`](Humanoid.md) is set, the goal is
set by transforming `WalkToPoint` relative to the part's position and
rotation. Otherwise, the humanoid will try to reach the 3D position
specified by `WalkToPoint` directly.

Note that simply setting the value of `WalkToPoint` is not sufficient to
make a humanoid start moving toward a point. Call
[`MoveTo()`](Humanoid.md) to initiate movement.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

## Methods

### Humanoid:AddAccessory

Attaches the specified [`Class.Accessory`](Accessory.md) to the humanoid's parent.

This method attaches the specified [`Class.Accessory`](Accessory.md) to the humanoid's
parent.

When this method is called, an [`Class.Accessory`](Accessory.md) is attached to the
character by searching for an [`Class.Attachment`](Attachment.md) in the humanoid's parent
that shares the same name as an [`Class.Attachment`](Attachment.md) in the accessory's
**Handle** [`Class.Part`](Part.md). If one is found, the **Handle** part will be
connected to the parent of the [`Class.Attachment`](Attachment.md) using a [`Class.Weld`](Weld.md),
and the weld will be configured so the [`Attachments`](Attachment.md)
occupy the same space.

If the required [`Class.Attachment`](Attachment.md) can not be found, then the
[`Class.Accessory`](Accessory.md) will remain parented to the humanoid's parent but it
will be unattached.

Typically, accessory welds are created on the server, but they can be
created on the client under certain circumstances. In these situations,
client-sided calls to [`AddAccessory()`](Humanoid.md) may
not always produce the desired behavior and you can use
[`BuildRigFromAttachments()`](Humanoid.md) to
force the expected weld creation.

- **Code samples:** Humanoid-AddAccessory-Example
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `accessory` (`Instance`) — The [`Class.Accessory`](Accessory.md) to be attached.

**Returns**

- `()`

### Humanoid:AddCustomStatus

Adds a custom status to the Humanoid.

Adds a BoolValue to the Humanoid's _Status_ object, whose name is equal to
the string passed as the _status_ argument. If the status already exists,
a new BoolValue will not be created.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it was a part of the unfinished RbxStatus
library which would have allowed you to add conditions to a Humanoid. Do
not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `status` (`string`) — The custom status name to add to the Humanoid.

**Returns**

- `boolean` — Whether the custom status was successfully added; returns false if it already exists.

### Humanoid:AddStatus

Adds a BoolValue to the Humanoid's _Status_ object.

Adds a BoolValue to the Humanoid's _Status_ object, whose name is equal to
the name of the _Status_ enum passed as the _status_ argument. If the
status already exists, a new BoolValue will not be created.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it was a part of the unfinished RbxStatus
library which would have allowed you to add conditions to a Humanoid. Do
not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `status` (`Status`, default `Poison`) — The [`Enum.Status`](../enums/Status.md) value to add to the Humanoid.

**Returns**

- `boolean` — Whether the status was successfully added; returns false if it already exists.

### Humanoid:ApplyAvatarRulesAsync

Applies an [`Class.AvatarRules`](AvatarRules.md) tree to the character in place of the
experience's Avatar Settings.

This yielding method applies avatar rules to the character that this
[`Class.Humanoid`](Humanoid.md) belongs to. The rules replace the experience's
[Avatar Settings](../../../studio/avatar-settings.md) for this
application: a category that `avatarRules` omits uses that category's
default values. If `avatarRules` is `nil` or omitted, the experience's
Avatar Settings are applied.

Instead of an instance, `avatarRules` can be a table with the same
structure, keyed by class and property name. Enum properties accept an
[`Datatype.EnumItem`](../datatypes/EnumItem.md), its name, or its value. The method validates the
whole table first; if any key or value is invalid, it raises an error
listing every problem and applies nothing.

```lua
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
	player.CharacterAppearanceLoaded:Connect(function(character)
		local humanoid = character:FindFirstChildOfClass("Humanoid")
		humanoid:ApplyAvatarRulesAsync({
			AvatarRules = {
				AvatarCollisionRules = {
					CollisionMode = Enum.AvatarSettingsCollisionMode.SingleCollider,
				},
			},
		})
	end)
end)
```

Applying rules doesn't change the character's rig type, and on an R6 rig
only the body part and classic clothing overrides take effect. The rules
aren't kept: when the character respawns, or a [`Class.HumanoidDescription`](HumanoidDescription.md)
is applied with
[`UseAvatarSettings`](HumanoidDescription.md) set to
`true`, the experience's Avatar Settings, or that description's own
[`Class.AvatarRules`](AvatarRules.md) child, are used instead.

This method raises an error if:

- `avatarRules` isn't a valid [`Class.AvatarRules`](AvatarRules.md) tree, or the table
  describing one is invalid. See [`Class.AvatarRules`](AvatarRules.md) for what a valid tree
  contains.
- The character is R15 and has no `HumanoidRootPart`.
- It's called from a client on a [`Class.Humanoid`](Humanoid.md) that the server created.
  A client can only apply rules to a [`Class.Humanoid`](Humanoid.md) it created itself.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `avatarRules` (`(AvatarRules | { [string]: any })?`) — An [`Class.AvatarRules`](AvatarRules.md) instance, a table describing one, or `nil` to apply the experience's Avatar Settings.

**Returns**

- `()`

### Humanoid:ApplyDescription

Makes the character's look match that of the passed in
[`Class.HumanoidDescription`](HumanoidDescription.md).

This yielding method makes the character's look match that of the passed
in [`Class.HumanoidDescription`](HumanoidDescription.md). A copy of the passed
[`Class.HumanoidDescription`](HumanoidDescription.md) is cached as the [`Class.HumanoidDescription`](HumanoidDescription.md)
for the [`Class.Humanoid`](Humanoid.md).

This method is optimized through making the assumption that only this
method is used to change the appearance of the character, and no changes
are made through other means between calls. If changes are made to the
character between calls, then this method may not make the character
reflect the passed in [`Class.HumanoidDescription`](HumanoidDescription.md) accurately.

This method has been superseded by
[`ApplyDescriptionAsync()`](Humanoid.md), which
should be used for all new work.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`ApplyDescriptionAsync()`](Humanoid.md).
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `humanoidDescription` (`HumanoidDescription`) — The [`Class.HumanoidDescription`](HumanoidDescription.md) instance which you want to set the character to match.
- `assetTypeVerification` (`AssetTypeVerification`, default `Default`) — The asset type verification mode.

**Returns**

- `()`

### Humanoid:ApplyDescriptionAsync

Makes the character's look match that of the passed in
[`Class.HumanoidDescription`](HumanoidDescription.md). If `HumanoidDescription.UseAvatarSettings` is
true, the Avatar Settings for the experience will also be applied to the
character.

This yielding method makes the character's look match that of the passed
in [`Class.HumanoidDescription`](HumanoidDescription.md). A copy of the passed
[`Class.HumanoidDescription`](HumanoidDescription.md) is cached as the [`Class.HumanoidDescription`](HumanoidDescription.md)
for the [`Class.Humanoid`](Humanoid.md).

If the description's
[`UseAvatarSettings`](HumanoidDescription.md) is `true`,
avatar rules are also applied: the description's [`Class.AvatarRules`](AvatarRules.md) child
if it has one, or the experience's
[Avatar Settings](../../../studio/avatar-settings.md) otherwise. If it's
`false`, no avatar rules are applied and any [`Class.AvatarRules`](AvatarRules.md) child is
ignored.

This method is optimized through making the assumption that only this
method is used to change the appearance of the character, and no changes
are made through other means between calls. If changes are made to the
character between calls, then this method may not make the character
reflect the passed in [`Class.HumanoidDescription`](HumanoidDescription.md) accurately. If you want
to use this method in conjunction with other means of updating the
character, [`Class.Humanoid:ApplyDescriptionResetAsync()`](Humanoid.md) will always
ensure the character reflects the passed in [`Class.HumanoidDescription`](HumanoidDescription.md).

###### See Also

- [`Class.Humanoid:GetAppliedDescription()`](Humanoid.md) which returns the
  [`Class.HumanoidDescription`](HumanoidDescription.md) currently applied to the humanoid.
- [`Class.Players:GetHumanoidDescriptionFromUserIdAsync()`](Players.md) which returns a
  [`Class.HumanoidDescription`](HumanoidDescription.md) describing the avatar for the passed in
  user.
- [`Class.Players:GetHumanoidDescriptionFromOutfitIdAsync()`](Players.md) which returns
  a [`Class.HumanoidDescription`](HumanoidDescription.md) whose parameters are initialized to match
  that of the passed in server-side outfit asset.
- [`Class.Player:LoadCharacterWithHumanoidDescriptionAsync()`](Player.md) which spawns
  a player with the look from the passed in [`Class.HumanoidDescription`](HumanoidDescription.md).

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `humanoidDescription` (`HumanoidDescription`) — The [`Class.HumanoidDescription`](HumanoidDescription.md) instance which you want to set the character to match.
- `assetTypeVerification` (`AssetTypeVerification`, default `Default`) — The asset type verification mode.

**Returns**

- `()`

### Humanoid:ApplyDescriptionReset

Makes the character's look match that of the passed in
[`Class.HumanoidDescription`](HumanoidDescription.md), even after external changes.

This yielding method makes the character's look match that of the passed
in [`Class.HumanoidDescription`](HumanoidDescription.md), even after external changes. A copy of the
passed [`Class.HumanoidDescription`](HumanoidDescription.md) is cached as the
[`Class.HumanoidDescription`](HumanoidDescription.md) for the [`Class.Humanoid`](Humanoid.md).

This method will always ensure the character reflects the passed in
[`Class.HumanoidDescription`](HumanoidDescription.md), even if changes have been made to the
character not using the [`Class.HumanoidDescription`](HumanoidDescription.md) system. This is in
contrast to [`Class.Humanoid:ApplyDescription()`](Humanoid.md) which is optimized and may
incorrectly apply a [`Class.HumanoidDescription`](HumanoidDescription.md) if the character has been
changed by means other than through the [`Class.HumanoidDescription`](HumanoidDescription.md)
system.

This method has been superseded by
[`ApplyDescriptionResetAsync()`](Humanoid.md),
which should be used for all new work.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`ApplyDescriptionResetAsync()`](Humanoid.md).
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `humanoidDescription` (`HumanoidDescription`) — The [`Class.HumanoidDescription`](HumanoidDescription.md) instance which you want to set the character to match.
- `assetTypeVerification` (`AssetTypeVerification`, default `Default`) — The asset type verification mode.

**Returns**

- `()`

### Humanoid:ApplyDescriptionResetAsync

Makes the character's look match that of the passed in
[`Class.HumanoidDescription`](HumanoidDescription.md), even after external changes.

This yielding method makes the character's look match that of the passed
in [`Class.HumanoidDescription`](HumanoidDescription.md), even after external changes. A copy of the
passed [`Class.HumanoidDescription`](HumanoidDescription.md) is cached as the
[`Class.HumanoidDescription`](HumanoidDescription.md) for the [`Class.Humanoid`](Humanoid.md).

This method will always ensure the character reflects the passed in
[`Class.HumanoidDescription`](HumanoidDescription.md), even if changes have been made to the
character not using the [`Class.HumanoidDescription`](HumanoidDescription.md) system (for example
not using
[`ApplyDescriptionResetAsync()`](Humanoid.md)
or [`ApplyDescriptionAsync()`](Humanoid.md)). This
is in contrast to
[`ApplyDescriptionAsync()`](Humanoid.md) which is
optimized and may incorrectly apply a [`Class.HumanoidDescription`](HumanoidDescription.md) if the
character has been changed by means other than through the
[`Class.HumanoidDescription`](HumanoidDescription.md) system.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `humanoidDescription` (`HumanoidDescription`) — The [`Class.HumanoidDescription`](HumanoidDescription.md) instance which you want to set the character to match.
- `assetTypeVerification` (`AssetTypeVerification`, default `Default`) — The asset type verification mode.

**Returns**

- `()`

### Humanoid:BuildRigFromAttachments

Assembles a tree of [`Class.Motor6D`](Motor6D.md) joints by attaching together
[`Class.Attachment`](Attachment.md) objects in a humanoid's character.

This method assembles a tree of [`Class.Motor6D`](Motor6D.md) joints for the
[`Class.Humanoid`](Humanoid.md). [`Class.Motor6D`](Motor6D.md) joints are required for the playback of
[`Animations`](Animation.md).

Starting from the humanoid's [`RootPart`](Humanoid.md), this
method collects all [`Attachments`](Attachment.md) parented in the current
part whose name ends with **RigAttachment**. It then searches for a
matching attachment in the character that shares the same name as the
attachment. Using those two attachments, a [`Class.Motor6D`](Motor6D.md) joint is
generated based on the parts associated with the two attachments and the
[`CFrame`](Attachment.md) of the attachments.

[`Class.Humanoid:BuildRigFromAttachments()`](Humanoid.md) also scales the character and
sets body colors.

- **Code samples:** Humanoid-BuildRigFromAttachments-Port, R15-Package-Importer
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior

**Returns**

- `()`

### Humanoid:ChangeState

Sets the [`Class.Humanoid`](Humanoid.md) to enter the given [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

This method causes the [`Class.Humanoid`](Humanoid.md) to enter the given
[`Enum.HumanoidStateType`](../enums/HumanoidStateType.md), describing the activity the [`Class.Humanoid`](Humanoid.md) is
currently doing.

Please review the [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) page for more information on
the particular states, as some have unintuitive names. For example,
[`Enum.HumanoidStateType.Running`](../enums/HumanoidStateType.md) describes a state where the humanoid's
legs are on the ground, including when stationary.

Due to the default behavior of the [`Class.Humanoid`](Humanoid.md), some states will
automatically be changed when set. For example:

- Setting the state to [`Enum.HumanoidStateType.Swimming`](../enums/HumanoidStateType.md) when the humanoid
  is not in the water will cause it to be automatically set to
  [`Enum.HumanoidStateType.GettingUp`](../enums/HumanoidStateType.md).
- As it is unused, setting the state to
  [`Enum.HumanoidStateType.PlatformStanding`](../enums/HumanoidStateType.md) will cause the humanoid state
  to be automatically set to [`Enum.HumanoidStateType.Running`](../enums/HumanoidStateType.md).

Note that in order to set the [`Class.Humanoid`](Humanoid.md) state using this method,
you must do so from a [`Class.LocalScript`](LocalScript.md) and the client must have
[network ownership](../../../physics/network-ownership.md) of the
[`Class.Player.Character`](Player.md). Alternatively, you can call this method from a
server-side [`Class.Script`](Script.md), but the server must have network ownership of
the player character.

See also [`Class.Humanoid:SetStateEnabled()`](Humanoid.md) to enable or disable a
particular state, and [`Class.Humanoid:GetState()`](Humanoid.md) to get the current
humanoid state.

- **Code samples:** double-jump
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

**Parameters**

- `state` (`HumanoidStateType`, default `None`) — The [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) that the [`Class.Humanoid`](Humanoid.md) is to perform.

**Returns**

- `()`

### Humanoid:EquipTool

Makes the [`Class.Humanoid`](Humanoid.md) equip the given [`Class.Tool`](Tool.md).

This method makes the [`Class.Humanoid`](Humanoid.md) equip the given [`Class.Tool`](Tool.md).

When this method is called, the [`Class.Humanoid`](Humanoid.md) will first automatically
unequip all [`Tools`](Tool.md) that it currently has equipped.

Although they will be equipped, [`Tools`](Tool.md) for which
[`Class.Tool.RequiresHandle`](Tool.md) is `true` will not function if they have no
handle, regardless if this method is used to equip them or not.

See also [`Class.Humanoid:UnequipTools()`](Humanoid.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior

**Parameters**

- `tool` (`Instance`) — The [`Class.Tool`](Tool.md) to equip.

**Returns**

- `()`

### Humanoid:GetAccessories

Returns an array of [`Class.Accessory`](Accessory.md) objects that the humanoid's parent
is currently wearing.

This method returns an array of [`Class.Accessory`](Accessory.md) objects that the
humanoid's parent is currently wearing. All such [`Class.Accessory`](Accessory.md) objects
will be included, regardless of whether they're attached or not.

If the [`Class.Humanoid`](Humanoid.md) has no [`Class.Accessory`](Accessory.md) objects, an empty array
will be returned.

See also [`Class.Humanoid:AddAccessory()`](Humanoid.md) to attach an [`Class.Accessory`](Accessory.md) to
a humanoid's parent.

- **Code samples:** remove-accessories-after-loading
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Returns**

- `Array` — An array of [`Class.Accessory`](Accessory.md) objects that are parented to the humanoid's parent.

### Humanoid:GetAppliedDescription

Returns a copy of the humanoid's cached [`Class.HumanoidDescription`](HumanoidDescription.md) which
describes its current look.

This method returns a copy of the humanoid's cached
[`Class.HumanoidDescription`](HumanoidDescription.md) which describes its current look. This can be
used to quickly determine a character's look and to assign their look to
other characters using the [`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md)
method.

###### See Also

- [`Class.Players:GetHumanoidDescriptionFromUserIdAsync()`](Players.md) which returns a
  [`Class.HumanoidDescription`](HumanoidDescription.md) describing the avatar for the passed in
  user.
- [`Class.Players:GetHumanoidDescriptionFromOutfitIdAsync()`](Players.md) which returns
  a [`Class.HumanoidDescription`](HumanoidDescription.md) whose parameters are initialized to match
  that of the passed in server-side outfit asset.
- [`Class.Player:LoadCharacterWithHumanoidDescriptionAsync()`](Player.md) which spawns
  a player with the look from the passed in [`Class.HumanoidDescription`](HumanoidDescription.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Returns**

- `HumanoidDescription` — A copy of the [`Class.HumanoidDescription`](HumanoidDescription.md) currently applied to the humanoid.

### Humanoid:GetBodyPartR15

Pass a body part to this method (the body part should be a sibling of
Humanoid, and a child of a Model) to get the [`Enum.BodyPartR15`](../enums/BodyPartR15.md) of the
[`Class.Part`](Part.md).

This method returns what [`Enum.BodyPartR15`](../enums/BodyPartR15.md) a [`Class.Part`](Part.md) is, or
[`Enum.BodyPartR15.Unknown`](../enums/BodyPartR15.md) if the part is not an R15 body part. This
method allows developers to retrieve player body parts independent of what
the actual body part names are, instead returning an enum.

It can be used in conjunction with [`Class.Humanoid:ReplaceBodyPartR15()`](Humanoid.md).
For example, if a player's body part touches something, this function will
return get a part instance. Developers can then look up what part of the
body that was, like head or arm. Then depending on what that part was,
developers can either perform some gameplay action or replace that part
with some other part - perhaps showing damage.

This method can be useful for games where hit location is important. For
example, it can be used to determine if a player is hit in the leg and
then slow them down based on the injury.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior

**Parameters**

- `part` (`Instance`) — The specified part being checked to see if it is an R15 body part.

**Returns**

- `BodyPartR15` — The specified part's R15 body part type or unknown if the part is not a body part.

### Humanoid:GetCanCollideOnDeath

Returns the [`CanCollide`](BasePart.md) value that a part of
this humanoid's character should have when the humanoid dies, under the
character's Avatar Settings rules.

Returns the [`CanCollide`](BasePart.md) value that the humanoid
gives `part` in the [`Enum.HumanoidStateType.Dead`](../enums/HumanoidStateType.md) state under the
character's Avatar Settings rules, so a script character controller that
turns [`EvaluateStateMachine`](Humanoid.md) off can
match it.

When the Avatar Settings rules decide an R15 character's death collision,
its head, torso, and limbs return that decision and `HumanoidRootPart`
returns `false`. For example, when the
[`SingleCollider`](../enums/AvatarSettingsCollisionMode.md) collider
does the character's colliding, they return whether the rules make body
parts collidable on death. When the rules turn off body-part collision on
death, they return `false`. When the rules leave the normal Dead state in
control, the head, torso, and limbs return `fallback`; `HumanoidRootPart`
returns `false` if an avatar collider is active, and `fallback` otherwise.
If the rules request body-part collisions on death but an avatar
collider's Dead override keeps them off, the head returns `fallback` and
the other body parts return `false`.

Every other part always returns `fallback`, including parts of R6
characters, the avatar collider, accessories, tools, custom parts, and
parts that aren't children of the humanoid's character. Body parts are
recognized by name. Errors if `part` is nil.

The answer doesn't depend on the humanoid's current state, so it can be
called before or after the humanoid dies. It reads replicated state, so
the server and clients get the same answer.

```lua
local function onDied(character: Model, humanoid: Humanoid)
	for _, part in character:GetChildren() do
		if part:IsA("BasePart") then
			part.CanCollide = humanoid:GetCanCollideOnDeath(part, part.CanCollide)
		end
	end
end
```

- **security:** None
- **thread_safety:** Safe
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

**Parameters**

- `part` (`BasePart`) — A part of the character.
- `fallback` (`boolean`) — The value to return when the Avatar Settings rules don't decide the part's death collision.

**Returns**

- `boolean` — The part's [`CanCollide`](BasePart.md) on death, or `fallback`.

### Humanoid:GetLimb

Returns the [`Enum.Limb`](../enums/Limb.md) enum that is associated with the given
[`Class.Part`](Part.md).

This method returns the [`Enum.Limb`](../enums/Limb.md) enum that is associated with the given
[`Class.Part`](Part.md). It works for both R15 and R6 rigs, for example:

```lua
-- For R15
print(humanoid:GetLimb(character.LeftUpperLeg))  -- Enum.Limb.LeftLeg
print(humanoid:GetLimb(character.LeftLowerLeg))  -- Enum.Limb.LeftLeg
print(humanoid:GetLimb(character.LeftFoot))  -- Enum.Limb.LeftLeg

-- For R6
print(humanoid:GetLimb(character:FindFirstChild("Left Leg")))  -- Enum.Limb.LeftLeg
```

Note that [`Class.Humanoid:GetLimb()`](Humanoid.md) will throw an error if the part's
parent is not set to the humanoid's parent.

- **Code samples:** Humanoid-GetLimb1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior

**Parameters**

- `part` (`Instance`) — The [`Class.Part`](Part.md) for which the [`Enum.Limb`](../enums/Limb.md) is to be retrieved.

**Returns**

- `Limb` — The [`Enum.Limb`](../enums/Limb.md) the part corresponds with.

### Humanoid:GetMoveVelocity

Returns the current intended movement velocity of the Humanoid.

Returns the Humanoid's intended movement velocity as a [`Datatype.Vector3`](../datatypes/Vector3.md).
The result is the product of [`WalkSpeed`](Humanoid.md), the
intended movement direction, and the current percent walk speed. If the
Humanoid is not moving, this returns `(0, 0, 0)`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior

**Returns**

- `Vector3` — A [`Datatype.Vector3`](../datatypes/Vector3.md) representing the Humanoid's intended movement velocity in world space.

### Humanoid:GetPlayingAnimationTracks

Returns an array of all [`AnimationTracks`](AnimationTrack.md) that are
currently being played on the [`Class.Humanoid`](Humanoid.md).

This method returns an array of all [`AnimationTracks`](AnimationTrack.md)
that are currently being played on the [`Class.Humanoid`](Humanoid.md). A typical use for
this method is stopping currently playing tracks using
[`Class.AnimationTrack:Stop()`](AnimationTrack.md).

Beware that this method will not return
[`AnimationTracks`](AnimationTrack.md) that have loaded but are **not
playing**. If you want to track these you will need to index them
manually.

- **Tags:** Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `Array` — An array of currently playing [`AnimationTracks`](AnimationTrack.md).

### Humanoid:GetRelativeVelocityAtFloor

Returns the humanoid's actual physical velocity relative to the surface it
is standing on as a [`Datatype.Vector3`](../datatypes/Vector3.md) in world-space orientation.

Returns the humanoid's actual physical velocity relative to the surface it
is standing on as a [`Datatype.Vector3`](../datatypes/Vector3.md) in world-space orientation. This
accounts for moving platforms by subtracting floor velocity from the
humanoid's body velocity. Unlike [`Class.Humanoid:GetMoveVelocity()`](Humanoid.md), which
returns the intended input-driven velocity, this reflects the humanoid's
true physics-based motion — useful for animation speed scaling or
detecting whether a character is actually moving versus pushing against a
wall. When the humanoid is airborne, the floor velocity component uses the
last cached value from when it was grounded.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

**Returns**

- `Vector3` — The humanoid's velocity relative to the floor surface, as a [`Datatype.Vector3`](../datatypes/Vector3.md) in world-space orientation. Returns `(0, 0, 0)` if the humanoid has no root part.

### Humanoid:GetState

Returns the humanoid's current [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

This method returns the humanoid's current [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md),
describing the activity the [`Class.Humanoid`](Humanoid.md) is currently doing, such as
jumping or swimming.

See also [`Class.Humanoid:SetStateEnabled()`](Humanoid.md) to enable or disable a
particular state, and [`Class.Humanoid:ChangeState()`](Humanoid.md) to change the current
humanoid state.

- **Code samples:** double-jump
- **security:** None
- **thread_safety:** Safe
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

**Returns**

- `HumanoidStateType` — The current [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) of the [`Class.Humanoid`](Humanoid.md).

### Humanoid:GetStateEnabled

Returns whether a [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) is enabled for the
[`Class.Humanoid`](Humanoid.md).

The GetStateEnabled method returns whether a [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) is
enabled for the [`Class.Humanoid`](Humanoid.md).

The humanoid state describes the activity the humanoid is currently doing.

When a particular [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) is disabled, the humanoid can
never enter that state. This is true regardless if the attempt to change
state is made using [`Class.Humanoid:ChangeState()`](Humanoid.md) or Roblox internal
humanoid code.

See also:

- For an event that fires when a humanoid state is enabled or disabled see
  [`Class.Humanoid.StateEnabledChanged`](Humanoid.md)
- To enable or disable a [`Class.Humanoid`](Humanoid.md) state use
  [`Class.Humanoid:SetStateEnabled()`](Humanoid.md)

- **Code samples:** setting-and-getting-humanoid-states
- **security:** None
- **thread_safety:** Safe
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

**Parameters**

- `state` (`HumanoidStateType`) — The given [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

**Returns**

- `boolean` — Whether the given [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) is enabled.

### Humanoid:GetStatuses

Returns a table of the Humanoid's statuses, and custom statuses.

The GetStatuses method returns a table of the Humanoid's statuses, and
custom statuses.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it was a part of the unfinished RbxStatus
library which would have allowed you to add conditions to a Humanoid. Do
not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Array` — An array of strings representing the names of all statuses currently applied to the Humanoid.

### Humanoid:HasCustomStatus

Returns boolean based on if custom statuses exist.

The HasCustomStatus method returns boolean based on if custom statuses
exist.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it was a part of the unfinished RbxStatus
library which would have allowed you to add conditions to a Humanoid. Do
not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `status` (`string`) — The custom status name to check for.

**Returns**

- `boolean` — Whether the specified custom status exists on the Humanoid.

### Humanoid:HasStatus

Returns a boolean based on if a status exists.

The HasStatus method returns a boolean based on if a status exists.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it was a part of the unfinished RbxStatus
library which would have allowed you to add conditions to a Humanoid. Do
not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `status` (`Status`, default `Poison`) — The [`Enum.Status`](../enums/Status.md) value to check for.

**Returns**

- `boolean` — Whether the specified status exists on the Humanoid.

### Humanoid:LoadAnimation

Loads an [`Class.Animation`](Animation.md) onto a [`Class.Humanoid`](Humanoid.md), returning an
[`Class.AnimationTrack`](AnimationTrack.md) that can be used for playback.

This method loads an [`Class.Animation`](Animation.md) onto a [`Class.Humanoid`](Humanoid.md), returning
an [`Class.AnimationTrack`](AnimationTrack.md) that can be used for playback.

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated in favor of using
[`Class.Animator:LoadAnimation()`](Animator.md) directly (the [`Class.Animator`](Animator.md) may be
created while editing or at runtime).
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation
- **simulationAccess:** true

**Parameters**

- `animation` (`Animation`) — The [`Class.Animation`](Animation.md) to load.

**Returns**

- `AnimationTrack` — The [`Class.AnimationTrack`](AnimationTrack.md) created from the loaded [`Class.Animation`](Animation.md).

### Humanoid:loadAnimation

- **Tags:** Deprecated
- **Deprecated:** This deprecated method is a variant of [`Class.Humanoid:LoadAnimation()`](Humanoid.md).
[`Class.Animator:LoadAnimation()`](Animator.md) should be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation
- **simulationAccess:** true

**Parameters**

- `animation` (`Animation`)

**Returns**

- `AnimationTrack`

### Humanoid:Move

Causes the [`Class.Humanoid`](Humanoid.md) to walk in the given direction.

This method causes the [`Class.Humanoid`](Humanoid.md) to walk in the given
[`Datatype.Vector3`](../datatypes/Vector3.md) direction.

By default, the direction is in world terms, but if the `relativeToCamera`
parameter is `true`, the direction is relative to the [`Datatype.CFrame`](../datatypes/CFrame.md) of
the [`CurrentCamera`](Workspace.md). As the negative **Z**
direction is considered "forwards" in Roblox, the following code will make
the humanoid walk in the direction of the
[`CurrentCamera`](Workspace.md).

```lua
humanoid:Move(Vector3.new(0, 0, -1), true)
```

When this method is called, the [`Class.Humanoid`](Humanoid.md) will move until the
method is called again. However, this method will be overwritten in the
next frame by Roblox's default character control script. This can be
avoided by either calling this function every frame using
[`Class.RunService:BindToRenderStep()`](RunService.md) (see example), or overwriting the
control scripts in [`Class.StarterPlayerScripts`](StarterPlayerScripts.md).

This method can be called on the server, but this should only be done when
the server has [network ownership](../../../physics/network-ownership.md)
of the humanoid's assembly.

See also [`Class.Humanoid:MoveTo()`](Humanoid.md) which makes a[`Class.Humanoid`](Humanoid.md) walk to a
point, and [`Class.Player:Move()`](Player.md) which effectively calls this function.

- **Code samples:** moving-a-humanoid-forwards
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

**Parameters**

- `moveDirection` (`Vector3`) — The direction to walk in.
- `relativeToCamera` (`boolean`, default `false`) — Set to `true` if the `moveDirection` parameter should be taken as relative to the [`CurrentCamera`](Workspace.md).

**Returns**

- `()`

### Humanoid:MoveTo

Causes the [`Class.Humanoid`](Humanoid.md) to attempt to walk to the given location by
setting the [`Class.Humanoid.WalkToPoint`](Humanoid.md) and [`Class.Humanoid.WalkToPart`](Humanoid.md)
properties.

This method causes the [`Class.Humanoid`](Humanoid.md) to attempt to walk to a given
location by setting the [`WalkToPoint`](Humanoid.md) and
[`WalkToPart`](Humanoid.md) properties, corresponding to the
`location` and `part` parameters.

If the `part` parameter is specified, the [`Class.Humanoid`](Humanoid.md) will still
attempt to walk to the `location` parameter's point. However, if the
`part` moves, the point will move to be at the same position **relative to
the part**.

Note that the movement operation will time out after 8 seconds if the
humanoid doesn't reach its goal (this timeout exists so that humanoids do
not get stuck waiting for [`MoveToFinished`](Humanoid.md)
to fire). If you don't want this to happen, call `MoveTo()` at a repeated
interval so that the timeout keeps resetting.

[`MoveTo()`](Humanoid.md) ends if any of the following conditions
apply:

- The character arrives at its destination, assuming a ~1 stud threshold
  to account for various humanoid speeds and framerates.

- The character gets stuck and the timer expires.

- The value of either [`WalkToPoint`](Humanoid.md) or
  [`WalkToPart`](Humanoid.md) changes.

- A script calls [`Move()`](Humanoid.md) with a new `moveDirection`
  parameter.

- A script changes the [`CFrame`](BasePart.md) property of the
  humanoid's [`RootPart`](Humanoid.md).

- **Code samples:** humanoid-moveto-without-time-out
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

**Parameters**

- `location` (`Vector3`) — The position to set [`Class.Humanoid.WalkToPoint`](Humanoid.md) to.
- `part` (`Instance`, default `nil`) — The [`Class.BasePart`](BasePart.md) to set [`Class.Humanoid.WalkToPart`](Humanoid.md) to.

**Returns**

- `()`

### Humanoid:PlayEmote

Plays emotes and returns if was successfully ran.

This yielding method looks up the emote by name in the
[`Class.HumanoidDescription`](HumanoidDescription.md) currently applied to the [`Class.Humanoid`](Humanoid.md) and
plays it. If the emote cannot be found in the [`Class.HumanoidDescription`](HumanoidDescription.md),
the method errors.

This method has been superseded by
[`PlayEmoteAsync()`](Humanoid.md), which should be used
for all new work.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`PlayEmoteAsync()`](Humanoid.md).
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior

**Parameters**

- `emoteName` (`string`) — name of the emote to play.

**Returns**

- `boolean` — successfully played.

### Humanoid:PlayEmoteAsync

Plays emotes and returns if was successfully ran.

If the emote could not be played because the emoteName is not found in the
HumanoidDescription, this method will give an error. The method will
return true to indicate that the emote was played successfully.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior

**Parameters**

- `emoteName` (`string`) — name of the emote to play.

**Returns**

- `boolean` — successfully played.

### Humanoid:RemoveAccessories

Removes all [`Class.Accessory`](Accessory.md) objects worn by the humanoid's parent.

This method removes all [`Class.Accessory`](Accessory.md) objects worn by the humanoid's
parent. For player [`Characters`](Player.md), this will remove
all hats and other accessories.

This method removes [`Class.Accessory`](Accessory.md) object by calling
[`Class.Instance:Destroy()`](Instance.md) on them, meaning the
[`Parent`](Instance.md) of the accessories are set to `nil` and
locked.

See also [`Class.Humanoid:AddAccessory()`](Humanoid.md) to attach an [`Class.Accessory`](Accessory.md),
and [`Class.Humanoid:GetAccessories()`](Humanoid.md) to get all [`Class.Accessory`](Accessory.md) objects
belonging to a [`Class.Humanoid`](Humanoid.md).

- **Code samples:** remove-accessories-after-loading
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Returns**

- `()`

### Humanoid:RemoveCustomStatus

Removes the defined custom status from the Status model in the Humanoid..

The RemoveCustomStatus method removes the defined custom status from the
Status model in the Humanoid..

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it was a part of the unfinished RbxStatus
library which would have allowed you to add conditions to a Humanoid. Do
not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `status` (`string`) — The custom status name to remove from the Humanoid.

**Returns**

- `boolean` — Whether the custom status was successfully removed; returns false if it does not exist.

### Humanoid:RemoveStatus

Removes the defined status from the Status model in the Humanoid.

The RemoveStatus method removes the defined status from the Status model
in the Humanoid.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it was a part of the unfinished RbxStatus
library which would have allowed you to add conditions to a Humanoid. Do
not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `status` (`Status`, default `Poison`) — The [`Enum.Status`](../enums/Status.md) value to remove from the Humanoid.

**Returns**

- `boolean` — Whether the status was successfully removed; returns false if it does not exist.

### Humanoid:ReplaceBodyPartR15

Dynamically replaces a Humanoid body part with a different part.

Dynamically replaces a R15/Rthro limb part in a Humanoid with a different
part. The part is automatically scaled as normal.

This method is useful for modifying characters during gameplay or building
characters from a base rig. The related method
[`GetBodyPartR15`](Humanoid.md) can come in handy when
using this method.

The name of the part passed in should match with the name of the
BodyPartR15 Enum passed in.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `bodyPart` (`BodyPartR15`) — The body part to replace. [`Enum.BodyPartR15.Unknown`](../enums/BodyPartR15.md) will fail.
- `part` (`BasePart`) — The [`Class.Part`](Part.md) [`Class.Instance`](Instance.md) which will be parented to the character.

**Returns**

- `boolean` — Whether the body part replacement was successful; returns false if the specified body part could not be found in the character.

### Humanoid:SetStateEnabled

Sets whether a given [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) is enabled for the
[`Class.Humanoid`](Humanoid.md).

This method sets whether a given [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) is enabled for
the [`Class.Humanoid`](Humanoid.md). When a particular [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) is
disabled, the [`Class.Humanoid`](Humanoid.md) can never enter that state. This is true
regardless if the attempt to change state is made using
[`Class.Humanoid:ChangeState()`](Humanoid.md) or Roblox internal [`Class.Humanoid`](Humanoid.md) code.

Note that using `SetStateEnabled()` on the server does not replicate the
change to the client, nor vice-versa.

- **Code samples:** jump-cooldown
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

**Parameters**

- `state` (`HumanoidStateType`) — The [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) to be enabled or disabled.
- `enabled` (`boolean`) — `true` if `state` is to be enabled, `false` if `state` is to be disabled.

**Returns**

- `()`

### Humanoid:TakeDamage

Lowers the [`Class.Humanoid.Health`](Humanoid.md) of the [`Class.Humanoid`](Humanoid.md) by the given
_amount_ if it is not protected by a [`Class.ForceField`](ForceField.md).

This method lowers the [`Class.Humanoid.Health`](Humanoid.md) of the [`Class.Humanoid`](Humanoid.md) by
the given _amount_ if it is not protected by a [`Class.ForceField`](ForceField.md)

This method accepts negative values for the _amount_ parameter. This will
increase the humanoid's [`Class.Humanoid.Health`](Humanoid.md). However this will only
have an effect if no [`Class.ForceField`](ForceField.md) is present.

###### How do ForceFields protect against TakeDamage

A [`Class.Humanoid`](Humanoid.md) is considered protected by a [`Class.ForceField`](ForceField.md) if a
[`Class.ForceField`](ForceField.md) meets one of the following criteria:

- The [`Class.ForceField`](ForceField.md) shares the same [`Class.Instance.Parent`](Instance.md) as the
  [`Class.Humanoid`](Humanoid.md)
- The [`Class.ForceField`](ForceField.md) is parented to the [`Class.Humanoid.RootPart`](Humanoid.md) of
  the [`Class.Humanoid`](Humanoid.md)
- The [`Class.ForceField`](ForceField.md) is parented to an ancestor of the
  [`Class.Humanoid`](Humanoid.md) other than the [`Class.Workspace`](Workspace.md)

To do damage to a [`Class.Humanoid`](Humanoid.md) irrespective of any
[`ForceFields`](ForceField.md) present, set [`Class.Humanoid.Health`](Humanoid.md)
directly.

For more information on how [`ForceFields`](ForceField.md) protect
[`Humanoids`](Humanoid.md) see the [`Class.ForceField`](ForceField.md) page.

- **Code samples:** Humanoid-TakeDamage1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior

**Parameters**

- `amount` (`float`) — The damage, or amount to be deduced from the [`Class.Humanoid.Health`](Humanoid.md).

**Returns**

- `()`

### Humanoid:takeDamage

- **Tags:** Deprecated
- **Deprecated:** This deprecated method is a variant of [`Class.Humanoid:TakeDamage()`](Humanoid.md),
which should be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior

**Parameters**

- `amount` (`float`)

**Returns**

- `()`

### Humanoid:UnequipTools

Unequips any [`Class.Tool`](Tool.md) currently equipped by the [`Class.Humanoid`](Humanoid.md).

This method unequips any [`Class.Tool`](Tool.md) currently equipped by the
[`Class.Humanoid`](Humanoid.md). The unequipped [`Class.Tool`](Tool.md) will be parented to the
[`Class.Backpack`](Backpack.md) of the [`Class.Player`](Player.md) associated with the
[`Class.Humanoid`](Humanoid.md).

If no [`Class.Tool`](Tool.md) is equipped, this method will do nothing.

Although [`Tools`](Tool.md) can be equipped by NPCs, this method only
works on [`Humanoids`](Humanoid.md) with a corresponding [`Class.Player`](Player.md),
as a [`Class.Backpack`](Backpack.md) object is required to parent the unequipped
[`Class.Tool`](Tool.md) to.

See also [`Class.Humanoid:EquipTool()`](Humanoid.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarBehavior

**Returns**

- `()`

## Events

### Humanoid.AnimationPlayed

Fires when an [`Class.AnimationTrack`](AnimationTrack.md) begins playing on the
[`Class.Humanoid`](Humanoid.md).

The AnimationPlayed event fires when an [`Class.AnimationTrack`](AnimationTrack.md) begins
playing on the [`Class.Humanoid`](Humanoid.md).

A common use for this function is to connect the
[`Class.AnimationTrack.KeyframeReached`](AnimationTrack.md) event for the playing
AnimationTrack, so additional effects can be added to the animation (for
example [`Sounds`](Sound.md) and
[`ParticleEmitters`](ParticleEmitter.md)).

This event can be used for any [`Class.Humanoid`](Humanoid.md) regardless if it belongs
to the local player's client or not.

See also:

- For the [`Class.AnimationController`](AnimationController.md) equivalent of this event, please see
  [`Class.AnimationController.AnimationPlayed`](AnimationController.md)

- **Tags:** Deprecated
- **Code samples:** pausing-an-animation-when-a-keyframe-is-reached
- **security:** None
- **capabilities:** Animation

**Parameters**

- `animationTrack` (`AnimationTrack`) — The [`Class.AnimationTrack`](AnimationTrack.md) that has begun playing.

### Humanoid.ApplyDescriptionFinished

Fires when a [`Class.HumanoidDescription`](HumanoidDescription.md) has finished being applied to the
[`Class.Humanoid`](Humanoid.md).

Fires when the [`Class.Humanoid`](Humanoid.md) finishes applying a
[`Class.HumanoidDescription`](HumanoidDescription.md) to the character, at the end of
[`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md) or
[`Class.Humanoid:ApplyDescriptionResetAsync()`](Humanoid.md). The `description` parameter
is the [`Class.HumanoidDescription`](HumanoidDescription.md) that was applied.

The event fires on the server and replicates to clients, so server or
client listeners can respond when the character's appearance has been
updated.

- **security:** None
- **capabilities:** AvatarAppearance

**Parameters**

- `description` (`HumanoidDescription`) — The [`Class.HumanoidDescription`](HumanoidDescription.md) that was applied to the character.

### Humanoid.Climbing

Fires when the speed at which a [`Class.Humanoid`](Humanoid.md) is climbing changes.

Fires when the speed at which a [`Class.Humanoid`](Humanoid.md) is climbing changes.

[`Humanoids`](Humanoid.md) can climb up ladders made out of
[`Parts`](BasePart.md) or [`TrussParts`](TrussPart.md).

[`Humanoids`](Humanoid.md) climb at 70% of their
[`Class.Humanoid.WalkSpeed`](Humanoid.md).

This event will not always fire with a speed of 0 when the
[`Class.Humanoid`](Humanoid.md) stops climbing.

See also:

- For swimming and running see the [`Class.Humanoid.Swimming`](Humanoid.md) and
  [`Class.Humanoid.Running`](Humanoid.md) events
- You can also detect when a [`Class.Humanoid`](Humanoid.md) is climbing using the
  [`Class.Humanoid.StateChanged`](Humanoid.md) event
- You can disable climbing using the [`Class.Humanoid:SetStateEnabled()`](Humanoid.md)
  function

- **Code samples:** Humanoid-Climbing1
- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `speed` (`float`) — The speed at which the [`Class.Humanoid`](Humanoid.md) is currently climbing.

### Humanoid.CustomStatusAdded

Fired when a status is added to the Humanoid.

The CustomStatusAdded event fires when a status is added to the Humanoid
via the [`Class.Humanoid:AddCustomStatus()`](Humanoid.md) method.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it was a part of the unfinished RbxStatus
library which would have allowed you to add conditions to a Humanoid. Do
not use it for new work.
- **security:** None

**Parameters**

- `status` (`string`) — The name of the custom status that was added.

### Humanoid.CustomStatusRemoved

Fired when a status is removed from the Humanoid.

The CustomStatusRemoved event fires when a status is removed from the
Humanoid via the [`Class.Humanoid:RemoveCustomStatus()`](Humanoid.md) method.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it was a part of the unfinished RbxStatus
library which would have allowed you to add conditions to a Humanoid. Do
not use it for new work.
- **security:** None

**Parameters**

- `status` (`string`) — The name of the custom status that was removed.

### Humanoid.Died

Fires when the [`Class.Humanoid`](Humanoid.md) dies.

This event fires when the [`Class.Humanoid`](Humanoid.md) dies, usually when
[`Class.Humanoid.Health`](Humanoid.md) reaches 0. This could be caused either by
disconnecting their head from their [`Class.Humanoid.Torso`](Humanoid.md), or directly
setting the health property.

This event only fires if the [`Class.Humanoid`](Humanoid.md) is a descendant of the
[`Class.Workspace`](Workspace.md). If the `Dead` [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) is disabled it
will not fire.

- **Code samples:** Humanoid-Died1
- **security:** None
- **capabilities:** AvatarBehavior

### Humanoid.FallingDown

Fires when the [`Class.Humanoid`](Humanoid.md) enters or leaves the `FallingDown`
[`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

The FallingDown event fires when the [`Class.Humanoid`](Humanoid.md) enters and leaves
the `FallingDown` [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

The [`Class.Humanoid`](Humanoid.md) will enter the `GettingUp` state 3 seconds after the
`FallingDown` state is enabled. When this happens this event will fire
with an _active_ value of _false_, and [`Class.Humanoid.GettingUp`](Humanoid.md) will
fire with an _active_ value of _true_.

- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `active` (`boolean`) — Describes whether the [`Class.Humanoid`](Humanoid.md) is entering or leaving the `FallingDown` [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

### Humanoid.FreeFalling

Fires when the [`Class.Humanoid`](Humanoid.md) enters or leaves the `Freefall`
[`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

This event fires when the [`Class.Humanoid`](Humanoid.md) enters or leaves the `Freefall`
[`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

The _active_ parameter represents whether the [`Class.Humanoid`](Humanoid.md) is entering
or leaving the `Freefall` state.

Although the `Freefall` state generally ends when the [`Class.Humanoid`](Humanoid.md)
reaches the ground, this event may fire with _active_ equal to _false_ if
the state is changed while the [`Class.Humanoid`](Humanoid.md) is falling. For this
reason, you should use [`Class.Humanoid.StateChanged`](Humanoid.md) and listen for the
`Landed` state to work out when a [`Class.Humanoid`](Humanoid.md) has landed.

- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `active` (`boolean`) — Whether the [`Class.Humanoid`](Humanoid.md) is entering or leaving the `Freefall` [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

### Humanoid.GettingUp

Fires when the [`Class.Humanoid`](Humanoid.md) enters or leaves the `GettingUp`
[`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

This event fires when the [`Class.Humanoid`](Humanoid.md) enters or leaves the
[`Enum.HumanoidStateType.GettingUp`](../enums/HumanoidStateType.md) state, a transition state that is
activated shortly after the [`Class.Humanoid`](Humanoid.md) enters the
[`FallingDown`](../enums/HumanoidStateType.md) (3 seconds) or
[`Ragdoll`](../enums/HumanoidStateType.md) (1 second) states.

When a [`Class.Humanoid`](Humanoid.md) attempts to get back up, this event will first
fire with an `active` parameter of `true` before shortly after firing
again with an `active` parameter of `false`.

To force a [`Class.Humanoid`](Humanoid.md) to fall over, use the
[`Class.Humanoid:ChangeState()`](Humanoid.md) function with
[`Enum.HumanoidStateType.FallingDown`](../enums/HumanoidStateType.md).

- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `active` (`boolean`) — Whether the [`Class.Humanoid`](Humanoid.md) is entering or leaving the `GettingUp` [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

### Humanoid.HealthChanged

Fires when the [`Class.Humanoid.Health`](Humanoid.md) changes (or when the
[`Class.Humanoid.MaxHealth`](Humanoid.md) is set).

This event fires when the [`Class.Humanoid.Health`](Humanoid.md) changes. However, it
will not fire if the health is increasing from a value equal to or greater
than the [`Class.Humanoid.MaxHealth`](Humanoid.md).

When [`Class.Humanoid.Health`](Humanoid.md) reaches zero, the [`Class.Humanoid`](Humanoid.md) will die
and the [`Class.Humanoid.Died`](Humanoid.md) event will fire. This event will fire with a
value of zero.

- **Code samples:** Humanoid-HealthChanged1, Health-Bar
- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `health` (`float`) — The new value of [`Class.Humanoid.Health`](Humanoid.md).

### Humanoid.Jumping

Fires when the [`Class.Humanoid`](Humanoid.md) enters and leaves the `Jumping`
[`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

This event fires when the [`Class.Humanoid`](Humanoid.md) enters and leaves the `Jumping`
[`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

When a [`Class.Humanoid`](Humanoid.md) jumps, this event fires with an `active` parameter
of `true` before shortly afterwards firing again with an `active`
parameter of `false`. This second firing does not correspond with a
[`Class.Humanoid`](Humanoid.md) landing; for that, listen for the `Landed`
[`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) using [`Class.Humanoid.StateChanged`](Humanoid.md).

You can disable jumping using the [`Class.Humanoid:SetStateEnabled()`](Humanoid.md)
function.

- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `active` (`boolean`) — Whether the [`Class.Humanoid`](Humanoid.md) is entering or leaving the `Jumping` [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

### Humanoid.MoveToFinished

Fires when the [`Class.Humanoid`](Humanoid.md) finishes walking to a goal declared by
[`Class.Humanoid:MoveTo()`](Humanoid.md).

This event fires when the [`Class.Humanoid`](Humanoid.md) finishes walking to a goal
declared by the [`Class.Humanoid.WalkToPoint`](Humanoid.md) and
[`Class.Humanoid.WalkToPart`](Humanoid.md) properties.

The [`Class.Humanoid.WalkToPoint`](Humanoid.md) and [`Class.Humanoid.WalkToPart`](Humanoid.md)
properties can be set individually, or using the [`Class.Humanoid:MoveTo()`](Humanoid.md)
function.

If the [`Class.Humanoid`](Humanoid.md) reaches its goal within 8 seconds, this event will
return with _reached_ as true. If the goal is not reached within 8 seconds
the [`Class.Humanoid`](Humanoid.md) will stop walking and _reached_ will be false. This
timeout can be reset be calling [`Class.Humanoid:MoveTo()`](Humanoid.md) again within the
timeout period.

- **Code samples:** humanoid-moveto-without-time-out
- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `reached` (`boolean`) — A boolean indicating whether the [`Class.Humanoid`](Humanoid.md) reached is goal. _True_ if the [`Class.Humanoid`](Humanoid.md) is reached its goal, _false_ if the walk timed out before the goal could be reached.

### Humanoid.PlatformStanding

Fires when the [`Class.Humanoid`](Humanoid.md) enters or leaves the `PlatformStanding`
[`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

This event fires when the [`Class.Humanoid`](Humanoid.md) enters or leaves the
`PlatformStanding` [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

Whilst the [`Class.Humanoid`](Humanoid.md) is in the `PlatformStanding` state, the
[`Class.Humanoid.PlatformStand`](Humanoid.md) property will be _true_.

Whilst [`Class.Humanoid.PlatformStand`](Humanoid.md) is set to _true_, the
[`Class.Humanoid`](Humanoid.md) will be unable to move. For more information please see
the page for [`Class.Humanoid.PlatformStand`](Humanoid.md).

The PlatformStand [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) was associated with the now
disabled [`Class.Platform`](Platform.md) part. Despite this, it can still be used by
developers.

- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `active` (`boolean`) — Whether the [`Class.Humanoid`](Humanoid.md) is entering or leaving the `PlatformStanding` [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

### Humanoid.Ragdoll

Fires when the [`Class.Humanoid`](Humanoid.md) enters or leaves the `Ragdoll`
[`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

This event fires when the [`Class.Humanoid`](Humanoid.md) enters or leaves the `Ragdoll`
[`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

The `active` parameter will have the value `true` or `false` to indicate
entering or leaving.

Use [`Class.Humanoid:SetStateEnabled()`](Humanoid.md) to disable the GettingUp state to
stay in the Ragdoll state.

See also:

- [`Class.Humanoid.FallingDown`](Humanoid.md) for the [`Class.Humanoid`](Humanoid.md) event connected
  with the `FallingDown` state, which behaves similarly to `Ragdoll`

- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `active` (`boolean`) — Whether the [`Class.Humanoid`](Humanoid.md) is entering or leaving the `Ragdoll` [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

### Humanoid.Running

Fires when the speed at which a [`Class.Humanoid`](Humanoid.md) is running changes.

This event fires when the speed at which a [`Class.Humanoid`](Humanoid.md) is running
changes.

While running [`Humanoids`](Humanoid.md) cover, on average, their
[`Class.Humanoid.WalkSpeed`](Humanoid.md) in studs per second.

When the [`Class.Humanoid`](Humanoid.md) stops running this event will fire with a speed
of 0.

See also:

- For swimming and climbing see the [`Class.Humanoid.Swimming`](Humanoid.md) and
  [`Class.Humanoid.Climbing`](Humanoid.md) events
- You can also detect when a [`Class.Humanoid`](Humanoid.md) is running using the
  [`Class.Humanoid.StateChanged`](Humanoid.md) event

- **Code samples:** Humanoid-Running1
- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `speed` (`float`) — The speed at which the [`Class.Humanoid`](Humanoid.md) is running.

### Humanoid.Seated

Fired when a [`Class.Humanoid`](Humanoid.md) either sits in a [`Class.Seat`](Seat.md) or
[`Class.VehicleSeat`](VehicleSeat.md) or gets up.

This event fires when a [`Class.Humanoid`](Humanoid.md) either sits in or gets up from a
[`Class.Seat`](Seat.md) or [`Class.VehicleSeat`](VehicleSeat.md).

When a character comes into contact with a seat, they are attached to the
seat and a sitting animation plays. For more information on this, see the
[`Class.Seat`](Seat.md) page.

- If the character is sitting down, the `active` parameter will be
  **true** and `currentSeatPart` will be the seat they are currently
  sitting in.
- If the character got up from a seat, the `active` parameter will be
  **false** and `currentSeatPart` will be `nil`.

See also:

- [`Class.Humanoid.Sit`](Humanoid.md), which indicates if a Humanoid is currently sitting
- [`Class.Humanoid.SeatPart`](Humanoid.md), which indicates the seat a Humanoid is
  currently sitting in, if any.

- **Code samples:** finding-a-player-s-seat
- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `active` (`boolean`) — True if the [`Class.Humanoid`](Humanoid.md) is sitting down.
- `currentSeatPart` (`BasePart`) — The seat the [`Class.Humanoid`](Humanoid.md) is sat in if it is sitting down.

### Humanoid.StateChanged

Fires when the state of the [`Class.Humanoid`](Humanoid.md) is changed.

This event fires when the state of the [`Class.Humanoid`](Humanoid.md) is changed.

As there is no "idle" humanoid state, you should instead use the
[`Class.Humanoid.Running`](Humanoid.md) event or listen to the
[`RootPart`](Humanoid.md) part's
[`Velocity`](BasePart.md) to work out when the [`Class.Humanoid`](Humanoid.md)
is standing still.

###### See Also

- [`Class.Humanoid:GetState()`](Humanoid.md) and [`Class.Humanoid:ChangeState()`](Humanoid.md) to get
  and set the state.
- [`Class.Humanoid:SetStateEnabled()`](Humanoid.md) to enable and disable specific
  states.

- **Code samples:** jumping-particles, jump-cooldown
- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `old` (`HumanoidStateType`) — The humanoid's previous state type.
- `new` (`HumanoidStateType`) — The humanoid's current state type.

### Humanoid.StateEnabledChanged

Fires when [`Class.Humanoid:SetStateEnabled()`](Humanoid.md) is called on the
[`Class.Humanoid`](Humanoid.md).

The StateEnableChanged event fires when [`Class.Humanoid:SetStateEnabled()`](Humanoid.md)
is called on the [`Class.Humanoid`](Humanoid.md).

Parameters include the [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) in question along with a
bool indicating if this state is now enabled.

See also:

- To find if a state is currently enabled, use
  [`Class.Humanoid:GetStateEnabled()`](Humanoid.md)
- To listen to [`Class.Humanoid`](Humanoid.md) state changes use
  [`Class.Humanoid.StateChanged`](Humanoid.md)

- **Code samples:** humanoid-state-change-detector
- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `state` (`HumanoidStateType`) — The [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md) for which the enabled state has been changed.
- `isEnabled` (`boolean`) — True if the state is now enabled.

### Humanoid.StatusAdded

Fired when a status is added to the Humanoid.

The StatusAdded event fires when a status is added to the Humanoid.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it was a part of the unfinished RbxStatus
library which would have allowed you to add conditions to a Humanoid. Do
not use it for new work.
- **Code samples:** Humanoid-StatusAdded1
- **security:** None

**Parameters**

- `status` (`Status`) — The name of the status that was added.

### Humanoid.StatusRemoved

Fired when a status is removed from the Humanoid.

The StatusRemoved event fires when a status is removed from the Humanoid.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated, as it was a part of the unfinished RbxStatus
library which would have allowed you to add conditions to a Humanoid. Do
not use it for new work.
- **Code samples:** Humanoid-StatusRemoved1
- **security:** None

**Parameters**

- `status` (`Status`) — The name of the status that was removed.

### Humanoid.Strafing

Fires when the [`Class.Humanoid`](Humanoid.md) enters or leaves the `StrafingNoPhysics`
[`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

This event does not fire when the [`Class.Humanoid`](Humanoid.md) is strafing and should
not be used by developers

This event is fired when the [`Class.Humanoid`](Humanoid.md) enters or leaves the
`StrafingNoPhysics` [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

When the [`Class.Humanoid`](Humanoid.md) enters the `StrafingNoPhysics` state this event
will fire with an _active_ parameter of _true_. The event will fire again
with _active_ equal to _false_ when the [`Class.Humanoid`](Humanoid.md) leaves the
`StrafingNoPhysics` state.

This event is associated with the `StrafingNoPhysics` [`Class.Humanoid`](Humanoid.md)
state and does **not** fire when the [`Class.Humanoid`](Humanoid.md) is moving
perpendicular to the direction it is facing. This state is currently
unused, if it is set using [`Class.Humanoid:ChangeState()`](Humanoid.md) the state will
revert to `RunningNoPhysics`.

- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `active` (`boolean`) — Whether the [`Class.Humanoid`](Humanoid.md) is entering or leaving the `StrafingNoPhysics` [`Enum.HumanoidStateType`](../enums/HumanoidStateType.md).

### Humanoid.Swimming

Fires when the speed at which a [`Class.Humanoid`](Humanoid.md) is swimming in
[`Class.Terrain`](Terrain.md) water changes.

This event fires when the speed at which a [`Class.Humanoid`](Humanoid.md) is swimming in
[`Class.Terrain`](Terrain.md) water changes.

[`Humanoids`](Humanoid.md) swim at 87.5% of their
[`Class.Humanoid.WalkSpeed`](Humanoid.md).

This event will not always fire with a speed of 0 when the
[`Class.Humanoid`](Humanoid.md) stops swimming.

See also:

- For running and climbing see the [`Class.Humanoid.Running`](Humanoid.md) and
  [`Class.Humanoid.Climbing`](Humanoid.md) events
- You can also detect when a [`Class.Humanoid`](Humanoid.md) is swimming using the
  [`Class.Humanoid.StateChanged`](Humanoid.md) event
- You can disable swimming using the [`Class.Humanoid:SetStateEnabled()`](Humanoid.md)
  function

- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `speed` (`float`) — The speed the [`Class.Humanoid`](Humanoid.md) is currently swimming at.

### Humanoid.Touched

Fires when one of the humanoid's limbs come in contact with another
[`Class.BasePart`](BasePart.md).

This event fires when one of the humanoid's limbs comes in contact with
another [`Class.BasePart`](BasePart.md). The [`Class.BasePart`](BasePart.md) which the limb is touching,
along with the limb itself, is given.

This event will not fire when limbs belonging to the [`Class.Humanoid`](Humanoid.md) come
into contact with themselves.

###### Alternatives

Although the [`Class.Humanoid.Touched`](Humanoid.md) event is useful, you should consider
if there are alternatives that better suit your needs.

- In most cases, it's advised to connect a [`Class.BasePart.Touched`](BasePart.md) event
  for [`BaseParts`](BasePart.md) of interest instead, as the
  [`Class.Humanoid.Touched`](Humanoid.md) event will constantly fire when the humanoid is
  moving. For example, in a dodgeball game, it would be more practical to
  connect a [`Touched`](BasePart.md) event for the balls rather
  than use [`Class.Humanoid.Touched`](Humanoid.md).
- When trying to work out when the [`Class.Humanoid`](Humanoid.md) has landed on the
  ground, the [`Class.Humanoid.StateChanged`](Humanoid.md) event is more suitable.
  Alternatively, you can check [`Class.Humanoid.FloorMaterial`](Humanoid.md) to see if
  the humanoid is standing on any non-air material.

###### Notes

- Connecting to this event will cause a [`Class.TouchTransmitter`](TouchTransmitter.md) to be
  created in every limb.
- There is currently no equivalent of [`Class.BasePart.TouchEnded`](BasePart.md) for
  [`Humanoids`](Humanoid.md).

- **Code samples:** midas-touch-2
- **security:** None
- **capabilities:** AvatarBehavior

**Parameters**

- `touchingPart` (`BasePart`) — The [`Class.BasePart`](BasePart.md) the [`Class.Humanoid`](Humanoid.md) has come in contact with.
- `humanoidPart` (`BasePart`) — The limb of the [`Class.Humanoid`](Humanoid.md) that has been touched.
