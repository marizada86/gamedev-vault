---
title: "VideoService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VideoService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VideoService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VideoService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e476db39c3e68ae51f10b128c27267d9bd661ea6f2c833603d3fa584ba6706b5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VideoService

An internal service that offers no functionality to developers.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

[`Class.VideoService`](VideoService.md) creates [`Class.VideoSampler`](VideoSampler.md) objects used to extract
still frames from video content.

## Methods

### VideoService:CreateVideoSamplerAsync

Creates a [`Class.VideoSampler`](VideoSampler.md) that samples frames from the provided video
content.

Creates a [`Class.VideoSampler`](VideoSampler.md) that samples frames from the provided video
content.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `content` (`Content`) — The video content to sample from.
- `options` (`VideoSamplerOptions`) — Options table for creating the [`Class.VideoSampler`](VideoSampler.md): - `Size` – A [`Enum.VideoSampleSize`](../enums/VideoSampleSize.md) value that determines the   resolution of textures produced by the [`Class.VideoSampler`](VideoSampler.md).   Defaults to [`Enum.VideoSampleSize.Small`](../enums/VideoSampleSize.md). Use the smallest   resolution that meets your needs to minimize memory usage and   improve sampling performance.

**Returns**

- `VideoSampler` — The created [`Class.VideoSampler`](VideoSampler.md).
