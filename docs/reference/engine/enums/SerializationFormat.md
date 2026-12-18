---
title: "SerializationFormat"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SerializationFormat.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SerializationFormat.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SerializationFormat
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4c37447fc066fec7538b722a117f912ba4acf1cbf6f52a578a8d1297717caa7c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SerializationFormat

The format [`Class.SerializationService:SerializeValue()`](../classes/SerializationService.md) writes and
[`Class.SerializationService:DeserializeValue()`](../classes/SerializationService.md) reads.

- **Kind:** enum

## Description

The format [`Class.SerializationService:SerializeValue()`](../classes/SerializationService.md) writes and
[`Class.SerializationService:DeserializeValue()`](../classes/SerializationService.md) reads. Only
[`Binary`](SerializationFormat.md) is supported, and passing any other
item to either method throws an error.

## Items

- **Binary** (value 0) — A compact binary format. This is the default.
- **Json** (value 1) — Not yet supported.
- **Luau** (value 2) — Not yet supported.
