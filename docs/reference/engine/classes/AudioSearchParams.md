---
title: "AudioSearchParams"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioSearchParams.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioSearchParams.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioSearchParams
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d5570d202aec3c2c9f604dde505b87e81cae6bdebea6b75aff225e53eb2e9abf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioSearchParams

Instance to be passed to [`Class.AssetService:SearchAudioAsync()`](AssetService.md) to search for
audio assets.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotReplicated

## Description

Instance to be passed to [`Class.AssetService:SearchAudioAsync()`](AssetService.md) to search for
audio assets.

## Properties

### AudioSearchParams.Album

The album the audio asset belongs to.

Searches for audio which belongs to this album. Needs to be an exact
match.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead

### AudioSearchParams.Artist

The artist that created the audio asset.

Searches for audio which was created by this artist. Needs to be an exact
match.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead

### AudioSearchParams.AudioSubType

The subtype of the audio asset.

Searches for audio with this subtype, corresponding to the
[`Enum.AudioSubType`](../enums/AudioSubType.md) enum. Defaults to [`Enum.AudioSubType.Music`](../enums/AudioSubType.md).

- **Type:** `AudioSubType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead

### AudioSearchParams.AudioSubtype

The subtype of the audio asset.

Searches for audio with this subtype, corresponding to the
[`Enum.AudioSubType`](../enums/AudioSubType.md) enum. Defaults to [`Enum.AudioSubType.Music`](../enums/AudioSubType.md).

- **Type:** `AudioSubType`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** Use [`AudioSubType`](AudioSearchParams.md) instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AssetRead

### AudioSearchParams.MaxDuration

The maximum duration of the audio asset.

Searches for audio with a duration less than or equal to this value.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead

### AudioSearchParams.MaxPageSize

The maximum number of results to return per page.

The maximum number of results returned per page, up to `100`; larger
values are treated as `100`. When left at the default of `0` the service
chooses the page size.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead

### AudioSearchParams.MinDuration

The minimum duration of the audio asset.

Searches for audio with a duration greater than or equal to this value.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead

### AudioSearchParams.SearchKeyword

The keyword to search for.

Searches for audio relevant to this keyword.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead

### AudioSearchParams.SortType

How results are ordered.

Controls how results are ordered, corresponding to the
[`Enum.AudioSortType`](../enums/AudioSortType.md) enum. Defaults to [`Enum.AudioSortType.Relevance`](../enums/AudioSortType.md).

- **Type:** `AudioSortType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead

### AudioSearchParams.Tag

The tag of the audio asset.

Searches for audio which has this tag. Needs to be an exact match.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead

### AudioSearchParams.Title

The title of the audio asset.

Searches for audio with this title. Needs to be an exact match.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead
