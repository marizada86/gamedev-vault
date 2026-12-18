---
title: "UserGameSettings"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UserGameSettings.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UserGameSettings.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UserGameSettings
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0c686f4545fdc9227f517647cf511eedde7414fe72317db2ef56213058757f39
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UserGameSettings

`UserGameSettings` is a singleton class found inside of the
[`Class.UserSettings`](UserSettings.md) singleton. It holds various persistent settings relating
to how the user wants to control their camera, and their character.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated
- **Code samples:** UserGameSettings-Listener

## Description

`UserGameSettings` is a singleton class found inside of the
[`Class.UserSettings`](UserSettings.md) singleton. It holds various persistent settings relating
to how the user wants to control their camera, and their character.

The properties on this class reflect both the user-facing options exposed in
the in-game settings menu (such as graphics quality, master volume, camera and
control modes) as well as other contextual user-configurable state that is not
surfaced in the menu itself (such as internal onboarding progress, VR comfort
options, window layout, and debug or profiling configuration). As a result,
some properties listed here may not correspond to anything visible in the
settings UI, and many are restricted to internal Roblox scripts.

You can access this object from a [`Class.LocalScript`](LocalScript.md) via:

```lua
UserSettings():GetService("UserGameSettings")
```

This object is intended to be used on the client only, as it serves no purpose
on the server. It will also reflect your own settings when testing in Roblox
Studio.

## Properties

### UserGameSettings.AllTutorialsDisabled

Indicates whether all in-game tutorials have been disabled by the user.

Indicates whether all in-game tutorials have been disabled by the user.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.BadgeVisible

Indicates whether badge notifications are visible to the client.

Indicates whether badge notifications are visible to the client.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.CameraMode

The custom camera mode currently in-use by the client.

The custom camera mode currently in-use by the client.

- **Type:** `CustomCameraMode`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.ChatVisible

Indicates whether the in-game chat is visible to the client.

Indicates whether the in-game chat is visible to the client.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.ComputerCameraMovementMode

The camera movement mode currently in-use by the client on desktop.

The camera movement mode currently in-use by the client on desktop.

- **Type:** `ComputerCameraMovementMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### UserGameSettings.ComputerMovementMode

The type of controls being used by the client on desktop.

The type of controls being used by the client on desktop.

- **Type:** `ComputerMovementMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### UserGameSettings.ControlMode

Toggles whether or not the client can use the Mouse Lock Switch mode.

Toggles whether or not the client can use the Mouse Lock Switch mode.

- **Type:** `ControlMode`
- **Deprecated:** This property has been deprecated. You can enable mouse-locked
third-person control, or "Shift Lock Mode", through the
[`Enum.MouseBehavior`](../enums/MouseBehavior.md) in
[`Class.PlayerScripts:RegisterTouchCameraMovementMode()`](PlayerScripts.md) and
[`Class.PlayerScripts:RegisterComputerCameraMovementMode()`](PlayerScripts.md).
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### UserGameSettings.Fullscreen

Indicates whether the client's window is currently in full screen mode.

Indicates whether the client's window is currently in full screen mode.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.GamepadCameraSensitivity

Describes how sensitive the camera is when using a gamepad.

Describes how sensitive the camera is when using a gamepad.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### UserGameSettings.GraphicsOptimizationMode

The graphics optimization mode used by the client to balance visual
quality and performance.

The graphics optimization mode used by the client to balance visual
quality and performance.

- **Type:** `GraphicsOptimizationMode`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.GraphicsQualityLevel

The current graphics quality level being used by the client.

The current graphics quality level being used by the client.

- **Type:** `int`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.HasEverUsedVR

Indicates whether the user has ever launched the client in VR mode.

Indicates whether the user has ever launched the client in VR mode.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.MasterVolume

A float between 0 and 1 representing the volume of the game's client.

A <a href="../../../luau/numbers.md">float</a> between 0 and 1
representing the volume of the game's client.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.MasterVolumeStudio

A float between 0 and 1 representing the master volume used in Roblox
Studio.

A float between 0 and 1 representing the master volume used in Roblox
Studio.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.MaxQualityEnabled

Indicates whether the client's graphics quality is set to the maximum
available level.

Indicates whether the client's graphics quality is set to the maximum
available level.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.MouseSensitivity

A float between 0 and 4 representing the sensitivity of the client's
camera sensitivity.

A float between 0 and 4 representing the sensitivity of the client's
camera sensitivity.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### UserGameSettings.OnboardingsCompleted

A comma-separated list of onboarding IDs that the user has completed.

A comma-separated list of onboarding IDs that the user has completed.

- **Type:** `string`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### UserGameSettings.PartyVoiceVolume

A float between 0 and 1 representing the volume of party voice chat.

A float between 0 and 1 representing the volume of party voice chat.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.PeoplePageLayout

The layout style used to display the people page in the in-game menu.

The layout style used to display the people page in the in-game menu.

- **Type:** `PeoplePageLayout`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.PlayerListVisible

Indicates whether the in-game player list is visible to the client.

Indicates whether the in-game player list is visible to the client.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.PlayerNamesEnabled

Indicates whether player names are displayed above characters in the game.

Indicates whether player names are displayed above characters in the game.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.RCCProfilerRecordFrameRate

Internal MicroProfiler setting specifying the frame rate used when
capturing server-side RCC profiler data.

Internal MicroProfiler setting specifying the frame rate used when
capturing server-side RCC profiler data.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.RCCProfilerRecordTimeFrame

Internal MicroProfiler setting specifying the duration over which
server-side RCC profiler data is captured.

Internal MicroProfiler setting specifying the duration over which
server-side RCC profiler data is captured.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.RotationType

Controls how the client's character is rotated.

