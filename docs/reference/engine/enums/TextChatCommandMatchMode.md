---
title: "TextChatCommandMatchMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TextChatCommandMatchMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TextChatCommandMatchMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TextChatCommandMatchMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7d42d43d63b5779aff9b1437534160d8cfae8aec41012d55d537204e9baab9f8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextChatCommandMatchMode

How [`Class.TextChatCommand`](../classes/TextChatCommand.md) compares a message to its aliases.

- **Kind:** enum

## Description

How [`Class.TextChatCommand`](../classes/TextChatCommand.md) compares a message to
[`PrimaryAlias`](../classes/TextChatCommand.md) and
[`SecondaryAlias`](../classes/TextChatCommand.md).

[`Enum.TextChatCommandMatchMode.Exact`](TextChatCommandMatchMode.md) and
[`Enum.TextChatCommandMatchMode.WholeWord`](TextChatCommandMatchMode.md) skip aliases shorter than two bytes.
[`Enum.TextChatCommandMatchMode.StartsWith`](TextChatCommandMatchMode.md) can match a one-byte alias.

## Items

- **StartsWith** (value 0) — The message begins with the alias, then ends or continues with a space. With the alias `/wave`, `/wave` and `/wave hi` match, while `/waves` and `Hi /wave` do not.
- **Exact** (value 1) — The whole message equals the alias. With the alias `wave`, `wave` matches, while `wave hi` and `Hi wave` do not.
- **WholeWord** (value 2) — The alias occurs as its own word. The byte before it is the start of the message or whitespace, and the byte after it is the end, whitespace, or punctuation. `wave` matches inside `Hello wave!` and `wave hi`, but not `waves`.
