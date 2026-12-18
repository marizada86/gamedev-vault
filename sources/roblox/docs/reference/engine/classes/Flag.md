---
title: "Flag"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Flag.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Flag.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Flag
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3515cb69e272f4cd15ff2c2121964720cd93039bae0392904c775b55296f7759
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Flag

The Flag object helps you make 'capture the flag' style games.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Tool
- **Tags:** Deprecated
- **Deprecated:** The [`Class.Flag`](Flag.md) and [`Class.FlagStand`](FlagStand.md) objects were created to allow
developers to make 'capture the flag' style games quickly. However they have
been deprecated and developers are advised to design their own systems which
will be more flexible and reliable.

## Description

The Flag is a unit spawned with a [`Class.FlagStand`](FlagStand.md) object, and will respawn
when captured. When a player touches this object's Handle, which must be a
child of the Flag object, which is a Part named "Handle", the flag will be
added to the player's backpack and will appear in their hand. A player cannot
select other weapons while carrying a flag, and can drop the flag at anytime
by pressing "Backspace" on the keyboard. If the player carrying a flag steps
onto another FlagStand of a different team color, the flag will be removed
from the player's backpack and a point will be added to the user's
leaderstats, if provided. The flag will then regenerate at the originating
flag stand.

## Properties

### Flag.TeamColor

The [`Class.Team`](Team.md) this flag is for. Corresponds with the TeamColors in the
[`Class.Teams`](Teams.md) service.

The [`Class.Team`](Team.md) this flag is for. Corresponds with the TeamColors in the
[`Class.Teams`](Teams.md) service.

The [`Class.Flag`](Flag.md) and [`Class.FlagStand`](FlagStand.md) objects were created to allow
developers to make 'capture the flag' style games quickly.

- **Type:** `BrickColor`
- **Deprecated:** This property was a part of the now deprecated [`Class.Flag`](Flag.md) service. It
should not be used in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, Input