Controls how the client's character is rotated.

- **Type:** `RotationType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### UserGameSettings.SavedQualityLevel

The graphics quality level set by the client.

The graphics quality level set by the client.

- **Type:** `SavedQualitySetting`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### UserGameSettings.StartMaximized

Indicates whether Roblox Studio should launch in a maximized window.

Indicates whether Roblox Studio should launch in a maximized window.

- **Type:** `boolean`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.StartScreenPosition

The screen position of the client's window when the application launches.

The screen position of the client's window when the application launches.

- **Type:** `Vector2`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.StartScreenSize

The size of the client's window when the application launches.

The size of the client's window when the application launches.

- **Type:** `Vector2`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.TouchCameraMovementMode

The camera type in-use by the client while on a mobile device.

The camera type in-use by the client while on a mobile device.

- **Type:** `TouchCameraMovementMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### UserGameSettings.TouchMovementMode

The type of controls being used by the client on a mobile device.

The type of controls being used by the client on a mobile device.

- **Type:** `TouchMovementMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Control
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### UserGameSettings.UsedCoreGuiIsVisibleToggle

Indicates whether the user has toggled the visibility of core GUI
elements.

Indicates whether the user has toggled the visibility of core GUI
elements.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.UsedCustomGuiIsVisibleToggle

Indicates whether the user has toggled the visibility of custom GUI
elements.

Indicates whether the user has toggled the visibility of custom GUI
elements.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.UsedHideHudShortcut

Indicates whether the user has used the keyboard shortcut for hiding the
HUD.

Indicates whether the user has used the keyboard shortcut for hiding the
HUD.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.VignetteEnabled

Indicates whether the VR vignette comfort effect is enabled.

Indicates whether the VR vignette comfort effect is enabled.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.VoiceChatVolume

A float between `0` and `2` representing the volume of in-game voice chat.

A float between `0` and `2` representing the volume of in-game voice chat.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.VREnabled

Indicates whether the client is currently running in VR mode.

Indicates whether the client is currently running in VR mode.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.VRRotationIntensity

The intensity of camera rotation when turning in VR.

The intensity of camera rotation when turning in VR.

- **Type:** `int`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### UserGameSettings.VRSmoothRotationEnabled

Indicates whether smooth rotation is used instead of snap rotation in VR.

Indicates whether smooth rotation is used instead of snap rotation in VR.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

## Methods

### UserGameSettings:GetCameraYInvertValue

Returns the camera's Y-invert value.

Returns the camera's Y-invert value.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `int` — The camera's current Y-axis inversion multiplier.

### UserGameSettings:GetOnboardingCompleted

Checks if onboarding has been completed.

Checks whether or not the given onboarding has been completed yet, which
is useful for avoiding showing the onboarding animation again.

If onboardingId is not one of the accepted IDs, an error is thrown.

The onboarding process is one-way. This means that, as a developer, you
can force the onboarding process to completion but cannot reset it.

See also:

- [`Class.UserGameSettings:SetOnboardingCompleted()`](UserGameSettings.md), sets onboarding as
  completed

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `onboardingId` (`string`) — The onboarding ID to inquire about.

**Returns**

- `boolean` — Whether or not the onboarding in particular has been completed yet.

### UserGameSettings:InFullScreen

Returns true if the user's Roblox window is in full screen mode.

Returns true if the user's Roblox window is in full screen mode.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `boolean` — Whether the user's Roblox window is in full screen mode.

### UserGameSettings:InStudioMode

Returns true if the client's game session is in Roblox Studio.

Returns true if the client's game session is in Roblox Studio.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `boolean` — Whether the current client session is running in Roblox Studio.

### UserGameSettings:SetCameraYInvertVisible

If called, Roblox toggles the menu option to invert the user's camera y
axis.

If called, Roblox toggles the menu option to invert the user's camera y
axis.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `()`

### UserGameSettings:SetGamepadCameraSensitivityVisible

If called, Roblox toggles the menu option to control the camera
sensitivity with gamepads.

If called, Roblox toggles the menu option to control the camera
sensitivity with gamepads.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `()`

### UserGameSettings:SetOnboardingCompleted

Sets onboarding as completed.

Sets the given onboarding as completed, so it won't be shown again to the
user the next time they play.

Currently, this function only accepts
[DynamicThumbstick](../../../luau/strings.md), and it is used to
persistently track whether or not the player has finished the tutorial for
the Dynamic Thumbstick control scheme. If onboardingId is not one of the
accepted IDs, an error is thrown.

The onboarding process is one-way. This means that, as a developer, you
can force the onboarding process to completion but cannot reset it.

See also:

- [`Class.UserGameSettings:GetOnboardingCompleted()`](UserGameSettings.md), checks if onboarding
  has been completed

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `onboardingId` (`string`) — The onboarding ID to set as completed.

**Returns**

- `()`

## Events

### UserGameSettings.FullscreenChanged

Fires if the user's full screen mode is changed.

Fires if the user's full screen mode is changed. The event will only fire
on desktop devices that can toggle full screen mode. The game will always
be in full screen on mobile devices and consoles.

- **Code samples:** Full-Screen-Mode-Detection
- **security:** None

**Parameters**

- `isFullscreen` (`boolean`) — Whether the user's Roblox window is now in full screen mode.

### UserGameSettings.StudioModeChanged

Fired when the user's client switches between Studio mode and in-game
mode. This gets fired periodically in Roblox Studio when a session starts.

Fired when the user's client switches between Studio mode and in-game
mode. This gets fired periodically in Roblox Studio when a session starts.

- **security:** None

**Parameters**

- `isStudioMode` (`boolean`) — Whether the client session is now running in Roblox Studio.
