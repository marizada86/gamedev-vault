---
title: "Sparkles"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Sparkles.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Sparkles.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Sparkles
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d3e3160a778513bded323aaf3a83c2691caddc99659f587533e39cbf6b9a0ba1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Sparkles

A particle emitter with the visual aesthetic of sparkles.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** Give-Sparkles

## Description

Sparkles is one of several particle-emitting classes. Like other particle
emitters of its kind, Sparkles objects emit particles when parented to a
[`Class.BasePart`](BasePart.md) (such as a [`Class.Part`](Part.md)) or an [`Class.Attachment`](Attachment.md) within such
a [`Class.BasePart`](BasePart.md). Compared to the [`Class.ParticleEmitter`](ParticleEmitter.md) class, Sparkles
lacks many different customization properties and special methods, such as
[`Class.ParticleEmitter.Lifetime`](ParticleEmitter.md) or [`Class.ParticleEmitter:Emit()`](ParticleEmitter.md). It is
useful to create a quick special effect in a pinch; for more detailed work it
is preferable to use a [`Class.ParticleEmitter`](ParticleEmitter.md) instead.

When [`Class.Sparkles.Enabled`](Sparkles.md) is toggled off, particles emit by this object
will continue to render until their lifetime expires. When a Sparkles object's
[`Class.Instance.Parent`](Instance.md) is set to `nil` (and/or [`Class.Instance:Destroy()`](Instance.md)ed),
all particles will instantly disappear. If this effect is not desired, try
hiding the parent object at a far away position, then removing the Sparkles
after a few seconds using [`Class.Debris`](Debris.md) to give the last particles a chance
to expire. This object does not have a [`Class.ParticleEmitter:Clear()`](ParticleEmitter.md) method,
but it is possible to set the [`Class.Instance.Parent`](Instance.md) to `nil` and back to the
exact same object for the same effect.

Sparkles particles are only emitted from the center of [`Class.BasePart`](BasePart.md) to
which they are parented. Parenting a Sparkles object to an [`Class.Attachment`](Attachment.md)
instead allows customization of the particles' start position.

## Properties

### Sparkles.Color

Determines the color of the sparkle particles.

The Color property determines the color of all the particles emit by a
[`Class.Sparkles`](Sparkles.md) object (both existing and future particles). It behaves
similarly to [`Class.ParticleEmitter.Color`](ParticleEmitter.md), except that it is only one
color and not a [`Datatype.ColorSequence`](../datatypes/ColorSequence.md). Sparkles have a natural color
sequence applied which is most apparent when this property is set to
white; sparkles very faintly animate between a subtle green and red.

It should be noted that sparkles have a partial
[`Class.ParticleEmitter.LightEmission`](ParticleEmitter.md) effect, so dark colors tend to
render more transparent and white colors look very bright.

- **Type:** `Color3`
- **Tags:** Hidden, NotReplicated
- **Deprecated:** This property is deprecated in favor of [`Class.Sparkles.SparkleColor`](Sparkles.md),
which does the exact same thing.
- **Code samples:** Give-Sparkles
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

### Sparkles.Enabled

Determines whether sparkles are emit.

The Enabled property, much like [`Class.ParticleEmitter.Enabled`](ParticleEmitter.md),
determines whether sparkle particles are emit. Any particles already emit
will continue to render until their lifetime expires. This property is
useful for keeping pre-made sparkle effects off until they are needed
later. Since sparkle particles are destroyed when the `Sparkle` object's
[`Class.Instance.Parent`](Instance.md) is set to `nil`, this property is useful in
allowing existing particles the opportunity to expire before destroying
the Fire object altogether. See the function below.

- **Type:** `boolean`
- **Code samples:** Give-Sparkles, Sparkles-Enabled
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Sparkles.SparkleColor

Determines the color of the sparkle particles.

This property functions identically to [`Class.Sparkles.Color`](Sparkles.md).

The SparkleColor property determines the color of all the particles emit
by a [`Class.Sparkles`](Sparkles.md) object (both existing and future particles). It
behaves similarly to [`Class.ParticleEmitter.Color`](ParticleEmitter.md), except that it is only
one color and not a [`Datatype.ColorSequence`](../datatypes/ColorSequence.md). Sparkles have a natural
color sequence applied which is most apparent when this property is set to
white; sparkles very faintly animate between a subtle green and red.

It should be noted that sparkles have a partial
[`Class.ParticleEmitter.LightEmission`](ParticleEmitter.md) effect, so dark colors tend to
render more transparent and white colors look very bright.

- **Type:** `Color3`
- **Code samples:** Give-Sparkles
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Sparkles.TimeScale

Controls the speed of the sparkle effect.

A value from 0 to 1 that controls the speed of the sparkle effect. A value
of 1 runs the effect at normal speed, 0.5 runs it at half speed, and 0
freezes the effect.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
