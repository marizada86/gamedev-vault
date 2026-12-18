---
title: "UIDragDetector"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIDragDetector.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIDragDetector.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIDragDetector
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 63e9ff0dff42c110460a744693e3a765a2956315b8516c0a27a701b90ea8ffa1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIDragDetector

Instance which facilitates and encourages interaction with UI elements in an
experience.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIComponent

## Description

The [`Class.UIDragDetector`](UIDragDetector.md) instance facilitates and encourages interaction
with 2D user interface elements in an experience, such as sliders and
spinners. Key features include:

- Place a [`Class.UIDragDetector`](UIDragDetector.md) under any [`Class.GuiObject`](GuiObject.md) instance to make
  it draggable via all inputs without a single line of code.

- Choose from several [`DragStyle`](UIDragDetector.md) options,
  define how the object responds to motion via
  [`ResponseStyle`](UIDragDetector.md), and optionally apply
  axis, movement limits, or drag boundaries.

- Scripts can respond to manipulation of dragged objects to drive logic
  responses, such as adjusting settings.

- [`UIDragDetectors`](UIDragDetector.md) work in Studio as long as you're
  **not** using the **Select**, **Move**, **Scale**, or **Rotate** tools, nor
  certain plugins or Studio's **UI** editor tools.

## Properties

### UIDragDetector.ActivatedCursorIcon

Sets the cursor icon to display when the mouse is activated over the
parent of this [`Class.UIDragDetector`](UIDragDetector.md).

Sets the cursor icon to display when the mouse is activated over the
parent of this [`Class.UIDragDetector`](UIDragDetector.md). If this property is left blank, the
detector will use the default icon.

To change the activated cursor icon, set this property to the asset ID of
the image you'd like to use.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.ActivatedCursorIconContent

Sets the cursor icon to display when the mouse is activated over the
parent of this [`Class.UIDragDetector`](UIDragDetector.md). Only supports asset URIs

Sets the cursor icon to display when the mouse is activated over the
parent of this [`Class.UIDragDetector`](UIDragDetector.md). If this property is left blank, the
detector will use the default icon.

To change the activated cursor icon, set this property to the asset ID of
the image you'd like to use. Only asset URIs are supported for this
property.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.BoundingBehavior

Determines bounding behavior of the dragged UI object when the detector's
[`BoundingUI`](UIDragDetector.md) is set.

Determines bounding behavior of the dragged UI object when the detector's
[`BoundingUI`](UIDragDetector.md) is set. See
[`Enum.UIDragDetectorBoundingBehavior`](../enums/UIDragDetectorBoundingBehavior.md) for details on each setting's
behavior.

- **Type:** `UIDragDetectorBoundingBehavior`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.BoundingUI

Instance whose bounding area defines the drag boundaries for the parent
[`Class.GuiObject`](GuiObject.md).

When set, the [`Class.UIDragDetector`](UIDragDetector.md) instance will not allow the bounds of
the parent [`Class.GuiObject`](GuiObject.md) to be dragged outside the bounds of the
**BoundingUI** instance.

Note that if a portion of the parent [`Class.GuiObject`](GuiObject.md) is outside the
**BoundingUI** bounds, the initial input position at drag start and its
relative position during drag will be used for bounding detection until
the entirety of the dragged object is within the bounds, after which the
object will be constrained inside the bounds.

- **Type:** `GuiBase2d`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.CursorIcon

Sets the cursor icon to display when the mouse is hovered over the parent
of this [`Class.UIDragDetector`](UIDragDetector.md).

Sets the cursor icon to display when the mouse is hovered over the parent
of this [`Class.UIDragDetector`](UIDragDetector.md). If this property is left blank, the
detector will use the default icon.

To change the cursor icon, set this property to the asset ID of the image
you'd like to use.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.CursorIconContent

Sets the cursor icon to display when the mouse is hovered over the parent
of this [`Class.UIDragDetector`](UIDragDetector.md). Only asset URIs are supported.

Sets the cursor icon to display when the mouse is hovered over the parent
of this [`Class.UIDragDetector`](UIDragDetector.md). If this property is left blank, the
detector will use the default icon.

To change the cursor icon, set this property to the asset ID of the image
you'd like to use. Only asset URIs are supported for this property.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.DragAxis

The drag axis for the [`Class.UIDragDetector`](UIDragDetector.md) instance when
[`DragStyle`](UIDragDetector.md) is set to
[`Enum.UIDragDetectorDragStyle.TranslateLine`](../enums/UIDragDetectorDragStyle.md).

[`Datatype.Vector2`](../datatypes/Vector2.md) value that defines the axis of movement for the dragged
object when [`DragStyle`](UIDragDetector.md) is set to
[`Enum.UIDragDetectorDragStyle.TranslateLine`](../enums/UIDragDetectorDragStyle.md). The axis is defined in the
local space of the [`Class.UIDragDetector`](UIDragDetector.md) unless
[`ReferenceUIInstance`](UIDragDetector.md) is defined,
in which case the axis is defined in that instance's local space.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Directions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.DragRelativity

Sets the paradigm which defines the relativity of inputs/outputs from a
custom drag function.

Only applies if a custom drag function is registered through
[`SetDragStyleFunction()`](UIDragDetector.md) or
[`AddConstraintFunction()`](UIDragDetector.md).
Sets the paradigm which defines the relativity of the registered
function's inputs/outputs.

For example, returning a `Datatype.UDim2.fromOffset(1, 0)` from a
registered function with this property set to
[`Enum.UIDragDetectorDragRelativity.Absolute`](../enums/UIDragDetectorDragRelativity.md) will move the detector's
parent **to** `(1, 0)` in the designated
[`DragSpace`](UIDragDetector.md), while returning the same
[`Datatype.UDim2`](../datatypes/UDim2.md) with this property set to
[`Enum.UIDragDetectorDragRelativity.Relative`](../enums/UIDragDetectorDragRelativity.md) will move the detector's
parent **by** `(1, 0)` in the designated
[`DragSpace`](UIDragDetector.md).

- **Type:** `UIDragDetectorDragRelativity`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.DragRotation

The rotation performed by the current drag.

The rotation performed by the current drag. This value is defined in
degrees relative to the local space of the [`Class.UIDragDetector`](UIDragDetector.md) unless
[`ReferenceUIInstance`](UIDragDetector.md) is defined,
in which case the rotation is defined in the local space of that instance
and from its positive **X** axis.

This property can be changed while there is no active drag to rotate the
dragged object.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Dragged Amount
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.DragSpace

Sets the paradigm which defines the space of inputs/outputs from a custom
drag function.

Only applies if a custom drag function is registered through
[`SetDragStyleFunction()`](UIDragDetector.md) or
[`AddConstraintFunction()`](UIDragDetector.md).
Sets the paradigm which defines the space of the registered function's
inputs/outputs.

For example, if the detector's parent [`Class.GuiObject`](GuiObject.md) is a child of a
parent [`Class.GuiObject`](GuiObject.md) that's rotated:

- Returning a `Datatype.UDim2.fromOffset(1, 0)` from a registered function
  with this property set to [`Enum.UIDragDetectorDragSpace.Parent`](../enums/UIDragDetectorDragSpace.md) will
  move the detector's parent [`Class.GuiObject`](GuiObject.md) to the right by 1 pixel in
  the local space affected by its parent's rotation.

- Returning a `Datatype.UDim2.fromOffset(1, 0)` from a registered function
  with this property set to [`Enum.UIDragDetectorDragSpace.LayerCollector`](../enums/UIDragDetectorDragSpace.md)
  will move the detector's parent [`Class.GuiObject`](GuiObject.md) to the right by 1
  pixel in the space of the [`Class.LayerCollector`](LayerCollector.md).

- **Type:** `UIDragDetectorDragSpace`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.DragStyle

The paradigm used to generate proposed motion.

The paradigm used to generate proposed motion, given a stream of input
position vectors. See [`Enum.UIDragDetectorDragStyle`](../enums/UIDragDetectorDragStyle.md) for options.

- **Type:** `UIDragDetectorDragStyle`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.DragUDim2

The translation performed by the current drag expressed in a
[`Datatype.UDim2`](../datatypes/UDim2.md) value.

