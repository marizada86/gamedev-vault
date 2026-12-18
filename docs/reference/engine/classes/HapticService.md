---
title: "HapticService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HapticService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HapticService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HapticService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b4b09c7269552ecfb77cbfed82c049ef057ac398eb375a04a1edbc58e0bf26e6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HapticService

Provides haptic feedback to controllers and devices.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated
- **Deprecated:** This service has been superseded by [`Class.HapticEffect`](HapticEffect.md), a newer instance
that supports multiple haptic effect types, looped effects, and customizable
haptics.

## Description

`HapticService` allows scripts to query vibration support and set motor
intensities on gamepad controllers, VR controllers, and mobile devices. Use
[`IsVibrationSupported()`](HapticService.md) and
[`IsMotorSupported()`](HapticService.md) to check device
capabilities, then [`SetMotor()`](HapticService.md) to drive a
specific [`Enum.VibrationMotor`](../enums/VibrationMotor.md) on a given [`Enum.UserInputType`](../enums/UserInputType.md). Motor output
is scaled by the user's haptic intensity preference in their Roblox settings.

As this service is client-side only, it can only be used in a
[`Class.LocalScript`](LocalScript.md), a [`Class.ModuleScript`](ModuleScript.md) required by a [`Class.LocalScript`](LocalScript.md),
or a [`Class.Script`](Script.md) with [`RunContext`](BaseScript.md) set to
[`Enum.RunContext.Client`](../enums/RunContext.md).

This service has been superseded by [`Class.HapticEffect`](HapticEffect.md), which supports
waveform-based effects, looping, spatial attenuation, and preset effect types.
For new work, use [`Class.HapticEffect`](HapticEffect.md) instead.

## Methods

### HapticService:GetMotor

Returns the current vibration value set to the specified
[`UserInputType`](InputObject.md) and [`Enum.VibrationMotor`](../enums/VibrationMotor.md).

Returns the current vibration value set to the specified
[`UserInputType`](InputObject.md) and [`Enum.VibrationMotor`](../enums/VibrationMotor.md).
This will not return anything if
[`SetMotor()`](HapticService.md) has not been called prior.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `inputType` (`UserInputType`) — The specified [`Enum.UserInputType`](../enums/UserInputType.md).
- `vibrationMotor` (`VibrationMotor`) — The specified [`Enum.VibrationMotor`](../enums/VibrationMotor.md).

**Returns**

- `Tuple` — The current vibration value set to the specified [`Enum.UserInputType`](../enums/UserInputType.md) and [`Enum.VibrationMotor`](../enums/VibrationMotor.md) or `nil` if [`SetMotor()`](HapticService.md) has not been called prior.

### HapticService:IsMotorSupported

Returns `true` if the specified motor is available to be used with the
specified [`Enum.UserInputType`](../enums/UserInputType.md).

Returns `true` if the specified motor is available to be used with the
specified [`Enum.UserInputType`](../enums/UserInputType.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `inputType` (`UserInputType`) — The specific [`Enum.UserInputType`](../enums/UserInputType.md) being checked for [`Enum.VibrationMotor`](../enums/VibrationMotor.md) support.
- `vibrationMotor` (`VibrationMotor`) — The specified [`Enum.VibrationMotor`](../enums/VibrationMotor.md) checked to see if it supports the specified [`Enum.UserInputType`](../enums/UserInputType.md).

**Returns**

- `boolean` — Boolean of `true` if the specified motor is available to be used with the specified [`Enum.UserInputType`](../enums/UserInputType.md), `false` if not.

### HapticService:IsVibrationSupported

Returns `true` if the specified [`Enum.UserInputType`](../enums/UserInputType.md) supports haptic
feedback.

Returns `true` if the specified [`Enum.UserInputType`](../enums/UserInputType.md) supports haptic
feedback.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `inputType` (`UserInputType`) — The specified [`Enum.UserInputType`](../enums/UserInputType.md) checked to see if it supports haptic feedback.

**Returns**

- `boolean` — Boolean of `true` if the specified [`Enum.UserInputType`](../enums/UserInputType.md) supports haptic feedback.

### HapticService:SetMotor

Sets the vibration intensity of the specified
[`UserInputType`](InputObject.md) and [`Enum.VibrationMotor`](../enums/VibrationMotor.md).

Sets the vibration intensity of the specified `inputType` and
`vibrationMotor`. Note that almost all usage cases specify
[`Enum.UserInputType.Gamepad1`](../enums/UserInputType.md) for `inputType` which is internally mapped
to the device's respective hardware.

- **Code samples:** HapticService-SetMotor1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `inputType` (`UserInputType`) — The specified [`Enum.UserInputType`](../enums/UserInputType.md).
- `vibrationMotor` (`VibrationMotor`) — The specified [`Enum.VibrationMotor`](../enums/VibrationMotor.md).
- `vibrationValues` (`Tuple`) — How intensely the motor should vibrate. Only uses the first value in the tuple, which should be a number.

**Returns**

- `()`
