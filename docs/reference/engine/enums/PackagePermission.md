---
title: "PackagePermission"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PackagePermission.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PackagePermission.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PackagePermission
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: db35a51e00864abb1f12340ef9fca5419b0e6332fb07f502bbd6ee7772c920f1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PackagePermission

Indicates the current user's or group roleset's permission to the package.

- **Kind:** enum

## Description

The [`Enum.PackagePermission`](PackagePermission.md) indicates the current user's or group roleset's
permission to the package.

## Items

- **None** (value 0) — Permission data is not available for the current user or group roleset.
- **NoAccess** (value 1) — The current user or group roleset doesn't have access.
- **Revoked** (value 2) — The current user's or group roleset's permission is revoked.
- **UseView** (value 3) — The current user or group roleset can download a copy of the package from Roblox.
- **Edit** (value 4) — The current user or group roleset can download a copy of the package from Roblox and publish package changes to Roblox.
- **Own** (value 5) — The current user or group roleset can download a copy of the page from Roblox, publish package changes to Roblox, and manage who has access to the package.