The translation performed by the current drag expressed in a
[`Datatype.UDim2`](../datatypes/UDim2.md) value. Translation is done through
[`Offset`](../datatypes/UDim.md) or [`Scale`](../datatypes/UDim.md) value changes
depending on the [`DragRelativity`](UIDragDetector.md)
value, and it is relative to the detector's local space unless a
[`ReferenceUIInstance`](UIDragDetector.md) is defined.

This property can be changed while there is no active drag to move the
dragged object.

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Dragged Amount
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.Enabled

Whether the [`Class.UIDragDetector`](UIDragDetector.md) responds to user input.

If `true`, the [`Class.UIDragDetector`](UIDragDetector.md) responds to user input; if `false`,
it does not.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.MaxDragAngle

Along with [`MinDragAngle`](UIDragDetector.md), impedes the
detector's attempts to generate rotational motion.

If this property is greater than
[`MinDragAngle`](UIDragDetector.md), rotation will be clamped
within the range of [`MinDragAngle`](UIDragDetector.md) and
[`MaxDragAngle`](UIDragDetector.md). Positive values impede
clockwise rotation while negative values impede counterclockwise rotation.

This is not a constraint; it merely impedes the detector's attempts to
generate motion in order to remain within limits. See
[`AddConstraintFunction()`](UIDragDetector.md) to
add custom constraint to a drag.

