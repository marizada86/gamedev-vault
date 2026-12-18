---
title: "PhysicsSettings"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PhysicsSettings.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PhysicsSettings.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PhysicsSettings
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6f412ab77eec3ae0b6fc3e29ce8be908e0fecc5dd2e21b12222ff688053ae710
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PhysicsSettings

Lets you view debugging features in Roblox's physics engine, found under the
Physics tab in Studio's settings menu.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

The PhysicsSettings is a singleton class, which lets you view debugging
features in Roblox's physics engine. You can find it under the Physics tab in
Studio's settings menu.

## Properties

### PhysicsSettings.AllowSleep

When set to true, physically simulated objects will stop being simulated
if they have little to no motion for a set period of time.

When set to true, physically simulated objects will stop being simulated
if they have little to no motion for a set period of time.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Performance
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreAnchorsShown

When set to true, parts that are [`Class.BasePart.Anchored`](BasePart.md) will show a
gray surface outline on the surface of the part's bounding box that is
currently facing the ground.

When set to true, parts that are [`Class.BasePart.Anchored`](BasePart.md) will show a
gray surface outline on the surface of the part's bounding box that is
currently facing the ground.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreAssembliesShown

When set to true, each physics assembly is assigned a unique color and the
[`Class.Part`](Part.md) associated with the assembly are outlined with the color.
Parts that are attached together by [`Class.JointInstance`](JointInstance.md) will share the
same color.

When set to true, each physics assembly is assigned a unique color and the
[`Class.Part`](Part.md) associated with the assembly are outlined with the color.
Parts that are attached together by [`Class.JointInstance`](JointInstance.md) will share the
same color.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreAssemblyCentersOfMassShown

When set to true, shows the center of mass for each physics assembly.

When set to true, shows the center of mass for each physics assembly. This
property must be set in the Physics tab of Studio's settings menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreAwakePartsHighlighted

When set to true, parts that are actively being physically simulated will
have a red outline.

When set to true, parts that are actively being physically simulated will
have a red outline.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreBodyTypesShown

When set to true, [`Class.Part`](Part.md) will be outlined with a specific color,
depending on the state of its root simulation body.

When set to true, [`Class.Part`](Part.md) will be outlined with a specific color,
depending on the state of its root simulation body.

###### Body Types

<table>
	<tbody><tr>
		<th width="50">Color</th>
		<th>Body Type</th>
		<th>Description</th>
	</tr>
	<tr>
		<td bgcolor="#FF0000"></td>
		<td>Real-Time Body</td>
		<td>Physics Body that is always simulated in real time, and is never throttled. Used for Humanoids.</td>
	</tr>
	<tr>
		<td bgcolor="#00FF00"></td>
		<td>Free-Fall Body</td>
		<td>Physics Body that is freely moving with no physical contact.</td>
	</tr>
	<tr>
		<td bgcolor="#0000FF"></td>
		<td>Joint Body</td>
		<td>Physics Body that is being influenced by a physically simulated joint, such as a Motor or a Hinge.</td>
	</tr>
	<tr>
		<td bgcolor="#FFFF00"></td>
		<td>Contact Body</td>
		<td>Physics Body that is in contact with another physics body.</td>
	</tr>
	<tr>
		<td bgcolor="#FF7700"></td>
		<td>Symmetric Contact Body</td>
		<td>Physics Body that is experiencing a torquing force, while in contact with another body.</td>
	</tr>
	<tr>
		<td bgcolor="#777700"></td>
		<td>Vertical Contact Body</td>
		<td>Physics Body that is moving very little along the Y plane, while in contact with another body.</td>
	</tr>
</tbody></table>

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreCollisionCostsShown

When set to true, displays collision cost annotations for parts.

When set to true, displays collision cost annotations for parts. This
property is not scriptable.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreConstraintForcesShownForSelectedOrHoveredInstances

When set to true, draws force vectors for constraints on selected or
hovered instances.

When set to true, draws force vectors for constraints on selected or
hovered instances. This property must be set in the Physics tab of
Studio's settings menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreConstraintTorquesShownForSelectedOrHoveredInstances

When set to true, draws torque vectors for constraints on selected or
hovered instances.

When set to true, draws torque vectors for constraints on selected or
hovered instances. This property must be set in the Physics tab of
Studio's settings menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreContactForcesShownForSelectedOrHoveredAssemblies

When set to true, draws contact force vectors for selected or hovered
assemblies.

When set to true, draws contact force vectors for selected or hovered
assemblies. This property must be set in the Physics tab of Studio's
settings menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreContactIslandsShown

When set to true, each contact island will render [`Class.SelectionBox`](SelectionBox.md)
adorns on the parts in contact islands, where each contact island is
assigned a random color.

