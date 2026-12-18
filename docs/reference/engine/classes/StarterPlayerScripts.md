---
title: "StarterPlayerScripts"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StarterPlayerScripts.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StarterPlayerScripts.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StarterPlayerScripts
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 53ad7282e3de4ea086db4860725aea5798e50f924caf8b1ffd26ee21bc2c39d1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StarterPlayerScripts

A container for objects to be copied to a Player's PlayerScripts when they
join a game.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** StarterCharacterScripts

## Description

[`Class.StarterPlayerScripts`](StarterPlayerScripts.md) is a container object located within the
[`Class.StarterPlayer`](StarterPlayer.md) service. It can contain [`LocalScripts`](LocalScript.md)
and other objects to be copied to the [`Class.PlayerScripts`](PlayerScripts.md) container once
when a [`Class.Player`](Player.md) joins the game. For example, if you want to create
special effects on the client when certain conditions are met, you can place a
[`Class.LocalScript`](LocalScript.md) within this container to do that.

When an experience is run, this object will also house the default
multi-platform Roblox control scripts for the camera and character. If
[`LocalScripts`](LocalScript.md) named `CameraScript` or `ControlScript` are
placed within this container, they will **replace** the Roblox defaults for
those scripts respectively. If desired, you can add empty
[`LocalScripts`](LocalScript.md) for each of these to disable them altogether;
this is useful for experiences that do not follow the typical control
paradigms of a Roblox experience.
