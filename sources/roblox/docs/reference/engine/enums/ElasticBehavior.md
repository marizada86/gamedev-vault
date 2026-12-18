---
title: "ElasticBehavior"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ElasticBehavior.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ElasticBehavior.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ElasticBehavior
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 566e759b07accb6f0b44df992de1384e2cead85ad3b72d988bab3de103e7584c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ElasticBehavior

This enum is used by [`Class.ScrollingFrame.ElasticBehavior`](../classes/ScrollingFrame.md) to control when
elastic scrolling is active on touch‑enabled devices.

- **Kind:** enum

## Description

This enum is used by [`Class.ScrollingFrame.ElasticBehavior`](../classes/ScrollingFrame.md) to control when
elastic scrolling is active on touch‑enabled devices.

## Items

- **WhenScrollable** (value 0) — Scrolling is elastic when there is content to be scrolled to.
- **Always** (value 1) — Scrolling is always elastic, even when there isn't content available to scroll to.
- **Never** (value 2) — Scrolling is never elastic and the canvas will never scroll beyond its bounds.
