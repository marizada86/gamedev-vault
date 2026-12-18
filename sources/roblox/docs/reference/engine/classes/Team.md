---
title: "Team"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Team.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Team.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Team
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0874085ddc40ecbfb6b6bc37811842c9630492c3ccaa0206afa49598088d677b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Team

The [`Class.Team`](Team.md) class represents a faction in a Roblox place. The only valid
parent for a Team is in the [`Class.Teams`](Teams.md) service.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** Team-Rebalance, Team-Kill-Check, Team-Only-Door, Party-Team-Integration

## Description

The [`Class.Team`](Team.md) class represents a faction in a Roblox place. The only valid
parent for a Team is in the [`Class.Teams`](Teams.md) service. Teams offer a range of
features that are useful to developers that can be divided into two rough
groups:

- Features that work 'out of the box'
- Features developers can program into their game.

**Built-in Team Behavior**

The following functionality of Teams exists by default and does not require
the developer to program any custom behavior.

- When part of a Team, the name above a player's character [`Class.Model`](Model.md) will
  be colored to the [`Class.Team.TeamColor`](Team.md)
- Changing [`Class.Player.TeamColor`](Player.md) will cause [`Class.Player.Team`](Player.md) to switch
  to the Team with the corresponding [`Class.Team.TeamColor`](Team.md)
- When using the default player list users will be grouped and displayed
  together as a team
- Setting [`Class.Player.Neutral`](Player.md) to true will cause the [`Class.Player`](Player.md) to be
  disassociated with the team, but it will not change [`Class.Player.Team`](Player.md) or
  [`Class.Player.TeamColor`](Player.md)
- When a [`Class.Player`](Player.md) joins a game, they will be allocated to the team with
  [`Class.Team.AutoAssignable`](Team.md) set to true that has the fewest players. If no
  auto assignable team is available, [`Class.Player.Neutral`](Player.md) will be set to
  true
- When [`Class.SpawnLocation.Neutral`](SpawnLocation.md) is set to false, only players whose
  [`Class.Player.TeamColor`](Player.md) matches [`Class.SpawnLocation.TeamColor`](SpawnLocation.md) can spawn
  on that [`Class.SpawnLocation`](SpawnLocation.md)
- When [`Class.SpawnLocation.AllowTeamChangeOnTouch`](SpawnLocation.md) is set to true, a player's
  [`Class.Player.TeamColor`](Player.md) will change to [`Class.SpawnLocation.TeamColor`](SpawnLocation.md) when
  their character touches the [`Class.SpawnLocation`](SpawnLocation.md)

**Optional Extended Team Behaviors**

Many developers chose to add the following features to teams in their own
code.

- Implement checks in weapon code to prevent friendly fire.
- Implement checks in doors or other features that allow only certain teams to
  use them
- Periodically reassign teams to maintain team balance

## Properties

### Team.AutoAssignable

This property determines whether [`Players`](Player.md) will be
automatically placed onto the [`Class.Team`](Team.md) when joining. If multiple teams
have this property set to true, Roblox will attempt to even the teams out
when [`Players`](Player.md) are added.

This property determines whether [`Players`](Player.md) will be
automatically placed onto the [`Class.Team`](Team.md) when joining. If multiple teams
have this property set to true, Roblox will attempt to even the teams out
when [`Players`](Player.md) are added.

When a [`Class.Player`](Player.md) joins a game they will be assigned to the
[`Class.Team`](Team.md) with [`Class.Team.AutoAssignable`](Team.md) set to true that has the
fewest players. If no such team is available, [`Class.Player.Neutral`](Player.md) will
be set to true.

Note while using this property will help even out teams when players are
added, it will not do anything when players are removed. For this reason
developers may wish to implement their own team balancing system.

- **Type:** `boolean`
- **Code samples:** Team-Rebalance
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

### Team.AutoColorCharacters

Deprecated and no longer functional. Historically set whether or not
[`Class.Player`](Player.md) character models on a team would be colored to
[`Class.Team.TeamColor`](Team.md).

Historically set whether or not [`Class.Player`](Player.md) character models on a team
would be colored to [`Class.Team.TeamColor`](Team.md).

Developers are advised not to use this property as the script which
changed the team colors has since been removed from the default character.
This property is deprecated and should not be used for new work.

- **Type:** `boolean`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is deprecated and no longer functions, it should not be used
for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Players

### Team.Score

This property can be used to store an integer value associated with the
team. This property offers no additional functionality and is not used by
any game services.

