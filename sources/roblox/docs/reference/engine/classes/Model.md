---
title: "Model"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Model.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Model.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Model
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6ea8ce0636606aae5a5e8f11f0f746d5d2f9e5fce3c932fce63469f8ce601dee
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Model

Models are container objects, meaning they group objects together. They are
best used to hold collections of [`BaseParts`](BasePart.md) and have a number
of functions that extend their functionality.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** PVInstance
- **Code samples:** Model-Instantiation
- **Descendants:** Actor, BackpackItem, ProceduralModel, Status, WorldRoot

## Description

Models are container objects, meaning they group objects together. They are
best used to hold collections of [`BaseParts`](BasePart.md) and have a number
of functions that extend their functionality.

Models are intended to represent **geometric** groupings. If your grouping has
no geometric interpretation, for instance a collection of
[`Scripts`](Script.md), use a [`Class.Folder`](Folder.md) instead.

Models whose constituent parts are joined together with joints (so that they
can move around or be destroyed via physics simulation) usually have a
[`PrimaryPart`](Model.md) set, as it specifies which part within
the model the pivot and bounding box will "follow" as the model moves. Static
models which stay in one place do not benefit from having a primary part set.

Models have a wide range of applications, including Roblox player characters.
They also have a number of unique behaviors that are important to keep in
mind:

- When a [`Class.Humanoid`](Humanoid.md) and a [`Class.Part`](Part.md) named **Head** are parented under
  a model, a name/health GUI will appear over the model; see
  [Character Name/Health Display](../../../characters/name-health-display.md)
  for details.
- If a part's position on the **Y** axis hits the
  [`Class.Workspace.FallenPartsDestroyHeight`](Workspace.md) value, and it was the last object
  inside of a [`Class.Model`](Model.md), the model will be destroyed as well.
- When used in a place with [`Class.Workspace.StreamingEnabled`](Workspace.md) set to true,
  the value of [`ModelStreamingMode`](Model.md) controls
  various behaviors around how the model and any descendants are replicated
  and/or removed from clients. In addition, the value of
  [`LevelOfDetail`](Model.md) impacts rendering of the model.

As with all [`Class.Instance`](Instance.md) types, the fact that a parent [`Class.Model`](Model.md) is
replicated to a client does not guarantee that all its children are
replicated. This is particularly important if these instances are being
accessed by code running on the client, such as in a [`Class.LocalScript`](LocalScript.md).
Using [`ModelStreamingMode`](Model.md) with values such as
[`Atomic`](../enums/ModelStreamingMode.md) can ensure that the entire model and all of
its descendants are present if the parent model exists on the client, or you
can use [`WaitForChild()`](Instance.md) when atomicity is not
desired.

## Properties

### Model.LevelOfDetail

Sets the level of detail on the model for experiences with instance
streaming enabled.

Sets the level of detail on the model for experiences with instance
[streaming](../../../workspace/streaming/index.md) enabled. Composite or
imposter meshes do not support physics, collision detection, or
raycasting.

When set to [`StreamingMesh`](../enums/ModelLevelOfDetail.md), a lower resolution
"imposter" mesh (colored, coarse mesh that wraps around all child parts of
the model) renders outside the streaming radius. Does not support
textures.

When set to [`SLIM`](../enums/ModelLevelOfDetail.md), a **SLIM** model (Scalable
Lightweight Interactive Model) renders a composite of all child parts at
progressively lower resolutions at distances based on the streaming
radius. This greatly improves visual quality over
[`StreamingMesh`](../enums/ModelLevelOfDetail.md).

When set to [`Disabled`](../enums/ModelLevelOfDetail.md) or
[`Automatic`](../enums/ModelLevelOfDetail.md), lower resolution meshes will not be
displayed.

- **Type:** `ModelLevelOfDetail`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** PluginOrOpenCloud

### Model.ModelStreamingMode

Controls the model streaming behavior on [`Models`](Model.md) when
instance streaming is enabled.

Controls how [`Models`](Model.md) are streamed in and out when instance
[streaming](../../../workspace/streaming/index.md) is enabled. Behavior
depends on the selected enum. Has no effect when streaming is not enabled.

