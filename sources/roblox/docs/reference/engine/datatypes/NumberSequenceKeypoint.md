---
title: "NumberSequenceKeypoint"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/NumberSequenceKeypoint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/NumberSequenceKeypoint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/NumberSequenceKeypoint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0b4792ea564079bbfd9694e7d2d21bcc08c5538130cdcb587a4cf5d67b305137
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NumberSequenceKeypoint

Represents keypoint within a [`Datatype.NumberSequence`](NumberSequence.md) with a particular time,
value, and envelope size.

- **Kind:** datatype

## Description

The [`Datatype.NumberSequenceKeypoint`](NumberSequenceKeypoint.md) data type represents keypoints within a
NumberSequence with a particular time, value, and envelope size.

## Constructors

### NumberSequenceKeypoint.new

Returns a keypoint with the specified time and value.

Returns a [`Datatype.NumberSequenceKeypoint`](NumberSequenceKeypoint.md) with the given `time` and
`value`, with [`Envelope`](NumberSequenceKeypoint.md)
defaulting to 0 (no random variance). The `time` parameter should be a
number between 0 and 1, and `value` can be any number.

**Parameters**

- `time` (`number`) — The relative time position of the keypoint within the sequence, expressed as a number from 0 to 1.
- `value` (`number`) — The base numeric value at this keypoint's time position.

### NumberSequenceKeypoint.new

Returns a keypoint with the specified time, value, and envelope.

Returns a [`Datatype.NumberSequenceKeypoint`](NumberSequenceKeypoint.md) with the given `time`,
`value`, and `envelope`. The `envelope` parameter must be a non-negative
number that defines the amount of random variance applied to `value` at
runtime; the actual output for this keypoint is chosen randomly within
[value&nbsp;&minus;&nbsp;envelope,&nbsp;value&nbsp;+&nbsp;envelope].

**Parameters**

- `time` (`number`) — The relative time position of the keypoint within the sequence, expressed as a number from 0 to 1.
- `value` (`number`) — The base numeric value at this keypoint's time position.
- `envelope` (`number`) — The amount of random variance that can be applied to the value at runtime; must be non-negative.

## Properties

### NumberSequenceKeypoint.Envelope

The amount of variance allowed from the value.

The amount of variance allowed from the value. For example, a value of 0.5
with an envelope of 0.1 could compute to between 0.4 and 0.6 at runtime.
The most common use case for this property is to randomize the size of
particles (within the envelope) from a
[`ParticleEmitter`](../classes/ParticleEmitter.md).

- **Type:** `number`

### NumberSequenceKeypoint.Time

The relative time at which the keypoint is positioned.

The relative time at which this keypoint is positioned within the parent
[`Datatype.NumberSequence`](NumberSequence.md), expressed as a number from 0 to 1 where 0 is
the beginning of the sequence and 1 is the end. Within a
[`Datatype.NumberSequence`](NumberSequence.md), the first keypoint must have a time of 0 and
the last keypoint must have a time of 1; any intermediate keypoints must
be in ascending time order. The engine linearly interpolates values and
envelopes between consecutive keypoints based on their time positions.
Defaults to 0.

- **Type:** `number`

### NumberSequenceKeypoint.Value

The base value of the keypoint.

The base numeric value at this keypoint's position in the sequence. When
the engine evaluates a [`Datatype.NumberSequence`](NumberSequence.md), it linearly interpolates
between adjacent keypoints' values based on time. If
[`Envelope`](NumberSequenceKeypoint.md) is greater than 0, the
actual output at runtime may vary randomly within the range
[Value&nbsp;&minus;&nbsp;Envelope,&nbsp;Value&nbsp;+&nbsp;Envelope].
Defaults to 0.

- **Type:** `number`
