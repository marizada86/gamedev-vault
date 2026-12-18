---
title: "FlagStandService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/FlagStandService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/FlagStandService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/FlagStandService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 159d822ee919e50ec1d2f35cd30b94011b5c57471f8f9098a4e2f2802efc2d7b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FlagStandService

An internal service responsible for handling the now deprecated
[`Class.FlagStand`](FlagStand.md) and [`Class.Flag`](Flag.md) objects.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service
- **Deprecated:** This internal service was once responsible for handling the now deprecated
[`Class.FlagStand`](FlagStand.md) and [`Class.Flag`](Flag.md) objects, and is now deprecated.

## Description

This class was an internal service responsible for handling the now deprecated
[`Class.FlagStand`](FlagStand.md) and [`Class.Flag`](Flag.md) objects.

The [`Class.Flag`](Flag.md) and [`Class.FlagStand`](FlagStand.md) objects were created to allow
developers to make 'Capture the Flag' style games quickly. However they have
been deprecated and developers are advised to design their own systems which
will be more flexible and reliable.
