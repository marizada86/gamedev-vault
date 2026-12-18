---
title: "FramerateManagerMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FramerateManagerMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FramerateManagerMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FramerateManagerMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 94613dd155cc89f0c07ad6b0529e7653781a5b526bbf71579d96014f43e69351
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FramerateManagerMode

Controls how the Frame Rate Manager (FRM) adjusts rendering quality to
maintain target frame rates.

- **Kind:** enum

## Description

Controls how the Frame Rate Manager (FRM) dynamically scales rendering quality
— including view distance, block count, and quality level — to meet frame rate
targets. The FRM is enabled separately via [`Class.RenderSettings.EnableFRM`](../classes/RenderSettings.md);
this enum selects its operating mode when active.

## Items

- **Automatic** (value 0) — The engine selects whether to run FRM based on hardware and platform context. This is the default.
- **On** (value 1) — FRM is explicitly enabled and dynamically adjusts rendering quality to meet frame rate targets.
- **Off** (value 2) — FRM quality throttling is disabled; block count is fixed at the baseline level regardless of frame rate.
