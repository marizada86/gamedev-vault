---
title: "HttpCompression"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/HttpCompression.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/HttpCompression.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/HttpCompression
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a1e206493d9f11d6a16cc1a6a4c4e6790cfeb740d6566f7aaaa6746f2960f489
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HttpCompression

Specifies the compression algorithm applied to HTTP request body sent via
[`Class.HttpService`](../classes/HttpService.md).

- **Kind:** enum

## Description

Specifies the compression algorithm applied to the body of an HTTP request
when calling [`Class.HttpService:RequestAsync()`](../classes/HttpService.md) or
[`Class.HttpService:PostAsync()`](../classes/HttpService.md). Pass this enum value in the `Compress` field
of the request options table to reduce bandwidth when sending large payloads.

## Items

- **None** (value 0) — No compression is applied to the request body. This is the default.
- **Gzip** (value 1) — The request body is compressed using the Gzip algorithm before being sent.
