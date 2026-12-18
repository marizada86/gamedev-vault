---
title: "GroupService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GroupService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GroupService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GroupService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5027670cdb8ec37539a93327ec9afcf745cd9ed3b69a9a1dc66a3fd604bc73a5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GroupService

GroupService is a service that allows developers to fetch information about a
Roblox group from within a game.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated
- **Code samples:** Group-Ally-Enemy-Checker

## Description

`GroupService` is a service that allows developers to fetch information about
a Roblox group from within a game.

Basic information on the group, including its name, description, owner, roles
and emblem can be fetched using [`Class.GroupService:GetGroupInfoAsync()`](GroupService.md).
Lists of a group's allies and enemies can be fetched using
[`Class.GroupService:GetAlliesAsync()`](GroupService.md) and
[`Class.GroupService:GetEnemiesAsync()`](GroupService.md).

`GroupService` can also be used to fetch a list of groups a player is a member
of, using [`Class.GroupService:GetGroupsAsync()`](GroupService.md). If you wish to verify if a
player is in a group, use the [`Class.Player:IsInGroupAsync()`](Player.md) method rather
than [`Class.GroupService:GetGroupsAsync()`](GroupService.md).

The service has a number of useful applications, such as detecting if a player
is an ally or enemy upon joining the game, or prompting a player to join a
group using the [`Class.GroupService:PromptJoinAsync()`](GroupService.md) method.

## Methods

### GroupService:GetAlliesAsync

Returns a [`Class.StandardPages`](StandardPages.md) object including information on all of the
specified group's allies.

Returns a [`Class.StandardPages`](StandardPages.md) object including information on all of the
specified group's allies.

This pages does not include a list of group IDs but instead a list of
group information tables, mirroring the format of those returned by
[`Class.GroupService:GetGroupInfoAsync()`](GroupService.md). See below for the structure of
these tables.

```lua
group = {
    Name = "Knights of the Seventh Sanctum",
    Id = 377251,
    Owner = {
        Name = "Vilicus",
        Id = 23415609
    },
    EmblemUrl = "http://www.roblox.com/asset/?id=60428602",
    Description = "We fight alongside the balance to make sure no one becomes too powerful",
    Roles = {
        [1] = {
            Name = "Apprentice",
            Rank = 1
        },
        [2] = {
            Name = "Warrior",
            Rank = 2
        },
        [3] = {
            Name = "Earth Walker",
            Rank = 255
        }
    }
}
```

Note, as this function returns a [`Class.StandardPages`](StandardPages.md) object rather than
an array, developers may wish to convert it to an array for ease of use
(see examples).

This function has a number of useful applications, including detecting if
a player is a member of an allied group.

For enemies, use [`Class.GroupService:GetEnemiesAsync()`](GroupService.md).

- **Tags:** Yields
- **Code samples:** GroupService-GetAlliesAsync1, Group-Ally-Enemy-Checker
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Groups

**Parameters**

- `groupId` (`int64`) — The group's ID.

**Returns**

- `StandardPages` — A [`Class.StandardPages`](StandardPages.md) object containing group information tables for each of the specified group's allies.

### GroupService:GetEnemiesAsync

Returns a [`Class.StandardPages`](StandardPages.md) object including information on all of the
specified group's enemies.

Returns a [`Class.StandardPages`](StandardPages.md) object including information on all of the
specified group's enemies.

This pages does not include a list of group IDs but instead a list of
group information tables, mirroring the format of those returned by
[`Class.GroupService:GetGroupInfoAsync()`](GroupService.md). See below for the structure of
these tables.

```lua
group = {
    Name = "Knights of the Seventh Sanctum",
    Id = 377251,
    Owner = {
        Name = "Vilicus",
        Id = 23415609
    },
    EmblemUrl = "http://www.roblox.com/asset/?id=60428602",
    Description = "We fight alongside the balance to make sure no one becomes too powerful",
    Roles = {
        [1] = {
            Name = "Apprentice",
            Rank = 1
        },
        [2] = {
            Name = "Warrior",
            Rank = 2
        },
        [3] = {
            Name = "Earth Walker",
            Rank = 255
        }
    }
}
```

Note, as this function returns a [`Class.StandardPages`](StandardPages.md) object rather than
an array, developers may wish to convert it to an array for ease of use
(see examples).

