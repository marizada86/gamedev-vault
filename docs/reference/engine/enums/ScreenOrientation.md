---
title: "ScreenOrientation"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ScreenOrientation.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ScreenOrientation.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ScreenOrientation
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c1ee3bd67ede8b98da563f499a3d8662f0eaecad6e3be2d0f26ebccc02530175
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScreenOrientation

The preference of in-game screen orientation on hand-held devices.

- **Kind:** enum

## Description

Indicates what orientation the game prefers to be played on mobile devices.

## Items

- **LandscapeLeft** (value 0) — A preference where the game is displayed landscape (horizontally) with the bottom of the device on the left side of the screen.
- **LandscapeRight** (value 1) — A preference where the game is displayed landscape (horizontally) with the bottom of the device on the right side of the screen.
- **LandscapeSensor** (value 2) — A preference where the game is displayed landscape (horizontally) with the bottom of the device on the left of right side of the screen depending on the device's orientation (the sensor determines which side allows for the game to be displayed right-side-up).
- **Portrait** (value 3) — A preference where the game is displayed portrait (vertically) with the bottom of the device on the bottom of the screen.
- **Sensor** (value 4) — A preference where the game is displayed depending on the best match to the device's current orientation - either landscape (left/right) or portrait.