When set to true, each contact island will render [`Class.SelectionBox`](SelectionBox.md)
adorns on the parts in contact islands, where each contact island is
assigned a random color.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreContactPointsShown

When set to true, sphere adorns will be drawn at the contact points of
each part where physics interactions are occurring.

When set to true, sphere adorns will be drawn at the contact points of
each part where physics interactions are occurring. Each sphere also has
an arrow drawn in 3D, facing the surface that the contact point is
detecting.

###### Solver Variations

The behavior of this property varies depending on whether Roblox's physics
engine is using the `PGS Physics Solver`, or the `Spring Physics Solver`.

This is controlled by the [`Class.Workspace.PGSPhysicsSolverEnabled`](Workspace.md)
property.

###### Spring Physics Solver

When [`Class.Workspace.PGSPhysicsSolverEnabled`](Workspace.md) is set to false, the
contact points are color coded as listed below. The length of the arrow
extruding from the sphere depends on how much force the contact point is
exerting, and what the contact type is.

<table>
	<tbody><tr>
		<th width="50">Color</th>
		<th width="200">Contact Type</th>
		<th>Description</th>
	</tr>
	<tr>
		<td bgcolor="#CCCC00"></td>
		<td>Normal Contact</td>
		<td>Contact point with no special conditions.</td>
	</tr>
	<tr>
		<td bgcolor="#656500"></td>
		<td>Resting Contact</td>
		<td>Contact point that has been active for at least 4 frames.</td>
	</tr>
	<tr>
		<td bgcolor="#CC0000"></td>
		<td>Second Pass Contact</td>
		<td>Contact point that was made by a kernel joint going through a second pass. Rarely seen.</td>
	</tr>
	<tr>
		<td bgcolor="#CC6500"></td>
		<td>Real-Time Contact</td>
		<td>Contact point that was made with a real-time physics body. This applies to tripped <code>Class.Humanoid</code>.</td>
	</tr>
	<tr>
		<td bgcolor="#0000CC"></td>
		<td>Joint Contact</td>
		<td>Contact point that was made under the context of a physically simulated joint. This applies to Motors and Hinges.</td>
	</tr>
</tbody></table>
<b>PGS Physics Solver</b>

When [`Class.Workspace.PGSPhysicsSolverEnabled`](Workspace.md) is set to true, the contact
points are always colored **RED**, and the length of the arrow will always
be 1 stud. There are no special conditions tracked, because the PGS solver
does not keep specific lookup tables for the states listed in the Spring
Solver.

<table>
	<tbody><tr>
		<th width="50">Color</th>
		<th width="200">Contact Type</th>
		<th>Description</th>
	</tr>
	<tr>
		<td bgcolor="#CC0000"></td>
		<td>Normal Contact</td>
		<td>Contact point with no special conditions.</td>
	</tr>
</tbody></table>

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreGravityForcesShownForSelectedOrHoveredAssemblies

When set to true, draws gravity force vectors for selected or hovered
assemblies.

When set to true, draws gravity force vectors for selected or hovered
assemblies. This property must be set in the Physics tab of Studio's
settings menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreJointCoordinatesShown

When set to true, XYZ axes are rendered at the [`Class.BasePart.CFrame`](BasePart.md) of
every part.

When set to true, XYZ axes are rendered at the [`Class.BasePart.CFrame`](BasePart.md) of
every part.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreMagnitudesShownForDrawnForcesAndTorques

When set to true, displays magnitude labels alongside drawn force and
torque vectors.

When set to true, displays magnitude labels alongside drawn force and
torque vectors. This property must be set in the Physics tab of Studio's
settings menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreMechanismsShown

When set to true, every individual mechanism of parts is given a unique
color.

When set to true, every individual mechanism of parts is given a unique
color.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreModelCoordsShown

An ancient property that hasn't work correctly since late 2007. It's
supposed to render an XYZ axis on the root part of a [`Class.Model`](Model.md), but
the axis rendering component doesn't work correctly.

An ancient property that hasn't work correctly since late 2007. It's
supposed to render an XYZ axis on the root part of a [`Class.Model`](Model.md), but
the axis rendering component doesn't work correctly.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreNonAnchorsShown

When set to true, parts that are not [`Class.BasePart.Anchored`](BasePart.md) will be
highlighted.

When set to true, parts that are not [`Class.BasePart.Anchored`](BasePart.md) will be
highlighted. This property must be set in the Physics tab of Studio's
settings menu.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreOwnersShown

When set to true, each player's character is outlined with a unique color,
and each part that the player has network ownership over is outlined with
the same color.

When set to true, each player's character is outlined with a unique color,
and each part that the player has network ownership over is outlined with
the same color.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.ArePartCoordsShown