This function has a number of useful applications, including detecting if
a player is a member of an enemy group.

For allies, use [`Class.GroupService:GetAlliesAsync()`](GroupService.md).

- **Tags:** Yields
- **Code samples:** GroupService-GetEnemiesAsync1, Group-Ally-Enemy-Checker
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Groups

**Parameters**

- `groupId` (`int64`) — The group's ID.

**Returns**

- `StandardPages` — A [`Class.StandardPages`](StandardPages.md) object containing group information tables for each of the specified group's enemies.

### GroupService:GetGroupInfoAsync

Returns a table containing information about the given group.

Returns a table containing information about the given group.

The table returned is the same format as that returned in
[`Class.GroupService:GetAlliesAsync()`](GroupService.md) and
[`Class.GroupService:GetEnemiesAsync()`](GroupService.md). This format can be seen below.

```lua
group = {
    Name = "Knights of the Seventh Sanctum",
    Id = 377251,
    Owner = {
        Name = "Vilicus",
        Id = 23415609
    },
    EmblemUrl = "http://www.roblox.com/asset/?id=60428602",
    Description = "We fight alongside the balance to make sure no one becomes too powerful",
    Roles = {
        [1] = {
            Name = "Apprentice",
            Rank = 1
        },
        [2] = {
            Name = "Warrior",
            Rank = 2
        },
        [3] = {
            Name = "Earth Walker",
            Rank = 255
        }
    }
}
```

Note, if a group has no owner the Owner field will be set to `nil`.

This function has a number of useful applications, including loading the
latest description and logo of a group for display in a group base.

- **Tags:** Yields
- **Code samples:** GroupService-GetGroupInfoAsync1, Load-Group-Emblem
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Groups
- **open_cloud_equivalents:** `[{"path":"GET /cloud/v2/groups/{group_id}","relationship":"equivalent_partial","note":"GroupService:GetGroupInfoAsync and GET /cloud/v2/groups/{group_id} both retrieve the specified group, but the engine response includes the emblem URL and roles while Open Cloud returns different group metadata and an owner resource path."}]`

**Parameters**

- `groupId` (`int64`) — The group ID of the group.

**Returns**

- `Variant` — A dictionary of information about the group.

### GroupService:GetGroupsAsync

Returns a list of tables containing information on all of the groups a
given player is a member of.

This function returns a list of tables containing information on all of
the groups a given [`Class.Player`](Player.md) is a member of.

The list returned will include an entry for every group the player is a
member of. These entries are tables with the following fields.

<table>
	<thead>
		<tr>
			<th>Name</th>
			<th>Description</th>
		</tr>
	</thead>
	<tbody>
<tr>
  <td><b>Name</b></td>
  <td>The group's name</td>
</tr> 
<tr>
  <td><b>Id</b></td>
  <td>The group ID</td>
</tr>
<tr>
  <td><b>EmblemUrl</b></td>
  <td>An asset url linking to the group's thumbnail (for example: http://www.roblox.com/asset/?id=276165514)</td>
</tr>
<tr>
  <td><b>EmblemId</b></td>
  <td>The assetId of the emblem, the same which is used in the EmblemUrl</td>
</tr>
<tr>
  <td><b>Rank</b> <i>(deprecated)</i></td>
  <td>The rankId the player has. Deprecated: players may now hold more than one role in a group. Use <code>Class.GroupService:GetRolesInGroupAsync()</code> instead.</td>
</tr>
<tr>
  <td><b>Role</b> <i>(deprecated)</i></td>
  <td>The name of the player's group rank. Deprecated: players may now hold more than one role in a group. Use <code>Class.GroupService:GetRolesInGroupAsync()</code> instead.</td>
</tr>
<tr>
  <td><b>IsPrimary</b></td>
  <td>A boolean indicating if this is the player's primary group</td>
</tr>
<tr>
  <td><b>IsInClan</b> <i>(deprecated)</i></td>
  <td>Always <code>false</code>. Deprecated: the Clans feature has been sunset.</td>
</tr>
</tbody>
</table>

Note unlike [`Class.GroupService:GetAlliesAsync()`](GroupService.md) and
[`Class.GroupService:GetEnemiesAsync()`](GroupService.md), GetGroupsAsync returns a table
rather than a [`Class.StandardPages`](StandardPages.md) object.

