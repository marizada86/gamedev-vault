---
title: "KeyCodeStringFormat"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/KeyCodeStringFormat.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/KeyCodeStringFormat.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/KeyCodeStringFormat
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8cfcd598af5357ea23ce7fbe640139fefdf2f00f54e6d4d159209d58f3ce8add
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# KeyCodeStringFormat

Determines the string format returned by
[`Class.UserInputService:GetStringForKeyCode()`](../classes/UserInputService.md).

- **Kind:** enum

## Description

This enum is used with [`Class.UserInputService:GetStringForKeyCode()`](../classes/UserInputService.md) to
control how the returned key string is formatted. The `Abbreviated` option
provides shortened labels suitable for compact UI elements such as keybind
hints, tooltips, or on-screen button prompts where space is limited.

## Items

- **Default** (value 0) — Default behavior which returns the full key string, for example `"LeftControl"`, `"Backspace"`, or `"Escape"`.
- **Abbreviated** (value 1) — Returns a shortened key string when available, for example `"LCtrl"`, `"Bksp"`, or `"Esc"`.
