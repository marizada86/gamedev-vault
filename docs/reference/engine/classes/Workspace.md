---
title: "Workspace"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Workspace.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Workspace.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Workspace
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f0945c17d3a8a73103473ba98d1e266e5cd581dcfb22f8233c96e3a139dc3b21
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Workspace

`Workspace` houses 3D objects which are rendered to the 3D world. Objects not
descending from it will not be rendered or physically interact with the world.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** WorldRoot
- **Tags:** NotCreatable, Service

## Description

The core job of [`Class.Workspace`](Workspace.md) is to hold objects that exist in the 3D
world, effectively [`BaseParts`](BasePart.md) and
[`Attachments`](Attachment.md). While such objects are descendant of
[`Class.Workspace`](Workspace.md), they will be active. For [`BaseParts`](BasePart.md), this
means they will be rendered, and physically interact with other parts and the
world. For [`Attachments`](Attachment.md), this means that objects adorned to
them, such as [`ParticleEmitters`](ParticleEmitter.md), [`Beams`](Beam.md),
and [`BillboardGuis`](BillboardGui.md), will render.

Understanding this behavior is important, as it means objects can be removed
from [`Class.Workspace`](Workspace.md) when they are not needed. For example, map
[`Models`](Model.md) can be removed when a different map is being played on.
Objects that are not immediately needed in the 3D world are generally stored
in [`Class.ReplicatedStorage`](ReplicatedStorage.md) or [`Class.ServerStorage`](ServerStorage.md).

In its role as the holder of active 3D objects, [`Class.Workspace`](Workspace.md) includes a
number of useful functions related to parts, their positions, and joints
between them.

###### Accessing the Workspace

[`Class.Workspace`](Workspace.md) can be accessed several ways, all of which are valid.

- `workspace`
- `game:GetService("Workspace")`
- `game.Workspace`

###### Notes

- Objects that require adornment, such as
  [`ParticleEmitters`](ParticleEmitter.md) and
  [`BillboardGuis`](BillboardGui.md), will be at the
  <Typography noWrap>`(0, 0, 0)`</Typography> position when parented to
  [`Class.Workspace`](Workspace.md) without an adornee otherwise being set.
- The [`Class.Model:MakeJoints()`](Model.md) and [`Class.Model:BreakJoints()`](Model.md) methods
  inherited from the [`Class.Model`](Model.md) class are overridden by
  [`Class.Workspace:MakeJoints()`](Workspace.md) and [`Class.Workspace:BreakJoints()`](Workspace.md) which can
  only be used in plugins.
- It is impossible to delete [`Class.Workspace`](Workspace.md).
- [`Class.Workspace`](Workspace.md) automatically cleans up [`BaseParts`](BasePart.md) that
  fall beneath
  [`FallenPartsDestroyHeight`](Workspace.md).
- A client's current [`Class.Camera`](Camera.md) object can be accessed using the
  [`Class.Workspace.CurrentCamera`](Workspace.md) property.
- The [`Class.Terrain`](Terrain.md) object can be accessed using the
  [`Class.Workspace.Terrain`](Workspace.md) property.

## Properties

### Workspace.AirDensity

The air density at ground level, used in the aerodynamic force model.

The ground level (**Y** of 0) air density in RMU/stud&sup3; units (see
[Roblox Units](../../../physics/units.md)), used to calculate the
aerodynamic force if [`Class.Workspace.FluidForces`](Workspace.md) is
[`Experimental`](../enums/FluidForces.md). The default corresponds to realistic sea
level air density at standard temperature and pressure. Air density decays
as the **Y** altitude increases, reaching 5% of its ground level value at
100,000 studs. Below **Y** of 0, the air density is fixed at the input
value.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AirProperties
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Environment
- **simulationAccess:** true

### Workspace.AirTurbulenceIntensity

Controls the strength of turbulence present in the wind velocity field,
affecting the aerodynamic force model.

Controls the intensity of turbulence by determining the magnitude of
fluctuations in wind velocities. Ranges from `0` to `1`, with a value of
`0` disabling turbulence and a value of `1` providing the most intense
turbulence. The values of `AirTurbulenceIntensity` roughly correspond to
the following levels:

- `(0, 0.4]`: Low intensity turbulence
- `(0.4, 0.7]`: Moderate intensity turbulence
- `(0.7, 1]`: High intensity turbulence

The magnitude of the fluctuations at a fixed intensity scale linearly with
the magnitude of the global wind, except in the case that the global wind
is zero. When the global wind is zero, the magnitude of the fluctuations
scale exponentially with `AirTurbulenceIntensity`, allowing low and high
intensity turbulence to exist with wind velocities that still average out
to zero.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AirProperties
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Environment
- **simulationAccess:** true

### Workspace.AllowThirdPartySales

Determines whether assets created by other users can be sold in the game.

This [`Class.Workspace`](Workspace.md) property determines whether assets created by other
uses can be sold in the game.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Monetization

### Workspace.AuthorityMode

Sets the server authority mode.

Sets the server authority mode. See [`Enum.AuthorityMode`](../enums/AuthorityMode.md) for options.