Only relevant if [`DragStyle`](UIDragDetector.md) is
[`Enum.UIDragDetectorDragStyle.Rotate`](../enums/UIDragDetectorDragStyle.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.MaxDragTranslation

Along with [`MinDragTranslation`](UIDragDetector.md),
impedes the detector's attempts to generate linear/planar motion.

If the corresponding [`Offset`](../datatypes/UDim.md) and/or
[`Scale`](../datatypes/UDim.md) values are greater than those of
[`MinDragTranslation`](UIDragDetector.md) in all
dimensions, linear/planar translation will be clamped within the range of
[`MinDragTranslation`](UIDragDetector.md) and
[`MaxDragTranslation`](UIDragDetector.md).

This is not a constraint; it merely impedes the detector's attempts to
generate motion in order to remain within limits. See
[`AddConstraintFunction()`](UIDragDetector.md) to
add custom constraint to a drag.

Only relevant if [`DragStyle`](UIDragDetector.md) is
[`Enum.UIDragDetectorDragStyle.TranslateLine`](../enums/UIDragDetectorDragStyle.md) or
[`Enum.UIDragDetectorDragStyle.TranslatePlane`](../enums/UIDragDetectorDragStyle.md).

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.MinDragAngle

Along with [`MaxDragAngle`](UIDragDetector.md), impedes the
detector's attempts to generate rotational motion.

If this property is less than
[`MaxDragAngle`](UIDragDetector.md), rotation will be clamped
within the range of [`MinDragAngle`](UIDragDetector.md) and
[`MaxDragAngle`](UIDragDetector.md). Positive values impede
clockwise rotation while negative values impede counterclockwise rotation.

This is not a constraint; it merely impedes the detector's attempts to
generate motion in order to remain within limits. See
[`AddConstraintFunction()`](UIDragDetector.md) to
add custom constraint to a drag.

Only relevant if [`DragStyle`](UIDragDetector.md) is
[`Enum.UIDragDetectorDragStyle.Rotate`](../enums/UIDragDetectorDragStyle.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.MinDragTranslation

Along with [`MaxDragTranslation`](UIDragDetector.md),
impedes the detector's attempts to generate linear/planar motion.

If the corresponding [`Offset`](../datatypes/UDim.md) and/or
[`Scale`](../datatypes/UDim.md) values are less than those of
[`MaxDragTranslation`](UIDragDetector.md) in all
dimensions, linear/planar translation will be clamped within the range of
[`MinDragTranslation`](UIDragDetector.md) and
[`MaxDragTranslation`](UIDragDetector.md).

This is not a constraint; it merely impedes the detector's attempts to
generate motion in order to remain within limits. See
[`AddConstraintFunction()`](UIDragDetector.md) to
add custom constraint to a drag.

Only relevant if [`DragStyle`](UIDragDetector.md) is
[`Enum.UIDragDetectorDragStyle.TranslateLine`](../enums/UIDragDetectorDragStyle.md) or
[`Enum.UIDragDetectorDragStyle.TranslatePlane`](../enums/UIDragDetectorDragStyle.md).

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Drag Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.ReferenceUIInstance

A [`Class.GuiObject`](GuiObject.md) instance whose local space and absolute center
position is the reference space and origin for the detector.

A [`Class.GuiObject`](GuiObject.md) instance whose local space and absolute center
position is the reference space and origin for the detector. Setting this
reference affects properties such as
[`DragUDim2`](UIDragDetector.md),
[`DragRotation`](UIDragDetector.md), and the behavior of
[`DragAxis`](UIDragDetector.md).

- **Type:** `GuiObject`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.ResponseStyle

The paradigm used to define the response to proposed motion.

Once the proposed motion has been computed and potentially constrained,
this paradigm is used to deterimine how to move (or not move) the
[`Class.GuiObject`](GuiObject.md) affected by the [`Class.UIDragDetector`](UIDragDetector.md). See
[`Enum.UIDragDetectorResponseStyle`](../enums/UIDragDetectorResponseStyle.md) for options.

- **Type:** `UIDragDetectorResponseStyle`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.SelectionModeDragSpeed

Maximum drag speed for translation.

Defines the maximum drag speed for translation as a combination of
[`Scale`](../datatypes/UDim.md) and [`Offset`](../datatypes/UDim.md) of the first
ancestor [`Class.ScreenGui`](ScreenGui.md) or [`Class.SurfaceGui`](SurfaceGui.md) the
[`Class.UIDragDetector`](UIDragDetector.md) belongs to. This value must be positive and any
value below `0` will be clamped to `0`.

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.SelectionModeRotateSpeed

Maximum angle per second the [`Class.UIDragDetector`](UIDragDetector.md) can rotate at.

Defines the maximum angle per second at which the [`Class.UIDragDetector`](UIDragDetector.md)
can rotate. This value must be positive and any value below `0` will be
clamped to `0`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIDragDetector.UIDragSpeedAxisMapping

[`Enum.UIDragSpeedAxisMapping`](../enums/UIDragSpeedAxisMapping.md) value that determines the **X**/**Y**
dimension dragging speeds.

[`Enum.UIDragSpeedAxisMapping`](../enums/UIDragSpeedAxisMapping.md) value that determines the **X**/**Y**
dimension dragging speeds.

- **Type:** `UIDragSpeedAxisMapping`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Methods

### UIDragDetector:AddConstraintFunction

Adds a function to modify or constrain proposed motion.

Adds a function to modify or constrain proposed motion. The function takes
an input [`Datatype.UDim2`](../datatypes/UDim2.md) (position) and float (rotation) of **proposed**
motion and returns a [`Datatype.UDim2`](../datatypes/UDim2.md) and float of **modified** or
unmodified motion. You can add multiple functions which will be called in
order by `priority`, passing the results along in a chain.

The input is expressed in the space defined by the
[`DragSpace`](UIDragDetector.md) property, either as a delta or
the final desired position/rotation based on the
[`DragRelativity`](UIDragDetector.md) property. The output
should be expressed in the same space and relativity, unless overridden by
returning a specified [`Enum.UIDragDetectorDragRelativity`](../enums/UIDragDetectorDragRelativity.md) and
[`Enum.UIDragDetectorDragSpace`](../enums/UIDragDetectorDragSpace.md) as the third and fourth return values.

To remove an added constraint function, call
[`Disconnect()`](../datatypes/RBXScriptConnection.md) on the returned
connection object.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `priority` (`int`) — The order of priority for functions added via this method. Higher values take precedence over lower values.
- `function` (`Function`) — Function for modifying or constraining proposed motion. This function takes in input [`Datatype.UDim2`](../datatypes/UDim2.md) and float of **proposed** motion and returns a [`Datatype.UDim2`](../datatypes/UDim2.md) and float of **modified** or unmodified motion. It can optionally return an [`Enum.UIDragDetectorDragRelativity`](../enums/UIDragDetectorDragRelativity.md) and [`Enum.UIDragDetectorDragSpace`](../enums/UIDragDetectorDragSpace.md) as the third and fourth return values as output overrides.

**Returns**

- `RBXScriptConnection` — Use this connection object to remove the constraint function.

### UIDragDetector:GetReferencePosition

Returns the reference [`Datatype.UDim2`](../datatypes/UDim2.md) position of the current drag's
reference origin.

When no [`ReferenceUIInstance`](UIDragDetector.md) is
set, this function returns the [`Datatype.UDim2`](../datatypes/UDim2.md) position of the dragged
object's immediate parent [`Class.GuiObject`](GuiObject.md) (if one exists), or else the
[`Datatype.UDim2`](../datatypes/UDim2.md) position of the dragged object.

When a [`ReferenceUIInstance`](UIDragDetector.md) is
set, this function returns the [`Datatype.UDim2`](../datatypes/UDim2.md) position of that reference
instance.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `UDim2` — [`Datatype.UDim2`](../datatypes/UDim2.md) position of the current drag's reference element.

### UIDragDetector:GetReferenceRotation

Returns the reference rotation of the current drag's reference element.

When no [`ReferenceUIInstance`](UIDragDetector.md) is
set, this function returns the rotation of the dragged object's immediate
parent [`Class.GuiObject`](GuiObject.md) (if one exists), or else the rotation of the
dragged object.

When a [`ReferenceUIInstance`](UIDragDetector.md) is
set, this function returns the rotation of that reference instance.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `float` — Rotation of the current drag's reference element.

### UIDragDetector:SetDragStyleFunction

Passes a function to be used if and only if
[`DragStyle`](UIDragDetector.md) is set to
[`Enum.UIDragDetectorDragStyle.Scriptable`](../enums/UIDragDetectorDragStyle.md).

Passes a function to be used if and only if
[`DragStyle`](UIDragDetector.md) is set to
[`Enum.UIDragDetectorDragStyle.Scriptable`](../enums/UIDragDetectorDragStyle.md). The given function receives the
signal's screen space input position with type [`Datatype.Vector2`](../datatypes/Vector2.md), and it
returns a [`Datatype.UDim2`](../datatypes/UDim2.md) (position) and float (rotation) containing the
desired motion of the drag. The space of the return values and the
relativity of the motion are determined by the
[`DragSpace`](UIDragDetector.md) and
[`DragRelativity`](UIDragDetector.md) properties, unless
overridden by returning a specified [`Enum.UIDragDetectorDragRelativity`](../enums/UIDragDetectorDragRelativity.md)
and [`Enum.UIDragDetectorDragSpace`](../enums/UIDragDetectorDragSpace.md) as the third and fourth return values.

If the function returns `nil`, the object will not be moved. This is
useful if the script has not yet collected all the information it needs to
give the correct answer, or in temporary cases where you want the object
to stay where it is.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `function` (`Function`) — Function for monitoring [`DragContinue`](UIDragDetector.md) signals. This function receives the signal's screen space input position and returns a [`Datatype.UDim2`](../datatypes/UDim2.md) and float containing the desired motion of the drag in the desired space and relativity. If this function returns `nil`, the object will not be moved.

**Returns**

- `()`

## Events

### UIDragDetector.DragContinue

Fires when a user continues dragging the UI element after
[`DragStart`](UIDragDetector.md) has been initiated.

Fires when a user continues dragging the UI element after
[`DragStart`](UIDragDetector.md) has been initiated.

- **security:** None
- **capabilities:** UI

**Parameters**

- `inputPosition` (`Vector2`) — [`Datatype.Vector2`](../datatypes/Vector2.md) representing the current input position.

### UIDragDetector.DragEnd

Fires when a user stops dragging the UI element.

Fires when a user stops dragging the UI element.

- **security:** None
- **capabilities:** UI

**Parameters**

- `inputPosition` (`Vector2`) — [`Datatype.Vector2`](../datatypes/Vector2.md) representing the current input position.

### UIDragDetector.DragStart

Fires when a user starts dragging the UI element.

Fires when a user starts dragging the UI element.

- **security:** None
- **capabilities:** UI

**Parameters**

- `inputPosition` (`Vector2`) — [`Datatype.Vector2`](../datatypes/Vector2.md) representing the current input position.
