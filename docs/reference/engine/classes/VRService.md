---
title: "VRService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VRService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VRService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VRService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a3a4820e267a63afa155237b348a82fe0892ff5716903b6615773d59542fb4b5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VRService

Service responsible for handling interactions between Roblox and Virtual
Reality (VR).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service
- **Code samples:** VRService

## Description

**VRService** is responsible for handling interactions between Roblox and
Virtual Reality (VR). Its methods, properties, and events help you provide the
best experience for end users seeking to experience Roblox on VR devices.

See [VR Guidelines](../../../production/publishing/vr-guidelines.md) for more
information on publishing an experience for VR devices.

## Properties

### VRService.AutomaticScaling

Automatically adjusts scaling in VR to align the player with their avatar.

When set to [`Enum.VRScaling.World`](../enums/VRScaling.md), [`Class.Camera.HeadScale`](Camera.md) adjusts so
that the scale of the world is seen from the avatar's perspective. A
player with a small avatar will perceive the objects around them as larger
than a player with a large avatar will.

- **Type:** `VRScaling`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### VRService.AvatarGestures

When true, a VR player will be able to animate their hands and head using
their controllers and headset.

When set to true, a VR player will be able to animate their hands and head
using their controllers and headset. Set this to `false` for experiences
where VR hand and head tracking conflicts with custom game mechanics, such
as bespoke avatar rigs or weapon systems incompatible with IK-driven
gestures.

This property must be set on the server.

###### Server Authority

`AvatarGestures` is not supported when [`Class.Workspace.AuthorityMode`](Workspace.md) is
set to [`Server`](../enums/AuthorityMode.md), because it relies on the VR
player's client having network ownership of the parts that track their
head and hands. Set `AvatarGestures` to `false` in those places. For
details and a way to send VR head and hand tracking to the server
yourself, see
[Server Authority](../../../projects/server-authority/index.md#vr-avatargestures).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### VRService.ControllerModels

Controls whether and how the player's VR hand controllers are rendered in
the experience.

Controls how the models representing the player's VR hand controllers are
displayed ([`Enum.VRControllerModelMode`](../enums/VRControllerModelMode.md)). When set to
[`Transparent`](../enums/VRControllerModelMode.md), the controller
models are shown with transparency; when set to
[`Disabled`](../enums/VRControllerModelMode.md), the controller models are
not rendered.

Defaults to [`Transparent`](../enums/VRControllerModelMode.md).

- **Type:** `VRControllerModelMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### VRService.FadeOutViewOnCollision

When true, a VR player's view will fade to black when their head collides
with an object.

When true, a VR player's view fades to black when their head collides with
an object. This property prevents players from being able to see through
walls while in VR. The default value is true.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### VRService.GuiInputUserCFrame

Describes what [`Enum.UserCFrame`](../enums/UserCFrame.md) is responsible for input in VR.

This property describes what [`Enum.UserCFrame`](../enums/UserCFrame.md) is responsible for input in
VR. For instance, if a VR headset is responsible, the value of this
property will be [`Enum.UserCFrame.Head`](../enums/UserCFrame.md).

To check if Roblox detects any VR devices, which would be responsible for
input in VR, you can check the [`VREnabled`](VRService.md)
property.

- **Type:** `UserCFrame`
- **Tags:** NotReplicated
- **Code samples:** VRService-GuiInputUserCFrame
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### VRService.LaserPointer

Controls whether and how the VR laser pointer used to interact with the
user interface is displayed.

Controls the mode of the laser pointer that a VR player uses to point at
and interact with the user interface ([`Enum.VRLaserPointerMode`](../enums/VRLaserPointerMode.md)). Set it
to [`Disabled`](../enums/VRLaserPointerMode.md) to hide the laser pointer,
[`Pointer`](../enums/VRLaserPointerMode.md) to show a single pointer, or
[`DualPointer`](../enums/VRLaserPointerMode.md) to show a pointer for
each hand.

Defaults to [`Pointer`](../enums/VRLaserPointerMode.md).

- **Type:** `VRLaserPointerMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### VRService.ThirdPersonFollowCamEnabled

Indicates whether the third-person follow camera is enabled for the VR
user.

Read-only. Indicates whether the third-person follow camera is enabled for
the VR user. Its value mirrors the user's VR comfort setting and updates
automatically whenever the user changes that setting, firing a changed
signal so that scripts can respond. It cannot be set from a script.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### VRService.VREnabled

Describes whether the user is using a virtual reality device.

This property describes whether the user is using a virtual reality (VR)
device.

If a VR device is enabled, you can interact with its location and movement
through methods such as [`Class.UserInputService:GetUserCFrame()`](UserInputService.md). You can
also react to VR device movement using the
[`Class.UserInputService.UserCFrameChanged`](UserInputService.md) event.

```lua
local VRService = game:GetService("VRService")

local isUsingVR = VRService.VREnabled
if isUsingVR then
	print("User is using a VR headset!")
else
	print("User is not using a VR headset!")
end
```

This property can only be used in a [`Class.LocalScript`](LocalScript.md).

###### See Also

- [`Class.Camera.HeadLocked`](Camera.md)
- [`Class.UserInputService:GetUserCFrame()`](UserInputService.md)
- [`Class.UserInputService.UserCFrameChanged`](UserInputService.md)

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** UserInputService-UserCFrameChanged
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

## Methods

### VRService:GetTouchpadMode

Returns the VRTouchpadMode indicating the mode of a specified VRTouchpad.

This method returns the [`Enum.VRTouchpadMode`](../enums/VRTouchpadMode.md) indicating the mode of a
specified [`Enum.VRTouchpad`](../enums/VRTouchpad.md). The returned mode indicates how the user
interacts with their touchpad to play the game.

This can also be used alongside the several [`Class.UserInputService`](UserInputService.md) VR
methods and events.

This method will only work when used in a [`Class.LocalScript`](LocalScript.md).

- **Code samples:** VRService-GetTouchpadMode
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `pad` (`VRTouchpad`) — The specified [`VRTouchpad`](../enums/VRTouchpad.md).

**Returns**

- `VRTouchpadMode` — The mode of the specified [`VRTouchpad`](../enums/VRTouchpad.md).

### VRService:GetUserCFrame

Returns a CFrame describing the position &amp; orientation of a specified
virtual reality device as an offset from a point in real world space.

This method returns a [`Datatype.CFrame`](../datatypes/CFrame.md) describing the position and
orientation of a specified virtual reality (VR) device as an offset from a
point in real world space. This method should be used when implementing VR
compatibility into a game to obtain and track the movement of a connected
VR device.

By using the method, developers can implement features such as
re-positioning the user's in-game character corresponding to the location
of a connected VR device. This can be done by changing the _CFrame_ of the
user's in-game character to match the _CFrame_ of the specified VR device
using the UserCFrame enum and _CFrame_ value arguments passed by the
event.

[`Class.VRService`](VRService.md) also provides a
[`UserCFrameChanged`](VRService.md) event that
automatically fires when the [`Datatype.CFrame`](../datatypes/CFrame.md) of connected VR device
changes, so long it is used in a [`Class.LocalScript`](LocalScript.md).

This method will only work when used in a [`Class.LocalScript`](LocalScript.md).

- **Code samples:** VRService-GetUserCFrame
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `type` (`UserCFrame`) — The specified [`UserCFrame`](../enums/UserCFrame.md).

**Returns**

- `CFrame` — A [`Datatype.CFrame`](../datatypes/CFrame.md) describing the position and orientation of the specified VR device as an offset from a point in real-world space.

### VRService:GetUserCFrameEnabled

Returns true if the specified [`Enum.UserCFrame`](../enums/UserCFrame.md) is available to be
listened to.

This method returns true if the specified [`Enum.UserCFrame`](../enums/UserCFrame.md) virtual
reality device (VR) is available to be listened to. It can be used to
determine whether a specified VR device, such as [`Enum.UserCFrame.Head`](../enums/UserCFrame.md),
is connected to the user's game.

This can also be used alongside the several [`Class.UserInputService`](UserInputService.md) VR
methods and events.

This method will only work when used in a [`Class.LocalScript`](LocalScript.md).

- **Code samples:** VRService-GetUserCFrameEnabled
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `type` (`UserCFrame`) — The specified type of VR device.

**Returns**

- `boolean` — A boolean indicating whether the specified VR device is enabled (`true`) or disabled (`false`).

### VRService:RecenterUserHeadCFrame

Re-centers the [`Datatype.CFrame`](../datatypes/CFrame.md) to the current location of the VR headset
being worn by the user.

This method re-centers the [`Datatype.CFrame`](../datatypes/CFrame.md) of the user's head to the
current location of the VR headset being worn by the user. It can be used
to ensure that the user's in-game head is positioned according to the
location of the user's VR headset.

This behaves identically to
[`Class.UserInputService:RecenterUserHeadCFrame()`](UserInputService.md).

This method will only work when used in a [`Class.LocalScript`](LocalScript.md).

- **Code samples:** VRService-RecenterUserHeadCFrame
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `()`

### VRService:RequestNavigation

Requests navigation to the specified [`Datatype.CFrame`](../datatypes/CFrame.md) using the specified
[`Enum.UserCFrame`](../enums/UserCFrame.md) as the origin for the visualizer parabola.

This method requests navigation to the specified [`Datatype.CFrame`](../datatypes/CFrame.md) using
the specified [`Enum.UserCFrame`](../enums/UserCFrame.md) as the origin for the visualizer parabola.
It can be used to incorporate virtual reality (VR) into your game by
providing a means to visualize a navigation path from the user's VR device
to a destination.

[`Class.VRService`](VRService.md) has a similar event,
[`NavigationRequested`](VRService.md), used to detect
such requests. This can also be used alongside the several
[`Class.UserInputService`](UserInputService.md) VR methods and events.

This method will only work when used in a [`Class.LocalScript`](LocalScript.md).

- **Code samples:** VRService-RequestNavigation
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `cframe` (`CFrame`) — The specified [`Datatype.CFrame`](../datatypes/CFrame.md) coordinates.
- `inputUserCFrame` (`UserCFrame`) — The VR device for which the navigation is requested.

**Returns**

- `()`

### VRService:SetTouchpadMode

Sets the mode of the specified [`Enum.VRTouchpad`](../enums/VRTouchpad.md) to the specified
[`Enum.VRTouchpadMode`](../enums/VRTouchpadMode.md).

This method sets the mode of the specified [`Enum.VRTouchpad`](../enums/VRTouchpad.md) to the
specified [`Enum.VRTouchpadMode`](../enums/VRTouchpadMode.md). It can be used to change the user's
virtual reality (VR) touchpad mode so that the user interacts with the
game differently using the touchpad.

This can also be used alongside the several [`Class.UserInputService`](UserInputService.md) VR
methods and events.

This method will only work when used in a [`Class.LocalScript`](LocalScript.md).

- **Code samples:** VRService-SetTouchpadMode
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `pad` (`VRTouchpad`) — The specified [`VRTouchpad`](../enums/VRTouchpad.md) you want to set the mode of.
- `mode` (`VRTouchpadMode`) — The mode you want to set the specified [`VRTouchpad`](../enums/VRTouchpad.md) to.

**Returns**

- `()`

## Events

### VRService.NavigationRequested

Fired when navigation is requested from [`Class.VRService`](VRService.md).

This event fires when navigation is requested from [`Class.VRService`](VRService.md) for a
specified [`Enum.UserCFrame`](../enums/UserCFrame.md) VR device. It fires with a [`Datatype.CFrame`](../datatypes/CFrame.md)
coordinate and the specified [`Enum.UserCFrame`](../enums/UserCFrame.md) indicating the device
requesting the navigation.

This event can be used alongside [`Class.UserInputService`](UserInputService.md) service events
and methods.

Since this event fires locally, it can only be used in a
[`Class.LocalScript`](LocalScript.md).

- **Code samples:** VRService-NavigationRequested
- **security:** None
- **capabilities:** Input

**Parameters**

- `cframe` (`CFrame`) — The requested [`Datatype.CFrame`](../datatypes/CFrame.md) coordinates.
- `inputUserCFrame` (`UserCFrame`) — Indicates the VR device for which navigation is requested.

### VRService.TouchpadModeChanged

Fires if the [`Enum.VRTouchpadMode`](../enums/VRTouchpadMode.md) of a [`Enum.VRTouchpad`](../enums/VRTouchpad.md) is changed.

This event fires if the [`Enum.VRTouchpadMode`](../enums/VRTouchpadMode.md) of a [`Enum.VRTouchpad`](../enums/VRTouchpad.md) is
changed. You can use this event to track the states of VR touchpads
connected via the user's client.

This event can be used alongside [`Class.UserInputService`](UserInputService.md) service events
and methods.

Since this event fires locally, it can only be used in a
[`Class.LocalScript`](LocalScript.md).

- **Code samples:** VRService-TouchpadModeChanged
- **security:** None
- **capabilities:** Input

**Parameters**

- `pad` (`VRTouchpad`) — The touchpad that changed mode.
- `mode` (`VRTouchpadMode`) — The new mode.

### VRService.UserCFrameChanged

Fires when a [`Enum.UserCFrame`](../enums/UserCFrame.md) is changed.

This event fires when a [`Enum.UserCFrame`](../enums/UserCFrame.md) is changed, for instance when
the user moves a connected VR device. It can be used alongside
[`GetUserCFrame()`](VRService.md) to track the
[`Datatype.CFrame`](../datatypes/CFrame.md) coordinates of a VR device, and when it changes/moves.
It can also be used alongside [`Class.UserInputService`](UserInputService.md) service events and
methods.

Since this event fires locally, it can only be used in a
[`Class.LocalScript`](LocalScript.md).

- **Code samples:** VRService-UserCFrameChanged
- **security:** None
- **capabilities:** Input

**Parameters**

- `type` (`UserCFrame`) — The type of VR device that changed.
- `value` (`CFrame`) — The updated [`Datatype.CFrame`](../datatypes/CFrame.md) coordinates of the VR device after the change.

### VRService.UserCFrameEnabled

Fires when a [`Enum.UserCFrame`](../enums/UserCFrame.md) is enabled or disabled.

This event fires when a [`Enum.UserCFrame`](../enums/UserCFrame.md) is enabled or disabled. It can
be used alongside
[`GetUserCFrameEnabled()`](VRService.md) to track
whether a specified [`UserCFrame`](../enums/UserCFrame.md) is enabled, and when its
state changes. It can also be used alongside [`Class.UserInputService`](UserInputService.md)
service events and methods.

Since this event fires locally, it can only be used in a
[`Class.LocalScript`](LocalScript.md).

- **Code samples:** VRService-UserCFrameEnabled
- **security:** None
- **capabilities:** Input

**Parameters**

- `type` (`UserCFrame`) — The [`UserCFrame`](../enums/UserCFrame.md) getting enabled or disabled.
- `enabled` (`boolean`) — A boolean indicating whether the [`UserCFrame`](../enums/UserCFrame.md) is enabled (`true`) or disabled (`false`).
