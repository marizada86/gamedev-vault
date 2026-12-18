---
title: "DragDetector"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DragDetector.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DragDetector.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DragDetector
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 92e6c2d5dbaadfdfd750fa1a420fee657804cccc39d4c2a7c1543f0126eb133a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DragDetector

Instance which facilitates and encourages interaction with 3D objects in an
experience.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ClickDetector

## Description

The [`Class.DragDetector`](DragDetector.md) instance facilitates and encourages interaction with
3D objects in an experience, such as opening doors and drawers, sliding a part
around, and much more. Key features include:

- Place a [`Class.DragDetector`](DragDetector.md) under any [`Class.BasePart`](BasePart.md) or [`Class.Model`](Model.md) to
  make it draggable via all inputs (mouse, touch, gamepad, and VR), all
  without a single line of code.

- Choose from several [`DragStyle`](DragDetector.md) options, define
  how the object responds to motion via
  [`ResponseStyle`](DragDetector.md), and optionally apply axis
  or movement limits.

- Scripts can respond to manipulation of dragged objects to drive UI or make
  logical decisions, such as adjusting the light level in a room based on a
  sliding wall switch dimmer.

- Players can manipulate anchored parts or models and they'll stay exactly
  where you put them upon release.

- [`DragDetectors`](DragDetector.md) work in Studio as long as you're **not**
  using the **Select**, **Move**, **Scale**, or **Rotate** tools, making it
  easier to test and adjust draggable objects while editing.

See the [3D Drag Detectors](../../../ui/3D-drag-detectors.md) guide for
details and usage examples.

## Properties

### DragDetector.ActivatedCursorIcon

Sets the cursor icon to display when the mouse is activated over the
parent of this [`Class.DragDetector`](DragDetector.md).

Sets the cursor icon to display when the mouse is activated over the
parent of this [`Class.DragDetector`](DragDetector.md). If this property is left blank, the
detector will use the default icon.

To change the activated cursor icon, set this property to the asset ID of
the image you'd like to use.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.ActivatedCursorIconContent

Sets the cursor icon to display when the mouse is activated over the
parent of this [`Class.DragDetector`](DragDetector.md). Only supports asset URIs

Sets the cursor icon to display when the mouse is activated over the
parent of this [`Class.DragDetector`](DragDetector.md). If this property is left blank, the
detector will use the default icon.

To change the activated cursor icon, set this property to the asset ID of
the image you'd like to use. Only asset URIs are supported for this
property.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.ApplyAtCenterOfMass

Whether constraint force is applied to the object's center of mass.

When false (default), constraint force is applied at the point the user
clicks on. When true, force is applied at the object's center of mass.
Only relevant if [`ResponseStyle`](DragDetector.md) is
[`Enum.DragDetectorResponseStyle.Physical`](../enums/DragDetectorResponseStyle.md) and the parent object is
unanchored.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Physics Response
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.Axis

The primary axis of motion, expressed relative to the reference frame.

The primary axis of motion, expressed relative to the reference frame. For
a [`DragStyle`](DragDetector.md) of
[`Enum.DragDetectorDragStyle.TranslateLine`](../enums/DragDetectorDragStyle.md), the direction of translation;
for [`Enum.DragDetectorDragStyle.TranslatePlane`](../enums/DragDetectorDragStyle.md), the normal to the plane
of motion; for [`Enum.DragDetectorDragStyle.RotateAxis`](../enums/DragDetectorDragStyle.md), the axis of 1D
rotation. Changing this value automatically updates
[`Orientation`](DragDetector.md) and vice versa.

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Directions
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics, Input

### DragDetector.DragFrame

The [`Datatype.CFrame`](../datatypes/CFrame.md) of the pivot, dependent on the drag detector's
[`ReferenceInstance`](DragDetector.md).

If [`ReferenceInstance`](DragDetector.md) is set, the
[`Datatype.CFrame`](../datatypes/CFrame.md) of the pivot relative to the reference frame; otherwise,
the [`Datatype.CFrame`](../datatypes/CFrame.md) of the pivot relative to its frame at the beginning
of the drag.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Dragged Amount
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.DragStyle

The paradigm used to generate proposed motion.

The paradigm used to generate proposed motion, given a stream of cursor
rays. See [`Enum.DragDetectorDragStyle`](../enums/DragDetectorDragStyle.md) for options.

