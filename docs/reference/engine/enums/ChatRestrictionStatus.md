---
title: "ChatRestrictionStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ChatRestrictionStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ChatRestrictionStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ChatRestrictionStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 694f234beb134853cd0908483f4f988ad9471ad67a0b7dc3781bb1fc0f114dbc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ChatRestrictionStatus

Describes the chat restriction status that a third-party platform reports for
a user.

- **Kind:** enum

## Description

The `ChatRestrictionStatus` enum represents whether a user is permitted to
participate in text or voice chat as determined by a third-party platform such
as Xbox or PlayStation. Platform-level restrictions reflect parental controls,
age restrictions, or account-level communication settings that the platform
enforces independently of Roblox. This status is surfaced through properties
such as [`Class.Player.ThirdPartyTextChatRestrictionStatus`](../classes/Player.md),
`FriendCommunicationRestrictionStatus`, and `VoiceChatRestrictionStatus`, all
of which default to [`Enum.ChatRestrictionStatus.Unknown`](ChatRestrictionStatus.md) until the platform
reports a definitive value.

## Items

- **Unknown** (value 0) — The platform's chat restriction status for the user has not yet been determined; this is the default value for all ChatRestrictionStatus properties.
- **NotRestricted** (value 1) — The third-party platform has confirmed the user has no chat restrictions in effect.
- **Restricted** (value 2) — The third-party platform has reported the user is restricted from chat, typically due to parental controls or platform communication settings.
