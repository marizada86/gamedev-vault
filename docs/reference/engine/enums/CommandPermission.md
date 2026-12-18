---
title: "CommandPermission"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CommandPermission.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CommandPermission.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CommandPermission
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d0088e2ac2203a81adc656a9ecbddfef8f4a8c0354d7b6b011b5985bf18846b1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CommandPermission

Specifies the minimum security permission level required to invoke a Studio
command.

- **Kind:** enum

## Description

Specifies the minimum security permission level a Lua execution context must
hold to invoke a Studio command registered through the plugin command system.
[`Enum.CommandPermission.Plugin`](CommandPermission.md) is the standard permission for plugin scripts;
[`Enum.CommandPermission.LocalUser`](CommandPermission.md) is the higher-privilege level reserved for
IDE-only APIs.

## Items

- **Plugin** (value 0) — The command is accessible to scripts running at the standard Plugin security level.
- **LocalUser** (value 1) — The command requires the LocalUser security level, granting access to IDE-only APIs.