- **Type:** `DragDetectorDragStyle`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.Enabled

Whether the [`Class.DragDetector`](DragDetector.md) responds to user input.

If true, the [`Class.DragDetector`](DragDetector.md) responds to user input; if false, it
does not.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.GamepadModeSwitchKeyCode

During gamepad input, the modifier [`Enum.KeyCode`](../enums/KeyCode.md) for the secondary mode
of motion.

During gamepad input, the [`Enum.KeyCode`](../enums/KeyCode.md) for toggling the secondary mode
of motion. Only applies if the drag detector's
[`DragStyle`](DragDetector.md) has both primary and secondary
modes of motion.

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mode Switching
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.KeyboardModeSwitchKeyCode

During keyboard input, the modifier [`Enum.KeyCode`](../enums/KeyCode.md) for the secondary mode
of motion.

During keyboard input, the [`Enum.KeyCode`](../enums/KeyCode.md) for toggling the secondary mode
of motion. Only applies if the drag detector's
[`DragStyle`](DragDetector.md) has both primary and secondary
modes of motion.

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mode Switching
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.MaxDragAngle

Along with [`MinDragAngle`](DragDetector.md), impedes the
drag detector's attempts to generate motion.

If this is greater than [`MinDragAngle`](DragDetector.md),
translation will be clamped within that range.

This is not a constraint; it merely impedes the drag detector's attempts
to generate motion in order to remain within limits. See
[`AddConstraintFunction()`](DragDetector.md) to
add custom constraint to a drag.

