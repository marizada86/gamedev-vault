---
title: "BadgeService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BadgeService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BadgeService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BadgeService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3f9bab1f4bc60533112dd38de1988d56f0ea9500c4290e511ed707d966b97ff4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BadgeService

Provides information on badges and awards them.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

`BadgeService` provides information and functionality related to
[badges](../../../production/publishing/badges.md). Badges are used across the
platform to recognize a player's achievements and activity. Upon awarding a
badge to a player, it is added to their inventory and displayed on their
profile page.

## Methods

### BadgeService:AwardBadge

Award a badge to a player given the ID of each.

- **Tags:** Yields, Deprecated
- **Deprecated:** Use [`AwardBadgeAsync()`](BadgeService.md) instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the user the badge is to be awarded to.
- `badgeId` (`int64`) — The ID of the badge to be awarded.

**Returns**

- `boolean` — Boolean of `true` if the badge was awarded successfully.

### BadgeService:AwardBadgeAsync

Award a badge to a player given the ID of each.

Grants a [`Class.Player`](Player.md) a badge with the [`UserId`](Player.md) and
the badge ID.

In order to successfully award a badge:

- The player must be presently connected to the experience.
- The player must not already have the badge (note that a player may
  delete an awarded badge from their profile and be awarded the badge
  again).
- The badge must be awarded from a server script (a [`Class.Script`](Script.md) with
  [`RunContext`](BaseScript.md) of [`Enum.RunContext.Server`](../enums/RunContext.md) or
  [`Enum.RunContext.Legacy`](../enums/RunContext.md)) or a [`Class.ModuleScript`](ModuleScript.md) eventually required
  by one, not from a client script.
- The badge must be awarded in a place that is part of the experience
  associated with the badge.
- The badge must be enabled; check this using the `IsEnabled` property of
  the badge fetched through [`Class.BadgeService:GetBadgeInfoAsync()`](BadgeService.md).

Rate limit is `50 + 35 * [number of users]` per minute.

- **Tags:** Yields
- **Code samples:** badges---awarding-a-badge
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the user the badge is to be awarded to.
- `badgeId` (`int64`) — The ID of the badge to be awarded.

**Returns**

- `boolean` — Boolean of `true` if the badge was awarded successfully.

### BadgeService:CheckUserBadgesAsync

Checks a list of badge IDs against a [`UserId`](Player.md) and
returns a list of badge IDs that the player owns.

Checks a list of badge IDs against a [`UserId`](Player.md) and
returns a list of badge IDs that the player owns. This method supports
batches of up to 10 badges; use [`Class.BadgeService:UserHasBadgeAsync()`](BadgeService.md)
for single badge lookups.

When called from a server script, any [`UserId`](Player.md) can be
used. If the user with the target user ID has not recently been in the
server, only badge IDs that are associated with the requesting experience
will be checked, and any badge IDs that are not associated with the
requesting experience will not be included in the response (as if they
were not owned).

For users that have recently been in the server, any badges for any
experiences can be queried, no matter who created the badge or which
experience it is used for.

In a client script (a [`Class.LocalScript`](LocalScript.md) or a [`Class.Script`](Script.md) with
[`RunContext`](BaseScript.md) of [`Enum.RunContext.Client`](../enums/RunContext.md)),
only the [`UserId`](Player.md) of the local user whose client is
running the script can be used.

Rate limit is `10 + 5 * [number of players]` per minute in each server.

- **Tags:** Yields, Deprecated
- **Deprecated:** Use [`GetUserBadgesAsync()`](BadgeService.md)
instead, which also returns the date each badge was awarded.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `userId` (`User`) — The [`UserId`](Player.md) of the player to check for ownership of the specified badges.
- `badgeIds` (`Array`) — The list of IDs of the badges to check ownership of. Maximum length of 10.

**Returns**

- `Array` — The list of badge IDs the given user owns out of the provided badge IDs. Empty if none of the provided badges are owned by the given user. Not guaranteed to be in the same order as the input list. Some badge IDs may be omitted if the user with the target `userId` has not recently been in the server and the badge IDs are not associated with the requesting experience.

### BadgeService:GetBadgeInfoAsync

Fetch information about a badge given its ID.

This method fetches information about a badge given its ID and returns a
dictionary with the following fields:

