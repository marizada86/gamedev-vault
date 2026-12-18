---
title: "PublishService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PublishService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PublishService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PublishService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4cd5773ced21f2511d51e0ab3dc764465fc18b09f4dcbef04992e842a990d51a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PublishService

A service that centralizes uploading assets to Roblox, including publishing
cage mesh edits and creating assets or asset versions.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Requires `RobloxScript` security; used by Studio publishing and avatar-import
workflows rather than ordinary experience code. Centralizes uploading assets
to Roblox: publishing edited cage meshes from [`Class.WrapTarget`](WrapTarget.md) and
[`Class.WrapLayer`](WrapLayer.md) instances, publishing an instance's descendant assets in
parallel, and creating assets or asset versions while polling for the
resulting asset ID.
