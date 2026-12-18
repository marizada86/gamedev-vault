---
title: "CoreGuiType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CoreGuiType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CoreGuiType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CoreGuiType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0514e7dc7a2ee0cbd073fd1e15eaee57617b4443c6d38e363a29325db2d8804a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CoreGuiType

Represents all available [`Class.CoreGui`](../classes/CoreGui.md) "types" such as the [`Class.Backpack`](../classes/Backpack.md)
and text chat window.

- **Kind:** enum

## Description

This enum represents all available [`Class.CoreGui`](../classes/CoreGui.md) "types" such as the
[`Class.Backpack`](../classes/Backpack.md) and text chat window.

## Items

- **PlayerList** (value 0) — Dynamically updated [`Class.Players`](../classes/Players.md) list, commonly used as a [leaderboard](../../../players/leaderboards.md).
- **Health** (value 1) — The character's [`Health`](../classes/Humanoid.md) bar.
- **Backpack** (value 2) — The character's [`Class.Backpack`](../classes/Backpack.md) which contains [in‑experience tools](../../../players/tools.md).
- **Chat** (value 3) — The [text chat](../../../chat/in-experience-text-chat.md) window.
- **All** (value 4) — Refers to all available core UI.
- **EmotesMenu** (value 5) — Popup menu of character [emotes](../../../characters/emotes.md).
- **SelfView** (value 6) — A player's perspective or view of their own character.
- **Captures** (value 7) — A "capture" button along the right side of the screen.
- **AvatarSwitcher** (value 8) — The **Avatar Switcher** allows users to change their platform avatar.
- **ExperienceShop** (value 9) — The in-experience shop overlay that lets players browse and purchase items without leaving the experience.
