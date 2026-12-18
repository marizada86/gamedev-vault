---
title: "ExperienceNotificationService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ExperienceNotificationService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ExperienceNotificationService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ExperienceNotificationService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a11540673940dd519f5f1b19b3568aabcaabc85b2a8e82d1e96b2b710a8c97f9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ExperienceNotificationService

Service containing methods to validate users and prompt them to enable
experience notifications.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

[Experience notifications](../../../production/promotion/experience-notifications.md)
are a way for 13+ users to keep up with their favorite experiences through
timely, personalized notifications. This service contains methods to validate
users and prompt them to enable notifications.

## Methods

### ExperienceNotificationService:CanPromptOptInAsync

Indicates whether the local player can be prompted to enable
notifications.

[`CanPromptOptInAsync()`](ExperienceNotificationService.md)
returns `true` if the local player can be prompted to enable
notifications. You should always use the result of this method before
calling [`PromptOptIn()`](ExperienceNotificationService.md)
since the ability to be prompted depends on various factors like the
player's age or whether they've already enabled notifications for your
experience.

This method always infers the **local** player
([`Class.Players.LocalPlayer`](Players.md)) and it can only be called from a
[`Class.LocalScript`](LocalScript.md) or from a [`Class.Script`](Script.md) with
[`RunContext`](BaseScript.md) set to
[`Client`](../enums/RunContext.md). It should also be called in a
[`pcall()`](../globals/LuaGlobals.md) since it's an asynchronous network call
that may occasionally fail.

See
[Experience notifications](../../../production/promotion/experience-notifications.md)
for more details on implementing and customizing notifications, using
launch data, and more.

- **Tags:** Yields
- **Code samples:** ExperienceNotificationService1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Social

**Returns**

- `boolean` — Whether the local player can be prompted to enable notifications.

### ExperienceNotificationService:PromptOptIn

Shows an in-experience prompt for the local player to enable
notifications.

[`PromptOptIn()`](ExperienceNotificationService.md) prompts
the local player to enable notifications through an in-experience modal.
You should always use the result of
[`CanPromptOptInAsync()`](ExperienceNotificationService.md)
before calling this method since the ability to be prompted depends on
various factors like the player's age or whether they've already enabled
notifications for your experience.

This method always infers the **local** player
([`Class.Players.LocalPlayer`](Players.md)) and it can only be called from a
[`Class.LocalScript`](LocalScript.md) or from a [`Class.Script`](Script.md) with
[`RunContext`](BaseScript.md) set to
[`Client`](../enums/RunContext.md).

See
[Experience notifications](../../../production/promotion/experience-notifications.md)
for more details on implementing and customizing notifications, using
launch data, and more.

- **Code samples:** ExperienceNotificationService1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, Social

**Returns**

- `()`

## Events

### ExperienceNotificationService.OptInPromptClosed

Fires when the local player closes the prompt.

This event fires when the local player closes a prompt that was displayed
through [`PromptOptIn()`](ExperienceNotificationService.md).
It can only be connected in a [`Class.LocalScript`](LocalScript.md) or in a [`Class.Script`](Script.md)
with [`RunContext`](BaseScript.md) set to
[`Client`](../enums/RunContext.md).

See
[Experience notifications](../../../production/promotion/experience-notifications.md)
for more details on implementing and customizing notifications, using
launch data, and more.

- **Code samples:** ExperienceNotificationService1
- **security:** None
- **capabilities:** Players, Social
