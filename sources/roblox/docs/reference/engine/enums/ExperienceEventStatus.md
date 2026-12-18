---
title: "ExperienceEventStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ExperienceEventStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ExperienceEventStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ExperienceEventStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 12618f30e72c05aa36e874f38681aa35cf28adf1229ef4d270a04877d9b14c7d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ExperienceEventStatus

Describes the lifecycle state of a Roblox experience event as returned by
[`Class.SocialService`](../classes/SocialService.md).

- **Kind:** enum

## Description

Describes the lifecycle state of a Roblox experience event.
[`Class.SocialService:GetExperienceEventAsync()`](../classes/SocialService.md) and
[`Class.SocialService:GetUpcomingExperienceEventsAsync()`](../classes/SocialService.md) return event
dictionaries whose `Status` field is a value of this enum, derived from the
`eventStatus` field in the virtual-events API response.
`GetUpcomingExperienceEventsAsync()` filters out events whose status is
`Cancelled`, `Moderated`, or `Unpublished`, so only `Active` events appear in
that list.

## Items

- **Active** (value 0) — The event is currently published and available.
- **Cancelled** (value 1) — The event has been cancelled and will not occur.
- **Moderated** (value 2) — The event has been removed by moderation.
- **Unpublished** (value 3) — The event has been unpublished by the creator.
- **Unknown** (value 4) — The event status could not be determined.
