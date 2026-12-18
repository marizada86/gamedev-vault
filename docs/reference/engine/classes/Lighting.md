---
title: "Lighting"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Lighting.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Lighting.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Lighting
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: caecf199cdb942b7b93ac4da6c4e194185fba54b08bbe7384f9c7a7b31df22de
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Lighting

The `Lighting` service controls global lighting in an experience. It includes
a range of adjustable properties that you can use to change how lighting
appears and interacts with other objects.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

The `Lighting` service controls global lighting in an experience. It includes
a range of adjustable properties that you can use to change how lighting
appears and interacts with other objects, as summarized in
[Lighting Properties](../../../environment/lighting.md).

*[image not included]*

`Lighting` may also contain an [`Class.Atmosphere`](Atmosphere.md) object to render realistic
atmospheric effects, including particle density, haze, glare, and color. See
[Atmospheric Effects](../../../environment/atmosphere.md) for details.

*[image not included]*

In addition, `Lighting` (along with [`Class.Workspace.CurrentCamera`](Workspace.md)) may
contain
[post‑processing effects](../../../environment/post-processing-effects.md)
such as [`Class.SunRaysEffect`](SunRaysEffect.md) and [`Class.BlurEffect`](BlurEffect.md).

## Properties

### Lighting.Ambient

The lighting hue applied to areas that are occluded from the sky, such as
indoor areas.

`Ambient` is the lighting hue applied to areas that are occluded from the
sky, such as indoor areas.

`Ambient` defaults to `[0, 0, 0]` (black). As long as the red, green, and
blue channels of this property do not exceed the corresponding channels in
[`OutdoorAmbient`](Lighting.md), the change in hue will be
reserved for areas occluded from the sun/moon.

Note that when [`GlobalShadows`](Lighting.md) is disabled,
there is no distinction between areas occluded from the sky and
non‑occluded areas. In this case,
[`OutdoorAmbient`](Lighting.md) will be ignored and the hue
from the `Ambient` property will be applied everywhere.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.Brightness

The intensity of illumination in the place.

The intensity of illumination in the place.

Changing this value will influence the impact of the light source (sun or
moon) on the place's lighting. Note that [`Ambient`](Lighting.md)
and [`OutdoorAmbient`](Lighting.md) can also be used to
influence how bright a place appears. For example, setting
[`OutdoorAmbient`](Lighting.md) to <Typography
noWrap>`[255, 255, 255]`</Typography> will make the place appear brighter
than its default value of <Typography noWrap>`127, 127, 127`</Typography>
(as it is more white).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.ClockTime

A numerical representation (in hours) of the current time of day used by
`Lighting`.

A numerical representation (in hours) of the current time of day used by
`Lighting`. Note that this property does not correspond with the actual
time of day and will not change during gameplay unless it has been changed
by a script.

For a measure of `Lighting` time formatted as a 24-hour string, use
[`TimeOfDay`](Lighting.md). Changing
[`TimeOfDay`](Lighting.md) or using
[`SetMinutesAfterMidnight()`](Lighting.md) will
also change this property.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Environment

### Lighting.ColorShift_Bottom

The hue represented in light reflected in the opposite surfaces to those
facing the sun or moon.

The hue represented in light reflected in the opposite surfaces to those
facing the sun or moon.

The surfaces of a [`Class.BasePart`](BasePart.md) influenced by `ColorShift_Bottom`
depends on the position and orientation of the [`Class.BasePart`](BasePart.md) relative
to the sun or moon's position. Where the sun is directly overhead a
[`Class.BasePart`](BasePart.md), the shift in color will only apply to the bottom
surface.

This effect can be increased or reduced by altering
[`Brightness`](Lighting.md).

Note that [`ColorShift_Top`](Lighting.md) and
`ColorShift_Bottom` will interact with the
[`Ambient`](Lighting.md) and
[`OutdoorAmbient`](Lighting.md) properties if they are
greater than <Typography noWrap>`[0, 0, 0]`</Typography>. Also note that
the influence of `ColorShift_Bottom` can be very hard to identify when
[`GlobalShadows`](Lighting.md) is enabled (default).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.ColorShift_Top

The hue represented in light reflected from surfaces facing the sun or
moon.

The hue represented in light reflected from surfaces facing the sun or
moon.

The surfaces of a [`Class.BasePart`](BasePart.md) influenced by `ColorShift_Top` depends
on the position and orientation of the [`Class.BasePart`](BasePart.md) relative to the
sun or moon's position. Where the sun is directly overhead a
[`Class.BasePart`](BasePart.md), the shift in color will only apply to the top surface.

