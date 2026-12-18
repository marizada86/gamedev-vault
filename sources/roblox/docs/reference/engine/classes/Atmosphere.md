---
title: "Atmosphere"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Atmosphere.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Atmosphere.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Atmosphere
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b7f09b92d620aff545c22475fd1d3707ca33fd1c7d555e6c67f9a689d1dd4b5b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Atmosphere

The [`Class.Atmosphere`](Atmosphere.md) object pushes Roblox closer toward realistic
environments where sunlight scatters in different ways depending on density
and other air particle properties.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

Fog properties are hidden when Lighting contains an Atmosphere object.

The **Atmosphere** object pushes Roblox closer toward realistic environments
where sunlight scatters in different ways depending on density and other air
particle properties. It simulates real-world "aerial perspective" and lets you
control light transmission from the background sky through distant objects.
Furthermore, it controls haze and glare conditions, letting you tune a perfect
sunset, foggy afternoon, and more.

See also:

- [Atmospheric Effects](../../../environment/atmosphere.md) for property
  comparisons and example environments.
- [Skybox](../../../environment/skybox.md) for how to change the default
  skybox for games and customize the lighting.
- [Post-Processing Effects](../../../environment/post-processing-effects.md)
  for how post-processing effects can quickly improve a game's visuals with a
  variety of customizable filters.

## Properties

### Atmosphere.Color

Changes the [`Class.Atmosphere`](Atmosphere.md) hue for subtle environmental moods.

A [`Datatype.Color3`](../datatypes/Color3.md) value which changes the [`Class.Atmosphere`](Atmosphere.md) hue for
subtle environmental moods. This is best combined with increased
[`Class.Atmosphere.Haze`](Atmosphere.md) to expand the visible effect.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Atmosphere.Decay

When used with increased [`Class.Atmosphere.Haze`](Atmosphere.md) and
[`Class.Atmosphere.Glare`](Atmosphere.md), defines the hue of the [`Class.Atmosphere`](Atmosphere.md) away
from the sun, gradually falling off from [`Class.Atmosphere.Color`](Atmosphere.md) towards
this value.

Defines the hue of the [`Class.Atmosphere`](Atmosphere.md) away from the sun, gradually
falling off from [`Class.Atmosphere.Color`](Atmosphere.md) towards this value. Must be used
with [`Class.Atmosphere.Haze`](Atmosphere.md) and [`Class.Atmosphere.Glare`](Atmosphere.md) levels higher
than 0 to see any effect.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Atmosphere.Density

Defines the amount of particles in the [`Class.Atmosphere`](Atmosphere.md) and essentially
controls how much in-game objects/terrain will be obscured by them.

Defines the amount of particles in the air. The higher the density, the
more particles and the more in-game objects/terrain will be obscured by
them. Note that density does not **directly** affect the skybox &mdash; it
merely affects in-game objects/terrain and visibility of the skybox
through them.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Atmosphere.Glare

When used with increased [`Class.Atmosphere.Haze`](Atmosphere.md), specifies the glow/glare
of the [`Class.Atmosphere`](Atmosphere.md) around the sun. More glare results in an
increased effect of sunlight cast onto the sky and world.

Specifies the glow/glare of the [`Class.Atmosphere`](Atmosphere.md) around the sun. More
glare results in an increased effect of sunlight cast onto the sky and
world. Must be used with a [`Class.Atmosphere.Haze`](Atmosphere.md) level higher than 0 to
see any effect.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Atmosphere.Haze

Defines the haziness of the [`Class.Atmosphere`](Atmosphere.md) with a visible effect both
above the horizon and into the distance.

Defines the haziness of the [`Class.Atmosphere`](Atmosphere.md) with a visible effect both
above the horizon and into the distance. This can be combined with
[`Class.Atmosphere.Color`](Atmosphere.md) to create environmental moods, like a grey tint
for a polluted alien planet.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Atmosphere.Offset

Controls how light transmits between the camera and the sky background.

Controls how light transmits between the camera and the sky background.
Increase this value to create a horizon silhouette against the sky or
reduce it to blend distant objects into the sky for an endless and
seamless open world.

Offset should be balanced against [`Class.Atmosphere.Density`](Atmosphere.md) and carefully
tested in your place. A low offset may cause "ghosting" where the skybox
can be seen through objects/terrain. This can be corrected by increasing
the offset, which more clearly silhouettes distant objects/terrain against
the sky, but too much offset may reveal level-of-detail "popping" for far
distant terrain and meshes.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### Atmosphere.StartDistance

Sets how far from the camera, in studs, the [`Class.Atmosphere`](Atmosphere.md) fog begins.

Sets how far from the camera, in studs, the [`Class.Atmosphere`](Atmosphere.md) fog begins.
In-game objects/terrain closer than this distance are not obscured by fog.
Beyond it, fog builds up just as it does from the camera when this value
is `0`, so you can keep the foreground clear while distant areas still
fade out at the rate set by [`Class.Atmosphere.Density`](Atmosphere.md).

The default of `0` starts the fog at the camera. Negative values are
clamped to `0`, and values above `100000` have the same effect as
`100000`. This property has no effect when [`Class.Atmosphere.Density`](Atmosphere.md) is
`0`, and it doesn't change how clouds are rendered.

```lua
local Lighting = game:GetService("Lighting")
local atmosphere = Lighting:FindFirstChildOfClass("Atmosphere")

if atmosphere then
	atmosphere.StartDistance = 250
end
```

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment
