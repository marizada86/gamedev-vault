---
title: "NetworkOwnership"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/NetworkOwnership.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/NetworkOwnership.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/NetworkOwnership
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3a08fa24da24d24698378e6931d58c2761d33f8ed05960b73dc4745507a739fe
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NetworkOwnership

Defines how simulation authority is determined for the Network Ownership
Unit/Mechanism this part is attached to.

- **Kind:** enum

## Description

Defines how to determine which client has ownership of a part for a server
(network).

## Items

- **Automatic** (value 0) — Network ownership is determined automatically by the server.
- **Manual** (value 1) — Network ownership is set manually by the developer.
- **OnContact** (value 2) — The first player to touch a part is given ownership of that part for the server (network). Ownership will not change if another player touches that part unless network ownership has been released by the owner.
