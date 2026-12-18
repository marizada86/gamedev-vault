---
title: "UserSettings"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UserSettings.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UserSettings.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UserSettings
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a322616ee33f452a018a0ee65ca84519c520d7225b0d71f4c7d47af4b476c001
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UserSettings

A singleton object that houses basic user settings, which persist across all
games on Roblox.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GenericSettings
- **Tags:** NotCreatable
- **Code samples:** IsUserFeatureEnabled-Sample, Full-Screen-Mode-Detection, UserGameSettings-Listener

## Description

UserSettings is a singleton object that is used to house basic user settings,
which persist across all games. Currently, it only stores the
[`Class.UserGameSettings`](UserGameSettings.md) object.

You can retrieve a reference to this object via the
[`UserSettings()`](UserSettings.md) function, which returns it.

## Methods

### UserSettings:IsUserFeatureEnabled

Returns true if the specified user feature is enabled. This will throw an
error if the user feature does not exist.

Returns true if the specified user feature is enabled. This will throw an
error if the user feature does not exist.

This function checks user features whose names start with `"User"`. It is
intended for Roblox-created scripts.

- **Code samples:** IsUserFeatureEnabled-Sample
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Parameters**

- `name` (`string`) — The name of the user feature to check. Must begin with the `User` prefix.

**Returns**

- `boolean` — `true` if the named user feature exists and is enabled; otherwise `false`.

### UserSettings:Reset

Erases the saved state of the UserSettings, and restores its default
values.

Erases the saved state of the UserSettings, and restores its values back
to default. This function will fail to run correctly from a LocalScript,
as it does not have permission to restore all of the properties in the
[`Class.UserGameSettings`](UserGameSettings.md) class.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players

**Returns**

- `()`
