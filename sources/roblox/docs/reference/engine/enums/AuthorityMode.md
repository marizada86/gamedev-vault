---
title: "AuthorityMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AuthorityMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AuthorityMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AuthorityMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 03451c5966f3cbd69dfd2f39bd951dc8749bc51c990e112deb49af403fe0beae
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AuthorityMode

Enum used with [`Class.Workspace.AuthorityMode`](../classes/Workspace.md).

- **Kind:** enum

## Description

Enum used with [`Class.Workspace.AuthorityMode`](../classes/Workspace.md).

## Items

- **Server** (value 0) — Server authority with client side prediction and rollback enabled.
- **Automatic** (value 1) — Traditional distributed authority model where, for each instance, the engine decides whether the server or a client should be the authority; [`Class.BasePart:SetNetworkOwner()`](../classes/BasePart.md) can be used to influence the decision.
