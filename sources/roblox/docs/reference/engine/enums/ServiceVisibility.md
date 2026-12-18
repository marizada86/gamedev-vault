---
title: "ServiceVisibility"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ServiceVisibility.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ServiceVisibility.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ServiceVisibility
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2b9140fc649b284e1b2295a9c90cabf7d78a504f94e60fecae4448355d12fc57
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ServiceVisibility

Controls when a service is displayed in the Explorer window in Roblox Studio.

- **Kind:** enum

## Description

Controls when a service is displayed in the Explorer panel in Roblox Studio.
This enum is used by the `ServiceVisibility` property on
[`Class.ReflectionMetadataClass`](../classes/ReflectionMetadataClass.md), which defines the default explorer visibility
for a service class. It does not affect whether the service is accessible via
[`GetService()`](../classes/ServiceProvider.md).

## Items

- **Always** (value 0) — The service is always visible in the Explorer window.
- **Off** (value 1) — The service is hidden from the Explorer window by default, but can still be added via the Insert Service menu.
- **WithChildren** (value 2) — The service is visible in the Explorer window only when it has children; it can still be added via the Insert Service menu.
