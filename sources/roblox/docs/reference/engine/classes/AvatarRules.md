---
title: "AvatarRules"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AvatarRules.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AvatarRules.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AvatarRules
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bbf1d3a239ead0096ba01ba7724dab21021dfbff6cab170bbf3860f05b6b3d53
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarRules

A container of avatar rules objects that can be applied to a character in
place of the experience's Avatar Settings.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

**AvatarRules** is the root of a tree of avatar rules: the same settings as
the experience's [Avatar Settings](../../../studio/avatar-settings.md), held
in instances that scripts can create and apply to individual characters. It
has no settings of its own. Each category of settings is a child object, and
an **AvatarRules** can hold at most one of each:

- [`Class.AvatarBodyRules`](AvatarBodyRules.md): body height and body scale limits.
- [`Class.AvatarAnimationRules`](AvatarAnimationRules.md): which animation pack characters use.
- [`Class.AvatarCollisionRules`](AvatarCollisionRules.md): how the character collides and detects
  touches.
- [`Class.AvatarAccessoryRules`](AvatarAccessoryRules.md): accessory effects and size limits.
- [`Class.AvatarClothingRules`](AvatarClothingRules.md): layered clothing size limits.

The category objects accept no children. Any other child, a second object of
the same category, or a child of a category object makes the tree invalid, and
applying an invalid tree raises an error that names the problem. A tree must
contain at least one category object.

You can apply a tree in three ways:

- [`Class.Humanoid:ApplyAvatarRulesAsync()`](Humanoid.md) applies it to an existing
  character.
- [`Class.Player:LoadCharacterWithAvatarRulesAsync()`](Player.md) spawns a player's
  character with it.
- Parent it to a [`Class.HumanoidDescription`](HumanoidDescription.md) whose
  [`UseAvatarSettings`](HumanoidDescription.md) is `true`;
  the tree is used whenever that description is applied. The description can
  have at most one **AvatarRules** child.

An applied tree replaces the experience's Avatar Settings for that character.
It isn't merged with them, so a category the tree omits uses that category's
default values rather than the experience's settings. The exception is the rig
type: a character loaded with a tree that has no [`Class.AvatarBodyRules`](AvatarBodyRules.md)
spawns with the experience's avatar type.

Rules are read only when they're applied. Changing a property afterward
doesn't affect characters that already have the rules; apply the tree again or
respawn the character.

[`Class.AvatarBodyRules.AvatarType`](AvatarBodyRules.md) picks the rig a character spawns with. On a
character with an R6 rig, only the body part overrides on
[`Class.AvatarBodyRules`](AvatarBodyRules.md) and the classic clothing overrides on
[`Class.AvatarClothingRules`](AvatarClothingRules.md) take effect. Every other property takes effect
only on characters with an R15 rig.

Instead of an **AvatarRules** instance, both methods also accept a table with
the same structure, keyed by class and property name:

```lua
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
	player:LoadCharacterWithAvatarRulesAsync({
		AvatarRules = {
			AvatarBodyRules = {
				ScaleMode = Enum.AvatarSettingsScaleMode.CustomScale,
				CustomWorldHeight = NumberRange.new(5, 6),
			},
		},
	})
end)
```
