---
title: "ScrollBarInset"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ScrollBarInset.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ScrollBarInset.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ScrollBarInset
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 03dcf9699e11040a6d7022bcd90c344ae60802f98159dd1788fefc0fe36b6b77
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScrollBarInset

This enum is used with [`Class.ScrollingFrame.HorizontalScrollBarInset`](../classes/ScrollingFrame.md) and
[`Class.ScrollingFrame.VerticalScrollBarInset`](../classes/ScrollingFrame.md) to indicate whether the canvas
should be inset by
[`ScrollBarThickness`](../classes/ScrollingFrame.md) for the
respective scroll bar.

- **Kind:** enum

## Description

This enum is used with [`Class.ScrollingFrame.HorizontalScrollBarInset`](../classes/ScrollingFrame.md) and
[`Class.ScrollingFrame.VerticalScrollBarInset`](../classes/ScrollingFrame.md) to indicate whether the canvas
should be inset by
[`ScrollBarThickness`](../classes/ScrollingFrame.md) for the
respective scroll bar.

## Items

- **None** (value 0) — The canvas will never be inset for the respective scroll bar.
- **ScrollBar** (value 1) — The canvas will only be inset if the respective scroll bar is showing.
- **Always** (value 2) — The canvas will always be inset for the respective scroll bar, regardless of whether that scroll bar is showing.
