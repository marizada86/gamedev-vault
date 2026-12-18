---
title: "ExternalEditorMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ExternalEditorMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ExternalEditorMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ExternalEditorMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e6e332fe5e9a10f9d67746c2495a5deeb507eea6a67f199d9d7cef4e5539f216
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ExternalEditorMode

Controls whether Roblox Studio opens scripts in the operating system's default
editor or in a user-selected external editor.

- **Kind:** enum

## Description

Controls whether Roblox Studio opens scripts in the operating system's default
editor or in a specific editor chosen by the user. Used by the
`ExternalEditorMode` property of [`Class.Studio`](../classes/Studio.md). The default value is
[`Enum.ExternalEditorMode.SystemDefault`](ExternalEditorMode.md).

When set to [`Enum.ExternalEditorMode.UserSelectedEditor`](ExternalEditorMode.md), the
[`Class.Studio.ExternalEditorSelection`](../classes/Studio.md) property becomes active and determines
which editor executable Studio launches.

## Items

- **SystemDefault** (value 0) — Studio opens scripts using the operating system's default application for the file type.
- **UserSelectedEditor** (value 1) — Studio opens scripts using the external editor executable specified in [`Class.Studio.ExternalEditorSelection`](../classes/Studio.md).
