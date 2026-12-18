---
title: "FileMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FileMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FileMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FileMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3d1de3eaeeff6715b739b6e4e2d781eacd724be7aebf7b3cc96c3c877c243c2a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FileMode

Controls whether `Class.FileSystemService` normalizes line endings when
reading or writing files.

- **Kind:** enum

## Description

The `FileMode` enum is passed to `Class.FileSystemService:ReadFile()` and
`Class.FileSystemService:WriteFile()` to control line-ending handling.
[`Enum.FileMode.Text`](FileMode.md) normalizes `\r\n` sequences to `\n` on both read and
write, ensuring consistent cross-platform behavior when working with text
content. [`Enum.FileMode.Binary`](FileMode.md) performs no transformation, preserving every
byte exactly as stored on disk.

## Items

- **Binary** (value 0) — Reads or writes raw bytes with no line-ending transformation, preserving all characters exactly as stored on disk.
- **Text** (value 1) — Reads or writes file content with `\r\n` sequences normalized to `\n`, ensuring consistent line endings across platforms.
