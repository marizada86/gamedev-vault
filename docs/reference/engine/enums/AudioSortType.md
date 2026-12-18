---
title: "AudioSortType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AudioSortType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AudioSortType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AudioSortType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f4f184e7e33e3396a132448115dd8659a283515f48640b0ca93d0910818ed80c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioSortType

The ordering of audio search results.

- **Kind:** enum

## Description

The ordering of audio search results, used by
[`Class.AudioSearchParams.SortType`](../classes/AudioSearchParams.md).

## Items

- **Relevance** (value 1) — Orders results by relevance to the search keyword.
- **MostUsed** (value 2) — Orders results from most used to least used.
- **Trending** (value 3) — Orders results from most trending to least trending.
- **RecentlyCreated** (value 4) — Orders results from newest to oldest.
- **ShortestToLongest** (value 5) — Orders results by duration, from shortest to longest.
- **LongestToShortest** (value 6) — Orders results by duration, from longest to shortest.
