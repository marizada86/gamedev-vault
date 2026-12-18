---
title: "AudioWindowSize"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AudioWindowSize.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AudioWindowSize.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AudioWindowSize
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 04cfad5e988576da7ac9fdfbc348a5be6ce5ac23177caa4dd33ef51d52e7a051
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioWindowSize

For audio effects that use some internal buffering, determines the window-size
used.

- **Kind:** enum

## Description

For audio effects that use some internal buffering, determines the window-size
used.

## Items

- **Small** (value 0) — The smallest buffer size, providing the lowest latency at the cost of frequency resolution.
- **Medium** (value 1) — A mid-sized buffer that balances frequency resolution and latency.
- **Large** (value 2) — The largest buffer size, providing higher frequency resolution at the cost of more latency.
