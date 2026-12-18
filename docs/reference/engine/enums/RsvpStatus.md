---
title: "RsvpStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RsvpStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RsvpStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RsvpStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7069f228eef63a98d3285b73945f308005e3590cb1c160768b9f4085601b4be6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RsvpStatus

Indicates a player's RSVP response to a Roblox experience event.

- **Kind:** enum

## Description

Indicates a player's RSVP response to a Roblox experience event.
[`Class.SocialService:GetEventRsvpStatusAsync()`](../classes/SocialService.md) returns a value of this enum
to reflect whether a player has responded to an event invitation, and
`PromptRsvpToEventCompleted` passes both the new and previous status as
`RsvpStatus` values when a player finishes interacting with the RSVP prompt.

## Items

- **None** (value 0) — The player has not yet responded to the event invitation; this is the default RSVP state.
- **Going** (value 1) — The player has accepted the event invitation and confirmed they are going.
- **NotGoing** (value 2) — The player has declined the event invitation and indicated they are not going.
