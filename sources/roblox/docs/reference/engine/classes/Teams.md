---
title: "Teams"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Teams.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Teams.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Teams
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7421669eecca33484f18569e1769a40211f1acbb5a0694edd8126d3207713c08
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Teams

The Teams service holds a game's [`Class.Team`](Team.md) objects. [`Class.Team`](Team.md) objects
must be parented to the Teams service.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service
- **Code samples:** Team-Rebalance, Team-Only-Door, Team-Kill-Check

## Description

The Teams service holds a game's [`Class.Team`](Team.md) objects. [`Class.Team`](Team.md) objects
must be parented to the Teams service.

Teams offer a range of features that are useful to developers. These can
broadly be divided into features that work out-of-the-box and features
developers can program into their game.

**Built-in team behavior** The following functionality of Teams exists by
default and does not require the developer to program any custom behavior.

- When part of a Team, the name above a player's character [`Class.Model`](Model.md) will
  be colored to the [`Class.Team.TeamColor`](Team.md)
- Changing [`Class.Player.TeamColor`](Player.md) will cause [`Class.Player.Team`](Player.md) switch to
  the Team with the corresponding [`Class.Team.TeamColor`](Team.md)
- When using the default player list users will be grouped and displayed by
  team
- Setting [`Class.Player.Neutral`](Player.md) to true will cause the [`Class.Player`](Player.md) to be
  dis-associated with the team, but will not change [`Class.Player.Team`](Player.md) or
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

**Optional extended team behavior** Many developers chose to add the following
features to teams in their own code.

- Implement checks for team in weapon code to prevent team killing
- Implement doors or other features that only certain teams can use
- Periodically reassign teams to maintain team balance

## Methods

### Teams:GetTeams

Returns a table containing the game's [`Class.Team`](Team.md) objects. Will only
return [`Class.Team`](Team.md) objects that are parented to the [`Class.Teams`](Teams.md)
service.

The GetTeam function returns a table containing the game's [`Class.Team`](Team.md)
objects.

Note this will only return Team objects that are directly parented to the
[`Class.Teams`](Teams.md) service. For this reason it is recommended developers only
parent [`Class.Team`](Team.md) objects to the [`Class.Teams`](Teams.md) service and not to other
[`Instances`](Instance.md) (or to each other).

- **Code samples:** Teams-GetTeams
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `List<Team>` — An array of [`Teams`](Team.md) in the game.

### Teams:RebalanceTeams

Evens the number of people on each team. This function does not work
correctly and should not be used.

Evens the number of people on each team. This function does not work
correctly and should not be used.

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated and no longer functions correctly. It
should not be used. Developers should instead implement their own team
sorting systems.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `()`
