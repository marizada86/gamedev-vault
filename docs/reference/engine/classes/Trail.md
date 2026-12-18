---
title: "Trail"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Trail.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Trail.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Trail
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ab793ac5eec5ddb20b1a08e4cdbd599e1a7d30146794c3064d2a37542ef161d9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Trail

Used to create a trail effect between two attachments.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** creating-a-part-with-a-basic-trail

## Description

The **Trail** object is used to create a trail effect between two attachments.
As the attachments move through space, a texture is drawn on their defined
plane. This is commonly used to create effects that visualize movements like
tracer trails behind projectiles, footprints, tire tracks, and similar
effects.

See [Trails](../../../effects/trails.md) for more information.

## Properties

### Trail.Attachment0

Along with [`Attachment1`](Trail.md), determines where the
trail will start drawing its segments.

A [`Class.Trail`](Trail.md) starts drawing its segments at the positions of its
**Attachment0** and [`Attachment1`](Trail.md). When the trail
is [`Enabled`](Trail.md), it records the positions of its
attachments every frame and connects these positions to the attachments'
positions on the previous frame, creating a polygon that is then filled in
by the trail's [`Color`](Trail.md) and
[`Texture`](Trail.md).

Changing the attachments of a trail while a trail is drawing will remove
all of the segments the trail has already drawn.

- **Type:** `Attachment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.Attachment1

Along with [`Attachment0`](Trail.md), determines where the
trail will start drawing its segments.

A [`Class.Trail`](Trail.md) starts drawing its segments at the positions of its
[`Attachment0`](Trail.md) and **Attachment1**. When the trail
is [`Enabled`](Trail.md), it records the positions of its
attachments every frame and connects these positions to the attachments'
positions on the previous frame, creating a polygon that is then filled in
by the trail's [`Color`](Trail.md) and
[`Texture`](Trail.md).

Changing the attachments of a trail while a trail is drawing will remove
all of the segments the trail has already drawn.

- **Type:** `Attachment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.Brightness

Scales the light emitted from the trail when
[`LightInfluence`](Trail.md) is less than 1.

Scales the light emitted from the trail when
[`LightInfluence`](Trail.md) is less than 1. This property
is 1 by default and can set to any number within the range of 0 to 10000.
Increasing the value of [`LightInfluence`](Trail.md)
decreases the effect of this property's value.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.Color

The color of the trail throughout its lifetime.

Determines the color of the trail throughout its lifetime. If
[`Texture`](Trail.md) is set, this color will tint the texture.

This property is a [`Datatype.ColorSequence`](../datatypes/ColorSequence.md), allowing the color to be
configured to vary across the length of the trail. If the color changes
after some of the trail segments have been drawn, all of the old segments
will be updated to match the new colors.

- **Type:** `ColorSequence`
- **Code samples:** creating-a-trail-with-a-color-gradient
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.Enabled

Determines whether the trail will be drawn or not.

This property determines whether the trail will be drawn or not.

If set to `false` while a trail is drawing, no new segments will be drawn,
but any existing segments will be cleaned up naturally when they reach the
end of their [`Lifetime`](Trail.md). To forcibly clean up
existing segments, call the [`Clear()`](Trail.md) method at the
same time.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.FaceCamera

Determines whether the trail will always face the camera, regardless of
its orientation.

A [`Class.Trail`](Trail.md) is a 2D projection existing in 3D space, meaning that it
may not be visible from every angle. The **FaceCamera** property, when set
to `true`, ensures that the trail always faces the
[`CurrentCamera`](Workspace.md), regardless of its
orientation.

Changing this property immediately affects all existing and future trail
segments.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.Lifetime

Determines how long each segment in a trail will last, in seconds.

The **Lifetime** property determines how long each segment in a trail will
last, in seconds, before it disappears. Defaults to 2 seconds but can be
set anywhere between 0.01 and 20.