<table>
	<thead>
		<tr>
			<th>Key</th>
			<th>Type</th>
			<th>Description</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td><code>Name</code></td>
			<td>string</td>
			<td>The name of the badge.</td>
		</tr>
		<tr>
			<td><code>Description</code></td>
			<td>string</td>
			<td>The description of the badge.</td>
		</tr>
		<tr>
			<td><code>IconImageId</code></td>
			<td>int64</td>
			<td>The asset ID of the image for the badge.</td>
		</tr>
		<tr>
			<td><code>IsEnabled</code></td>
			<td>boolean</td>
			<td>Indicates whether the badge is available to be awarded.</td>
		</tr>
		<tr>
			<td><code>AwardCount</code></td>
			<td>int64</td>
			<td>The total number of times the badge has been awarded.</td>
		</tr>
		<tr>
			<td><code>PastDayAwardCount</code></td>
			<td>int64</td>
			<td>The number of times the badge was awarded in the past day.</td>
		</tr>
		<tr>
			<td><code>Rarity</code></td>
			<td>number</td>
			<td>The rarity of the badge as a value from 0.0 (0%) to 1.0 (100%), representing the percentage of players who earned the badge in the past day.</td>
		</tr>
	</tbody>
</table>

This method takes a brief moment to load the information from Roblox;
repeated calls will cache for a short duration.

- **Tags:** Yields
- **Code samples:** getbadgeinfoasync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `badgeId` (`int64`) — The badge ID of the badge whose information should be fetched.

**Returns**

- `Dictionary` — A dictionary of information about the specified badge.

### BadgeService:GetUserBadgesAsync

Checks a list of badge IDs against a [`Datatype.User`](../datatypes/User.md) and returns, for each
badge the player owns, its ID and the date it was awarded.

Checks a list of badge IDs against a [`Datatype.User`](../datatypes/User.md) and returns, for each
badge the player owns, a dictionary containing the badge's ID and the date
it was awarded. This method supports batches of up to 100 badges; use
[`Class.BadgeService:UserHasBadgeAsync()`](BadgeService.md) for single badge lookups.

Each entry in the returned list is a dictionary with the following fields:

<table>
	<thead>
		<tr>
			<th>Key</th>
			<th>Type</th>
			<th>Description</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td><code>BadgeId</code></td>
			<td>int64</td>
			<td>The ID of the owned badge.</td>
		</tr>
		<tr>
			<td><code>AwardedDate</code></td>
			<td>DateTime</td>
			<td>The date and time the badge was awarded to the user.</td>
		</tr>
	</tbody>
</table>

When called from a server script, any [`Datatype.User`](../datatypes/User.md) can be used. If the
user with the target [`Datatype.User`](../datatypes/User.md) has not recently been in the server,
only badge IDs that are associated with the requesting experience will be
checked, and any badge IDs that are not associated with the requesting
experience will not be included in the response (as if they were not
owned).

For users that have recently been in the server, any badges for any
experiences can be queried, no matter who created the badge or which
experience it is used for.

In a client script (a [`Class.LocalScript`](LocalScript.md) or a [`Class.Script`](Script.md) with
[`RunContext`](BaseScript.md) of [`Enum.RunContext.Client`](../enums/RunContext.md)),
only the [`Datatype.User`](../datatypes/User.md) of the local user whose client is running the
script can be used.

Rate limit is `10 + 5 * [number of players]` per minute in each server.

- **Tags:** Yields
- **Code samples:** badges---getting-earned-badges
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `userId` (`User`) — The [`Datatype.User`](../datatypes/User.md) of the player to check for ownership of the specified badges.
- `badgeIds` (`Array`) — The list of IDs of the badges to check ownership of. Maximum length of 100.

**Returns**

- `Array` — A list of dictionaries, one for each badge the given user owns out of the provided badge IDs. Each dictionary contains a `BadgeId` and an `AwardedDate`. Empty if none of the provided badges are owned by the given user. Not guaranteed to be in the same order as the input list. Some badge IDs may be omitted if the user with the target [`Datatype.User`](../datatypes/User.md) has not recently been in the server and the badge IDs are not associated with the requesting experience.

### BadgeService:IsDisabled

Returns whether a given badge is disabled.

This function returns whether the badge with the given ID is marked
**disabled** on the Roblox website. A badge can be disabled by its owner
on its page on the Roblox website, in the settings sub-menu. When a badge
is disabled, this function returns true and the badge can no longer be
awarded. A badge may be quickly re-enabled through the same menu.

