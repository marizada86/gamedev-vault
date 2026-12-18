---
title: "MessageType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MessageType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MessageType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MessageType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b662b89b9678c9249a00e8df2cfa25342a9c85ca7efd92411155965b6f13fa91
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MessageType

Message category and severity level.

- **Kind:** enum

## Description

A message can be a simple diagnostic or a sign of a system instability or
failure. The channel that the message appears in indicates its severity. The
MessageType indicates which channel the message displays in.

## Items

- **MessageOutput** (value 0) — The message is from the standard output channel.
- **MessageInfo** (value 1) — The message is from the information channel.
- **MessageWarning** (value 2) — The message is from the warning channel.
- **MessageError** (value 3) — The message is from the error channel.
