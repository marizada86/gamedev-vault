---
title: "MarkerCurve"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MarkerCurve.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MarkerCurve.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MarkerCurve
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9216b6c58b2bedf6fcd770f61e8ceb76418dcff1de24a2337ecefb0b2a3beffa
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MarkerCurve

Represents a list of strings markers in chronological order.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

The MarkerCurve instance lets you place markers as string values at certain
times on a timeline. The string at each marker cannot exceed 64 characters and
must only contain printable characters.

## Properties

### MarkerCurve.Length

Returns the number of markers in the MarkerCurve.

Returns the number of markers in the MarkerCurve.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Animation

## Methods

### MarkerCurve:GetMarkerAtIndex

Returns the time and string value of the marker at the provided index.

Returns the time and string value of the marker at the provided index.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `index` (`int`) — One-based index of the marker to retrieve, ordered chronologically. Must be within range or the call throws.

**Returns**

- `Dictionary` — A table containing the time and value of the marker at the provided index.

### MarkerCurve:GetMarkers

Returns the time and string value of all markers in the MarkerCurve.

Returns the time and string value of all markers in the MarkerCurve.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `Array` — An array of tables containing the time and value of all markers in the MarkerCurve.

### MarkerCurve:InsertMarkerAtTime

Inserts a marker with the provided string value at the provided time.

Inserts a marker with the provided string value at the provided time. The
provided string cannot exceed 64 characters and must only contain
printable characters.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `time` (`float`) — Time at which the marker should be added.
- `marker` (`string`) — String value associated with this marker.

**Returns**

- `Array` — A table containing a boolean and a number. The boolean is `true` if the call adds a new marker and `false` if it modifies an existing marker at the provided time. The number is the index of the added marker.

### MarkerCurve:RemoveMarkerAtIndex

Remove several markers in the MarkerCurve starting at the provided index.

Remove several markers in the MarkerCurve starting at the provided index.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `startingIndex` (`int`) — Index of the first marker to be removed in the MarkerCurve.
- `count` (`int`, default `1`) — How many markers to remove starting from the startingIndex.

**Returns**

- `int` — How many markers were actually removed (can be less than count if the MarkerCurve was too few markers).
