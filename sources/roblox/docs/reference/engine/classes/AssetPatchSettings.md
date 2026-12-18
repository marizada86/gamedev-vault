---
title: "AssetPatchSettings"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AssetPatchSettings.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AssetPatchSettings.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AssetPatchSettings
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a5c2a90531154342bcf5e2113e33cc968d7f4f3ce62a0947917f04a5c61db357
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AssetPatchSettings

Configures a single patch asset built by [`Class.IncrementalPatchBuilder`](IncrementalPatchBuilder.md) and
served through [`Class.AssetDeliveryProxy`](AssetDeliveryProxy.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

Defines the settings for an asset produced by [`Class.IncrementalPatchBuilder`](IncrementalPatchBuilder.md)
and served through [`Class.AssetDeliveryProxy`](AssetDeliveryProxy.md) during local debugging and
hot-reload. An `AssetPatchSettings` instance can only be parented to an
[`Class.IncrementalPatchBuilder`](IncrementalPatchBuilder.md), and its [`Name`](Instance.md) represents
the patch ID. Each child provides the content ID and cache location that the
builder uses when it registers a completed patch.

## Properties

### AssetPatchSettings.ContentId

The content ID used to override this patch asset when it is served by
[`Class.AssetDeliveryProxy`](AssetDeliveryProxy.md).

The content ID used to override this asset when it is served by
[`Class.AssetDeliveryProxy`](AssetDeliveryProxy.md), for example
`rbxasset://models/DataModelPatch/DataModelPatch.rbxm`. When
[`Class.IncrementalPatchBuilder`](IncrementalPatchBuilder.md) finishes a build, it registers the
serialized patch under this content ID so that requests for that asset
return the patched content. Defaults to an empty string.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### AssetPatchSettings.OutputPath

The filesystem path where the built patch asset is cached; when empty, an
in-memory cache is used instead.

The output path for the local cache of the patch asset, for example
`/path/to/content/models/DataModelPatch/DataModelPatch.rbxm`. When set,
[`Class.IncrementalPatchBuilder`](IncrementalPatchBuilder.md) writes each completed patch to this path,
creating any missing parent directories. Defaults to an empty string; when
empty, no file is written and an in-memory cache is used instead.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### AssetPatchSettings.PatchId

An identifier for distinguishing patches under a single
[`Class.IncrementalPatchBuilder`](IncrementalPatchBuilder.md). Has no effect.

An identifier for distinguishing patches under a single
[`Class.IncrementalPatchBuilder`](IncrementalPatchBuilder.md). Has no effect. Defaults to an empty
string.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