In Studio, a badge can only be tested if it is **disabled**. Calling this
function with an enabled badge in Studio will return **true** and produce
a warning "Sorry, badges can only be tested if they are disabled on Roblox
game servers".

Note that even if a badge is enabled it may not necessarily be awardable
(for example if it isn't associated with the current game).

Badges that are associated with special events are a common reason for a
badge to be disabled. Often, it is easier to simply disable a badge
instead of hard-coding a time check for when some event ends.

- **Tags:** Yields, Deprecated
- **Deprecated:** This function is deprecated. Do not use it for new work. Instead, it can
be checked by calling BadgeService:GetBadgeInfoAsync() and checking the
IsEnabled field.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `badgeId` (`int64`) — The ID of the badge.

**Returns**

- `boolean` — True if the specified badge is not available to be awarded.

### BadgeService:IsLegal

Determines if a given badge is associated with the current game.

This function determines if a given badge is associated with the current
game. It returns true if the badge is associated with the current game.

Badges can only be awarded from a place that is part of the game
associated with the badge. This means, for example, a developer cannot
award a badge associated with another developer's game.

Even if this returns true, a badge may still not be award-able. For
example, it may be disabled.

- **Tags:** Yields, Deprecated
- **Deprecated:** This function is deprecated and will always return true. Do not use it for
new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `badgeId` (`int64`) — The badge ID of the badge.

**Returns**

- `boolean` — True if the badge is associated with the current game.

### BadgeService:UserHasBadge

Checks whether a user has the badge given the [`Class.Player.UserId`](Player.md) and
the badge ID.

Checks and returns whether a [`Class.Player`](Player.md) owns a badge given their
[`UserId`](Player.md) and the badge ID. You can call the function
from a server script or a [`Class.ModuleScript`](ModuleScript.md) eventually required by one.
When calling the method from a client script (a [`Class.LocalScript`](LocalScript.md) or a
[`Class.Script`](Script.md) with [`RunContext`](BaseScript.md) of
[`Enum.RunContext.Client`](../enums/RunContext.md)), it only works for the local user whose client
is running the script.

When called from a server script, any [`UserId`](Player.md) can be
used. If the user with the target user ID has not recently been in the
server, only badge IDs that are associated with the requesting experience
will be checked. If the requested badge ID is not associated with the
requesting experience and the target user has not recently been in the
server, the method behaves as if the badge is not owned.

For users that have recently been in the server, any badge for any
experience can be queried, no matter who created the badge or which
experience it is used for.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`Class.BadgeService:UserHasBadgeAsync()`](BadgeService.md) which should be used for new work
instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `userId` (`User`) — The user ID of the user.
- `badgeId` (`int64`) — The badge ID of the badge.

**Returns**

- `boolean` — True if the user has the badge.

### BadgeService:UserHasBadgeAsync

Checks whether a player has the badge given the [`Class.Player.UserId`](Player.md) and
the badge ID.

Checks and returns whether a [`Class.Player`](Player.md) owns a badge given their
[`UserId`](Player.md) and the badge ID. You can call this method
from a server script or a [`Class.ModuleScript`](ModuleScript.md) eventually required by one.
When calling this method from a client script (a [`Class.LocalScript`](LocalScript.md) or a
[`Class.Script`](Script.md) with [`RunContext`](BaseScript.md) of
[`Enum.RunContext.Client`](../enums/RunContext.md)), it only works for the local user whose client
is running the script.

When called from a server script, any [`UserId`](Player.md) can be
used. If the user with the target user ID has not recently been in the
server, only badge IDs that are associated with the requesting experience
will be checked. If the requested badge ID is not associated with the
requesting experience and the target user has not recently been in the
server, the method behaves as if the badge is not owned.

For users that have recently been in the server, any badge for any
experience can be queried, no matter who created the badge or which
experience it is used for.

Rate limit is `50 + 35 * [number of players]` per minute.

- **Tags:** Yields
- **Code samples:** badges---checking-earned-badges
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the player to check for ownership of the specified badge.
- `badgeId` (`int64`) — The badge ID of the badge whose ownership will be checked.

**Returns**

- `boolean` — Indicates if the specified user has the specified badge.
