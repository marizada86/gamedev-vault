---
title: "ColorSequenceKeypoint"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/ColorSequenceKeypoint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/ColorSequenceKeypoint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/ColorSequenceKeypoint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 22664fa7887b18fd68249f55c108b9b9f6aad3549047b357f08788ef67020116
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ColorSequenceKeypoint

A color and time value that represents a keypoint in a
[`Datatype.ColorSequence`](ColorSequence.md).

- **Kind:** datatype

## Description

The [`Datatype.ColorSequenceKeypoint`](ColorSequenceKeypoint.md) data type represents a single keypoint in
a [`Datatype.ColorSequence`](ColorSequence.md). Each keypoint has a time position between `0` and
`1` and a [`Datatype.Color3`](Color3.md) value that defines the color at that point in the
sequence. Properties that use a [`Datatype.ColorSequence`](ColorSequence.md), such as
[`Class.ParticleEmitter.Color`](../classes/ParticleEmitter.md), [`Class.Beam.Color`](../classes/Beam.md), and [`Class.Trail.Color`](../classes/Trail.md),
interpolate linearly between consecutive keypoints in RGB color space.

```lua
local keypoints = {
    ColorSequenceKeypoint.new(0, Color3.fromRGB(255, 0, 0)),
    ColorSequenceKeypoint.new(0.5, Color3.fromRGB(0, 255, 0)),
    ColorSequenceKeypoint.new(1, Color3.fromRGB(0, 0, 255)),
}
local colorSequence = ColorSequence.new(keypoints)
```

## Constructors

### ColorSequenceKeypoint.new

Returns a ColorSequenceKeypoint from the given time and color.

Returns a [`Datatype.ColorSequenceKeypoint`](ColorSequenceKeypoint.md) with the given `time` and
`color`. The `time` parameter should be a number between 0 and 1, where 0
represents the beginning of the sequence and 1 represents the end. The
`color` parameter is a [`Datatype.Color3`](Color3.md) whose components must each be
between 0 and 1.

**Parameters**

- `time` (`number`) — The position of the keypoint along the sequence, a number between 0 and 1.
- `color` (`Color3`) — The color value at this keypoint.

## Properties

### ColorSequenceKeypoint.Time

The relative time at which the keypoint is located.

The relative time at which this keypoint is positioned within the parent
[`Datatype.ColorSequence`](ColorSequence.md), expressed as a number from 0 to 1 where 0 is the
beginning of the sequence and 1 is the end. Within a
[`Datatype.ColorSequence`](ColorSequence.md), the first keypoint must have a time of 0 and the
last keypoint must have a time of 1; any intermediate keypoints must be in
ascending time order. The engine linearly interpolates colors between
consecutive keypoints in RGB color space based on their time positions.
Defaults to 0.

- **Type:** `number`

### ColorSequenceKeypoint.Value

The Color3 value of the keypoint.

The [`Datatype.Color3`](Color3.md) color value at this keypoint's position in the
sequence. When the engine evaluates a [`Datatype.ColorSequence`](ColorSequence.md), it
linearly interpolates between adjacent keypoints' color values in RGB
color space based on time. Each component of the color (red, green, blue)
must be between 0 and 1. Defaults to (0, 0, 0) (black).

- **Type:** `Color3`