- **Type:** `AuthorityMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Server Authority
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Workspace.AvatarUnificationMode

Enables the R6 to R15 adapter, allowing R15 avatars to join R6
experiences.

When [`Enum.AvatarUnificationMode.Enabled`](../enums/AvatarUnificationMode.md), R15 avatars can join R6
experiences via the R6 to R15 adapter. R15 characters receive invisible
adapter parts with R6-compatible names welded to their corresponding R15
parts, preserving R6-like scale and movement while enabling R15 features
such as layered clothing and animatable heads. Only relevant when the
experience's avatar type is set to R6.

- **Type:** `AvatarUnificationMode`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.ClientAnimatorThrottling

Specifies the animation throttling mode for the local client.

Specifies the [`Enum.ClientAnimatorThrottlingMode`](../enums/ClientAnimatorThrottlingMode.md) to use for the local
client.

When enabled, animations on remotely-simulated [`Class.Model`](Model.md) instances
will begin to throttle. The throttler calculates throttling intensity
using:

- Visibility of a [`Class.Model`](Model.md) in relation to the [`Class.Camera`](Camera.md)
- In-game FPS
- Number of active animations

- **Type:** `ClientAnimatorThrottlingMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### Workspace.CurrentCamera

The [`Class.Camera`](Camera.md) object being used by the local player.

The [`Class.Camera`](Camera.md) object being used by the local player.

###### How to use CurrentCamera

When looking for a client's [`Class.Camera`](Camera.md) object, use this property
rather than looking for a child of [`Class.Workspace`](Workspace.md) named "Camera".

When you set this property, all other `Camera` objects in the `Workspace`
are destroyed, including the previous `CurrentCamera`. If you set this
property to `nil` or to a camera that is not a descendant of the Workspace
(or the `CurrentCamera` is otherwise destroyed), a new `Camera` will be
created and assigned. Avoid these scenarios, as destroying the camera can
have unintended consequences.

