---
title: "VideoSampler"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VideoSampler.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VideoSampler.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VideoSampler
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a53b647d65ac60ff91a4d0e765953deb40107865ec1d4b97aec3e2756f0863b3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VideoSampler

An object for sampling frames from video content.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

This object lets you get image frames from selected timestamps of a video. To
create a [`Class.VideoSampler`](VideoSampler.md), call
[`Class.VideoService:CreateVideoSamplerAsync()`](VideoService.md).

## Properties

### VideoSampler.TimeLength

The length of the [`VideoContent`](VideoSampler.md) in
seconds.

The length of the [`VideoContent`](VideoSampler.md) in
seconds.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

### VideoSampler.VideoContent

The asset loaded into the [`Class.VideoSampler`](VideoSampler.md).

The asset loaded into the [`Class.VideoSampler`](VideoSampler.md).

- **Type:** `Content`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

## Methods

### VideoSampler:GetSamplesAtTimesAsync

Gets image frames at the specified timestamps.

This method allows you to get a set of image frames from a video at
specified timestamps as image [`Datatype.Content`](../datatypes/Content.md) objects.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `times` (`List<number>`) — An array of requested timestamps in seconds for which to retrieve image frames. Each timestamp should be a number between `0` and [`TimeLength`](VideoSampler.md).

**Returns**

- `List<VideoSample>` — An array of dictionary or nil values for each requested timestamp. If a requested timestamp is out of range or the [`Class.VideoSampler`](VideoSampler.md) was unable to produce a sample, the corresponding entry in the returned array will be nil. Each dictionary contains the following keys: - `Time` (number): The timestamp of the returned image frame in   seconds. This value may differ slightly from the requested   timestamp. - `Image` ([`Datatype.Content`](../datatypes/Content.md)): A [`Datatype.Content`](../datatypes/Content.md) with a   [`SourceType`](../datatypes/Content.md) of   [`Enum.ContentSourceType.Opaque`](../enums/ContentSourceType.md) containing the image frame at the   corresponding timestamp.
