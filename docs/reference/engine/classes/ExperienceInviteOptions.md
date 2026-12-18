---
title: "ExperienceInviteOptions"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ExperienceInviteOptions.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ExperienceInviteOptions.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ExperienceInviteOptions
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cd815239c3171b50f753a42b911e4ae05924ffefb2e679d4b747effebaabb8ee
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ExperienceInviteOptions

Used to customize a player invite prompt.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotReplicated

## Description

Used to customize a
[player invite prompt](../../../production/promotion/invite-prompts.md), such
as to customize the prompt message, target a specific friend, or include
launch data in the invite.

## Properties

### ExperienceInviteOptions.InviteMessageId

Asset ID that maps to a **Notification** asset type.

Asset ID that maps to a **Notification** asset type. This asset is used to
store/localize a custom string for the invite notification that friends
receive. See
[Setting Notification Options](../../../production/promotion/invite-prompts.md#setting-notification-options)
for details.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Social

### ExperienceInviteOptions.InviteUser

Roblox [`UserId`](Player.md) of the specific friend to invite.

Roblox [`UserId`](Player.md) of the specific friend to invite; if
not provided, the player will be prompted to pick from a list of friends.

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Social

### ExperienceInviteOptions.LaunchData

Used to set a parameter in [`Class.Player:GetJoinData()`](Player.md) when a friend
joins from the invite notification.

Used to set a parameter in [`Class.Player:GetJoinData()`](Player.md) when a friend
joins from the invite notification; maximum of 200 characters. See
[Include launch data](../../../production/promotion/invite-prompts.md#include-launch-data)
for a usage example.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Social

### ExperienceInviteOptions.PromptMessage

Custom text shown on the invite prompt for the sending player.

Custom text shown on the invite prompt for the sending player, for example
"Ask your friends to join the adventure!" for a multi-friend invite
prompt, or "Invite this friend to join the adventure!" for a specific
friend invite prompt.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Social