For more information, see
[Script the camera](../../../workspace/camera/index.md#script-the-camera).

- **Type:** `Camera`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Workspace.DistributedGameTime

The amount of time, in seconds, that the game has been running.

The amount of time, in seconds, that the game has been running.

Despite the title, this value is currently not 'Distributed' across the
client and the server. Instead, on the server it represents how long the
server has been running. On the client, it represents how long the client
has been connected to the server.

Developers should not rely on the above behavior, and it is possible this
property will be synchronized across clients and the server in the future.

Those looking for the time since the program started running should use
the 'time' function instead. See below for a comparison between
DistributedGameTime and its alternatives.

- **Type:** `double`
- **Tags:** NotReplicated
- **Code samples:** Workspace-DistributedGameTime
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Workspace.EnableSLIMAvatars

Controls whether SLIM rendering is used for avatars in the experience.

This [`Enum.RolloutState`](../enums/RolloutState.md) property controls whether a
[`SLIM`](../enums/ModelLevelOfDetail.md) model is generated for avatar characters in
the experience. When enabled and instance streaming is active, avatars
render using SLIM in the same way that setting [`Class.Model.LevelOfDetail`](Model.md)
to [`SLIM`](../enums/ModelLevelOfDetail.md) works for other models.

When set to [`Enabled`](../enums/RolloutState.md), avatars use SLIM rendering. When
set to [`Disabled`](../enums/RolloutState.md), avatars use the traditional rendering
approach. [`Default`](../enums/RolloutState.md) follows the current engine-wide
rollout state.

This property cannot be set through developer-facing Luau and must be set
in Studio through the Properties window, Command Bar, or a plugin.

- **Type:** `RolloutState`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Streaming
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Workspace.FallenPartsDestroyHeight

Determines the height at which falling [`BaseParts`](BasePart.md) and
their ancestor [`Models`](Model.md) are removed from [`Class.Workspace`](Workspace.md).

This property determines the height at which the engine automatically
removes falling [`BaseParts`](BasePart.md) and their ancestor
[`Models`](Model.md) from [`Class.Workspace`](Workspace.md) by parenting them to `nil`.
This is to prevent parts that have fallen off the map from continuing to
fall forever.

If a part removed due to this behavior is the last part in a
[`Class.Model`](Model.md), that model will also be removed. This applies to all model
ancestors of the part.

This property is clamped between -50,000 and 50,000 because
[`BaseParts`](BasePart.md) do not simulate or render properly at a great
distance from the origin due to floating point inaccuracies.

This property can be read by scripts, but can only be set by plugins, the
command bar, or the properties window in Studio.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Workspace.FallHeightEnabled

Controls whether parts that fall below
[`Class.Workspace.FallenPartsDestroyHeight`](Workspace.md) are automatically destroyed.

When `false`, the kill plane defined by
[`Class.Workspace.FallenPartsDestroyHeight`](Workspace.md) is disabled and falling parts
are not automatically removed. Defaults to `true`.

This property can be read by scripts but can only be set by plugins, the
command bar, or the properties window in Studio.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Workspace.FilteringEnabled

Determines whether changes made from the client will replicate to the
server or not.

This property is discontinued and no longer takes effect.

- **Type:** `boolean`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This property is discontinued.
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

### Workspace.FluidForces

Determines whether the physics engine computes aerodynamic forces on
[`BaseParts`](BasePart.md) whose
[`EnableFluidForces`](BasePart.md) property is true.

With this property enabled, the physics engine computes aerodynamic forces
on [`BaseParts`](BasePart.md) whose
[`EnableFluidForces`](BasePart.md) property is true. The
default, [`Default`](../enums/FluidForces.md), disables aerodynamic forces. Note
that this property cannot be set through developer-facing Luau and instead
must be toggled in Studio.

- **Type:** `FluidForces`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.GlobalWind

Specifies the global wind vector for animated terrain grass, dynamic
clouds, and particles.

This property specifies the direction and strength that wind blows through
the experience, affecting terrain grass, dynamic clouds, and particles.
See the [Global Wind](../../../environment/global-wind.md) article for
details.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AirProperties
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### Workspace.Gravity

Determines the acceleration due to gravity applied to falling
[`BaseParts`](BasePart.md).

Determines the acceleration due to gravity applied to falling
[`BaseParts`](BasePart.md). This value is measured in studs per second
squared and by default is set to 196.2 studs/second<sup>2</sup>. By
changing this value, developers can simulate the effects of lower or
higher gravity in game.

- **Type:** `float`
- **Code samples:** Low-Gravity-Button
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### Workspace.IKControlConstraintSupport

Enables support for constraints for IKControls. If disabled, IKControls
ignore physics constraints.

Enables support for constraints for IKControls. The `Default` value is the
same as `Enabled`. If disabled, IKControls ignore physics constraints. See
[`Class.IKControl`](IKControl.md) for additional details.

- **Type:** `IKControlConstraintSupport`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.ImprovedPhysicsReplication

Controls whether the experience uses the improved physics replication path
between the server and clients.

When enabled, the experience uses the improved physics replication path.
[`Default`](../enums/RolloutState.md) follows the default for this feature.

- **Type:** `RolloutState`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.InsertPoint

The world position at which new objects are placed when inserted from the
toolbox.

Stores the world-space position used when inserting new objects into the
workspace via the Studio IDE.

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Workspace.InterpolationThrottling

Deprecated setting that configured the interpolation throttling mode; it
no longer takes effect.

This property has `Physics` read security and `Plugin` write security. It
is hidden in the Studio Properties window. Do not use it for new work.

- **Type:** `InterpolationThrottlingMode`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This property should not be used for new work.
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Physics

### Workspace.LayeredClothingCacheOptimizations

Controls whether layered clothing cache optimizations are enabled.

Controls whether the engine caches layered clothing rendering data to
improve performance for experiences with many characters wearing layered
clothing. [`Default`](../enums/RolloutState.md) follows the current engine-wide
rollout state.

- **Type:** `RolloutState`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### Workspace.LuauTypeCheckMode

Sets the Luau type checking mode for scripts in the experience.

Controls the Luau type checking mode applied to scripts in the experience.
See [`Enum.LuauTypeCheckMode`](../enums/LuauTypeCheckMode.md) for the available modes.

- **Type:** `LuauTypeCheckMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scripting
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** PluginOrOpenCloud

### Workspace.MeshPartHeadsAndAccessories

Sets whether character Heads and Accessories should be downloaded as
MeshParts.

Sets whether character Heads and Accessories should be downloaded as
[`MeshParts`](MeshPart.md). The `Default` value is the same as `Enabled`.
If this feature is enabled, built-in avatars will use
[`MeshParts`](MeshPart.md) for the character's head and accessories.

- **Type:** `MeshPartHeadsAndAccessories`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.MeshStreamingAndImprovedLods

Controls whether the experience uses the new mesh streaming and improved
LOD system.

This [`Enum.RolloutState`](../enums/RolloutState.md) property determines whether the experience uses
the new mesh streaming and Wild Mesh Simplifier LOD system. When set to
[`Enabled`](../enums/RolloutState.md), mesh requests fetch the lowest quality LOD
first and stream in higher detail over time. When set to
[`Disabled`](../enums/RolloutState.md), the legacy mesh loading behavior is used.
[`Default`](../enums/RolloutState.md) follows the current engine-wide rollout state.

- **Type:** `RolloutState`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.ModelStreamingBehavior

Controls how [`Models`](Model.md) are replicated in experiences when
instance streaming is enabled.

This [`Enum.ModelStreamingBehavior`](../enums/ModelStreamingBehavior.md) property controls how
[`Models`](Model.md) are replicated in experiences when instance streaming
is enabled.

- **Type:** `ModelStreamingBehavior`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Streaming
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.NextGenerationReplication

When `true`, enables an alternate replication system that alters and
improves how properties are replicated under the hood.

When `true`, enables an alternate replication system that alters and
improves how properties are replicated under the hood; note that when
`true`, you should not rely on the ordering of property replication and
remote events.

- **Type:** `RolloutState`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.NextGenerationReplicationAlias

- **Type:** `RolloutState`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Server Authority
- **serialization:** `{"can_load":false,"can_save":false}`

### Workspace.PathfindingUseImprovedSearch

Controls whether an improved search algorithm is used by
[`Class.PathfindingService`](PathfindingService.md).

When [`Enabled`](../enums/PathfindingUseImprovedSearch.md),
[`Class.PathfindingService`](PathfindingService.md) uses an improved pathfinding algorithm.
[`Default`](../enums/PathfindingUseImprovedSearch.md) follows the current
engine-wide rollout state.

- **Type:** `PathfindingUseImprovedSearch`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.PhysicsSteppingMethod

Sets how the solver will advance the physics simulation forward in time.

Sets how the solver will advance the physics simulation forward in time.
This option cannot be set through developer-facing Luau and must be set
from the **PhysicsSteppingMethod** property of **Workspace** within
Studio. See
[Adaptive Timestepping](../../../physics/adaptive-timestepping.md) for
details.

Note that when assemblies of different simulation rates become connected
via [`Constraints`](Constraint.md) or collisions, the combined mechanism
will default to the highest simulation rate for stability.

- **Type:** `PhysicsSteppingMethod`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.PlayerCharacterDestroyBehavior

Controls whether the engine automatically calls `Destroy()` on a player's
character when it is replaced and on the `Player` object when the player
leaves.

When enabled, the engine automatically calls `Destroy()` on a player's old
character when it is replaced (for example, on respawn) and on the
[`Class.Player`](Player.md) object itself when the player leaves the server.

- **Type:** `PlayerCharacterDestroyBehavior`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.PlayerScriptsUseInputActionSystem

Controls whether the built-in player scripts are updated to use the Input
Action System.

Controls whether the built-in player scripts are updated to use the
[Input Action System](../../../input/input-action-system.md). When
enabled, the player scripts live under [`Class.StarterPlayer`](StarterPlayer.md) (controlled
by [`Class.StarterPlayer.CreateDefaultPlayerModule`](StarterPlayer.md)) and the server is able
to process player inputs.

- **Type:** `RolloutState`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.PlayerScriptsUseInputActionSystemAlias

- **Type:** `RolloutState`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Server Authority
- **serialization:** `{"can_load":false,"can_save":false}`

### Workspace.PredictiveStreamingMode

Controls whether the engine can make predictive streaming decisions.

When enabled, the engine can prepare content for anticipated changes to a
player's replication focus. This includes movement along likely paths,
predicted spawn locations, and large changes in focus position.
[`Default`](../enums/PredictiveStreamingMode.md) currently behaves like
[`Disabled`](../enums/PredictiveStreamingMode.md).

- **Type:** `PredictiveStreamingMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Streaming
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** PluginOrOpenCloud

### Workspace.NextGenerationPhysicsSolver

Controls whether the experimental next generation physics solver is
enabled.

The next generation physics solver can provide improved accuracy and
robustness in complex setups. Set this property to
[`Enabled`](../enums/RolloutState.md) to enable it, [`Disabled`](../enums/RolloutState.md) to
disable it, or [`Default`](../enums/RolloutState.md) to follow the rollout default.

- **Type:** `RolloutState`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** PluginOrOpenCloud

### Workspace.RejectCharacterDeletions

Controls whether the server rejects attempts by clients to delete player
characters from the workspace.

When enabled, the server ignores client requests to delete player
[`character`](Model.md) objects from the workspace, preventing exploits
that attempt to abuse this replication path.
[`Default`](../enums/RejectCharacterDeletions.md) is currently equivalent to
`Enabled`.

- **Type:** `RejectCharacterDeletions`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Networking
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.RenderingCacheOptimizations

Controls whether rendering cache optimizations are enabled.

Controls whether the engine caches rendering state data to reduce
redundant per-frame work. When enabled, the renderer can skip recomputing
state for static objects, improving frame rates in scenes with many parts.

- **Type:** `RenderingCacheOptimizationMode`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### Workspace.ReplicationFrequency

Controls how often the server sends replicated state updates to clients.

Sets the maximum rate at which the server sends replicated
[`Class.Workspace`](Workspace.md) state updates to clients.
[`Automatic`](../enums/ReplicationMode.md) (the default) lets the engine
pick the rate itself. [`Low`](../enums/ReplicationMode.md),
[`Medium`](../enums/ReplicationMode.md), and [`High`](../enums/ReplicationMode.md)
each use a progressively higher fixed rate.

This property only applies when
[`NextGenerationReplication`](Workspace.md) is
enabled. The server reads it once when it starts, so a change takes effect
in the next server session.

Whichever rate is in effect, the server prioritizes which instances,
properties, and attributes to update first, such as those closest to a
player or with the largest motion, and keeps replicating until clients
reach the final state, even if some updates are delayed.

###### See also

- [`Class.Workspace.ReplicationThroughput`](Workspace.md)
- [`Class.Workspace.NextGenerationReplication`](Workspace.md)
- [`Class.Workspace.AuthorityMode`](Workspace.md)

- **Type:** `ReplicationMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** PluginOrOpenCloud

### Workspace.ReplicationThroughput

Controls how much per-player bandwidth the server uses to replicate state.

Sets the per-player bandwidth budget the server uses when replicating
[`Class.Workspace`](Workspace.md) state to clients.
[`Automatic`](../enums/ReplicationMode.md) (the default) lets the engine
pick the budget itself. [`Low`](../enums/ReplicationMode.md),
[`Medium`](../enums/ReplicationMode.md), and [`High`](../enums/ReplicationMode.md)
each use a progressively higher fixed budget.

This property only applies when
[`NextGenerationReplication`](Workspace.md) is
enabled. The server reads it once when it starts, so a change takes effect
in the next server session.

When there is more data to replicate than the budget allows, the server
prioritizes the most important updates, such as instances closest to a
player or with the largest motion. A low budget means nearby instances
keep updating frequently while distant instances update less often. The
server keeps replicating until clients reach the final state once changes
stop.

###### See also

- [`Class.Workspace.ReplicationFrequency`](Workspace.md)
- [`Class.Workspace.NextGenerationReplication`](Workspace.md)
- [`Class.Workspace.AuthorityMode`](Workspace.md)

- **Type:** `ReplicationMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** PluginOrOpenCloud

### Workspace.Retargeting

Controls whether animation retargeting is enabled for character
animations.

Sets the animation retargeting mode. Retargeting adapts animations to
character rigs of different proportions, allowing a single animation to
play correctly on characters of varying sizes and shapes.

- **Type:** `AnimatorRetargetingMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### Workspace.SandboxedInstanceMode

Controls whether sandboxed instance mode (script capabilities) is enabled.

When set to [`Experimental`](../enums/SandboxedInstanceMode.md), the engine enables
sandboxed instance mode, which lets you use script capabilities.

- **Type:** `SandboxedInstanceMode`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Permissions
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.SignalBehavior

Configures when the engine resumes event handlers.

This property determines whether event handlers will be resumed
immediately when the event fires, or deferred and then resumed at a later
resumption point. Resumption points currently include:

- Input processing (resumes once per input to be processed, see
  [`Class.UserInputService`](UserInputService.md))
- [`Class.RunService.PreRender`](RunService.md)
- Legacy waiting script resumption such as `wait()`, `spawn()`, and
  `delay()`
- [`Class.RunService.PreAnimation`](RunService.md)
- [`Class.RunService.PreSimulation`](RunService.md)
- [`Class.RunService.PostSimulation`](RunService.md)
- Waiting script resumption such as [`Library.task.wait()`](../libraries/task.md),
  [`Library.task.spawn()`](../libraries/task.md), and [`Library.task.delay()`](../libraries/task.md)
- [`Class.RunService.Heartbeat`](RunService.md)
- [`Class.DataModel.BindToClose`](DataModel.md)

For more information, see
[Deferred Events](../../../scripting/events/deferred.md).

- **Type:** `SignalBehavior`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`

### Workspace.SignalBehaviorAlias

- **Type:** `SignalBehavior`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Server Authority
- **serialization:** `{"can_load":false,"can_save":false}`

### Workspace.StreamingEnabled

Whether content streaming is enabled for the place.

This property determines whether in-experience content streaming is
enabled for the place. This property is not scriptable and therefore must
be set on the `Workspace` object in Studio.

###### See also

- [`Class.Workspace.StreamingMinRadius`](Workspace.md)
- [`Class.Workspace.StreamingTargetRadius`](Workspace.md)
- [`Class.Workspace.StreamingIntegrityMode`](Workspace.md)

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Streaming
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.StreamingEnabledAlias

- **Type:** `boolean`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Server Authority
- **serialization:** `{"can_load":false,"can_save":false}`

### Workspace.StreamingIntegrityMode

Determines whether streaming integrity mode is active.

If instance [streaming](../../../workspace/streaming/index.md) is enabled,
an experience may behave in unintended ways if a player's character moves
into a region of the world that has not been streamed to their client. The
streaming integrity feature offers a way to avoid those potentially
problematic situations.

- **Type:** `StreamingIntegrityMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Streaming
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** PluginOrOpenCloud

### Workspace.StreamingMinRadius

Minimum distance that content will be streamed to players with high
priority.

This property indicates the radius around the player's character or the
current [`ReplicationFocus`](Player.md) in which content
will be streamed in at the highest priority. Defaults to 64 studs.

Care should be taken when increasing the default minimum radius since
doing so will require more memory and more server bandwidth at the expense
of other components.

###### See also

- [`Class.Workspace.StreamingEnabled`](Workspace.md) which controls whether content
  streaming is enabled
- [`Class.Workspace.StreamingTargetRadius`](Workspace.md)
- [`Class.Workspace.StreamingIntegrityMode`](Workspace.md)

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Streaming
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** PluginOrOpenCloud

### Workspace.StreamingTargetRadius

Maximum distance that content will be streamed to players.

This property controls the maximum distance away from the player's
character or the current [`ReplicationFocus`](Player.md)
in which content will be streamed in. Defaults to 1024 studs.

Note that the engine is allowed to retain previously loaded content beyond
the target radius, memory permitting.

###### See also

- [`Class.Workspace.StreamingEnabled`](Workspace.md) which controls whether content
  streaming is enabled
- [`Class.Workspace.StreamingMinRadius`](Workspace.md)
- [`Class.Workspace.StreamingIntegrityMode`](Workspace.md)

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Streaming
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** PluginOrOpenCloud

### Workspace.StreamOutBehavior

Configures how the engine decides when to stream content away from
players.

This property controls where content will be unloaded from the
[`ReplicationFocus`](Player.md) based on device memory
conditions, or based on the streaming radius.

###### See also

- [`Class.Workspace.StreamingEnabled`](Workspace.md) which controls whether content
  streaming is enabled
- [`Class.Workspace.StreamingMinRadius`](Workspace.md)
- [`Class.Workspace.StreamingTargetRadius`](Workspace.md)
- [`Class.Workspace.StreamingIntegrityMode`](Workspace.md)

- **Type:** `StreamOutBehavior`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Streaming
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** PluginOrOpenCloud

### Workspace.Terrain

A reference to the [`Class.Terrain`](Terrain.md) object parented to the
[`Class.Workspace`](Workspace.md).

This property is a reference to the [`Class.Terrain`](Terrain.md) object parented to the
[`Class.Workspace`](Workspace.md).

<img src="/assets/studio/explorer/Workspace-Terrain.png" width="320"
alt="Terrain object within the Workspace hierarchy" />

See [Environmental Terrain](../../../parts/terrain.md) for more
information.

- **Type:** `Terrain`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`

### Workspace.TouchesUseCollisionGroups

Determines whether [`parts`](BasePart.md) in different groups set to not
collide will ignore collisions and touch events.

This property determines whether [`parts`](BasePart.md) in different
groups set to not collide will ignore collisions and touch events. By
default, the value of this property is set to `false`.

When this property is enabled, parts in different groups set to not
collide will also ignore the [`CanTouch`](BasePart.md) property,
similar to how [`Class.BasePart.CanCollide`](BasePart.md) is ignored. For more
information on the behavior of CanTouch, please visit its property page.

- **Type:** `boolean`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.UseFixedSimulation

When `true`, enables [`Class.RunService:BindToSimulation()`](RunService.md) which calls a
function at a fixed frequency, updates physics stepping logic, and makes
the [`Global.RobloxGlobals.time()`](../globals/RobloxGlobals.md) function return the fixed stepped frame
time.

When `true`, enables [`Class.RunService:BindToSimulation()`](RunService.md) which calls a
function at a fixed frequency. Also updates physics stepping logic such
that character controller updates and joint transforms are performed at a
fixed frequency rather than once per frame, as well as makes the
[`Global.RobloxGlobals.time()`](../globals/RobloxGlobals.md) function return the fixed stepped frame
time.

- **Type:** `RolloutState`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Workspace.UseFixedSimulationAlias

- **Type:** `RolloutState`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Server Authority
- **serialization:** `{"can_load":false,"can_save":false}`

### Workspace.UseNewLuauTypeSolver

Controls whether the new Luau type solver is used for type inference.

This [`Enum.RolloutState`](../enums/RolloutState.md) property controls whether the new Luau type
solver is used for type inference and type checking in scripts. The new
type solver provides improved accuracy and performance for type analysis.
Note that [`Class.Workspace.LuauTypeCheckMode`](Workspace.md) controls the mode (strict,
nonstrict, etc.) while this property controls which solver implementation
is active. [`Default`](../enums/RolloutState.md) follows the current engine-wide
rollout state.

- **Type:** `RolloutState`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scripting
- **serialization:** `{"can_load":true,"can_save":true}`

## Methods

### Workspace:ApplyRecommendedStreamingSettings

Applies Roblox's recommended instance streaming settings to the
[`Class.Workspace`](Workspace.md).

Applies the current recommended instance streaming settings to the
[`Class.Workspace`](Workspace.md). Only settings that differ from their recommended values
are changed.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `boolean` — `true` if one or more streaming properties were changed; `false` if every value already matched its recommended setting.

### Workspace:BreakJoints

Goes through all [`BaseParts`](BasePart.md) given, breaking any joints
connected to these parts.

Goes through all [`BaseParts`](BasePart.md) given, breaking any joints
connected to these parts. This function will break any of the following
types of joints:

- [`JointInstances`](JointInstance.md) such as [`Welds`](Weld.md)
- [`WeldConstraints`](WeldConstraint.md)

Unlike [`Class.Model:MakeJoints()`](Model.md), this function requires an array of
[`BaseParts`](BasePart.md) as a parameter. This array is given as follows:

```lua
local Workspace = game:GetService("Workspace")

Workspace:BreakJoints({part1, part2, part3})
```

Note, this function cannot be used in developer-facing Luau and will only
function in plugins.

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated. Do not use it for new work.
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `objects` (`Instances`) — An array of [`BaseParts`](BasePart.md) for whom joints are to be broken.

**Returns**

- `()`

### Workspace:GetNumAwakeParts

Returns the number of [`BaseParts`](BasePart.md) that are deemed
physically active, due to being recently under the influence of physics.

Returns the number of [`BaseParts`](BasePart.md) that are deemed
physically active, due to being recently under the influence of physics.

This function provides a measure of how many [`BaseParts`](BasePart.md)
are being influenced by, or recently under the influence of, physical
forces.

```
local Workspace = game:GetService("Workspace")

print(Workspace:GetNumAwakeParts())
```

In order to ensure good performance, the engine sets
[`BaseParts`](BasePart.md) in which physics are not being applied to a
"sleeping" state. [`BaseParts`](BasePart.md) with
[`Class.BasePart.Anchored`](BasePart.md) set to `true`, for example, will always be
sleeping as physics doesn't apply to them. When a force is applied to a
non‑anchored [`Class.BasePart`](BasePart.md), an "awake" state will be applied. Whilst a
[`Class.BasePart`](BasePart.md) is awake, the physics engine will perform continuous
calculations to ensure physical forces interact correctly with the part.
Once the [`Class.BasePart`](BasePart.md) is no longer subject to physical forces, it will
revert to a "sleeping" state.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Returns**

- `int` — The number of awake parts.

### Workspace:GetPhysicsThrottling

Returns an integer, between 0 and 100, representing the percentage of real
time that physics simulation is currently being throttled to.

Returns an integer, between `0` and `100`, representing the percentage of
real time that physics simulation is currently being throttled to. Physics
throttling occurs when the physics engine detects it cannot keep up with
the game in real time. When physics is being throttled, it will update
less frequently causing [`BaseParts`](BasePart.md) to appear to move
slower.

Objects associated with [`Humanoids`](Humanoid.md) are exempt from physics
throttling.

###### See also

- [`Class.Workspace:SetPhysicsThrottleEnabled()`](Workspace.md).

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Returns**

- `int` — The percentage of real time that physics simulation is currently being throttled to.

### Workspace:GetRealPhysicsFPS

Returns the number of frames per second that physics is currently being
simulated at.

Returns the number of frames per second that physics is currently being
simulated at.

###### Using GetRealPhysicsFPS to combat exploiters

A common use of this function is to detect if exploiters are increasing
their local physics frame rate to move faster. This is generally done by
comparing the result returned by a client's GetRealPhysicsFPS to a maximum
that will not be breached in normal circumstances (usually 65 or 70). If
this limit is breached, developers can use the [`Class.Player:Kick()`](Player.md)
function to remove that [`Class.Player`](Player.md) from the game. It is important to
remember that, although this practice may be effective sometimes,
client-side anti-exploiter measures are never 100% reliable.

- **Code samples:** Workspace-GetRealPhysicsFPS1
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Returns**

- `double` — Returns the number of frames per second that physics is currently being simulated at.

### Workspace:GetServerTimeNow

Returns the server's Unix time in seconds.

This method returns the client's best approximation of the current time on
the server. It is useful for creating synchronized experiences, as every
client will get roughly the same results regardless of their timezone or
local clock.

This method returns a Unix timestamp, similar to [`os.time()`](../libraries/os.md),
that you can use with [`os.date()`](../libraries/os.md) or
[`Datatype.DateTime.fromUnixTimestamp()`](../datatypes/DateTime.md). The timestamp is smoothed so
that:

- It is monotonic; its value will never decrease.
- It moves at the same rate as the local clock to within 0.6%.

This method is useful for making sure an event starts at the right
real-world time and for periodic adjustments to keep a series of events in
sync. For benchmarking or other use cases that require higher precision,
consider [`os.clock()`](../libraries/os.md).

This method relies on the server, so calling it from a client that isn't
connected will throw an error. Also note that this method is not suitable
for things like timed rewards, as it is not secure compared to tracking
such timers on the server.

###### See also

- [`DistributedGameTime`](Workspace.md), a game-time
  clock
- [`os.time()`](../libraries/os.md)
- [`Datatype.DateTime`](../datatypes/DateTime.md)

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Returns**

- `double` — The estimated Unix timestamp on the server.

### Workspace:JoinToOutsiders

Creates joints between the specified [`Parts`](BasePart.md) and any
touching parts depending on the parts' surfaces and the specified joint
creation mode.

This function creates joints between the specified [`Parts`](BasePart.md)
and any touching parts depending on the parts' surfaces and the specified
joint creation mode.

This function creates joints between the specified Parts and any planar
touching surfaces, depending on the parts' surfaces and the specified
joint creation mode.

- Glue, Studs, Inlets, Universal, Weld, and Smooth surfaces will all
  create Weld instances.
- Spheres will not surface-weld to anything. The rounded sides of
  cylinders will not surface-weld, but the flat end sides will.
- Hinge and Motor surfaces will still create [`Class.Rotate`](Rotate.md) and
  [`Class.RotateP`](RotateP.md) joint instances, regardless of part shape.

The first parameter is an array of [`BaseParts`](BasePart.md). Joints will
only be created between the parts in the array and not in the array.
Joints will not be created between the parts in the array.

The second parameter is a [`Enum.JointCreationMode`](../enums/JointCreationMode.md) that determines how
joints will be created. Passing in either enum value,
[`Enum.JointCreationMode.All`](../enums/JointCreationMode.md) or
[`Enum.JointCreationMode.Surface`](../enums/JointCreationMode.md), has the same
behavior which equates to Join Always

This function is used by the Roblox Studio **Move** tool when the user
finishes moving a selection. In conjunction with
[`Class.Plugin:GetJoinMode()`](Plugin.md) and [`Class.Workspace:UnjoinFromOutsiders()`](Workspace.md)
it can be used to retain join functionality when developing custom studio
build tools. See the snippets below for an example.

```lua
local Workspace = game:GetService("Workspace")

-- Finished moving a selection; make joints
local function finishedMovingParts(parts)
	local joinMode = Plugin:GetJoinMode()
	Workspace:JoinToOutsiders(parts, joinMode)
end
```

```lua
local Workspace = game:GetService("Workspace")

-- Started moving a selection; break joints
local function startMovingParts(parts)
	Workspace:UnjoinFromOutsiders(parts)
end
```

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `objects` (`Instances`) — An array of [`BaseParts`](BasePart.md) for whom joints are to be made.
- `jointType` (`JointCreationMode`) — The [`Enum.JointCreationMode`](../enums/JointCreationMode.md) to be used. Passing in [`Enum.JointCreationMode.All`](../enums/JointCreationMode.md) or [`Enum.JointCreationMode.Surface`](../enums/JointCreationMode.md) has the same behavior which equates to Join Always.

**Returns**

- `()`

### Workspace:MakeJoints

Goes through all [`BaseParts`](BasePart.md) given. If any part's side has
a [`Enum.SurfaceType`](../enums/SurfaceType.md) that can make a joint it will create a joint with any
adjacent parts.

**Deprecated**

SurfaceType based joining is deprecated, do not use MakeJoints for new
projects. [`WeldConstraints`](WeldConstraint.md) and
[`HingeConstraints`](HingeConstraint.md) should be used instead.

Goes through all [`Parts`](BasePart.md) given. If any part's side has a
[`Enum.SurfaceType`](../enums/SurfaceType.md) that can make a joint it will create a joint with any
adjacent parts.

Joints will be created between the specified Parts and any planar touching
surfaces, depending on the parts' surfaces.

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
local Workspace = game:GetService("Workspace")

Workspace:MakeJoints({part1, part2, part3})
```

Joints are broken if enough force is applied to them due to an
[`Class.Explosion`](Explosion.md), unless a [`Class.ForceField`](ForceField.md) object is parented to the
[`Class.BasePart`](BasePart.md) or ancestor [`Class.Model`](Model.md). For this reason, they are
often used to make simple destructible buildings and other models.

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated. Do not use it for new work.
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `objects` (`Instances`) — An array of [`parts`](BasePart.md) for whom joints are to be made.

**Returns**

- `()`

### Workspace:PGSIsEnabled

Returns `true` if the game has the PGS Physics solver enabled.

Returns `true` if the game has the PGS Physics solver enabled.

As [`Class.Workspace.PGSPhysicsSolverEnabled`](Workspace.md) cannot be accessed by
scripts, the PGSIsEnabled function allows developers to tell which physics
solver the game is using.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `boolean` — True if the PGS solver is enabled.

### Workspace:UnjoinFromOutsiders

Breaks all joints between the specified [`BaseParts`](BasePart.md) and
other [`BaseParts`](BasePart.md).

Breaks all joints between the specified [`BaseParts`](BasePart.md) and
other [`BaseParts`](BasePart.md).

This function requires an array of [`BaseParts`](BasePart.md). Note,
joints will not be broken between these [`BaseParts`](BasePart.md) (each
other), only between these [`BaseParts`](BasePart.md) and other
[`BaseParts`](BasePart.md) not in the array.

This function is used by the Roblox Studio **Move** tool when the user
starts moving a selection. In conjunction with
[`Class.Plugin:GetJoinMode()`](Plugin.md) and [`Class.Workspace:JoinToOutsiders()`](Workspace.md) it
can be used to retain join functionality when developing custom Studio
build tools. See the snippets below for an example.

```
local Workspace = game:GetService("Workspace")

-- Finished moving a selection; make joints
local function finishedMovingParts(parts)
	local joinMode = Plugin:GetJoinMode()
	Workspace:JoinToOutsiders(parts, joinMode)
end
```

```
local Workspace = game:GetService("Workspace")

-- Started moving a selection; break joints
local function startMovingParts(parts)
	Workspace:UnjoinFromOutsiders(parts)
end
```

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `objects` (`Instances`) — An array of [`BaseParts`](BasePart.md) for whom joints are to be broken.

**Returns**

- `()`

### Workspace:ZoomToExtents

Positions and zooms the [`Class.Workspace.CurrentCamera`](Workspace.md) to show the extent
of [`BaseParts`](BasePart.md) currently in the [`Class.Workspace`](Workspace.md).

Positions and zooms the [`Class.Workspace.CurrentCamera`](Workspace.md) to show the extent
of [`BaseParts`](BasePart.md) currently in the [`Class.Workspace`](Workspace.md). It
exhibits similar behavior to the "focus" command but it shows the extents
of the [`Class.Workspace`](Workspace.md) rather than the currently selected object.

This function cannot be used in developer-facing Luau but will function in
the Command Bar or plugins.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `()`

## Events

### Workspace.PersistentLoaded

Fires when persistent models have been sent to the specified player.

This event fires every time a player has been sent all current persistent
models and part-less atomic models. The `player` parameter indicates which
player has received all applicable instances.

Note that experience loading happens before persistent loading, and firing
of the [`Class.DataModel.Loaded`](DataModel.md) event does not indicate that all
persistent models are present.

- **security:** None

**Parameters**

- `player` (`Player`) — The player who has received all current persistent models and part-less atomic models.