Only relevant if [`DragStyle`](DragDetector.md) is
[`Enum.DragDetectorDragStyle.RotateAxis`](../enums/DragDetectorDragStyle.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.MaxDragTranslation

Along with [`MinDragTranslation`](DragDetector.md),
impedes the drag detector's attempts to generate motion.

In any dimension, if this is greater than
[`MinDragTranslation`](DragDetector.md), translation
will be clamped within that range.

This is not a constraint; it merely impedes the drag detector's attempts
to generate motion in order to remain within limits. See
[`AddConstraintFunction()`](DragDetector.md) to
add custom constraint to a drag.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.MaxForce

Maximum force applied for the object to reach its goal.

Maximum force applied for the object to reach its goal. Only relevant if
[`ResponseStyle`](DragDetector.md) is
[`Enum.DragDetectorResponseStyle.Physical`](../enums/DragDetectorResponseStyle.md) and the parent object is
unanchored.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Physics Response
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.MaxTorque

Maximum torque applied for the object to reach its goal.

Maximum torque applied for the object to reach its goal. Only relevant if
[`ResponseStyle`](DragDetector.md) is
[`Enum.DragDetectorResponseStyle.Physical`](../enums/DragDetectorResponseStyle.md) and the parent object is
unanchored.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Physics Response
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.MinDragAngle

Along with [`MaxDragAngle`](DragDetector.md), impedes the
drag detector's attempts to generate motion.

If this is less than [`MaxDragAngle`](DragDetector.md),
translation will be clamped within that range.

This is not a constraint; it merely impedes the drag detector's attempts
to generate motion in order to remain within limits. See
[`AddConstraintFunction()`](DragDetector.md) to
add custom constraint to a drag.

Only relevant if [`DragStyle`](DragDetector.md) is
[`Enum.DragDetectorDragStyle.RotateAxis`](../enums/DragDetectorDragStyle.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.MinDragTranslation

Along with [`MaxDragTranslation`](DragDetector.md),
impedes the drag detector's attempts to generate motion.

In any dimension, if this is less than
[`MaxDragTranslation`](DragDetector.md), translation
will be clamped within that range.

This is not a constraint; it merely impedes the drag detector's attempts
to generate motion in order to remain within limits. See
[`AddConstraintFunction()`](DragDetector.md) to
add custom constraint to a drag.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.Orientation

Specifies the **YXZ** rotation of axes of motion relative to the reference
frame.

Specifies the **YXZ** rotation of axes of motion relative to the reference
frame (does not change the orientation of the reference frame itself).
Linear translation and axial rotation will be on this reoriented **Y**
axis, and planar translation in the **XZ** plane. Changing this value
automatically updates [`Axis`](DragDetector.md) and vice versa.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Directions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.PermissionPolicy

Controls the permission level for which players can interact with the
[`Class.DragDetector`](DragDetector.md).

Controls the permission level for which players can interact with the
[`Class.DragDetector`](DragDetector.md). Default is
[`Enum.DragDetectorPermissionPolicy.Everybody`](../enums/DragDetectorPermissionPolicy.md).

- **Type:** `DragDetectorPermissionPolicy`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.ReferenceInstance

An instance whose [`Datatype.CFrame`](../datatypes/CFrame.md) is the reference frame for the drag
detector.

An instance whose [`Datatype.CFrame`](../datatypes/CFrame.md) is the reference frame for the drag
detector. The [`DragFrame`](DragDetector.md) is expressed
relative to this [`Datatype.CFrame`](../datatypes/CFrame.md) which may be retrieved via the
[`GetReferenceFrame()`](DragDetector.md) method.

If this instance is a [`Class.PVInstance`](PVInstance.md), the reference frame will be its
pivot; if an [`Class.Attachment`](Attachment.md), then its world [`Datatype.CFrame`](../datatypes/CFrame.md). If it
is `nil` or neither of the former, the reference frame will be based on
the pivot of the drag detector's parent [`Class.BasePart`](BasePart.md) or [`Class.Model`](Model.md).

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.ResponseStyle

The paradigm used to move, or not move, the objects affected by the drag
detector.

Once the proposed motion has been computed and potentially constrained,
this is the paradigm used to move, or not move, the objects affected by
the [`Class.DragDetector`](DragDetector.md). See [`Enum.DragDetectorResponseStyle`](../enums/DragDetectorResponseStyle.md) for
options.

- **Type:** `DragDetectorResponseStyle`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.Responsiveness

Higher values cause the object to reach its goal more rapidly.

Higher values cause the object to reach its goal more rapidly. Only
relevant if [`ResponseStyle`](DragDetector.md) is
[`Enum.DragDetectorResponseStyle.Physical`](../enums/DragDetectorResponseStyle.md) and the parent object is
unanchored.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Physics Response
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.RunLocally

Whether user input on a [`Class.DragDetector`](DragDetector.md) replicates to the server or
remains local to the specific client.

If false (default), the client sends replicated signals
([`DragStart`](DragDetector.md),
[`DragContinue`](DragDetector.md),
[`DragEnd`](DragDetector.md)) to the server which processes cursor
rays, makes changes to the data model, and replicates them onwards to
clients.

If true, the client processes those signals itself and does not replicate
them to the server. Client [`LocalScripts`](LocalScript.md) may be used to
respond to these events and [`RemoteEvents`](RemoteEvent.md) may be used
to send any resulting changes that should be replicated to the server.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.SecondaryAxis

The secondary axis of the motion.

The secondary axis of the motion. Relates to orientation using the same
paradigm as [`Attachments`](Attachment.md).

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Directions
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics, Input

### DragDetector.TrackballRadialPullFactor

If [`DragStyle`](DragDetector.md) is
[`Enum.DragDetectorDragStyle.RotateTrackball`](../enums/DragDetectorDragStyle.md), multiplier for adding a
radial pull rotation as a contribution to the total.

When the cursor is outside the trackball, the [`Class.DragDetector`](DragDetector.md) can
apply a radial pull rotation that turns the ball as if it were trying to
roll out toward the cursor. This property is a 0 to 1 multiplier for
adding that rotation as a contribution to the total. Only relevant if
[`DragStyle`](DragDetector.md) is
[`Enum.DragDetectorDragStyle.RotateTrackball`](../enums/DragDetectorDragStyle.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.TrackballRollFactor

If [`DragStyle`](DragDetector.md) is
[`Enum.DragDetectorDragStyle.RotateTrackball`](../enums/DragDetectorDragStyle.md), multiplier for adding roll
rotation to the total.

When the cursor is outside the trackball, the [`Class.DragDetector`](DragDetector.md) can
apply a roll rotation that turns the ball as if it were mounted on a vinyl
record facing the viewer. This property is a 0 to 1 multiplier for adding
that roll rotation to the total. Only relevant if
[`DragStyle`](DragDetector.md) is
[`Enum.DragDetectorDragStyle.RotateTrackball`](../enums/DragDetectorDragStyle.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.VRSwitchKeyCode

During VR input, the modifier [`Enum.KeyCode`](../enums/KeyCode.md) for the secondary mode of
motion.

During VR input, the [`Enum.KeyCode`](../enums/KeyCode.md) for toggling the secondary mode of
motion. Only applies if the drag detector's
[`DragStyle`](DragDetector.md) has both primary and secondary
modes of motion.

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mode Switching
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics, Input

### DragDetector.WorldAxis

The [`Axis`](DragDetector.md) expressed in world space.

The [`Axis`](DragDetector.md) expressed in world space. Relates to
orientation using the same paradigm as [`Attachments`](Attachment.md).

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Directions
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics, Input

### DragDetector.WorldSecondaryAxis

The [`SecondaryAxis`](DragDetector.md) expressed in world
space.

The [`SecondaryAxis`](DragDetector.md) expressed in world
space. Relates to orientation using the same paradigm as
[`Attachments`](Attachment.md).

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Directions
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics, Input

## Methods

### DragDetector:AddConstraintFunction

Adds a function to modify or constrain proposed motion.

Adds a function to modify or constrain proposed motion. The function takes
an input [`Datatype.CFrame`](../datatypes/CFrame.md) of **proposed** motion and returns a
[`Datatype.CFrame`](../datatypes/CFrame.md) of **modified** or unmodified motion. Both the input and
output are expressed relative to the reference frame. You can add multiple
functions which will be called in order by `priority`, passing the results
along in a chain.

To remove an added constraint function, call
[`Disconnect()`](../datatypes/RBXScriptConnection.md) on the returned
connection object.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics, Input

**Parameters**

- `priority` (`int`) — The order of priority for functions added via this method. Higher values take precedence over lower values.
- `function` (`Function`) — Function for modifying or constraining proposed motion. This function takes an input [`Datatype.CFrame`](../datatypes/CFrame.md) of **proposed** motion and returns a [`Datatype.CFrame`](../datatypes/CFrame.md) of **modified** or unmodified motion, both relative to the reference frame.

**Returns**

- `RBXScriptConnection` — Use this connection object to remove the constraint function.

### DragDetector:GetReferenceFrame

Returns the reference [`Datatype.CFrame`](../datatypes/CFrame.md) in which motion is expressed.

Returns the reference [`Datatype.CFrame`](../datatypes/CFrame.md) in which motion is expressed; see
the [`ReferenceInstance`](DragDetector.md) property for
more details.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics, Input

**Returns**

- `CFrame` — The reference [`Datatype.CFrame`](../datatypes/CFrame.md) in which motion is expressed.

### DragDetector:RestartDrag

May be invoked from a script to restart the drag using new parameters.

May be invoked from a script to restart the drag using new parameters, if
parameters such as [`DragStyle`](DragDetector.md),
[`Axis`](DragDetector.md), or
[`SecondaryAxis`](DragDetector.md) change.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics, Input

**Returns**

- `()`

### DragDetector:SetDragStyleFunction

Passes a function to be used if and only if
[`DragStyle`](DragDetector.md) is set to
[`Enum.DragDetectorDragStyle.Scriptable`](../enums/DragDetectorDragStyle.md).

Passes a function to be used if and only if
[`DragStyle`](DragDetector.md) is set to
[`Enum.DragDetectorDragStyle.Scriptable`](../enums/DragDetectorDragStyle.md). The given function is called when
responding to a [`DragContinue`](DragDetector.md) signal, it
receives the signal's world space cursor ray with type [`Datatype.Ray`](../datatypes/Ray.md), and
it returns a [`Datatype.CFrame`](../datatypes/CFrame.md) containing the desired location and
orientation of the pivot in world space.

If the function returns `nil`, the object will not be moved. This is
useful if the script has not yet collected all the information it needs to
give the correct answer, or in temporary cases where you want the object
to stay where it is.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics, Input

**Parameters**

- `function` (`Function`) — Function for monitoring [`DragContinue`](DragDetector.md) signals. This function receives the signal's world space cursor ray and it returns a [`Datatype.CFrame`](../datatypes/CFrame.md) containing the desired location and orientation of the pivot in world space. If this function returns `nil`, the object will not be moved.

**Returns**

- `()`

### DragDetector:SetPermissionPolicyFunction

Passes a function to be used if and only if
[`PermissionPolicy`](DragDetector.md) is set to
[`Enum.DragDetectorPermissionPolicy.Scriptable`](../enums/DragDetectorPermissionPolicy.md).

Passes a function to be used if and only if
[`PermissionPolicy`](DragDetector.md) is set to
[`Enum.DragDetectorPermissionPolicy.Scriptable`](../enums/DragDetectorPermissionPolicy.md). The given function accepts
a [`Class.Player`](Player.md) parameter for enabling/disabling the detector for a
specific player. It also receives a `part` parameter indicating which
specific [`Class.BasePart`](BasePart.md) was clicked, such as one part within a draggable
[`Class.Model`](Model.md); this is useful for enabling/disabling the detector based on
that part's [`Name`](Instance.md), [`Color`](BasePart.md),
[`HasTag()`](Instance.md) value, or other details.

- **Code samples:** DragDetector-SetPermissionPolicyFunction
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics, Input

**Parameters**

- `function` (`Function`) — Function for setting the detector's interactivity. This function accepts a [`Class.Player`](Player.md) parameter for enabling/disabling the detector for a specific player. It also receives a `part` parameter indicating which specific [`Class.BasePart`](BasePart.md) was clicked, such as one part within a draggable [`Class.Model`](Model.md); this is useful for enabling/disabling the detector based on that part's [`Name`](Instance.md), [`Color`](BasePart.md), [`HasTag()`](Instance.md) value, or other details.

**Returns**

- `()`

## Events

### DragDetector.DragContinue

Fires when a user continues dragging the object after
[`DragStart`](DragDetector.md) has been initiated.

Fires when a user continues dragging the object after
[`DragStart`](DragDetector.md) has been initiated.

- **security:** None
- **capabilities:** Physics, Input

**Parameters**

- `playerWhoDragged` (`Player`) — The [`Class.Player`](Player.md) who initiated the drag through [`DragStart`](DragDetector.md) and is now continuing the drag.
- `cursorRay` (`Ray`) — [`Datatype.Ray`](../datatypes/Ray.md) emanating from the cursor, aimed into the scene.
- `viewFrame` (`CFrame`) — [`Datatype.CFrame`](../datatypes/CFrame.md) of the user's [`Class.Camera`](Camera.md).
- `vrInputFrame` (`OptionalCoordinateFrame`) — If using a VR input device, the [`Datatype.CFrame`](../datatypes/CFrame.md) of the hand holding the cursor/pointer/controller.
- `isModeSwitchKeyDown` (`boolean`) — If the drag detector's [`DragStyle`](DragDetector.md) has both primary and secondary modes of motion, this parameter indicates whether the user is pressing the modifier input defined through [`KeyboardModeSwitchKeyCode`](DragDetector.md), [`GamepadModeSwitchKeyCode`](DragDetector.md), or [`VRSwitchKeyCode`](DragDetector.md).

### DragDetector.DragEnd

Fires when a user stops dragging the object.

Fires when a user stops dragging the object.

- **security:** None
- **capabilities:** Physics, Input

**Parameters**

- `playerWhoDragged` (`Player`) — The [`Class.Player`](Player.md) who initiated the drag through [`DragStart`](DragDetector.md) and has now ended (released) the drag.

### DragDetector.DragStart

Fires when a user starts dragging the object.

Fires when a user starts dragging the object.

- **security:** None
- **capabilities:** Physics, Input

**Parameters**

- `playerWhoDragged` (`Player`) — [`Class.Player`](Player.md) who initiated the drag.
- `cursorRay` (`Ray`) — [`Datatype.Ray`](../datatypes/Ray.md) emanating from the cursor, aimed into the scene.
- `viewFrame` (`CFrame`) — [`Datatype.CFrame`](../datatypes/CFrame.md) of the user's [`Class.Camera`](Camera.md).
- `hitFrame` (`CFrame`) — The hit frame of the cursor raycast that initiated the drag.
- `clickedPart` (`BasePart`) — The part that was hit by the cursor raycast that initiated the drag.
- `vrInputFrame` (`OptionalCoordinateFrame`) — If using a VR input device, the [`Datatype.CFrame`](../datatypes/CFrame.md) of the hand holding the cursor/pointer/controller.
- `isModeSwitchKeyDown` (`boolean`) — If the drag detector's [`DragStyle`](DragDetector.md) has both primary and secondary modes of motion, this parameter indicates whether the user is pressing the modifier input defined through [`KeyboardModeSwitchKeyCode`](DragDetector.md), [`GamepadModeSwitchKeyCode`](DragDetector.md), or [`VRSwitchKeyCode`](DragDetector.md).
