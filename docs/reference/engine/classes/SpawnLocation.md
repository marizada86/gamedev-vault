---
title: "SpawnLocation"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SpawnLocation.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SpawnLocation.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SpawnLocation
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 615e7c2d7b714235679e113c0216bb71fbfd24c03a0595e4b4a17d5a31c9748d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SpawnLocation

[`SpawnLocations`](SpawnLocation.md), or "spawns" determine where a
[`Class.Player`](Player.md) respawns when they die. They can be configured to allow only
certain players to use each spawn, using [`Teams`](Team.md). They also control
how [`ForceFields`](ForceField.md) are set up for newly-spawned players.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Part
- **Code samples:** SpawnLocation-Checkpoints

## Description

SpawnLocations, or "spawns" determine where a [`Class.Player`](Player.md) respawns when
they die. They can be configured to allow only certain players to use each
spawn, using [`Teams`](Team.md). They also control how
[`ForceFields`](ForceField.md) are set up for newly-spawned players.

SpawnLocations can be used as checkpoints, such as in an obstacle course,
using the [`Class.SpawnLocation.AllowTeamChangeOnTouch`](SpawnLocation.md) property, so that when
a player touches it, they will change teams to the SpawnLocation's team. In
this case, only the first [`Class.Team`](Team.md) should have [`Class.Team.AutoAssignable`](Team.md)
set to true, else players will not start at the first checkpoint.

Note if a SpawnLocation is added to the [`Class.Workspace`](Workspace.md) in Studio with
[`Class.SpawnLocation.Neutral`](SpawnLocation.md) set to false a Team will be created
corresponding to [`Class.SpawnLocation.TeamColor`](SpawnLocation.md) if it does not already exist.
This behavior does not occur when spawns are created in-game using a
[`Class.Script`](Script.md) or if the properties of the SpawnLocation are changed after
already being added. It is recommended that developers always set up their
teams manually and not rely on this behavior.

#### Spawning Rules

There are several rules that come into play for a given SpawnLocation when a
player respawns:

- When [`Class.SpawnLocation.Neutral`](SpawnLocation.md) is set to false only
  [`Players`](Player.md) with [`Class.Player.TeamColor`](Player.md) matching
  [`Class.SpawnLocation.TeamColor`](SpawnLocation.md) will respawn above it
- When [`Class.SpawnLocation.Neutral`](SpawnLocation.md) is set to true any Player can spawn above
  it regardless of [`Class.SpawnLocation.TeamColor`](SpawnLocation.md)
- If multiple eligible spawns are available to a [`Class.Player`](Player.md), a random one
  will be chosen
- Players will spawn at different points on top of a SpawnLocation, but
  currently, they may still spawn on top of each other if they spawn right
  after one and other

See also:

- If you'd like to configure how long it takes for a player to respawn, take a
  look at the [`RespawnTime`](Players.md) property

## Properties

### SpawnLocation.AllowTeamChangeOnTouch

Allows a [`Class.Player`](Player.md) to join the team by touching the
[`Class.SpawnLocation`](SpawnLocation.md). When set to true, if a [`Class.Player`](Player.md) character
comes into contact with the [`Class.SpawnLocation`](SpawnLocation.md), the player's
[`Class.Player.TeamColor`](Player.md) will be set to [`Class.SpawnLocation.TeamColor`](SpawnLocation.md).

Allows a [`Class.Player`](Player.md) to join the team by touching the
[`Class.SpawnLocation`](SpawnLocation.md). When set to true, if a [`Class.Player`](Player.md) character
comes into contact with the [`Class.SpawnLocation`](SpawnLocation.md), the player's
[`Class.Player.TeamColor`](Player.md) will be set to [`Class.SpawnLocation.TeamColor`](SpawnLocation.md).
[`Class.Player.Neutral`](Player.md) will also be set to [`Class.SpawnLocation.Neutral`](SpawnLocation.md)
upon contact, meaning a player can also become neutral by touching a spawn
location.

This will not function when [`Class.SpawnLocation.Enabled`](SpawnLocation.md) is set to false.

###### Making Checkpoints

This feature is often used to make checkpoints in obstacle courses or
similar games.

- **Type:** `boolean`
- **Code samples:** SpawnLocation-Checkpoints
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Teams
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, Players

### SpawnLocation.Duration