This property should only be changed in Studio via the
[Properties](../../../studio/properties.md) window when streaming is
enabled, or in [`Scripts`](Script.md), but never in
[`LocalScripts`](LocalScript.md) (doing so can result in undefined
behavior).

- **Type:** `ModelStreamingMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

### Model.PrimaryPart

The primary part of the [`Class.Model`](Model.md), or `nil` if not explicitly set.

Points to the primary part of the [`Class.Model`](Model.md). The primary part is the
[`Class.BasePart`](BasePart.md) that acts as the physical reference for the pivot of the
model. That is, when parts within the model are moved due to physical
simulation or other means, the pivot will move in sync with the primary
part.

Note that [`Models`](Model.md) do not have `PrimaryPart` set by default.
If you are creating a model that needs to be acted upon by physics, you
should manually set this property in Studio or within a script. If the
primary part is **not** set, the pivot will remain at the same location in
world space, even if parts within the model are moved.

Also note that when setting this property, it must be a [`Class.BasePart`](BasePart.md)
that is a descendant of the model. If you try to set
[`Class.Model.PrimaryPart`](Model.md) to a [`Class.BasePart`](BasePart.md) that is **not** a
descendant of the model, it will be set to that part but reset to `nil`
during the next simulation step &mdash; this is legacy behavior to support
scripts which assume they can temporarily set the primary part to a
[`Class.BasePart`](BasePart.md) which isn't a descendant of the model.

The general rule for models is that:

- Models whose parts are joined together via physical joints such as
  [`WeldConstraints`](WeldConstraint.md) or [`Motor6Ds`](Motor6D.md)
  should have a primary part assigned. For example, Roblox character
  models have their [`Class.Model.PrimaryPart`](Model.md) set to the
  **HumanoidRootPart** by default.
- Static (usually [`Anchored`](BasePart.md)) models which stay in
  one place unless a script explicitly moves them don't require a
  [`Class.Model.PrimaryPart`](Model.md) and tend not to benefit from having one set.

- **Type:** `BasePart`
- **Code samples:** throwing-dice
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Pivot
- **serialization:** `{"can_load":true,"can_save":true}`

### Model.Scale

Editor-only property used to scale the model around its pivot. Setting
this property will move the scale as though [`Class.Model:ScaleTo()`](Model.md) was
called on it.

Setting this property in the Properties window will scale the model as
though [`Class.Model:ScaleTo()`](Model.md) was called on it, scaling all descendant
Instances in the model, such as materials, images, and the 3D geometry of
parts, so that the model has the specified scale factor relative to its
original size.

This property is only available in Studio and will throw an error if used
in a [`Class.Script`](Script.md) or [`Class.LocalScript`](LocalScript.md). [`Class.Model:ScaleTo()`](Model.md) and
[`Class.Model:GetScale()`](Model.md) should be used from scripts.

- **Type:** `float`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Pivot
- **serialization:** `{"can_load":false,"can_save":false}`

### Model.WorldPivot

Determines where the pivot of a [`Class.Model`](Model.md) which does **not** have a
set [`Class.Model.PrimaryPart`](Model.md) is located.

This property determines where the pivot of a [`Class.Model`](Model.md) which does
**not** have a set [`Class.Model.PrimaryPart`](Model.md) is located. If the
[`Class.Model`](Model.md) **does** have a [`PrimaryPart`](Model.md), the
pivot of the [`Class.Model`](Model.md) is equal to the pivot of that primary part
instead, and this [`WorldPivot`](Model.md) property is ignored.

For a newly created [`Class.Model`](Model.md), its pivot will be treated as the center
of the bounding box of its contents until the **first time** its
[`Class.Model.WorldPivot`](Model.md) property is set. Once the world pivot is set for
the first time, it is impossible to restore this initial behavior.

Most commonly, moving the model with the Studio tools, or with model
movement functions such as [`Class.PVInstance:PivotTo()`](PVInstance.md) and
[`Class.Model:MoveTo()`](Model.md), will set the world pivot and thus end this new
model behavior.

The purpose of this behavior is to allow Luau code to get a sensible pivot
simply by creating a new model and parenting objects to it, avoiding the
need to explicitly set [`Class.Model.WorldPivot`](Model.md) every time you create a
model in code.

- **Type:** `CFrame`
- **Tags:** NotReplicated
- **Code samples:** reset-pivot, Model-WorldPivot
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Pivot
- **serialization:** `{"can_load":false,"can_save":false}`

## Methods

### Model:AddPersistentPlayer

Sets this model to be persistent for the specified player.
[`ModelStreamingMode`](Model.md) must be set to
[`PersistentPerPlayer`](../enums/ModelStreamingMode.md) for behavior to be changed
as a result of addition.

Sets this model to be persistent for the specified player. Persistent
models stay present for the player regardless of streaming settings or
conditions.

[`ModelStreamingMode`](Model.md) must be set to
[`PersistentPerPlayer`](../enums/ModelStreamingMode.md) for behavior to be changed
as a result of addition.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `playerInstance` (`Player`, default `nil`) — The [`Class.Player`](Player.md) to make this model persistent for.

**Returns**

- `()`

### Model:BreakJoints

Breaks connections between `BaseParts`, including surface connections with
any adjacent parts, [`WeldConstraints`](WeldConstraint.md) and all
[`Welds`](Weld.md) and other [`JointInstances`](JointInstance.md).

Breaks connections between `BaseParts`, including surface connections with
any adjacent parts, [`WeldConstraints`](WeldConstraint.md), and all
[`Welds`](Weld.md) and other [`JointInstances`](JointInstance.md).

When BreakJoints is used on a Player character [`Class.Model`](Model.md), the
character's [`Class.Humanoid`](Humanoid.md) will die as it relies on the Neck joint.

Note that although joints produced by surface connections with adjacent
Parts can technically be recreated using [`Class.Model:MakeJoints()`](Model.md), this
will only recreate joints produced by surfaces. Developers should not rely
on this as following the joints being broken parts may no longer be in
contact with each other.

- **Tags:** Deprecated
- **Code samples:** Model-BreakJoints, Manual-Joint-Creation
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### Model:breakJoints

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Model:BreakJoints()`](Model.md) which
should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### Model:GetBoundingBox