The lifetime of a trail is also used by that effect's
[`Color`](Trail.md) and [`Transparency`](Trail.md)
properties to determine how each segment is drawn. Both of these
properties are sequences, meaning that they define their values at certain
keypoints in the segment's lifetime and then interpolate between the
values as the segment ages.

If a trail's lifetime changes, existing segments will immediately behave
as if they always had the new lifetime, meaning that if they've existed
for longer than the new lifetime, they will be removed immediately.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.LightEmission

Determines to what degree the colors of the trail are blended with the
colors behind it.

Determines to what degree the colors of the trail are blended with the
colors behind it. It should be set in the range of 0 to 1. A value of 0
uses normal blending modes and a value of 1 uses additive blending.

This property should not be confused with
[`LightInfluence`](Trail.md) which determines how the trail
is affected by environmental light.

Changing this property immediately affects all existing and future
segments of the trail.

This property does **not** cause the trail to light the environment.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.LightInfluence

Determines the degree to which the trail is influenced by the
environment's lighting.

Determines the degree to which the trail is influenced by the
environment's lighting, clamped between 0 and 1. When 0, the trail will be
unaffected by the environment's lighting. When 1, it will be fully
affected by lighting as a [`Class.BasePart`](BasePart.md) would be.

Changing this property immediately affects all existing and future
segments of the trail.

See also [`LightEmission`](Trail.md) which specifies to what
degree the colors of the trail are blended with the colors behind it.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.LocalTransparencyModifier

Determines a multiplier for [`Class.Trail.Transparency`](Trail.md) that is only
visible to the local client.

The `LocalTransparencyModifier` property is a multiplier applied to the
trail's [`Transparency`](Trail.md) that is only visible to
the local client. It does not replicate from client to server and is
useful for when a trail should not render for a specific client.

Uses the same formula as [`Class.BasePart.LocalTransparencyModifier`](BasePart.md):

`1` - ((`1` - [`Transparency`](Trail.md)) &times; (`1` -
`LocalTransparencyModifier`))

A value of `0` (default) has no effect on the trail's transparency. A
value of `1` makes the trail completely invisible to the local client
regardless of its [`Transparency`](Trail.md) value.

- **Type:** `float`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

### Trail.MaxLength

Sets the maximum length of the trail.

This property determines the maximum length of the trail, in studs. Its
value defaults to 0, meaning that the trail will not have a maximum length
and trail segments will expire in their [`Lifetime`](Trail.md).

This property can be used alongside the [`MinLength`](Trail.md)
property which determines the minimum length a trail must be before it's
drawn.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.MinLength

Sets the minimum length of the trail.

This property determines the minimum length of the trail, in studs. If
neither of the trail's attachments have moved at least this value, no new
segments will be created and the endpoints of the current segment will be
moved to the current position of the attachments.

Note that changing this property will only affect **new** segments that
are drawn; any old segments that have already been drawn will maintain
their current length.

This property can be used alongside the [`MaxLength`](Trail.md)
property which determines the maximum trail length before its oldest
segments are erased.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.Texture

The content ID of the texture to be displayed on the trail.

The content ID of the texture to be displayed on the trail. If this
property is not set, the trail will be displayed as a solid plane; this
also occurs when the texture is set to an invalid content ID or the image
associated with the texture has not yet loaded.

The appearance of the texture can be further modified by other trail
properties including [`Color`](Trail.md) and
[`Transparency`](Trail.md).

Scaling of the texture is determined by the distance between
[`Attachment0`](Trail.md) and
[`Attachment1`](Trail.md), as well as the
[`TextureMode`](Trail.md),
[`TextureLength`](Trail.md), and
[`WidthScale`](Trail.md) properties.

- **Type:** `ContentId`
- **Code samples:** creating-a-trail-with-a-pawprint-texture
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.TextureContent

