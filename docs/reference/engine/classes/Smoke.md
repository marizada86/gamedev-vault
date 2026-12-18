---
title: "Smoke"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Smoke.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Smoke.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Smoke
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 21816e30108a250581646e7a9740929d957cb9f68ff63e8473a6bfcc7e5d9cc1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Smoke

A particle emitter with the visual aesthetic of smoke.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** Add-Smoke-to-Fire

## Description

Smoke is one of several particle-emitting classes. Like other particle
emitters of its kind, Smoke objects emit particles when parented to a
[`Class.BasePart`](BasePart.md) (such as a [`Class.Part`](Part.md)) or an [`Class.Attachment`](Attachment.md) within such
a [`Class.BasePart`](BasePart.md). Compared to the [`Class.ParticleEmitter`](ParticleEmitter.md) class, Smoke lacks
many different customization properties and special methods, such as
[`Class.ParticleEmitter.Lifetime`](ParticleEmitter.md) or [`Class.ParticleEmitter:Emit()`](ParticleEmitter.md). It is
useful to create a quick special effect in a pinch; for more detailed work it
is preferable to use a [`Class.ParticleEmitter`](ParticleEmitter.md) instead.

When [`Class.Smoke.Enabled`](Smoke.md) is toggled off, particles emit by this object will
continue to render until their lifetime expires. When a Smoke object's
[`Class.Instance.Parent`](Instance.md) is set to `nil` (and/or [`Class.Instance:Destroy()`](Instance.md)ed),
all particles will instantly disappear. If this effect is not desired, try
hiding the parent object at a far away position, then removing the Smoke after
a few seconds using [`Class.Debris`](Debris.md) to give the last particles a chance to
expire. This object does not have a [`Class.ParticleEmitter:Clear()`](ParticleEmitter.md) method,
but it is possible to set the [`Class.Instance.Parent`](Instance.md) to `nil` and back to the
exact same object for the same effect.

Smoke particles are only emitted from the center of [`Class.BasePart`](BasePart.md) to which
they are parented. Parenting a Smoke object to an [`Class.Attachment`](Attachment.md) instead
allows customization of the particles' start position.

## Properties

### Smoke.Color

Determines the color of the smoke particles.

The Color property determines the color of all the particles emit by a
[`Class.Smoke`](Smoke.md) object (both existing and future particles). It behaves
similarly to [`Class.ParticleEmitter.Color`](ParticleEmitter.md), except that it is only one
color and not a [`Datatype.ColorSequence`](../datatypes/ColorSequence.md). A color of white with some
[`Class.Smoke.Opacity`](Smoke.md) makes for a nice fog effect, and a very opaque black
color can compliment a [`Class.Fire`](Fire.md) object nicely.

- **Type:** `Color3`
- **Code samples:** Add-Smoke-to-Fire
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Smoke.Enabled

Determines whether smoke particles emit.

The Enabled property, much like [`Class.ParticleEmitter.Enabled`](ParticleEmitter.md),
determines whether smoke particles are emitted. Any particles already emit
will continue to render until their lifetime expires. This property is
useful for keeping pre-made smoke effects off until they are needed later.
Since smoke particles are destroyed when the [`Class.Smoke`](Smoke.md) object's
[`Class.Instance.Parent`](Instance.md) is set to `nil`, this property is useful in
allowing existing particles the opportunity to expire before destroying
the Fire object altogether. See the function below.

- **Type:** `boolean`
- **Code samples:** Add-Smoke-to-Fire, Smoke-Enabled
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Smoke.Opacity

Determines how opaque smoke particles render.

Opacity determines the opaqueness of the smoke particles. It must be in
the range [0, 1]. This property works **inversely** in comparison to a
part's [`Class.BasePart.Transparency`](BasePart.md) or ParticleEmitter's
[`Class.ParticleEmitter.Transparency`](ParticleEmitter.md): a value of 0 is completely
invisible, 1 is completely visible.

The texture that Roblox uses for [`Class.Smoke`](Smoke.md) particles is partially
transparent, so setting this property to 1 still yields transparency in
rendered smoke.

- **Type:** `float`
- **Tags:** NotReplicated
- **Code samples:** Add-Smoke-to-Fire
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

### Smoke.RiseVelocity

Determines the velocity of the smoke particles.

RiseVelocity behaves similarly to [`Class.ParticleEmitter.Speed`](ParticleEmitter.md) and
[`Class.Fire.Heat`](Fire.md): it determines how fast the smoke particles move during
their lifetime. It must be in the range [-25, 25]. Negative values will
cause particles to emit in the bottom (-Y) direction of the parent
[`Class.BasePart`](BasePart.md).

When using a [`Class.Smoke`](Smoke.md) effect to create fog, set this property to 0.
For large smoke effects, make the rise subtle (2 to 8). For chimneys and
smokestacks, higher values are appropriate.

- **Type:** `float`
- **Tags:** NotReplicated
- **Code samples:** Add-Smoke-to-Fire
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

### Smoke.Size

Determines the size of newly emit smoke particles.

The Size property of [`Class.Smoke`](Smoke.md) determines the size of the newly emit
smoke particles. Unlike [`Class.Smoke.Color`](Smoke.md), this property will not change
the size of existing particles. It must be in the range [0.1, 100]. Unlike
[`Class.ParticleEmitter.Size`](ParticleEmitter.md), this property is only a number (not a
[`Datatype.NumberSequence`](../datatypes/NumberSequence.md)). Also note also that the size of the particles
is not 1-to-1 with studs; in fact, the size of the smoke particle is more
than twice as large. At the largest size, smoke particles can render
larger than 200 studs wide!

- **Type:** `float`
- **Tags:** NotReplicated
- **Code samples:** Add-Smoke-to-Fire
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

### Smoke.TimeScale

Value between 0-1 that controls the speed of the particle effect.

A value between 0-1 than controls the speed of the particle effect. At 1
it runs at normal speed, at 0.5 it runs at half speed, and at 0 it freezes
time.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