Returns a description of a volume that contains all parts of a Model.

This function returns a description of a volume that contains all
[`Class.BasePart`](BasePart.md) children within a [`Class.Model`](Model.md). The volume's orientation
is based on the orientation of the [`PrimaryPart`](Model.md),
and matches the selection box rendered in Studio when the model is
selected. Mirroring the behavior of [`Class.Terrain:FillBlock()`](Terrain.md), it
returns a [`Datatype.CFrame`](../datatypes/CFrame.md) representing the center of that bounding box
and a [`Datatype.Vector3`](../datatypes/Vector3.md) representing its size. The size may be inaccurate
at runtime if physics constraints are acting upon the parts within the
[`Class.Model`](Model.md).

The orientation of the bounding box matches the orientation of the
[`Pivot`](PVInstance.md) - either the pivot of the
[`PrimaryPart`](Model.md) (if present) or the
[`WorldPivot`](Model.md) of the model.

- **Code samples:** Model-GetBoundingBox
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Tuple` — A [`Datatype.CFrame`](../datatypes/CFrame.md) representing the orientation of the volume followed by a [`Datatype.Vector3`](../datatypes/Vector3.md) representing the size of the volume.

### Model:GetExtentsSize

Returns the size of the smallest bounding box that contains all of the
[`BaseParts`](BasePart.md) in the [`Class.Model`](Model.md), aligned with the
[`Class.Model.PrimaryPart`](Model.md) if it is set.

Returns the size of the smallest bounding box that contains all of the
[`BaseParts`](BasePart.md) in the [`Class.Model`](Model.md). The orientation matches
the orientation of the [`Pivot`](PVInstance.md) - either the
pivot of the [`PrimaryPart`](Model.md) (if present) or the
[`WorldPivot`](Model.md) of the model.

Note this function only returns the size of the smallest bounding box, and
the developer must employ their own method to obtain the position of the
bounding box.

- **Code samples:** Model-GetExtentsSize2
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Vector3` — The [`Datatype.Vector3`](../datatypes/Vector3.md) extents size of the [`Class.Model`](Model.md).

### Model:GetModelCFrame

