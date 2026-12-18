---
title: "TextChannelDisplayMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TextChannelDisplayMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TextChannelDisplayMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TextChannelDisplayMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b477f1bd499e618dc1a9ee1f085f41251ae1044a49ac3396c7f27f9af0724121
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextChannelDisplayMode

Determines which text channels the default chat window displays.

- **Kind:** enum

## Description

Used by [`Class.ChatWindowConfiguration.TextChannelDisplayMode`](../classes/ChatWindowConfiguration.md) to choose which
[`TextChannels`](../classes/TextChannel.md) appear in the default chat window.

## Items

- **AllTextChannels** (value 0) — Displays messages from every text channel in the default chat window.
- **DefaultTextChannels** (value 1) — Displays only default channels (general, system, team, and whisper) in the default chat window.