The texture displayed on the trail. Supports
[asset URIs](../../../projects/assets/index.md#asset-uris).

The texture displayed on the trail. Supports
[asset URIs](../../../projects/assets/index.md#asset-uris).

This property is the [`Datatype.Content`](../datatypes/Content.md) equivalent of
[`Texture`](Trail.md). Assigning `TextureContent` updates
`Texture`.

If this property is set to [`Datatype.Content.none`](../datatypes/Content.md), the trail displays as
a solid plane colored by its [`Color`](Trail.md) property. The
appearance of the texture can be further modified by
[`Color`](Trail.md) and [`Transparency`](Trail.md).
Scaling of the texture is determined by the distance between
[`Attachment0`](Trail.md) and
[`Attachment1`](Trail.md), as well as
[`TextureMode`](Trail.md),
[`TextureLength`](Trail.md), and
[`WidthScale`](Trail.md).

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.TextureLength

Sets the length of the trail's texture, dependent on
[`TextureMode`](Trail.md).

Sets the length of the trail's texture, dependent on
[`TextureMode`](Trail.md). Changing this property immediately
affects all existing and future trail segments.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.TextureMode

Determines the manner in which the [`Texture`](Trail.md) scales,
repeats, and moves along with the trail's attachments.

This property, alongside [`TextureLength`](Trail.md),
determines how a trail's [`Texture`](Trail.md) scales, repeats,
and moves along with the trail's attachments. Changing this property
immediately affects all existing and future trail segments.

###### Scale and Repetition

When **TextureMode** is set to [`Enum.TextureMode.Wrap`](../enums/TextureMode.md) or
[`Enum.TextureMode.Static`](../enums/TextureMode.md), the [`TextureLength`](Trail.md)
property sets the length of the texture as it repeats across the trail's
length.

*[image not included: TextureMode diagram with Wrap mode]*

When **TextureMode** is set to [`Enum.TextureMode.Stretch`](../enums/TextureMode.md), the texture
will repeat [`TextureLength`](Trail.md) times across the
trail's overall length.

*[image not included: TextureMode diagram with Stretch mode]*

###### Movement

The **TextureMode** property also affects the **movement** of the trail's
texture as follows:

- If set to [`Enum.TextureMode.Stretch`](../enums/TextureMode.md), the texture will stretch out based
  on the lifetime of the trail, and shrink inwards if the trail's
  attachments stop moving.

- If set to [`Enum.TextureMode.Wrap`](../enums/TextureMode.md), the texture will be tiled as the
  length of the trail changes, but the textures will remain stationary
  relative to their attachments.

- If set to [`Enum.TextureMode.Static`](../enums/TextureMode.md), the texture will be rolled out as
  the attachments move, and they will remain in place until their lifetime
  is met. This setting is ideal for trail textures that should appear
  "stamped" where rendered, such as paw prints or tire tracks.

- **Type:** `TextureMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.Transparency

Sets the transparency of the trail's segments over its
[`Lifetime`](Trail.md).

Sets the transparency of the trail's segments over its
[`Lifetime`](Trail.md). This value is a
[`Datatype.NumberSequence`](../datatypes/NumberSequence.md), meaning it can be a static value or can change
throughout the lifetime of the trail segments.

- **Type:** `NumberSequence`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Trail.WidthScale

Scales the width of the trail over the course of its lifetime.

This property is a [`Datatype.NumberSequence`](../datatypes/NumberSequence.md) that scales the width of the
trail over the course of its lifetime. Values can range between 0 and 1,
acting as a multiplier on the distance between the trail's attachments.
For example, if the trail's attachments are 2 stud's apart and the value
of this property is 0.5, the trail's width will be 1 stud and the trail
will be centered between the two attachments.

- **Type:** `NumberSequence`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

## Methods

### Trail:Clear

Clears the segments of the trail.

This method immediately clears all segments of the trail and is useful for
cleaning up trails with longer lifetimes or for cases where the trail
should be removed because of a specific action.

Calling this method only affects existing segments. To clear existing
trail segments **and** temporarily prevent new segments from being drawn,
toggle the trail's [`Enabled`](Trail.md) property to `false` at
the same time.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `()`
