---
title: "StudioDeviceSimulatorService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StudioDeviceSimulatorService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StudioDeviceSimulatorService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StudioDeviceSimulatorService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 929498b441e6b3ee3d51b1a41021f9cf7750c619b8b945e4061a3c74eb550f29
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StudioDeviceSimulatorService

Service allowing you to control Studio's Device Simulator.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Provides programmatic control over Studio's Device Simulator. Use this service
to switch between device presets, override resolution and pixel density,
control orientation and scaling, and manage custom device profiles from a
plugin or from an external tool connected through the MCP server.

All methods are asynchronous and yield the calling coroutine. The service is
available in **Edit mode** and **Play Client**. Methods that modify the active
simulation state are blocked in **PlayServer** mode.

###### Limitations

- All methods are asynchronous and yield the calling coroutine.
- Methods that modify the active simulation state (`SetDeviceAsync`,
  `StopSimulationAsync`, `SetOrientationAsync`, `SetResolutionAsync`,
  `SetPixelDensityAsync`, `SetScalingModeAsync`) error in PlayServer mode.
  They work in Edit mode and Play Client.
- `UpdateDeviceAsync` and `RemoveDeviceAsync` error when called on built-in
  presets.
- Resolution, DPI, and scaling mode methods require an active device and error
  when `GetDeviceAsync()` returns "default".
- Resolution and DPI overrides are session-level. They are not persisted and
  are cleared on `SetDeviceAsync`.
- Built-in presets are immutable.

## Methods

### StudioDeviceSimulatorService:CreateDeviceAsync

Creates a custom device preset and returns its ID.

Creates a custom device and returns its newly assigned ID. Custom devices
are persisted to disk and appear in the Device Simulator UI.

Errors if any required field is missing or out of range.

- **Tags:** Yields
- **Code samples:** StudioDeviceSimulatorService-CreateDeviceAsync
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `config` (`Dictionary`) — A dictionary describing the new device. Required fields: `Name` (string, 1-200 characters, cannot be `"default"`), `Width` (int, 1-7680 pixels), `Height` (int, 1-4320 pixels), `PixelDensity` (int, 72-10000 DPI). Optional fields: `DeviceForm` ([`Enum.DeviceForm`](../enums/DeviceForm.md), default Phone), `ResolutionScale` (float, default 1.0, max 10.0), `PortraitKeyboardHeight` (int, default 0), `LandscapeKeyboardHeight` (int, default 0).

**Returns**

- `string` — string

### StudioDeviceSimulatorService:GetDeviceAsync

Returns the ID of the currently active device, or `"default"` if none is
active.

Returns the ID of the currently active device, or `"default"` if no device
is active.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `string` — string

### StudioDeviceSimulatorService:GetDeviceInfoAsync

Returns the configuration dictionary for the specified device.

Returns a `DeviceConfiguration` for the specified device without
activating it. Useful for inspecting presets before choosing one to switch
to.

The returned dictionary contains the following fields:

<table size="small">
  <thead>
    <tr>
      <th>Field</th>
      <th>Type</th>
	  <th>Create/Update</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>DeviceId</code></td>
      <td>string</td>
	  <td>Read-only</td>
      <td>Unique identifier assigned by the service.</td>
    </tr>
    <tr>
      <td><code>Name</code></td>
      <td>string</td>
	  <td>Required</td>
      <td>Display name. 1 to 200 characters. Cannot be <code>"default"</code>.</td>
    </tr>
    <tr>
      <td><code>Width</code></td>
      <td>number</td>
	  <td>Required</td>
      <td>Screen width in pixels. Range: 1 to 7680.</td>
    </tr>
    <tr>
      <td><code>Height</code></td>
      <td>number</td>
	  <td>Required</td>
      <td>Screen height in pixels. Range: 1 to 4320.</td>
    </tr>
    <tr>
      <td><code>PixelDensity</code></td>
      <td>number</td>
	  <td>Required</td>
      <td>Pixel density in DPI. Range: 72 to 10000.</td>
    </tr>
    <tr>
      <td><code>DeviceForm</code></td>
      <td><code>Enum.DeviceForm</code></td>
	  <td>Optional (default: Phone)</td>
      <td>One of Phone, Tablet, Desktop, Console, VR.</td>
    </tr>
    <tr>
      <td><code>IsCustom</code></td>
      <td>boolean</td>
	  <td>Read-only</td>
      <td><code>true</code> if the device was user-created.</td>
    </tr>
    <tr>
      <td><code>ResolutionScale</code></td>
      <td>number</td>
	  <td>Optional (default: 1.0)</td>
      <td>Resolution scaling factor. Must be greater than 0, max 10.0.</td>
    </tr>
    <tr>
      <td><code>PortraitKeyboardHeight</code></td>
      <td>number</td>
	  <td>Optional (default: 0)</td>
      <td>Virtual keyboard height in portrait mode.</td>
    </tr>
    <tr>
      <td><code>LandscapeKeyboardHeight</code></td>
      <td>number</td>
	  <td>Optional (default: 0)</td>
      <td>Virtual keyboard height in landscape mode.</td>
    </tr>
  </tbody>
</table>

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `deviceId` (`string`) — The unique identifier of the device to query. Must be a valid ID from `GetDeviceListAsync()`; cannot be `"default"`.

**Returns**

- `Dictionary` — A dictionary containing the device configuration and passed to `CreateDeviceAsync` and `UpdateDeviceAsync`.

### StudioDeviceSimulatorService:GetDeviceListAsync

Returns an array of all available device IDs.

Returns an array of device IDs for all available presets, including
built-in and custom devices.

- **Tags:** Yields
- **Code samples:** StudioDeviceSimulatorService-GetDeviceListAsync
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Array` — An array of device IDs.

### StudioDeviceSimulatorService:GetOrientationAsync

Returns the current simulated screen orientation.

Returns the current simulated orientation.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `ScreenOrientation` — ScreenOrientation

### StudioDeviceSimulatorService:GetPixelDensityAsync

Returns the current simulated pixel density in DPI.

Returns the current simulated pixel density.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `float` — number

### StudioDeviceSimulatorService:GetResolutionAsync

Returns the current simulated viewport resolution.

Returns the current simulated resolution.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Vector2` — Vector2

### StudioDeviceSimulatorService:GetScalingModeAsync

Returns how the simulated resolution currently maps to the Studio
viewport.

Returns the current [`Enum.DeviceSimulatorScalingMode`](../enums/DeviceSimulatorScalingMode.md) for how the
simulated resolution maps to the Studio viewport. See
[`SetScalingModeAsync()`](StudioDeviceSimulatorService.md)
for the available modes.

Requires an active device; errors when `GetDeviceAsync()` returns
`"default"`.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `DeviceSimulatorScalingMode` — The current [`Enum.DeviceSimulatorScalingMode`](../enums/DeviceSimulatorScalingMode.md).

### StudioDeviceSimulatorService:RemoveDeviceAsync

Removes a custom device from the catalog.

Removes a custom device.

Errors if the target is a built-in preset.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `deviceId` (`string`) — The unique identifier of the custom device to remove.

**Returns**

- `()`

### StudioDeviceSimulatorService:SetDeviceAsync

Activates the specified device or stops simulation if `"default"` is
passed.

Activates the specified device. Passing `"default"` stops simulation and
is equivalent to calling `StopSimulationAsync`.

Errors in PlayServer mode. Errors if the device ID does not exist.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `deviceId` (`string`) — The unique identifier of the device to activate, or `"default"` to stop simulation.

**Returns**

- `()`

### StudioDeviceSimulatorService:SetOrientationAsync

Sets the simulated screen orientation.

Sets or gets the simulated screen orientation. Accepts Portrait,
LandscapeLeft, or LandscapeRight. Other values will error.

Errors in PlayServer mode.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `orientation` (`ScreenOrientation`) — The target screen orientation. Accepted values are [`Enum.ScreenOrientation.Portrait`](../enums/ScreenOrientation.md), [`Enum.ScreenOrientation.LandscapeLeft`](../enums/ScreenOrientation.md), or [`Enum.ScreenOrientation.LandscapeRight`](../enums/ScreenOrientation.md).

**Returns**

- `()`

### StudioDeviceSimulatorService:SetPixelDensityAsync

Overrides the simulated pixel density in DPI for the current session.

Overrides or returns the simulated pixel density in DPI. Session-level;
cleared on device switch.

This method requires an active device. `SetPixelDensityAsync` also errors
in PlayServer mode.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `density` (`float`) — The pixel density override in DPI. Must be between 72 and 10000.

**Returns**

- `()`

### StudioDeviceSimulatorService:SetResolutionAsync

Overrides the simulated viewport resolution for the current session.

Overrides the simulated viewport resolution or returns the current
resolution as a Vector2. Overrides are session-level and cleared when you
switch devices.

Coordinates are in landscape space: the first parameter maps to the
horizontal axis in landscape, the second to the vertical axis. In
portrait, axes are swapped automatically.

Both methods require an active device. They error if `GetDeviceAsync()`
returns `"default"`. `SetResolutionAsync` also errors in PlayServer mode.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `width` (`int`) — The viewport width in pixels (horizontal axis in landscape orientation). Range: 1 to 7680.
- `height` (`int`) — The viewport height in pixels (vertical axis in landscape orientation). Range: 1 to 4320.

**Returns**

- `()`

### StudioDeviceSimulatorService:SetScalingModeAsync

Sets how the simulated resolution maps to the Studio viewport.

Controls how the simulated resolution maps to the Studio viewport.

- `ScaleToPhysicalSize` scales the viewport to approximate physical device
  size.
- `ActualResolution` renders at exact pixel resolution.
- `FitToWindow` scales to fill the viewport.

Both methods require an active device. `SetScalingModeAsync` also errors
in PlayServer mode.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `mode` (`DeviceSimulatorScalingMode`) — The scaling mode to apply. One of [`Enum.DeviceSimulatorScalingMode.ScaleToPhysicalSize`](../enums/DeviceSimulatorScalingMode.md), [`Enum.DeviceSimulatorScalingMode.ActualResolution`](../enums/DeviceSimulatorScalingMode.md), or [`Enum.DeviceSimulatorScalingMode.FitToWindow`](../enums/DeviceSimulatorScalingMode.md).

**Returns**

- `()`

### StudioDeviceSimulatorService:StopSimulationAsync

Stops the active device simulation.

Stops the active simulation. Prefer this over `SetDeviceAsync("default")`
for clarity.

Errors in PlayServer mode.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `()`

### StudioDeviceSimulatorService:UpdateDeviceAsync

Updates the configuration of an existing custom device.

Updates a custom device's configuration.

Errors if the target is a built-in preset.

- **Tags:** Yields
- **Code samples:** StudioDeviceSimulatorService-UpdateDeviceAsync
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `deviceId` (`string`) — The unique identifier of the custom device to update.
- `config` (`Dictionary`) — A dictionary of device fields to apply. Uses patch semantics: omitted optional fields retain their current values. Same schema as `CreateDeviceAsync()`.

**Returns**

- `()`

## Events

### StudioDeviceSimulatorService.ConfigurationChanged

Fires when the active simulation state changes.

Fires when the active simulation state changes: device switch,
orientation, resolution, pixel density, scaling mode, or user interaction
with the Device Simulator UI. Does not fire for catalog-only operations
such as `CreateDeviceAsync`, `UpdateDeviceAsync` on a non-active device,
`RemoveDeviceAsync` on a non-active device, or `GetDeviceInfoAsync`.

Getter calls inside the handler are async and will yield.

- **Code samples:** StudioDeviceSimulatorService-ConfigurationChanged
- **security:** PluginSecurity
