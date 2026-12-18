---
title: "Sky"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Sky.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Sky.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Sky
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4d017f419db7a13be033ef441062263e2788b96d8d8cb016258f73c9763eb533
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Sky

Changes the default appearance of the experience's sky.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

The `Sky` object, when placed inside [`Class.Lighting`](Lighting.md), changes the default
appearance of the experience's sky. This object's
[skybox](../../../environment/skybox.md) is composed of six sides, like a
cube. Rotation of the skybox can be changed through
[`SkyboxOrientation`](Sky.md).

The skybox sun, moon, and other celestial objects remain visible unless you
turn off the [`CelestialBodiesShown`](Sky.md) property.
By adjusting the [`StarCount`](Sky.md) property, you can change how
many stars appear in the sky at night.

This object can also be used as a cubemap for reflections in
[`ViewportFrames`](ViewportFrame.md), in which case only the [`Class.Sky`](Sky.md)
object's six‑side `Skybox[…]` properties are used. For details, see
[viewport frames](../../../ui/viewport-frames.md).

## Properties

### Sky.CelestialBodiesShown

Sets whether the sun, moon, and stars will render in the skybox.

Determines whether the sun, moon, and stars are rendered in the skybox.
Defaults to `true`. When set to `false`, the sun, moon, and stars are
hidden, regardless of the values of other properties.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.MoonAngularSize

The perceived angular size of the moon while using this skybox, in
degrees. Defaults to `11` and is clamped to the range `[0, 60]`.

The perceived angular size of the moon while using this skybox, measured
in degrees.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.MoonTextureContent

The image displayed for the moon while using this skybox.

The [`Datatype.Content`](../datatypes/Content.md) image displayed for the moon while using this
skybox. Defaults to `rbxasset://sky/moon.jpg`.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.MoonTextureId

The texture of the moon while using this skybox.

The texture asset ID for the moon while using this skybox. Defaults to
`rbxasset://sky/moon.jpg`.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxBackContent

The image displayed on the back surface of the skybox.

The [`Datatype.Content`](../datatypes/Content.md) image displayed on the back surface of the skybox.
Defaults to `rbxasset://textures/sky/sky512_bk.tex`.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxBk

The URL link to a picture for the back surface of the sky.

The texture asset ID for the back surface of the skybox. Defaults to
`rbxasset://textures/sky/sky512_bk.tex`.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxDn

Asset ID for the bottom surface of the skybox.

The texture asset ID for the bottom surface of the skybox. Defaults to
`rbxasset://textures/sky/sky512_dn.tex`.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxDownContent

The image displayed on the bottom surface of the skybox.

The [`Datatype.Content`](../datatypes/Content.md) image displayed on the bottom surface of the
skybox. Defaults to `rbxasset://textures/sky/sky512_dn.tex`.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxFrontContent

The image displayed on the front surface of the skybox.

The [`Datatype.Content`](../datatypes/Content.md) image displayed on the front surface of the skybox.
Defaults to `rbxasset://textures/sky/sky512_ft.tex`.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxFt

Asset ID for the front surface of the skybox.

The texture asset ID for the front surface of the skybox. Defaults to
`rbxasset://textures/sky/sky512_ft.tex`.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxLeftContent

The image displayed on the left surface of the skybox.

The [`Datatype.Content`](../datatypes/Content.md) image displayed on the left surface of the skybox.
Defaults to `rbxasset://textures/sky/sky512_lf.tex`.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxLf

Asset ID for the left surface of the skybox.

The texture asset ID for the left surface of the skybox. Defaults to
`rbxasset://textures/sky/sky512_lf.tex`.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxOrientation

Angle of the skybox, in degrees, with rotation order of **Y**, **X**,
**Z**.

Changes the orientation of the skybox surfaces. This property takes a
[`Datatype.Vector3`](../datatypes/Vector3.md) of degree values in the typical **XYZ** order, but
applies rotation **first** around the **Y** axis. After applying the Y
axis rotation, the orientation is applied to the **X** and **Z** axes to
allow for predictable control over complex movements. Your camera and
object orientation can affect how this rotation appears to be applied.

An easy way to script an orientation animation is to spin around the **Y**
axis (keeping the horizon level), then tilt this axis by setting **X** and
**Z** to a fixed value:

```lua
local Lighting = game:GetService("Lighting")
local RunService = game:GetService("RunService")

local sky = Lighting:FindFirstChild("Sky")

local ROTATION_SPEED = 5  -- In degrees per second

RunService.Heartbeat:Connect(function(deltaTime)
	sky.SkyboxOrientation = Vector3.new(
		30,
		(sky.SkyboxOrientation.Y + ROTATION_SPEED * deltaTime) % 360,
		0
	)
end)
```

See [here](../../../environment/skybox.md#orientation) for further info
and limitations.

- **Type:** `Vector3`
- **Code samples:** Skybox-Orientation
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxRightContent

The image displayed on the right surface of the skybox.

The [`Datatype.Content`](../datatypes/Content.md) image displayed on the right surface of the skybox.
Defaults to `rbxasset://textures/sky/sky512_rt.tex`.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxRt

Asset ID for the right surface of the skybox.

The texture asset ID for the right surface of the skybox. Defaults to
`rbxasset://textures/sky/sky512_rt.tex`.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxUp

Asset ID for the top surface of the skybox.

The texture asset ID for the top surface of the skybox. Defaults to
`rbxasset://textures/sky/sky512_up.tex`.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SkyboxUpContent

The image displayed on the top surface of the skybox.

The [`Datatype.Content`](../datatypes/Content.md) image displayed on the top surface of the skybox.
Defaults to `rbxasset://textures/sky/sky512_up.tex`.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.StarCount

How many stars are shown in the skybox.

How many stars are shown in the skybox. Only works if
[`CelestialBodiesShown`](Sky.md) is `true`.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SunAngularSize

The perceived angular size of the sun while using this skybox, in degrees.

The perceived angular size of the sun while using this skybox, in degrees.
Defaults to `21` and is clamped to the range `[0, 60]`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SunTextureContent

The image displayed for the sun while using this skybox.

The [`Datatype.Content`](../datatypes/Content.md) image displayed for the sun while using this
skybox. Defaults to `rbxasset://sky/sun.jpg`.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Sky.SunTextureId

The texture of the sun while using this skybox.

The texture asset ID for the sun while using this skybox. Defaults to
`rbxasset://sky/sun.jpg`.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment
