---
title: "DomainType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DomainType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DomainType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DomainType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a76e7b030c1ba0350ac5765f7f4e9612f0a5ecfe8ba2d2cfc96479bff6082726
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DomainType

Specifies the type of domain that a [`Datatype.User`](../datatypes/User.md) is scoped to.

- **Kind:** enum

## Description

The **DomainType** enum describes the kind of domain in which a domain user ID
is unique. It is used by the [`Datatype.User`](../datatypes/User.md) data type to identify whether the
user's ID belongs to an experience, a group, or an OAuth application.

## Items

- **Experience** (value 1) — Indicates that the associated [`Datatype.User`](../datatypes/User.md) ID is scoped to a specific experience. The domain ID corresponds to the universe ID of that experience.
- **Group** (value 2) — Indicates that the associated [`Datatype.User`](../datatypes/User.md) ID is scoped to a specific group (community). The domain ID corresponds to the group ID. This item is not yet supported: [`Datatype.User`](../datatypes/User.md) values with this domain type can't be created.
- **OAuth** (value 3) — The user ID is scoped to a specific OAuth application. The domain ID is the application ID.
- **Global** (value 4) — Reserved for Roblox. Game scripts can't create [`Datatype.User`](../datatypes/User.md) values with this domain type.