This value historically returned the CFrame of a central position in the
model.

This value historically returned the CFrame of a central position in the
model.

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated as it did not provide reliable results.
You can instead use [`Class.Model:GetPrimaryPartCFrame()`](Model.md) to retrieve the
[`Datatype.CFrame`](../datatypes/CFrame.md) of the model's primary part.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `CFrame` — A [`Datatype.CFrame`](../datatypes/CFrame.md) representing a central position in the model.

### Model:GetModelSize

Returns the Vector3 size of the Model.

The GetModelSize function returns the [`Datatype.Vector3`](../datatypes/Vector3.md) size of the
[`Class.Model`](Model.md).

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated. Do not use it for new work. Developers can
instead use [`Class.Model.GetExtentsSize`](Model.md).
- **Code samples:** Model-GetModelSize1
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Vector3` — The [`Datatype.Vector3`](../datatypes/Vector3.md) size of the [`Class.Model`](Model.md).

### Model:GetPersistentPlayers

Returns all the [`Class.Player`](Player.md) objects that this model object is
persistent for. Behavior varies based on whether this method is called
from a [`Class.Script`](Script.md) or a [`Class.LocalScript`](LocalScript.md).

When this method is called from a [`Class.Script`](Script.md), it returns all the
[`Class.Player`](Player.md) objects that this model is persistent for. When called from
a [`Class.LocalScript`](LocalScript.md), this method only checks if this model is persistent
for the [`LocalPlayer`](Players.md).

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `List<Player>` — A table with all the [`Class.Player`](Player.md) objects that this model object is persistent for.

### Model:GetPrimaryPartCFrame

Returns the [`Datatype.CFrame`](../datatypes/CFrame.md) of the model's [`Class.Model.PrimaryPart`](Model.md).
This function will throw an error if no primary part exists for the
[`Class.Model`](Model.md).

This function has been superseded by [`Class.PVInstance:GetPivot()`](PVInstance.md) which
acts as a replacement and does not change your code's behavior. Use
[`Class.PVInstance:GetPivot()`](PVInstance.md) for new work and migrate your existing
[`Class.Model:GetPrimaryPartCFrame()`](Model.md) calls when convenient.

Returns the [`Datatype.CFrame`](../datatypes/CFrame.md) of the model's [`Class.Model.PrimaryPart`](Model.md).

This function is equivalent to the following.

    Model.PrimaryPart.CFrame

Note this function will throw an error if no primary part exists for the
[`Class.Model`](Model.md). If this behavior is not desired developers can do the
following, which will be equal to `nil` if there is no primary part.

    local cFrame = Model.PrimaryPart and Model.PrimaryPart.CFrame

- **Tags:** Deprecated
- **Code samples:** Model-GetPrimaryPartCFrame
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `CFrame` — The [`Datatype.CFrame`](../datatypes/CFrame.md) of the model's [`Class.Model.PrimaryPart`](Model.md).

### Model:GetScale

Returns the canonical scale of the model, which defaults to 1 for newly
created models and will change as it is scaled via
[`Class.Model:ScaleTo()`](Model.md).

Models contain a persistent canonical scale factor, which starts out at 1
for newly created models and changes as the model is scaled by calling
[`Class.Model:ScaleTo()`](Model.md). This function returns the current canonical scale
factor of the model.

The current scale factor does not _directly_ impact the size of Instances
under the model. It is used for content authoring and scripting purposes
to remember how the model has been scaled relative to its original size.

Within a given session, the model will cache the precise original size
information of the descendant Instances after the first
[`Class.Model:ScaleTo()`](Model.md) call. This means that calling
[`ScaleTo(x)`](Model.md) followed by
[`ScaleTo(1)`](Model.md) will get you back _exactly_ the
original configuration of the model with no floating point drift. Avoiding
floating point drift is the motivation for having a Scale**To** function
instead of a Scale**By** function.

The scale factor does impact engine behavior in one way: The scale factor
of a model will be applied to joint offsets of
[`Animations`](Animation.md) played on an [`Class.AnimationController`](AnimationController.md)
under that model, so that animated rigs will correctly play back
animations even when scaled.

- **Code samples:** Model-Substitute-Using-GetScale
- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Returns**

- `float` — The current canonical scale factor of the model.

### Model:MakeJoints

Goes through all [`BaseParts`](BasePart.md) in the [`Class.Model`](Model.md). If any
part's side has a SurfaceType that can make a joint it will create a joint
with any adjacent parts.

SurfaceType based joining is deprecated. Don't use MakeJoints for new
projects. Use [`WeldConstraints`](WeldConstraint.md) and
[`HingeConstraints`](HingeConstraint.md) instead.

Goes through all [`Parts`](BasePart.md) in the [`Class.Model`](Model.md) and creates
joints between the specified Parts and any planar touching surfaces,
depending on the parts' surfaces.

- Smooth surfaces will not create joints
- Glue surfaces will create a [`Class.Glue`](Glue.md) joint
- Weld will create a [`Class.Weld`](Weld.md) joint with any surface except for
  Unjoinable
- Studs, Inlet, or Universal will each create a [`Class.Snap`](Snap.md) joint with
  either of other the other two surfaces (e.g. Studs with Inlet and
  Universal)
- Hinge and Motor surfaces create [`Class.Rotate`](Rotate.md) and [`Class.RotateV`](RotateV.md) joint
  instances

This function doesn't work if the Part is not a descendant of
[`Class.Workspace`](Workspace.md). Therefore, you must first ensure the Model is parented
to Workspace before using MakeJoints.

- **Tags:** Deprecated
- **Deprecated:** This joint type has been deprecated. Don't use it for new work. Use
[`WeldConstraints`](WeldConstraint.md) and
[`HingeConstraints`](HingeConstraint.md) instead.
- **Code samples:** Model-MakeJoints, Simple-Joint-Creation
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### Model:makeJoints

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Model:MakeJoints()`](Model.md) which
should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### Model:move

- **Tags:** Deprecated
- **Deprecated:** This item has been superseded by [`Class.Model:MoveTo()`](Model.md) which should be
used in all new work
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `location` (`Vector3`)

**Returns**

- `()`

### Model:MoveTo

Moves the [`PrimaryPart`](Model.md) to the given position. If
a primary part has not been specified, the root part of the model will be
used.

Moves the [`PrimaryPart`](Model.md) to the given position. If
a primary part has not been specified, the root part of the model will be
used, but the root part is not deterministic and it is recommended that
you always set a primary part when using [`MoveTo()`](Model.md).

If there are any obstructions where the model is to be moved, such as
[`Class.Terrain`](Terrain.md) or other [`BaseParts`](BasePart.md), the model will be
moved vertically upward until there is nothing in the way. If this
behavior is not desired, [`Class.PVInstance:PivotTo()`](PVInstance.md) should be used
instead.

Note that rotation is not preserved when moving a model with
[`MoveTo()`](Model.md). It is recommended to use either
[`TranslateBy()`](Model.md) or [`Class.PVInstance:PivotTo()`](PVInstance.md)
if the current rotation of the model needs to be preserved.

- **Code samples:** Model-MoveTo
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `position` (`Vector3`) — The [`Datatype.Vector3`](../datatypes/Vector3.md) the [`Class.Model`](Model.md) is moved to.

**Returns**

- `()`