This property can be used to store an integer value associated with the
team. This property offers no additional functionality and is not used by
any game services.

This property is deprecated and should not be used by developers for new
work.

- **Type:** `int`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is deprecated and should not be used in new work. For more
information on how to handle leaderboards and scoring please see
[this tutorial](../../../players/leaderboards.md).
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Players

### Team.TeamColor

This property sets the color of the [`Class.Team`](Team.md). Determines the
[`Class.Player.TeamColor`](Player.md) property of players who are a member of the team.
Also determines the color displayed on the player list and above player's
heads.

This property sets the color of the [`Class.Team`](Team.md). Determines the
[`Class.Player.TeamColor`](Player.md) property of players who are a member of the team.

A lot of Roblox's default team functionality is based on the team color,
rather than the name or object. For example,
[`SpawnLocations`](SpawnLocation.md) can be assigned to a team via
[`Class.SpawnLocation.TeamColor`](SpawnLocation.md). For this reason it is recommended that
developers ensure each [`Class.Team`](Team.md) has a unique TeamColor.

Any player which is a part of a team will have their name color changed to
the team's TeamColor property. They will also be put underneath the team
heading on the player list.

- **Type:** `BrickColor`
- **Code samples:** Team-Only-Door
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Players

## Methods

### Team:GetPlayers

Returns a list of [`Players`](Player.md) who are assigned to the
[`Class.Team`](Team.md). A [`Class.Player`](Player.md) is considered assigned if their
[`Class.Player.Team`](Player.md) property is equal to the [`Class.Team`](Team.md) and
[`Class.Player.Neutral`](Player.md) is false.

Returns a list of [`Players`](Player.md) who are assigned to the
[`Class.Team`](Team.md). A [`Class.Player`](Player.md) is considered assigned if their
[`Class.Player.Team`](Player.md) property is equal to the [`Class.Team`](Team.md) and
[`Class.Player.Neutral`](Player.md) is false.

This function has a number of potential uses, including counting the
number of players on a [`Class.Team`](Team.md) or giving every [`Class.Player`](Player.md) on a
[`Class.Team`](Team.md) a [`Class.Tool`](Tool.md).

- **Code samples:** Teams-GetTeams
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Players

**Returns**

- `List<Player>` — An array of [`Players`](Player.md) in the [`Class.Team`](Team.md).

## Events

### Team.PlayerAdded

Fires whenever a [`Class.Player`](Player.md) is assigned to the [`Class.Team`](Team.md). A player
is considered assigned if their [`Class.Player.Team`](Player.md) property is equal to
the [`Class.Team`](Team.md) and [`Class.Player.Neutral`](Player.md) is false.

Fires whenever a [`Class.Player`](Player.md) is assigned to the [`Class.Team`](Team.md). A player
is considered assigned if their [`Class.Player.Team`](Player.md) property is equal to
the [`Class.Team`](Team.md) and [`Class.Player.Neutral`](Player.md) is false.

This event is team specific and will only fire when a [`Class.Player`](Player.md)
joints the specific [`Class.Team`](Team.md). Any function connected to this event
will be passed the [`Class.Player`](Player.md) object of the player who joined the
team. For example:

    Team.PlayerAdded:Connect(function(player)
    	print(player.Name.." has joined the team")
    end)

- **Code samples:** Team-Rebalance
- **security:** None
- **capabilities:** Players

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) that was added.

### Team.PlayerRemoved

Fires whenever a [`Class.Player`](Player.md) is removed from a [`Class.Team`](Team.md). This can
be due to the [`Class.Player`](Player.md) leaving the game, [`Class.Player.Neutral`](Player.md)
being set to true or the [`Class.Player`](Player.md) joining a different team.

Fires whenever a [`Class.Player`](Player.md) is removed from a [`Class.Team`](Team.md). This can
be due to the [`Class.Player`](Player.md) leaving the game, [`Class.Player.Neutral`](Player.md)
being set to true or the [`Class.Player`](Player.md) joining a different team.

This event is team specific and will only fire when a [`Class.Player`](Player.md)
leaves the specific [`Class.Team`](Team.md). Any function connected to this event
will be passed the [`Class.Player`](Player.md) object of the player who left the team.
For example:

    Team.PlayerRemoved:Connect(function(player)
    	print(player.Name.." has left the team")
    end)

- **Code samples:** Team-Rebalance
- **security:** None
- **capabilities:** Players

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) removed.
