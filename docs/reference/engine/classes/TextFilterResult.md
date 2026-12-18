---
title: "TextFilterResult"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextFilterResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextFilterResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextFilterResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d178e0be18ced69d7ae77660912fc5531afd9ffb9d51a8878ed1e693e90836cc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextFilterResult

Represents the result of a call to [`Class.TextService:FilterStringAsync()`](TextService.md),
used to distribute a filtered string accordingly.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

Represents the result of a call to [`Class.TextService:FilterStringAsync()`](TextService.md).
Used to distribute a filtered string accordingly.

## Methods

### TextFilterResult:GetChatForUserAsync

Returns the text in a properly filtered manner for the specified
[`Class.Player.UserId`](Player.md).

This method returns the text in a properly filtered manner for the
specified [`Class.Player.UserId`](Player.md) using the least restrictive filtering
appropriate for that user, with [`Class.Chat`](Chat.md) privacy settings of both
users enforced. This should be used in the context of chats between
players, although there are some other cases where text filtering is
required.

The returned string should only be shown to the target user, as it might
not be appropriate for all users.

If this method throws an error, the string should **not** be displayed to
the user. Cases for error include:

- The two users are not allowed to chat, for example if
  [`Class.Chat:CanUserChatAsync()`](Chat.md) would return `false` for the given
  sender and receiver.
- The user with the ID `toUserId` is not online on the current server.

This function will return immediately in most cases, although it will
yield if the target user has just joined the server and their filtering
info is not yet loaded.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method is deprecated and returns an empty string. Text filtering
pertaining to chat should be done through [`Class.TextChatService`](TextChatService.md), and
experiences that do not properly filter player-generated chat text may be
subject to moderation.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `toUserId` (`int64`) — [`Class.Player.UserId`](Player.md) of the user being chatted.

**Returns**

- `string` — Filtered text string.

### TextFilterResult:GetNonChatStringForBroadcastAsync

Returns the text in a properly filtered manner for all users.

Returns the text in a properly filtered manner for all users. This should
be used in the context of non-chat text that every user can see, such as
for a dialog that lets a user write a message on a sign, visible to all
users on the server even after the author has left.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `string` — Filtered text string.

### TextFilterResult:GetNonChatStringForUserAsync

Returns the text in a properly filtered manner for the specified
[`Class.Player.UserId`](Player.md) based on age and other details.

Returns the text in a properly filtered manner for the specified
[`Class.Player.UserId`](Player.md) based on age and other details. This should be used
in the context of non-chat text that one specific user can see, such as
the name of a pet.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `toUserId` (`int64`) — [`Class.Player.UserId`](Player.md) of the user intended to see/receive the text.

**Returns**

- `string` — Filtered text string.