The length of time, in seconds, that a [`Class.ForceField`](ForceField.md) will be applied
to a [`Class.Player`](Player.md) character spawning at this [`Class.SpawnLocation`](SpawnLocation.md). If
Duration is zero, the [`Class.ForceField`](ForceField.md) is never created, and it will not
trigger the [`Class.Instance.DescendantAdded`](Instance.md) or
[`Class.Instance.ChildAdded`](Instance.md) events.

The length of time, in seconds, that a [`Class.ForceField`](ForceField.md) will be applied
to a [`Class.Player`](Player.md) character spawning at this [`Class.SpawnLocation`](SpawnLocation.md). If
Duration is zero, the [`Class.ForceField`](ForceField.md) is never created, and it will not
trigger the [`Class.Instance.DescendantAdded`](Instance.md) or
[`Class.Instance.ChildAdded`](Instance.md) events.

This default value of this property is 10 seconds.

The duration feature allows developers to easily give
[`Players`](Player.md) protection from 'spawn killing' which can be a
frustrating experience for players. Note, [`ForceFields`](ForceField.md)
will only protect users from [`Explosions`](Explosion.md) and weapons that
use [`Class.Humanoid:TakeDamage()`](Humanoid.md) to deal damage or otherwise check for a
[`Class.ForceField`](ForceField.md).

- **Type:** `int`
- **Code samples:** SpawnLocation-ForceField
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Forcefield
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, Players

### SpawnLocation.Enabled

Sets whether or not the [`Class.SpawnLocation`](SpawnLocation.md) is enabled. When disabled
players cannot spawn at the [`Class.SpawnLocation`](SpawnLocation.md) and the
AllowTeamChangeOnTouch functionality is disabled.

Sets whether or not the [`Class.SpawnLocation`](SpawnLocation.md) is enabled. When disabled
players cannot spawn at the [`Class.SpawnLocation`](SpawnLocation.md) and the
[`Class.SpawnLocation.AllowTeamChangeOnTouch`](SpawnLocation.md) functionality is disabled.

This property provides the most convenient way of preventing
[`Players`](Player.md) from spawning at a spawn.

Note, although team changing on touch using
[`Class.SpawnLocation.AllowTeamChangeOnTouch`](SpawnLocation.md) is disabled when Enabled is
set to false, other touched events using [`Class.BasePart.Touched`](BasePart.md) will
still fire.

- **Type:** `boolean`
- **Code samples:** SpawnLocation-Enabled
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, Players

### SpawnLocation.Neutral

Whether or not a [`Class.SpawnLocation`](SpawnLocation.md) is affiliated with a specific team.
This means that any [`Class.Player`](Player.md), of any [`Class.Team`](Team.md), can spawn on it
if this property is set to true.

Whether or not a spawn is affiliated with a specific team. This means that
any [`Class.Player`](Player.md), of any [`Class.Team`](Team.md), can spawn on it if this property
is set to true.

If Neutral is set to false, only players whose [`Class.Player.TeamColor`](Player.md) is
equal to [`Class.SpawnLocation.TeamColor`](SpawnLocation.md) can use the
[`Class.SpawnLocation`](SpawnLocation.md).

If [`Class.SpawnLocation.AllowTeamChangeOnTouch`](SpawnLocation.md) is true
[`Class.Player.Neutral`](Player.md) will be set to this property upon contact with the
spawn.

- **Type:** `boolean`
- **Code samples:** SpawnLocation-Checkpoints
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Teams
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, Players

### SpawnLocation.TeamColor

Sets what team the [`Class.SpawnLocation`](SpawnLocation.md) is affiliated to. If
[`Class.SpawnLocation.Neutral`](SpawnLocation.md) property is false, only
[`Players`](Player.md) with the same [`Class.Player.TeamColor`](Player.md) as the
spawn's TeamColor will be able to spawn there.

The TeamColor property sets what team the [`Class.SpawnLocation`](SpawnLocation.md) is
affiliated to. If [`Class.SpawnLocation.Neutral`](SpawnLocation.md) property is false, only
[`Players`](Player.md) with the same [`Class.Player.TeamColor`](Player.md) as the
spawn's TeamColor will be able to spawn there.

If [`Class.SpawnLocation.AllowTeamChangeOnTouch`](SpawnLocation.md) is true
[`Class.Player.Neutral`](Player.md) will be set to this property upon contact with the
spawn.

- **Type:** `BrickColor`
- **Code samples:** SpawnLocation-Checkpoints
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Teams
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, Players
