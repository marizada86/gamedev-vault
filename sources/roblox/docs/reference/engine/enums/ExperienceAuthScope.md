---
title: "ExperienceAuthScope"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ExperienceAuthScope.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ExperienceAuthScope.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ExperienceAuthScope
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 68986f18b0fdb77ff231f301f8d12cd263baff92abb3ae2d2fb5ab697cc4caa8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ExperienceAuthScope

Enumerates the authorization scopes an experience can request when prompting a
creator for permission to access their assets.

- **Kind:** enum

## Description

Enumerates the authorization scopes passed to `ExperienceAuthService` when an
experience needs to request specific permissions from a creator. Each value
maps to an underlying OAuth-style token scope: `CreatorAssetsCreate` resolves
to `asset:*:read,write`, granting the experience read and write access to the
creator's assets for the duration of the session.

## Items

- **DefaultScope** (value 0) — The base scope (value `0`) representing no additional permissions; used internally when no specific asset authorization is required.
- **CreatorAssetsCreate** (value 1) — Requests read and write access to the creator's assets; maps to the `asset:*:read,write` authorization token scope.
