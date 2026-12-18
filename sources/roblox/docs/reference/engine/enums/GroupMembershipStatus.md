---
title: "GroupMembershipStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/GroupMembershipStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/GroupMembershipStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/GroupMembershipStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 509099795e0f192153d2cab4136a6275ae19a7074d2f53356a62095c4630ddfb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GroupMembershipStatus

Defines the possible outcomes of the [`Class.GroupService:PromptJoinAsync()`](../classes/GroupService.md)
method.

- **Kind:** enum

## Description

`GroupMembershipStatus` is an enumeration that represents the result of a
player's interaction with the [`Class.GroupService:PromptJoinAsync()`](../classes/GroupService.md) method.
It conveys the player's group membership status after the prompt.

## Items

- **None** (value 0) — The player chose not to join, cancelled the prompt, or was not eligible to join the group.
- **Joined** (value 1) — The player successfully joined the group during the prompt.
- **JoinRequestPending** (value 2) — The player submitted a request to join the group, or already had a pending join request prior to prompting.
- **AlreadyMember** (value 3) — The player was already a member of the group.