### Model:moveTo

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Model:MoveTo()`](Model.md) which
should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `location` (`Vector3`)

**Returns**

- `()`

### Model:RemovePersistentPlayer

Makes this model no longer persistent for the specified player.
[`ModelStreamingMode`](Model.md) must be set to
[`PersistentPerPlayer`](../enums/ModelStreamingMode.md) for behavior to be changed
as a result of removal.

Makes this model no longer persistent for the specified player. This does
not guarantee the model will immediately be removed for the player; after
calling this method, the model will be treated as
[`Atomic`](../enums/ModelStreamingMode.md) for that player and will remain present
as long as it is within the target streaming radius.

[`ModelStreamingMode`](Model.md) must be set to
[`PersistentPerPlayer`](../enums/ModelStreamingMode.md) for behavior to be changed
as a result of removal.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `playerInstance` (`Player`, default `nil`) — The [`Class.Player`](Player.md) to make this model no longer persistent for.

**Returns**

- `()`

### Model:ResetOrientationToIdentity

Resets the rotation of the model's parts to the previously set identity
rotation, which is done through the [`Class.Model:SetIdentityOrientation()`](Model.md)
method.

Resets the rotation of the model's parts to the previously set identity
rotation, which is done through the [`Class.Model:SetIdentityOrientation()`](Model.md)
method.

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated; it remains to prevent legacy scripts
from throwing errors, but it does nothing when called.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### Model:ScaleTo

Sets the scale factor of the model, adjusting the sizing and location of
all descendant Instances such that they have that scale factor relative to
their initial sizes and locations when scale factor was 1.

Models contain a persistent canonical scale factor, which starts out at 1
for newly created models. This function scales the model, around the pivot
location, relative to how it would look at a scale factor of 1. To
accomplish this it does two things:

- Sets the current scale factor of the model to the specified value
- Resizes and repositions all descendant Instances accordingly

The scaling of locations is done around the pivot location.

All "geometric" properties of descendant Instances will be scaled. That
obviously includes the sizes of parts, but here are some other examples of
properties which are scaled:

- The length of joints like [`WeldConstraints`](WeldConstraint.md), and
  [`Class.RopeConstraint`](RopeConstraint.md)
- Physical velocities and forces like [`Class.HingeConstraint`](HingeConstraint.md)
- Visual properties like sizes of particle emitters
- Other length properties like [`Class.Sound.RollOffMinDistance`](Sound.md)

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `newScaleFactor` (`float`) — The new scale factor for the model, which must be a positive non-zero number. A value of 1 represents the model's original size.

**Returns**

- `()`

### Model:SetIdentityOrientation

Sets the identity rotation of the given model, allowing you to reset the
rotation of the entire model later, through the use of the
`ResetOrientationToIdentity` method.

Sets the identity rotation of the given model, allowing you to reset the
rotation of the entire model later, through the use of the
`ResetOrientationToIdentity` method.

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated; it remains to prevent legacy scripts
from throwing errors, but it does nothing when called.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### Model:SetPrimaryPartCFrame

Sets the [`Class.BasePart.CFrame`](BasePart.md) of the model's [`Class.Model.PrimaryPart`](Model.md).
All other parts in the model will also be moved and will maintain their
orientation and offset respective to the [`Class.Model.PrimaryPart`](Model.md).

This function has been superseded by [`Class.PVInstance:PivotTo()`](PVInstance.md) which
acts as a more performant replacement and does not change your code's
behavior. Use [`Class.PVInstance:PivotTo()`](PVInstance.md) for new work and migrate your
existing [`Class.Model:SetPrimaryPartCFrame()`](Model.md) calls when convenient.

Sets the [`Class.BasePart.CFrame`](BasePart.md) of the model's [`Class.Model.PrimaryPart`](Model.md).
All other parts in the model will also be moved and will maintain their
orientation and offset respective to the [`Class.Model.PrimaryPart`](Model.md).

Note, this function will throw an error if no [`Class.Model.PrimaryPart`](Model.md)
exists for the model. This can cause issues if, for example, the primary
part was never set or has been destroyed.

- **Tags:** Deprecated
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `cframe` (`CFrame`) — The [`Datatype.CFrame`](../datatypes/CFrame.md) to be set.

**Returns**

- `()`

### Model:TranslateBy

Shifts a [`Class.Model`](Model.md) by the given [`Datatype.Vector3`](../datatypes/Vector3.md) offset, preserving
the model's orientation. If another [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md)
already exists at the new position then the [`Class.Model`](Model.md) will overlap
said object.

Shifts a [`Class.Model`](Model.md) by the given [`Datatype.Vector3`](../datatypes/Vector3.md) offset, preserving
the model's orientation. If another [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md)
already exists at the new position then the [`Class.Model`](Model.md) will overlap
said object.

The translation is applied in world space rather than object space,
meaning even if the model's parts are orientated differently it will still
move along the standard axis.

- **Code samples:** Model-TranslateBy
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `delta` (`Vector3`) — The [`Datatype.Vector3`](../datatypes/Vector3.md) to translate the [`Class.Model`](Model.md) by.

**Returns**

- `()`
