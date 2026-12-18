---
title: "ThrottlingPriority"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ThrottlingPriority.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ThrottlingPriority.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ThrottlingPriority
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c8f3014c1404c1e3c1b1d8890eee63943c5ec484b2b922f2f25c6f0907edabf9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ThrottlingPriority

Amount of throttling to apply.

- **Kind:** enum

## Description

Controls the amount of throttling under the `Class.HttpRbxApiService`.

## Items

- **Default** (value 0) — Standard throttling.
- **ElevatedOnServer** (value 1) — Less throttling if on the server.
- **Extreme** (value 2) — No throttling, absolutely no exceptions.
