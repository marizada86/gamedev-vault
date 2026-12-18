---
title: "UITheme"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UITheme.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UITheme.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UITheme
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 98a12a6f20f3645a368339555b1e21859479ba2e80dae2a78cd30d91ee97ee24
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UITheme

Deprecated Studio UI color theme (`Light` or `Dark`).

- **Kind:** enum
- **Deprecated:** This enum refers to a deprecated setting and should not be used for new work.
Use [`Class.Studio.Theme`](../classes/Studio.md) ([`Class.StudioTheme`](../classes/StudioTheme.md)) instead.

## Description

A deprecated enum that previously represented the Studio UI color theme. It
was exposed through the `UI_Theme` property (also deprecated) and contained
[`Enum.UITheme.Light`](UITheme.md) and [`Enum.UITheme.Dark`](UITheme.md). The enum is retained only for
backward compatibility with existing plugins that reference it; it has no
effect. Use [`Class.Studio.Theme`](../classes/Studio.md) to read or set the current
[`Class.StudioTheme`](../classes/StudioTheme.md).

## Items

### Light

The light Studio UI color theme. Deprecated; has no effect.

- **Value:** 0
- **Tags:** Deprecated
- **Deprecated:** This option is deprecated.

### Dark

The dark Studio UI color theme. Deprecated; has no effect.

- **Value:** 1
- **Tags:** Deprecated
- **Deprecated:** This option is deprecated.