- **Tags:** Yields
- **Code samples:** GetGroupsAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Groups

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the user.

**Returns**

- `Array` — An array of dictionaries containing information on the group's the [`Class.Player`](Player.md) is a member of.

### GroupService:GetRolesInGroupAsync

Returns all roles held by the specified user in the specified group,
supporting multi-role group membership.

Returns a table describing all roles the specified user holds in the
specified group. In a multi-role world, a user may belong to more than one
role simultaneously.

The returned table has the following structure:

| Key      | Type    | Description                                                       |
| -------- | ------- | ----------------------------------------------------------------- |
| IsMember | boolean | `true` if the user is a member of the group                       |
| Roles    | array   | Array of role tables (empty if not a member or no non-base roles) |

Each entry in the `Roles` array has the following structure:

| Key  | Type    | Description              |
| ---- | ------- | ------------------------ |
| Id   | integer | Unique role ID           |
| Name | string  | Display name of the role |
| Rank | integer | Rank value (0–255)       |

The `Roles` array is ordered from the highest role to the lowest role.
Only public roles are included. A role's `Rank` value is retained for
backwards compatibility, but does not determine its position in the role
hierarchy. Use the stable `Id` to identify a role.

This method supersedes [`Class.Player:GetRankInGroupAsync()`](Player.md) and
[`Class.Player:GetRoleInGroupAsync()`](Player.md), which return only the member's
highest public role.

This call may not yield the most up-to-date information. Results are
cached per user and group, so multiple calls with the same `userId` and
`groupId` may yield the same result until the cache expires. The caching
behavior is on a per-peer basis: a server does not share the same cache as
a client.

When a player joins a group in-experience due to a call to
[`Class.GroupService:PromptJoinAsync()`](GroupService.md), any cached result for that player
and group will be cleared on the client where the prompt was shown.

- **Tags:** Yields
- **Code samples:** GroupService-GetRolesInGroupAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Groups
- **open_cloud_equivalents:** `[{"path":"GET /cloud/v2/groups/{group_id}/memberships","relationship":"equivalent_partial","note":"GroupService:GetRolesInGroupAsync and GET /cloud/v2/groups/{group_id}/memberships both retrieve a user's assigned group roles, but Open Cloud returns role resource paths in a filterable membership list rather than the engine API's IsMember value and role ID, name, and rank objects."}]`

**Parameters**

- `userId` (`User`) — The user's ID.
- `groupId` (`int64`) — The group's ID.

**Returns**

- `Variant` — A table with two fields: `IsMember` (boolean) and `Roles` (array of public role tables). Each role table contains `Id` (integer), `Name` (string), and `Rank` (integer). The array is ordered from highest to lowest role.

### GroupService:PromptJoinAsync

Prompts the local [`Class.Player`](Player.md) to join a specified Roblox group via a
native modal.

`PromptJoinAsync()` displays a prompt to the local player through which
they may join the specified Roblox group. The group must exist and the
player must meet the eligibility criteria to join. If the player is
ineligible, this method will return [`Enum.GroupMembershipStatus.None`](../enums/GroupMembershipStatus.md).

Note that you can use [`Class.Player:IsInGroupAsync()`](Player.md) to check the
player's current membership status before calling this method.

If the player successfully joins, any cached results from
[`Class.GroupService:GetRolesInGroupAsync()`](GroupService.md),
[`Class.Player:GetRankInGroupAsync()`](Player.md), and
[`Class.Player:GetRoleInGroupAsync()`](Player.md) for that player and group will be
cleared on the client where the prompt was shown.

- **Tags:** Yields
- **Code samples:** GroupService-PromptJoinAsync1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Groups

**Parameters**

- `groupId` (`int64`) — ID of the group to prompt the player to join. This must be a valid group ID.

**Returns**

- `GroupMembershipStatus` — [`Enum.GroupMembershipStatus`](../enums/GroupMembershipStatus.md) indicating the player's group membership status after the prompt is closed. If the player closes the prompt without joining, this will return [`Enum.GroupMembershipStatus.None`](../enums/GroupMembershipStatus.md) or their previous status if they were already a member.
