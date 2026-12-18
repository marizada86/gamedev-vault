---
title: "ParticleEmitter2D"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ParticleEmitter2D.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ParticleEmitter2D.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ParticleEmitter2D
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6b267506f3a5956c007266247b72840d365b232f8877916079fcb7d545b2df23
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ParticleEmitter2D

A special object that emits customizable 2D particles from a
[`Class.GuiObject`](GuiObject.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

A `ParticleEmitter2D` is a special object that emits customizable 2D particles
for use in UI. To emit and render particles, it must be parented to a
[`Class.GuiObject`](GuiObject.md), such as within a [`Class.ScreenGui`](ScreenGui.md), [`Class.SurfaceGui`](SurfaceGui.md), or
[`Class.BillboardGui`](BillboardGui.md). Particles spawn from the very top layer of the parent
[`Class.GuiObject`](GuiObject.md), above its strokes and inset shadows.

Particles emit automatically when the emitter is
[`Enabled`](ParticleEmitter2D.md) with a non-zero
[`Rate`](ParticleEmitter2D.md), or manually when the
[`Emit`](ParticleEmitter2D.md) method is called. By default, particles
emit upward in the parent's local canvas direction. The parent's rotation is
inherited and combined with
[`EmissionAngle`](ParticleEmitter2D.md) and
[`SpreadAngle`](ParticleEmitter2D.md) to vary the emission
direction further. With a non-zero [`Speed`](ParticleEmitter2D.md),
particles are set in motion in that direction.

Several properties, including [`Size`](ParticleEmitter2D.md),
[`Speed`](ParticleEmitter2D.md), and
[`Acceleration`](ParticleEmitter2D.md), are measured in **offset
units**, the logical pixel offset component of a [`Datatype.UDim2`](../datatypes/UDim2.md) and the same
units used by [`Class.GuiObject.Size`](GuiObject.md) and [`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md). This
differs from [`EmissionOffset`](ParticleEmitter2D.md) and
[`EmissionSpread`](ParticleEmitter2D.md) which are scalar
fractions of the [`Class.GuiObject`](GuiObject.md) parent's own size rather than fixed offset
units.

During the [`Lifetime`](ParticleEmitter2D.md) of the particles, they
can change appearance according to the [`Color`](ParticleEmitter2D.md)
and [`Size`](ParticleEmitter2D.md). Their motion can change over time
according to the [`Drag`](ParticleEmitter2D.md) and
[`Acceleration`](ParticleEmitter2D.md) properties, and they can
also move as their parent moves when they are
[`LockedToParent`](ParticleEmitter2D.md).

## Properties

### ParticleEmitter2D.Acceleration

Determines the canvas-axis acceleration of all active particles, measured
in offset units per second squared.

The `Acceleration` property determines how the
[`Speed`](ParticleEmitter2D.md) of particles changes over their
lifetime. It is defined using a [`Datatype.Vector2`](../datatypes/Vector2.md) to determine the
acceleration on the [`Class.GuiObject`](GuiObject.md) parent's local **X**/**Y** canvas
axes, measured in offset units per second squared. When changed, this
property affects all particles emitted by the emitter, both current and
future.

Acceleration will slow particles down if the vector points in the opposite
direction in which they are emitted. Otherwise, it will speed them up.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Motion
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.Blend

Determines the blending of particle colors with the colors behind them.

The `Blend` property determines the blending of the
[`TextureContent`](ParticleEmitter2D.md) colors with the
colors behind them, the same role
[`LightEmission`](ParticleEmitter.md) plays on
[`Class.ParticleEmitter`](ParticleEmitter.md). A value of `0` uses normal blending mode while a
value of `1` uses additive blending. When changed, this property instantly
affects all particles owned by the emitter, both current and future.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.Brightness

Scales the brightness of all active particles.

The `Brightness` property scales the brightness of all active particles.
Values above `1` can be used to make particles appear to glow brighter
than fully opaque white.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.Color

Determines the color of all active particles over their individual
lifetimes.

The `Color` property determines the color of all active particles over
their individual lifetimes. The color applies to the
[`TextureContent`](ParticleEmitter2D.md) when rendering and
it uses the texture alpha along with the emitter's
[`Transparency`](ParticleEmitter2D.md).

Changing this property affects all particles emitted by the emitter, both
current and future.

When this property uses a gradient [`Datatype.ColorSequence`](../datatypes/ColorSequence.md), a particle's
present color is determined by linearly interpolating on the sequence
using the particle's age and its total lifetime. For example, if a
particle spawned 2 seconds ago and has a 4 second lifetime, the color will
be whatever is 50% of the way through the [`Datatype.ColorSequence`](../datatypes/ColorSequence.md).

- **Type:** `ColorSequence`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.Drag

Determines the rate at which particles will lose half their speed through
exponential decay.

The `Drag` property determines the rate in seconds at which individual
particles will lose half their speed via exponential decay. Drag is
applied by scaling the expected velocity from
[`Speed`](ParticleEmitter2D.md). Setting this property to a negative
value will cause particles' velocities to grow exponentially.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Motion
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.EmissionAngle

Determines the canvas-space angle, in degrees, that particles are emitted
towards.

The `EmissionAngle` property determines the angle, in degrees, that
particles are emitted towards within the plane of the parent
[`Class.GuiObject`](GuiObject.md). This angle is combined with the parent's own rotation,
so rotating the parent also rotates the emission direction.
[`SpreadAngle`](ParticleEmitter2D.md) further randomizes the
emission direction around this angle.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.EmissionMode

Determines whether particles emit from a single point or from the bounds
of the parent [`Class.GuiObject`](GuiObject.md).

The `EmissionMode` property determines the region of the parent
[`Class.GuiObject`](GuiObject.md) that particles emit from. It can be any value of the
[`Enum.ParticleEmitter2DEmissionMode`](../enums/ParticleEmitter2DEmissionMode.md) enum:

- [`Point`](../enums/ParticleEmitter2DEmissionMode.md) &ndash; Particles emit from a
  single point at the center of the [`Class.GuiObject`](GuiObject.md), or from an ellipse
  around it if [`EmissionSpread`](ParticleEmitter2D.md) is
  increased.
- [`BoundingBox`](../enums/ParticleEmitter2DEmissionMode.md) &ndash; Particles emit
  from anywhere within the bounds of the [`Class.GuiObject`](GuiObject.md).

[`EmissionSpread`](ParticleEmitter2D.md) further adjusts
the size of the point or bounding box emission region, and
[`EmissionOffset`](ParticleEmitter2D.md) shifts it from the
[`Class.GuiObject`](GuiObject.md) parent's center.

- **Type:** `ParticleEmitter2DEmissionMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.EmissionOffset

Determines the scalar translation of the particle emission region from the
center of the parent [`Class.GuiObject`](GuiObject.md).

The `EmissionOffset` property determines the scalar translation of the
particle emission region from the center of the parent [`Class.GuiObject`](GuiObject.md).
It is a scalar translation, meaning the actual pixel offset is determined
by the [`AbsoluteSize`](GuiBase2d.md) of the parent
[`Class.GuiObject`](GuiObject.md). For example, a value of `(1, 0)` shifts the emission
region horizontally to the right by a distance equal to the parent
object's size.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.EmissionSpread

Determines the size of the particle emission region, in addition to the
[`Class.GuiObject`](GuiObject.md) parent's bounds.

The `EmissionSpread` property determines the size of the particle emission
region, depending on [`EmissionMode`](ParticleEmitter2D.md):

- For [`BoundingBox`](../enums/ParticleEmitter2DEmissionMode.md), it adds to the
  width and height of the [`Class.GuiObject`](GuiObject.md) parent's bounding box.
- For [`Point`](../enums/ParticleEmitter2DEmissionMode.md), it adds to the width and
  height of an ellipse centered on the emission point. A value of `(0, 0)`
  results in true point emission.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.Enabled

Determines if particles emit from the emitter.

The `Enabled` property determines if particles emit from the emitter.
Setting this to `false` stops further particles from spawning, but any
existing particles remain active until they expire. This property is
useful when you have a pre-made particle effect that you want to remain
disabled until you need it to emit particles.

If you want to clear all particles from a disabled emitter, call
[`Clear()`](ParticleEmitter2D.md). Then, if desired, call
[`Emit()`](ParticleEmitter2D.md) on the emitter to emit and render
particles.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.FlipbookBlendFrames

Determines whether the flipbook frames are blended between.

The `FlipbookBlendFrames` property determines whether the frames in the
flipbook texture are blended between using a linear crossfade, or swapped
instantly.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Flipbook
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.FlipbookFramerate

Determines how fast the flipbook texture animates in frames per second.

The `FlipbookFramerate` property determines how fast the flipbook texture
animates in frames per second. You can set a minimum and maximum range to
randomize the framerate of the flipbook, with a maximum of 30 frames per
second.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Flipbook
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.FlipbookLayout

Determines the layout of the flipbook texture.

The `FlipbookLayout` property determines the layout of the texture. It can
be any value of the [`Enum.ParticleFlipbookLayout`](../enums/ParticleFlipbookLayout.md) enum:

- [`None`](../enums/ParticleFlipbookLayout.md) — Disable flipbook features and use
  the texture as a single static texture over the particle's lifetime.
- [`Grid2x2`](../enums/ParticleFlipbookLayout.md) — 2&times;2 frames for a 4-frame
  animation.
- [`Grid4x4`](../enums/ParticleFlipbookLayout.md) — 4&times;4 frames for a 16-frame
  animation.
- [`Grid8x8`](../enums/ParticleFlipbookLayout.md) — 8&times;8 frames for a 64-frame
  animation.
- [`Custom`](../enums/ParticleFlipbookLayout.md) — A custom grid size defined by
  [`FlipbookSizeX`](ParticleEmitter2D.md) and
  [`FlipbookSizeY`](ParticleEmitter2D.md).

- **Type:** `ParticleFlipbookLayout`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Flipbook
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.FlipbookMode

Determines the type of the flipbook animation.

The `FlipbookMode` property determines the type of the flipbook animation.
It can be any value of the [`Enum.ParticleFlipbookMode`](../enums/ParticleFlipbookMode.md) enum:

- [`Loop`](../enums/ParticleFlipbookMode.md) — Continuously play through all frames,
  starting back at the first frame after playing the last.
- [`OneShot`](../enums/ParticleFlipbookMode.md) — Play through the animation only
  once across the particle's lifetime. With this setting, the
  [`FlipbookFramerate`](ParticleEmitter2D.md) property
  doesn't apply; instead, the framerate is determined by the particle's
  [`Lifetime`](ParticleEmitter2D.md) divided evenly by the number
  of frames in the animation.
- [`PingPong`](../enums/ParticleFlipbookMode.md) — Play from the first to the last
  frame, then in reverse from the last to the first, repeating throughout
  the [`Lifetime`](ParticleEmitter2D.md) of the particle.
- [`Random`](../enums/ParticleFlipbookMode.md) — Play the frames in a random order,
  blending/crossfading from one frame to the next.

- **Type:** `ParticleFlipbookMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Flipbook
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.FlipbookSizeX

Defines the number of horizontal frames in a custom flipbook layout.

The `FlipbookSizeX` property defines the number of horizontal frames
(columns) in a custom flipbook layout. This property only applies when
[`FlipbookLayout`](ParticleEmitter2D.md) is set to
[`Custom`](../enums/ParticleFlipbookLayout.md).

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Flipbook
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.FlipbookSizeY

Defines the number of vertical frames in a custom flipbook layout.

The `FlipbookSizeY` property defines the number of vertical frames (rows)
in a custom flipbook layout. This property only applies when
[`FlipbookLayout`](ParticleEmitter2D.md) is set to
[`Custom`](../enums/ParticleFlipbookLayout.md).

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Flipbook
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.FlipbookStartRandom

Determines whether the animation starts at a random frame chosen per
particle instead of always starting at frame zero.

The `FlipbookStartRandom` property determines whether each particle begins
at a random frame of the animation instead of always starting at the first
frame. One use case is to enable this property and also set
[`FlipbookFramerate`](ParticleEmitter2D.md) to zero,
causing each emitted particle to be a static frame chosen randomly from
the flipbook texture.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Flipbook
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.Lifetime

Defines a random range of ages for newly emitted particles.

The `Lifetime` property defines the maximum and minimum ages for newly
emitted particles. Lifetimes are stored on a per-particle basis, so if
this value is changed, existing particles will stay active until their
randomly chosen lifetime ends. A lifetime of `0` will prevent particles
from emitting at all.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.LightInfluence

Determines how much particles are influenced by environmental light. Has
no effect on emitters that render on top of the UI.

The `LightInfluence` property determines how much environmental light
affects the color of individual particles when they render, the same role
[`LightInfluence`](ParticleEmitter.md) plays on
[`Class.ParticleEmitter`](ParticleEmitter.md). At `0`, particles are not influenced by light at
all and they retain full brightness. At `1`, particles are fully
influenced by light (in complete darkness, particles will be black).

This property only has an effect when the emitter's parent
[`Class.GuiBase2d`](GuiBase2d.md) renders in world space on a [`Class.SurfaceGui`](SurfaceGui.md) or a
[`Class.BillboardGui`](BillboardGui.md), excluding always-on-top. On an emitter in a
[`Class.ScreenGui`](ScreenGui.md), [`Class.BillboardGui`](BillboardGui.md) with
[`AlwaysOnTop`](BillboardGui.md) set to `true`, or
[`Class.SurfaceGui`](SurfaceGui.md) with `ClassSurfaceGui.AlwaysOnTop|AlwaysOnTop` set to
`true`, `LightInfluence` has no visible effect.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.LockedToParent

Determines whether the particles rigidly move with the [`Class.GuiObject`](GuiObject.md)
they're being emitted from.

The `LockedToParent` property determines if particles "stick" to the
emission source, the parent [`Class.GuiObject`](GuiObject.md). If `true`, active particles
will move in lock step if the parent object moves.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Particles
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.Rate

Determines the number of particles emitted per second.

The `Rate` property determines how many particles are emitted per second
while the emitter is [`Enabled`](ParticleEmitter2D.md). It is the
inverse of frequency, meaning that a rate of `5` emits a particle every
`0.2` seconds. When changed, this property has no effect on any active
particles.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.Rotation

Determines the range of rotations in degrees for newly emitted particles.

The `Rotation` property determines the range of rotations in degrees for
newly emitted particles, measured in degrees. Positive values are in the
clockwise direction. This property is commonly set to `[0, 360]` to
provide a completely random rotation to new particles.
[`RotSpeed`](ParticleEmitter2D.md) also influences the rotation
of a particle over its lifetime.

Changes to this value only affect new particles. Existing particles
maintain the rotation at which they were originally emitted.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.RotSpeed

Determines the range of angular speeds of emitted particles, measured in
degrees per second.

The `RotSpeed` property determines a random range of angular speeds for
newly emitted particles, measured in degrees per second. Positive values
spin particles in the clockwise direction, the same convention used by
[`Rotation`](ParticleEmitter2D.md). A random angular speed is
chosen upon emission, so changing this property doesn't affect active
particles. This property, along with
[`Rotation`](ParticleEmitter2D.md), affects the angle of the
rendered particle image.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.Size

Determines the half-size, in offset units, over individual particles'
lifetimes.

The `Size` property determines the size of all active particles, in offset
units, over their individual lifetimes. The value represents the **half**
size (center-to-edge distance) of the square
[`TextureContent`](ParticleEmitter2D.md) for each particle.
For example, a `Size` of `100` renders a particle that is 200×200 offset
units across. It is a [`Datatype.NumberSequence`](../datatypes/NumberSequence.md) that works similarly to
[`Transparency`](ParticleEmitter2D.md).

A particle's present size is determined by linearly interpolating on this
sequence using the particle's age and its total lifetime. For example, if
a particle spawned 2 seconds ago and has a 4 second lifetime, the size
will be whatever is 50% of the way through the [`Datatype.NumberSequence`](../datatypes/NumberSequence.md).
For any [`Datatype.NumberSequenceKeypoint`](../datatypes/NumberSequenceKeypoint.md) with a non-zero envelope value,
a random value in the envelope range is chosen for each keypoint for each
particle when it emits.

- **Type:** `NumberSequence`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.Speed

Determines a random range of velocities (minimum to maximum) at which new
particles will emit, measured in offset units per second.

The `Speed` property determines a random range of velocities (minimum to
maximum) at which new particles will emit, measured in offset units per
second. Each particle's velocity is chosen upon emission and it applies in
the direction determined by
[`EmissionAngle`](ParticleEmitter2D.md). Negative values
cause particles to travel in reverse.

Note that changing [`Speed`](ParticleEmitter2D.md) does not affect
active particles and they retain whatever speed they already have.
However, [`Acceleration`](ParticleEmitter2D.md) and
[`Drag`](ParticleEmitter2D.md) can be used to affect the speed of
active particles over their lifetime.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.SpreadAngle

Determines the angle, in degrees, over which particles may be randomly
emitted around [`Class.ParticleEmitter2D.EmissionAngle`](ParticleEmitter2D.md).

The `SpreadAngle` property determines the random angle, in degrees, over
which a particle may be emitted around
[`EmissionAngle`](ParticleEmitter2D.md).

Setting this to `360` will cause particles to emit in all directions
around the emission point or region.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.Squash

Allows for non-uniform scaling of particles, curve-controlled over their
lifetime.

Allows for non-uniform scaling of particles, curve-controlled over their
lifetime. Values greater than `0` cause particles to both shrink
horizontally and grow vertically, while values less than `0` cause
particles to both grow horizontally and shrink vertically.

- **Type:** `NumberSequence`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.TextureContent

The image rendered on particles. Supports
[asset URIs](../../../projects/assets/index.md#asset-uris).

The `TextureContent` property determines the image rendered on particles.
Supports [asset URIs](../../../projects/assets/index.md#asset-uris). The
appearance of the texture is influenced by
[`Color`](ParticleEmitter2D.md),
[`Transparency`](ParticleEmitter2D.md),
[`Blend`](ParticleEmitter2D.md), and
[`LightInfluence`](ParticleEmitter2D.md). Textures with
transparent backgrounds work best for particles.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.TimeScale

Value between `0` and `1` that controls the speed of the particle effect.

A value between `0` and `1` that controls the speed of the particle
effect. At `1`, it runs at normal speed; at `0.5` it runs at half speed;
at `0` it freezes in time.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Particles
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.Transparency

Determines the transparency of particles over their individual lifetimes.

The `Transparency` property determines the transparency of all active
particles over their individual lifetimes. It works similar to
[`Size`](ParticleEmitter2D.md) in how it affects particles over time.
In terms of rendering, a value of `0` is completely visible (opaque) and a
value of `1` is completely invisible.

A particle's present transparency is determined by linearly interpolating
on this sequence using the particle's age and its total lifetime. For
example, if a particle spawned 2 seconds ago and has a 4 second lifetime,
the transparency will be whatever is 50% of the way through the
[`Datatype.NumberSequence`](../datatypes/NumberSequence.md). For any [`Datatype.NumberSequenceKeypoint`](../datatypes/NumberSequenceKeypoint.md) with
a non-zero envelope value, a random value in the envelope range is chosen
for each keypoint for each particle when it emits.

- **Type:** `NumberSequence`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ParticleEmitter2D.ZIndex

Determines the render order of particles relative to other
[`Class.ParticleEmitter2D`](ParticleEmitter2D.md) objects on the same parent [`Class.GuiObject`](GuiObject.md).

The `ZIndex` property determines the render order of this emitter's
particles relative to other [`Class.ParticleEmitter2D`](ParticleEmitter2D.md) objects parented to
the same [`Class.GuiObject`](GuiObject.md). Higher values render on top of lower values,
similar to [`Class.GuiObject.ZIndex`](GuiObject.md).

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

## Methods

### ParticleEmitter2D:Clear

Clears all particles that have been emitted.

This method instantly clears all existing particles that have been emitted
by the [`Class.ParticleEmitter2D`](ParticleEmitter2D.md) through its natural emission (non-zero
[`Rate`](ParticleEmitter2D.md) on an
[`Enabled`](ParticleEmitter2D.md) emitter) or via
[`Emit()`](ParticleEmitter2D.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `()`

### ParticleEmitter2D:Emit

Emits a given number of particles.

This method will cause the [`Class.ParticleEmitter2D`](ParticleEmitter2D.md) to instantly emit the
given number of particles.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `particleCount` (`int`, default `16`) — The number of particles to emit.

**Returns**

- `()`
