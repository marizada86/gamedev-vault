---
title: "PointsService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PointsService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PointsService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PointsService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 02913d67c1d8f9a38e6c3967920ced63f1058a603369ec06343ff02951094642
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PointsService

This service controls the points award system used to showcase a player's
achievements and participation throughout Roblox.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, Deprecated
- **Deprecated:** This class was once used to control an ancient achievement system since
removed and deprecated. It and its members should not be used in new work.

## Description

The PointsService class controls points.

Points are an award system used to showcase a player's achievements and
participation throughout Roblox. How points are awarded through this service
is at the discretion of the game's developer.

## Methods

### PointsService:AwardPoints

Attempts to award the user with the specified [`Class.Player.UserId`](Player.md) the
specified number of points.

This function attempts to award the user with the specified
[`Class.Player.UserId`](Player.md) the specified number of points.

If successful, this function will return the UserId of the user the points
were awarded to, the number of points awarded, the new total number of
points the user has in the game and another value which appears to always
be 0.

This function will cause an error if the specified UserId is not positive
or if the number of points specified is 0.

The function can be used to award a negative number of points to a user
however.

- **Tags:** Yields, Deprecated
- **Deprecated:** This function was once part of the `PointService` class used to control an
ancient achievement system since removed and deprecated. It should not be
used in new work.
- **Code samples:** PointsService-AwardPoints1, PointsService-AwardPoints
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `userId` (`int64`)
- `amount` (`int`)

**Returns**

- `Tuple`

### PointsService:GetAwardablePoints

Returns the number of points the current game has available to award to
players.

This function returns the number of points the current game has available
to award to players.

- **Tags:** Deprecated
- **Deprecated:** This function was once part of the `PointService` class used to control an
ancient achievement system since removed and deprecated. It should not be
used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `int`

### PointsService:GetGamePointBalance

Returns the total number of points a player has in the current game.

This function returns the total number of points a player has in the
current game.

- **Tags:** Yields, Deprecated
- **Deprecated:** This function was once part of the `PointService` class used to control an
ancient achievement system since removed and deprecated. It should not be
used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `userId` (`int64`)

**Returns**

- `int`

### PointsService:GetPointBalance

Returns the total number of points the given player has across all games.

This function returns the total number of points the given player has
across **_all_** games.

- **Tags:** Yields, Deprecated
- **Deprecated:** This function was once part of the `PointService` class used to control an
ancient achievement system since removed and deprecated. It should not be
used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `userId` (`int64`)

**Returns**

- `int`

## Events

### PointsService.PointsAwarded

Fires when points have been successfully awarded to a player, while also
passing along the updated balance of points the player has in the current
game and all games.

This event fires when points have been successfully awarded to a player,
while also passing along the updated balance of points the player has in
the current game and all games.

When a player is awarded points successfully the below example would print
the userId and their new point balance. If, for example, the Roblox
account was awarded thirty points (and had none to begin with)

> User: 1 has now earned 30 (+30) points in the current game, now making
> their total balance

would be printed.

- **Deprecated:** This function was once part of the `PointService` class used to control an
ancient achievement system since removed and deprecated. It should not be
used in new work.
- **Code samples:** PointsService-PointsAwarded1, PointsService-PointsAwarded
- **security:** None
- **capabilities:** Basic

**Parameters**

- `userId` (`int64`)
- `pointsAwarded` (`int`)
- `userBalanceInGame` (`int`)
- `userTotalBalance` (`int`)
