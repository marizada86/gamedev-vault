---
title: "NumberSequence"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/NumberSequence.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/NumberSequence.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/NumberSequence
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d0ff170379209a3c442519987911fbf6d5793f4a7e217549aeb46f1e5373ebfd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NumberSequence

A series of floats across a period of time.

- **Kind:** datatype

## Description

The [`Datatype.NumberSequence`](NumberSequence.md) data type represents a series of number values
from `0` to `1`. The number values are expressed using the
[`Datatype.NumberSequenceKeypoint`](NumberSequenceKeypoint.md) type. This type is used in properties such
as [`Class.ParticleEmitter.Size`](../classes/ParticleEmitter.md) and [`Class.Beam.Transparency`](../classes/Beam.md) to define a
numerical change over time.

###### Equality

Two [`Datatype.NumberSequence`](NumberSequence.md) objects are equivalent only if the values of
their [`Datatype.NumberSequenceKeypoint`](NumberSequenceKeypoint.md) are equivalent, even if both would
result in similar graphs.

###### Evaluation

The [`Datatype.NumberSequence`](NumberSequence.md) type does not have a built-in method for getting
the value at a certain time/point because keypoints can have random envelopes.
However, assuming the envelope values of your keypoints are all `0`, you can
use the following function to evaluate at a specific time.

```lua
local function evalNumberSequence(sequence: NumberSequence, time: number)
    -- If time is 0 or 1, return the first or last value respectively
    if time == 0 then
        return sequence.Keypoints[1].Value
    elseif time == 1 then
        return sequence.Keypoints[#sequence.Keypoints].Value
    end

    -- Otherwise, step through each sequential pair of keypoints
    for i = 1, #sequence.Keypoints - 1 do
        local currKeypoint = sequence.Keypoints[i]
        local nextKeypoint = sequence.Keypoints[i + 1]
        if time >= currKeypoint.Time and time < nextKeypoint.Time then
            -- Calculate how far alpha lies between the points
            local alpha = (time - currKeypoint.Time) / (nextKeypoint.Time - currKeypoint.Time)
            -- Return the value between the points using alpha
            return currKeypoint.Value + (nextKeypoint.Value - currKeypoint.Value) * alpha
        end
    end
end

local numberSequence = NumberSequence.new{
    NumberSequenceKeypoint.new(0, 0),
    NumberSequenceKeypoint.new(0.5, 1),
    NumberSequenceKeypoint.new(1, 0),
}

print(evalNumberSequence(numberSequence, 0.65))  --> 0.7
```

## Constructors

### NumberSequence.new

Returns a [`Datatype.NumberSequence`](NumberSequence.md) with the start and end values set to
the provided `n`.

Returns a [`Datatype.NumberSequence`](NumberSequence.md) with the start and end values set to
the provided `n`.

```lua
local numberSequence = NumberSequence.new(n)
-- Equivalent to
local numberSequence = NumberSequence.new{
    NumberSequenceKeypoint.new(0, n),
    NumberSequenceKeypoint.new(1, n)
}
```

**Parameters**

- `n` (`number`) — The constant value used for both the start and end keypoints of the sequence.

### NumberSequence.new

Returns a [`Datatype.NumberSequence`](NumberSequence.md) of two keypoints with `n0` as the
start value and `n1` as the end value.

Returns a [`Datatype.NumberSequence`](NumberSequence.md) of two keypoints with `n0` as the
start value and `n1` as the end value.

```lua
local numberSequence = NumberSequence.new(n0, n1)
-- Equivalent to
local numberSequence = NumberSequence.new{
    NumberSequenceKeypoint.new(0, n0),
    NumberSequenceKeypoint.new(1, n1)
}
```

**Parameters**

- `n0` (`number`) — The value at the start of the sequence (time 0).
- `n1` (`number`) — The value at the end of the sequence (time 1).

### NumberSequence.new

Returns a [`Datatype.NumberSequence`](NumberSequence.md) from an array of
[`NumberSequenceKeypoints`](NumberSequenceKeypoint.md).

Returns a [`Datatype.NumberSequence`](NumberSequence.md) from an array of
[`NumberSequenceKeypoints`](NumberSequenceKeypoint.md). The keypoints
must be provided in a non-descending time value order. At least two
keypoints must be provided, and they must have a time value of `0` (first)
and `1` (last).

```lua
local numberSequence = NumberSequence.new{
    NumberSequenceKeypoint.new(0, 0),
    NumberSequenceKeypoint.new(0.5, 0.5, 0.25),
    NumberSequenceKeypoint.new(1, 1)
}
```

**Parameters**

- `Keypoints` (`Array`) — An array of [`NumberSequenceKeypoints`](NumberSequenceKeypoint.md) ordered by non-descending time, starting at time 0 and ending at time 1, with a maximum of 20 keypoints.

## Properties

### NumberSequence.Keypoints

An array of [`Datatype.NumberSequenceKeypoint`](NumberSequenceKeypoint.md) values in ascending order.

An array containing [`Datatype.NumberSequenceKeypoint`](NumberSequenceKeypoint.md) values for the
[`Datatype.NumberSequence`](NumberSequence.md).

- **Type:** `Array`
