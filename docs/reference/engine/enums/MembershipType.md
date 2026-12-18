---
title: "MembershipType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MembershipType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MembershipType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MembershipType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 169ba9b03d69b85e25cf5b1e006894957d966d05d13b37232f20b054036cc9f3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MembershipType

The membership type of a Player.

- **Kind:** enum

## Description

Describes the paid-membership tier associated with a [`Class.Player`](../classes/Player.md). The value
is exposed via the [`Class.Player.MembershipType`](../classes/Player.md) property, which defaults to
[`Enum.MembershipType.None`](MembershipType.md) and is set automatically by the server when the
player joins. Prefer [`Class.Player.HasRobloxSubscription`](../classes/Player.md) to check for an
active paid subscription.

The legacy Builders Club tiers ([`Enum.MembershipType.BuildersClub`](MembershipType.md),
[`Enum.MembershipType.TurboBuildersClub`](MembershipType.md),
[`Enum.MembershipType.OutrageousBuildersClub`](MembershipType.md)) are no longer available for
purchase and are retained only for backward compatibility. All active paid
memberships are represented by [`Enum.MembershipType.Premium`](MembershipType.md).

## Items

- **None** (value 0) — The player does not have an active paid membership.
- **BuildersClub** (value 1) — Legacy Builders Club membership. No longer available for purchase; retained for compatibility. Active paid memberships use [`Enum.MembershipType.Premium`](MembershipType.md).
- **TurboBuildersClub** (value 2) — Legacy Turbo Builders Club membership. No longer available for purchase; retained for compatibility. Active paid memberships use [`Enum.MembershipType.Premium`](MembershipType.md).
- **OutrageousBuildersClub** (value 3) — Legacy Outrageous Builders Club membership. No longer available for purchase; retained for compatibility. Active paid memberships use [`Enum.MembershipType.Premium`](MembershipType.md).
- **Premium** (value 4) — The player has an active Premium membership.
