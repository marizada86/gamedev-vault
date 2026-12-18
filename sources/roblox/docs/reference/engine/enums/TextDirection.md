---
title: "TextDirection"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TextDirection.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TextDirection.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TextDirection
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 11eccfcebed64b960a99385d4a5f4f05f2f8de136be826c45acbe572bf5fcbba
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextDirection

Controls the base text rendering direction for [`Class.TextLabel`](../classes/TextLabel.md),
[`Class.TextButton`](../classes/TextButton.md), and [`Class.TextBox`](../classes/TextBox.md) instances.

- **Kind:** enum

## Description

Controls the base paragraph direction used when laying out text. Used by
[`Class.TextLabel.TextDirection`](../classes/TextLabel.md), [`Class.TextButton.TextDirection`](../classes/TextButton.md), and
[`Class.TextBox.TextDirection`](../classes/TextBox.md), which default to [`Enum.TextDirection.Auto`](TextDirection.md).

[`Enum.TextDirection.Auto`](TextDirection.md) lets the Unicode Bidirectional Algorithm determine
the paragraph's base direction from the first strong directional character.
[`Enum.TextDirection.LeftToRight`](TextDirection.md) or [`Enum.TextDirection.RightToLeft`](TextDirection.md) pins the
base direction regardless of content, which is useful for mixed-script strings
where automatic detection would choose the wrong base.

## Items

- **Auto** (value 0) — Automatically determines text direction from the first strong directional character using the Unicode Bidirectional Algorithm.
- **LeftToRight** (value 1) — Forces the paragraph base direction to left-to-right regardless of the text content.
- **RightToLeft** (value 2) — Forces the paragraph base direction to right-to-left regardless of the text content.
