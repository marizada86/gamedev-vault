---
title: "TextFilterContext"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TextFilterContext.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TextFilterContext.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TextFilterContext
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a9234e6eaf39d3be41bee9534c0b097f3451d2a59f6111625ccc27b4bc7d8114
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextFilterContext

Indicates whether text submitted to [`Class.TextService:FilterStringAsync()`](../classes/TextService.md) or
[`Class.TextService:FilterAndTranslateStringAsync()`](../classes/TextService.md) is intended for a public
or private audience, controlling the strictness of the text filtering backend.

- **Kind:** enum

## Description

Indicates whether text submitted to [`Class.TextService:FilterStringAsync()`](../classes/TextService.md) or
[`Class.TextService:FilterAndTranslateStringAsync()`](../classes/TextService.md) is intended for a public
or private audience, controlling the strictness of the text filtering backend.

## Items

- **PublicChat** (value 1) — Indicates the string will be visible to all players or a broad public audience, applying the strictest level of text filtering.
- **PrivateChat** (value 2) — Indicates the string is part of a private conversation between specific users, applying filtering appropriate for one-to-one or small-group exchanges.