This effect can be increased or reduced by altering
[`Brightness`](Lighting.md).

Note that `ColorShift_Top` and
[`ColorShift_Bottom`](Lighting.md) will interact with
the [`Ambient`](Lighting.md) and
[`OutdoorAmbient`](Lighting.md) properties if they are
greater than <Typography noWrap>`[0, 0, 0]`</Typography>.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.EnvironmentDiffuseScale

Ambient light that is derived from the environment.

Ambient light that is derived from the environment with a default of `0`.
This property is similar to [`Ambient`](Lighting.md) and
[`OutdoorAmbient`](Lighting.md) but it's dynamic and can
change according to the sky and time of day. When this property is
increased, it's recommended to decrease [`Ambient`](Lighting.md)
and [`OutdoorAmbient`](Lighting.md) accordingly.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.EnvironmentSpecularScale

Specular light derived from environment.

Specular light derived from environment with a default of `0`. This
property will make smooth objects reflect the environment and it is
especially important to make metal look more realistic.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.ExposureCompensation

The exposure compensation value.

This property determines the exposure compensation amount which applies a
bias to the exposure level of the scene prior to the tonemap step.
Defaults to `0` (no exposure compensation) and has a range from `-5` to
`5`. A value of `1` indicates twice as much exposure and `-1` means half
as much exposure.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Exposure
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.ExtendLightRangeTo120

Unused. Light [`Range`](PointLight.md) is always clamped to 120
studs.

Unused. The maximum [`Range`](PointLight.md) of [`Class.PointLight`](PointLight.md),
[`Class.SpotLight`](SpotLight.md), and [`Class.SurfaceLight`](SurfaceLight.md) objects is always 120 studs;
this property does not change that clamp.

This property is typed as [`Enum.RolloutState`](../enums/RolloutState.md). It is non-scriptable and
hidden in the Studio Properties window.

- **Type:** `RolloutState`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.FogColor

A [`Datatype.Color3`](../datatypes/Color3.md) value giving the hue of `Lighting` fog.

A [`Datatype.Color3`](../datatypes/Color3.md) value giving the hue of `Lighting` fog. Note that fog
properties are hidden when `Lighting` contains an [`Class.Atmosphere`](Atmosphere.md)
object.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Fog
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.FogEnd

The depth from the [`Class.Workspace.CurrentCamera`](Workspace.md), in studs, at which fog
will be completely opaque.

The depth from the [`Class.Workspace.CurrentCamera`](Workspace.md), in studs, at which fog
will be completely opaque. Note that fog properties are hidden when
`Lighting` contains an [`Class.Atmosphere`](Atmosphere.md) object.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Fog
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.FogStart

The depth from the [`Class.Workspace.CurrentCamera`](Workspace.md), in studs, at which fog
begins to show.

The depth from the [`Class.Workspace.CurrentCamera`](Workspace.md), in studs, at which fog
begins to show. Note that fog properties are hidden when `Lighting`
contains an [`Class.Atmosphere`](Atmosphere.md) object.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Fog
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.GeographicLatitude

The geographic latitude, in degrees, of the scene, influencing the result
of `Lighting` time on the position of the sun and moon.

The geographic latitude, in degrees, of the scene, influencing the result
of `Lighting` time on the position of the sun and moon. When calculating
the position of the sun, the earth's tilt is also taken into account.

Changing `GeographicLatitude` will alter the position of the sun at every
[`TimeOfDay`](Lighting.md). If you're looking to obtain the sun
or moon's position, use
[`GetSunDirection()`](Lighting.md) or
[`GetMoonDirection()`](Lighting.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.GlobalShadows

Toggles voxel-based dynamic lighting for the place.

Toggles voxel-based dynamic lighting in the place. When set to `true`,
shadows are rendered in sheltered areas depending on the position of the
sun and moon. The lighting hue applied to these sheltered areas is
determined by the [`Ambient`](Lighting.md) property while the
lighting hue in all other areas is determined by the
[`OutdoorAmbient`](Lighting.md) property.

When `false`, shadows are not drawn and no distinction is made between
indoor and outdoor areas. As a result, the
[`Ambient`](Lighting.md) property determines the lighting hue and
[`OutdoorAmbient`](Lighting.md) will do nothing.

Shadows are calculated using a voxel system and each lighting voxel is
4&times;4&times;4 studs. This means objects need to be larger than
4&times;4&times;4 studs to display a realistic shadow. Shadows are also
recalculated when [`BaseParts`](BasePart.md) are moving.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.LightingStyle

The artistic intent behind lighting in the experience.

`LightingStyle` indicates the artistic intent behind lighting in the
experience, as an [`Enum.LightingStyle`](../enums/LightingStyle.md) option. [`Enum.LightingStyle.Soft`](../enums/LightingStyle.md)
is the stylized look; [`Enum.LightingStyle.Realistic`](../enums/LightingStyle.md) is the naturalistic
look. The actual shadowing path also depends on
[`PrioritizeLightingQuality`](Lighting.md) (for
example, Soft with that property enabled uses shadow maps rather than
voxel lighting).

- **Type:** `LightingStyle`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.OutdoorAmbient

The lighting hue applied to outdoor areas.

`OutdoorAmbient` is the lighting hue applied to outdoor areas.

`OutdoorAmbient` defaults to `[127, 127, 127]`. As long as the red, green,
and blue channels of [`Ambient`](Lighting.md) do not exceed the
corresponding channels in `OutdoorAmbient`, the hue of the lighting in
outdoor areas will be determined by this property.

The effective `OutdoorAmbient` value is clamped to be greater than or
equal to [`Ambient`](Lighting.md) in all channels, meaning that if
a channel of [`Ambient`](Lighting.md) exceeds its corresponding
`OutdoorAmbient` channel, the hue of [`Ambient`](Lighting.md) will
begin to apply to outdoor areas.

Note that when [`GlobalShadows`](Lighting.md) is disabled,
there is no distinction between areas occluded from the sky and
non‑occluded areas. In this case, `OutdoorAmbient` will be ignored and the
hue from the [`Ambient`](Lighting.md) property will be applied
everywhere.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.Outlines

Determines whether outlines are enabled or disabled in a place.

This property determines whether outlines are enabled or disabled in a
place.

Outlines can be disabled on a global basis, using this `Lighting`
property, or alternatively on a surface-by-surface basis for
[`BaseParts`](BasePart.md) using [`Enum.SurfaceType`](../enums/SurfaceType.md).

Although this property can be set by scripts, it recommended this property
is set in Roblox Studio prior to publishing the place.

- **Type:** `boolean`
- **Tags:** Deprecated
- **Deprecated:** This item is no longer supported as the outlines feature was removed from
the Roblox platform.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.PrioritizeLightingQuality

Indicates whether you prefer lighting/shading quality or view distance to
scale down first.

This property indicates whether you prefer lighting/shading quality or
view distance to scale down first. As the rendering quality level reduces,
a setting of `true` prioritizes features such as advanced shadows and
high‑quality shaders at closer distances, while a setting of `false`
prioritizes view distance.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.ShadowColor

This is supposed to change the color of player shadows, but currently
doesn't do anything.

This is supposed to change the color of player shadows, but currently
doesn't do anything.

- **Type:** `Color3`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This item is deprecated and has no current functionality. Do not use it
for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Environment

### Lighting.ShadowSoftness

Controls how blurry the shadows are.

Controls how blurry the shadows are with a default of `0.2`. This property
only works when [`Technology`](Lighting.md) mode is
[`ShadowMap`](../enums/Technology.md) or [`Future`](../enums/Technology.md) and the device is
capable of rendering shadow maps.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.Technology

Determines the lighting system for rendering the 3D world. Non-scriptable.

Determines the lighting system for rendering the 3D world. This property
is non‑scriptable and only modifiable in Studio.

- **Type:** `Technology`
- **Tags:** Deprecated
- **Deprecated:** This property has been superseded by
[`LightingStyle`](Lighting.md) which determines the artistic
intent behind lighting, and
[`PrioritizeLightingQuality`](Lighting.md) which
indicates whether you prefer lighting/shading quality or view distance to
scale down first.
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Lighting.TimeOfDay

A 24-hour string representation of the current time of day used by
`Lighting`.

A 24-hour string representation of the current time of day used by
`Lighting`. For example:

```lua
local Lighting = game:GetService("Lighting")

Lighting.TimeOfDay = "11:00" -- Set time of day to 11:00 AM
Lighting.TimeOfDay = "21:30" -- Set time of day to 9:30 PM
```

Note that this property does not correspond with the real-world time of
day and will not change during gameplay unless it has been changed by a
script.

For a numeric measure of `Lighting` time, use
[`ClockTime`](Lighting.md). Changing
[`ClockTime`](Lighting.md) or using
[`SetMinutesAfterMidnight()`](Lighting.md) will
also change this property.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

## Methods

### Lighting:GetMinutesAfterMidnight

Returns the number of minutes that have passed after midnight for the
purposes of lighting.

Returns the number of minutes that have passed after midnight for the
purposes of lighting. This number will be nearly identical to
[`ClockTime`](Lighting.md) multiplied by `60`.

Note that this number will not always be equal to the value given in
[`SetMinutesAfterMidnight()`](Lighting.md) as it
returns minutes after midnight in the current day.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Environment

**Returns**

- `double` — The number of minutes after midnight.

### Lighting:getMinutesAfterMidnight

- **Tags:** Deprecated
- **Deprecated:** This method is a deprecated variant of
[`Class.Lighting:GetMinutesAfterMidnight()`](Lighting.md) which should be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Environment

**Returns**

- `double`

### Lighting:GetMoonDirection

Returns a [`Datatype.Vector3`](../datatypes/Vector3.md) representing the direction of the moon.

Returns a [`Datatype.Vector3`](../datatypes/Vector3.md) representing the direction of the moon from
the position <Typography noWrap>`(0, 0, 0)`</Typography>. Note that when
the moon has "set" and is no longer visible, the [`Datatype.Vector3`](../datatypes/Vector3.md)
returned by this method will continue to point towards the moon below the
horizon.

[`GetSunDirection()`](Lighting.md) is a variant of this
method for obtaining the direction of the sun.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Environment

**Returns**

- `Vector3` — [`Datatype.Vector3`](../datatypes/Vector3.md) representing the direction of the moon.

### Lighting:GetMoonPhase

Returns the moon's current phase.

Returns the moon's current phase. There is no way to change the moon's
phase so this will always return `0.75`.

- **Deprecated:** There is currently no way to change the moon's phase, and thus this method
should not be used.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Environment

**Returns**

- `float`

### Lighting:GetSunDirection

Returns a [`Datatype.Vector3`](../datatypes/Vector3.md) representing the direction of the sun.

Returns a [`Datatype.Vector3`](../datatypes/Vector3.md) representing the direction of the sun from
the position <Typography noWrap>`(0, 0, 0)`</Typography>. Note that when
the sun has "set" and is no longer visible, the [`Datatype.Vector3`](../datatypes/Vector3.md)
returned by this method will continue to point towards the sun below the
horizon.

[`GetMoonDirection()`](Lighting.md) is a variant of
this method for obtaining the direction of the moon.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Environment

**Returns**

- `Vector3` — [`Datatype.Vector3`](../datatypes/Vector3.md) representing the direction of the sun.

### Lighting:SetMinutesAfterMidnight

Sets [`TimeOfDay`](Lighting.md) and
[`ClockTime`](Lighting.md) to the given number of minutes after
midnight.

Sets [`TimeOfDay`](Lighting.md) and
[`ClockTime`](Lighting.md) to the given number of minutes after
midnight.

This method allows a numerical value to be used, for example in a
day/night cycle [`Class.Script`](Script.md), without the need to convert to a string in
the format required by [`TimeOfDay`](Lighting.md). It also
allows values greater than 24 hours to be given that correspond to times
in the next day.

The following code sample includes a simple day/night cycle script. The
speed of time and the initial time can be changed using the `TIME_SPEED`
and `START_TIME` parameters.

- **Code samples:** Lighting-SetMinutesAfterMidnight
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Environment

**Parameters**

- `minutes` (`double`) — The number of minutes after midnight.

**Returns**

- `()`

### Lighting:setMinutesAfterMidnight

- **Tags:** Deprecated
- **Deprecated:** This method is a deprecated variant of
[`Class.Lighting:SetMinutesAfterMidnight()`](Lighting.md) which should be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Environment

**Parameters**

- `minutes` (`double`)

**Returns**

- `()`

## Events

### Lighting.LightingChanged

This event fires when a `Lighting` property is changed or a [`Class.Sky`](Sky.md) is
added or removed from `Lighting`.

This event fires when a `Lighting` property is changed or a [`Class.Sky`](Sky.md) is
added or removed from `Lighting`. See the `skyChanged` parameter for when
that flag is `true` versus `false`. Some Lighting property changes never
fire this event:

- Changing [`GlobalShadows`](Lighting.md) will not fire this
  event.
- Changing fog properties [`FogColor`](Lighting.md),
  [`FogStart`](Lighting.md), or [`FogEnd`](Lighting.md)
  will not fire this event.

In cases where this behavior is not desired, the [`Class.Object.Changed`](Object.md)
event or [`Class.Object:GetPropertyChangedSignal()`](Object.md) method can be used.

- **security:** None
- **capabilities:** Environment

**Parameters**

- `skyChanged` (`boolean`) — `true` when a [`Class.Sky`](Sky.md) is added or removed, or when a Sky property other than [`Class.Sky.SkyboxOrientation`](Sky.md) changes. `false` for Lighting property changes, Atmosphere property changes, and SkyboxOrientation changes.
