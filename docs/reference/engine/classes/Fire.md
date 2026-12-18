---
title: "Fire"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Fire.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Fire.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Fire
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2ffcbaf0a161a1c6d6910bca290eb76c5876830a7edd850223d19472be0bb4c3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Fire

A preconfigured particle emitter with the visual aesthetic of fire.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** Lighting-Torches, Toggle-Fire-Effect

## Description

[`Class.Fire`](Fire.md) is one of several preconfigured particle-emitting classes,
alongside [`Class.Smoke`](Smoke.md), [`Class.Sparkles`](Sparkles.md), and others. Like the others, it
emits particles when parented to a [`Class.BasePart`](BasePart.md) or an [`Class.Attachment`](Attachment.md)
while [`Enabled`](Fire.md). This object is useful to create a quick
visual effect for fire, but for more detailed work it's recommended that you
use a [`Class.ParticleEmitter`](ParticleEmitter.md) instead.

Particles emit from the center of the parent in an upward (**+Y**) direction,
but a negative [`Heat`](Fire.md) value may be used to emit particles
downward (**-Y**). Using an [`Class.Attachment`](Attachment.md) as the parent instead of a
[`Class.BasePart`](BasePart.md) allows for the emission position/direction to be modified by
changing the [`Class.Attachment.CFrame`](Attachment.md) or related properties.

[`Class.Fire`](Fire.md) objects consist of two emitters, each affected in various ways by
the [`Size`](Fire.md), [`Heat`](Fire.md), [`Color`](Fire.md),
and [`SecondaryColor`](Fire.md) properties. Particles which
emit from the smaller, secondary emitter have a significantly longer lifetime
(and rise farther) than those emitted by the primary emitter.

When [`Enabled`](Fire.md) is off, existing particles continue to
render until they expire. However, if the [`Class.Fire`](Fire.md) object's
[`Parent`](Instance.md) is set to `nil`, all existing particles
immediately disappear, similar to the behavior of
[`Class.ParticleEmitter:Clear()`](ParticleEmitter.md).

[`Class.Fire`](Fire.md) objects emit no light on their own. To help create a cohesive
environment around a burning object, try adding a [`Class.PointLight`](PointLight.md) with an
orange [`Color`](Light.md).

## Properties

### Fire.Color

Determines the color of the primary (outer) flame particles.

This property determines the color of the larger particles emitted by a
[`Class.Fire`](Fire.md) object. It is essentially the color of the outer portion of
the flame.

In general, the cooler flames are on the outside of a fire. Therefore,
fire looks more realistic if the outer portions are red or orange-yellow.
A fire that is bright all throughout doesn't look very realistic, so avoid
setting this property to yellow or white.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Fire.Enabled

Determines whether flame particles are emit.

This property, much like [`Class.ParticleEmitter.Enabled`](ParticleEmitter.md), determines
whether flame particles are emitted. Any particles already emitted will
continue to render until their lifetime expires.

Since all fire particles are destroyed when the [`Class.Fire`](Fire.md) object's
[`Parent`](Instance.md) is set to `nil`, this property is useful in
allowing existing particles the opportunity to expire before destroying
the [`Class.Fire`](Fire.md) object altogether (see the code example below).

- **Type:** `boolean`
- **Code samples:** Fire-Enabled
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Fire.Heat

Determines the velocity at which particles are emit.

This property determines how fast particles are emitted from the
[`Class.Fire`](Fire.md) object. It is limited to the range of `-25` to `25`
inclusive. Positive values are in the top (**+Y**) direction of the parent
[`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md), while negative values are in the
downward (**-Y**) direction. It also affects the
[`Class.ParticleEmitter.Acceleration`](ParticleEmitter.md) of the inner particles.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

### Fire.LocalTransparencyModifier

A multiplier for the [`Class.Fire`](Fire.md) object's transparency that is only
visible to the local client.

This property is a multiplier for the [`Class.Fire`](Fire.md) object's transparency
that is only visible to the local client. It does not replicate from
client to server and is useful for when the object should appear
differently for a specific client.

- **Type:** `float`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

### Fire.SecondaryColor

Determines the color of the of the secondary (inner) flame particles.

This property determines the color of the smaller particles emitted by a
[`Class.Fire`](Fire.md) object. It is essentially the color of the inner portion of
the flame.

Note that the inner particles use a [`Class.ParticleEmitter.LightEmission`](ParticleEmitter.md)
of `1`, so darker colors will instead cause the particles to appear
transparent, and black will stop rendering inner particles altogether.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Fire.Size

Determines the size of the flame particles.

This property determines the size of the flame particles. It must be in
the range of `2` to `30`. Unlike [`Class.ParticleEmitter.Size`](ParticleEmitter.md), the actual
size of the flames will not match 1:1 with the equivalent size in studs;
it is somewhat smaller.

If you add a [`Class.PointLight`](PointLight.md) as a sibling to the [`Class.Fire`](Fire.md) object to
generate light, try setting the light's
[`Brightness`](PointLight.md) and
[`Range`](PointLight.md) proportional to this property so that
larger flames produce more light.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

### Fire.size

- **Type:** `float`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is a deprecated variant of [`Class.Fire.Size`](Fire.md) which should be
used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

### Fire.TimeScale

Controls the speed of the particle effect.

A value between `0` and `1` than controls the speed of the particle
effect. `1` runs at normal speed, `0.5` runs at half speed, and `0`
freezes time.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