An ancient property that hasn't worked correctly since late 2007. It's
supposed to render a large XYZ axis in the center of each
[`Class.BasePart`](BasePart.md), but the axis rendering component doesn't work correctly.

An ancient property that hasn't worked correctly since late 2007. It's
supposed to render a large XYZ axis in the center of each
[`Class.BasePart`](BasePart.md), but the axis rendering component doesn't work correctly.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreRegionsShown

When set to true, a cylinder is drawn around each player's character,
representing their [`Class.Player.SimulationRadius`](Player.md).

When set to true, a cylinder is drawn around each player's character,
representing their [`Class.Player.SimulationRadius`](Player.md). Each physically
simulated object will check to see which player is closest to that object,
and if they are within the player's simulation radius. If both conditions
are met, that player will becomes the network owner of that object.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreSolverIslandsShown

When set to true, each solver island is highlighted with a unique color.

When set to true, each solver island is highlighted with a unique color.
This property must be set in the Physics tab of Studio's settings menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreTerrainReplicationRegionsShown

When set to true, shows terrain replication streaming regions.

When set to true, shows terrain replication streaming regions. This
property is not scriptable.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreTimestepsShown

When set to true, shows physics timestep information for assemblies.

When set to true, shows physics timestep information for assemblies. This
property is not scriptable.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreUnalignedPartsShown

When set to true, parts that aren't aligned on the 1x1x1 grid will be
outlined yellow.

When set to true, parts that aren't aligned on the 1x1x1 grid will be
outlined yellow.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.AreWorldCoordsShown

An ancient property that hasn't worked correctly since late 2007. It's
supposed to render a large XYZ axis in the center of the world, but the
axis rendering component doesn't work correctly.

An ancient property that hasn't worked correctly since late 2007. It's
supposed to render a large XYZ axis in the center of the world, but the
axis rendering component doesn't work correctly.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.DisableCSGv2

When set to true, Roblox will fall back to using its legacy CSG solver
when performing solid model operations.

When set to true, Roblox will fall back to using its legacy CSG solver
when performing solid model operations.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.DisableCSGv3ForPlugins

When set to true, disables CSGv3 for plugin solid modeling operations.

When set to true, disables CSGv3 for plugin solid modeling operations.
This property must be set in the Physics tab of Studio's settings menu.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.DrawConstraintsNetForce

When set to true, draws the net force from all constraints on selected or
hovered assemblies.

When set to true, draws the net force from all constraints on selected or
hovered assemblies. This property must be set in the Physics tab of
Studio's settings menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.DrawContactsNetForce

When set to true, draws the net force from all contacts on selected or
hovered assemblies.

When set to true, draws the net force from all contacts on selected or
hovered assemblies. This property must be set in the Physics tab of
Studio's settings menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.DrawShapecast

When set to true, draws the swept volume and hit result of shapecast
queries.

When set to true, draws the swept volume and hit result of every
[`Class.WorldRoot:Shapecast()`](WorldRoot.md), [`Class.WorldRoot:Blockcast()`](WorldRoot.md), and
[`Class.WorldRoot:Spherecast()`](WorldRoot.md) query. Each cast is drawn with its shape at
the start of the cast and where it stopped, faint copies of the shape
along the path it traveled, the travel direction, and the contact point of
the hit. Casts that hit something are drawn in green and casts that miss
are drawn in red.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.DrawTotalNetForce

When set to true, draws the total net force on selected or hovered
assemblies.

When set to true, draws the total net force on selected or hovered
assemblies. This property must be set in the Physics tab of Studio's
settings menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.EnableForceVisualizationSmoothing

When set to true, enables temporal smoothing for force and torque
visualizations.

When set to true, enables temporal smoothing for force and torque
visualizations. This property must be set in the Physics tab of Studio's
settings menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.FluidForceDrawScale

Sets the scale of arrows drawn for aerodynamic force visualization.

Sets the scale of arrows drawn for aerodynamic force visualization. The
default value is 1.0; smaller values draw smaller arrows and vice versa.
The default value is a good starting point for a wide range of aerodynamic
mechanisms.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.ForceCSGv2

When set to true, forces the use of CSGv2 for solid modeling operations.

When set to true, forces the use of CSGv2 for solid modeling operations.
This property must be set in the Physics tab of Studio's settings menu.

- **Type:** `boolean`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.ForceDrawScale

Sets the scale of arrows drawn for force visualization.

Sets the scale of arrows drawn for force visualization. This property is
not scriptable.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.ForceVisualizationSmoothingSteps

Controls the number of frames used for force visualization smoothing.

Controls the number of frames used for force visualization smoothing. This
property must be set in the Physics tab of Studio's settings menu.

- **Type:** `int`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.IsInterpolationThrottleShown

When set to true, shows physics interpolation throttle information.

When set to true, shows physics interpolation throttle information. This
property is not scriptable.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.IsReceiveAgeShown

This property is supposed to show the [`Class.BasePart.ReceiveAge`](BasePart.md) of a
part, but it does not work correctly.

This property is supposed to show the [`Class.BasePart.ReceiveAge`](BasePart.md) of a
part, but it does not work correctly.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.IsTreeShown

When set to true, the joint connections of each part, and the states of
their underlying primitive components are visualized as a spanning tree.

When set to true, the joint connections of each part, and the states of
their underlying primitive components are visualized as a spanning tree.

###### Spanning Tree Table

There are several visualizations made available when this property is set
to true:

<table>
	<tbody><tr>
		<th width="50">Color</th>
		<th width="125">Adorn Type</th>
		<th>Description</th>
	</tr>
	<tr>
		<td bgcolor="#FF0000"></td>
		<td>Box</td>
		<td>Root Primitive of a Mechanism that is currently anchored, or connected to an anchored primitive. See <code>Class.BasePart:IsGrounded()</code>.</td>
	</tr>
	<tr>
		<td bgcolor="#FF7F00"></td>
		<td>Box</td>
		<td>Root Primitive of a Mechanism that is free to be physically simulated.</td>
	</tr>
	<tr>
		<td bgcolor="#0000FF"></td>
		<td>Box</td>
		<td>Root Primitive of a Mechanism that has moving components.</td>
	</tr>
	<tr>
		<td bgcolor="#CCCC00"></td>
		<td>Sphere</td>
		<td>Root Primitive of an Assembly.</td>
	</tr>
	<tr>
		<td bgcolor="#0000FF"></td>
		<td>Line</td>
		<td>Connection between two Primitives that share the same Assembly.</td>
	</tr>
	<tr>
		<td bgcolor="#29D0D0"></td>
		<td>Line</td>
		<td>Connection between two Primitives.</td>
	</tr>
</tbody></table>

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.PhysicsEnvironmentalThrottle

Controls the throttle rate of Roblox's physics engine.

Controls the throttle rate of Roblox's physics engine. By default, the
physics engine will adjust the physics environment throttle depending on
how much work the physics engine is doing, and the current framerate. See
the enum page for [`Enum.EnviromentalPhysicsThrottle`](../enums/EnviromentalPhysicsThrottle.md) for more information.

- **Type:** `EnviromentalPhysicsThrottle`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Performance
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.ShowDecompositionGeometry

When set to true, the underlying collision geometry for
[`Class.PartOperation`](PartOperation.md) and [`Class.MeshPart`](MeshPart.md) is rendered.

When set to true, the underlying collision geometry for
[`Class.PartOperation`](PartOperation.md) and [`Class.MeshPart`](MeshPart.md) is rendered.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.ShowFluidForcesForSelectedOrHoveredMechanisms

When set to true, enables aerodynamic visualization for selected or
hovered mechanisms in Studio's play and run modes.

When set to true, enables aerodynamic visualization for selected or
hovered mechanisms in Studio's play and run modes. This visualization
shows aerodynamic force, torque, and center of pressure for the hovered or
selected mechanisms.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.ShowInstanceNamesForDrawnForcesAndTorques

When set to true, displays instance names alongside drawn force and torque
vectors.

When set to true, displays instance names alongside drawn force and torque
vectors. This property must be set in the Physics tab of Studio's settings
menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.SolverConvergenceMetricType

Controls which metric is used for solver convergence visualization.

Controls which metric is used for solver convergence visualization. This
property is not scriptable.

- **Type:** `SolverConvergenceMetricType`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.SolverConvergenceVisualizationMode

Controls the visualization mode for solver convergence.

Controls the visualization mode for solver convergence. This property is
not scriptable.

- **Type:** `SolverConvergenceVisualizationMode`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.ThrottleAdjustTime

If the [`Class.PhysicsSettings.PhysicsEnvironmentalThrottle`](PhysicsSettings.md) is set to
`DefaultAuto`, this specifies the maximum time that the physics
environmental throttle has to wait before it is allowed to automatically
change.

If the [`Class.PhysicsSettings.PhysicsEnvironmentalThrottle`](PhysicsSettings.md) is set to
`DefaultAuto`, this specifies the maximum time that the physics
environmental throttle has to wait before it is allowed to automatically
change.

- **Type:** `double`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Performance
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.TorqueDrawScale

Sets the scale of arrows drawn for torque visualization.

Sets the scale of arrows drawn for torque visualization. This property is
not scriptable.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`

### PhysicsSettings.UseCSGv2

If set to true, version 2 of Roblox's CSG solver will be used instead of
version 1.

If set to true, version 2 of Roblox's CSG solver will be used instead of
version 1.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`
