---
title: "UIFlexAlignment"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UIFlexAlignment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UIFlexAlignment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UIFlexAlignment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 14de555295d89d3e1a78e2906e7968f4adb952c627e93cf2db47633394fd8607
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIFlexAlignment

In a [`Class.UIListLayout`](../classes/UIListLayout.md) flex layout, specifies how to distribute extra space
in the parent container.

- **Kind:** enum

## Description

In a [`Class.UIListLayout`](../classes/UIListLayout.md) flex layout, specifies how to distribute extra
horizontal space in a [`HorizontalFlex`](../classes/UIListLayout.md)
layout or vertical space in a [`VerticalFlex`](../classes/UIListLayout.md)
layout.

## Items

- **None** (value 0) — No flex behavior; siblings maintain their defined width or height.
- **Fill** (value 1) — Siblings resize to fill the entire parent container, overriding their defined width or height.
- **SpaceAround** (value 2) — Siblings maintain their defined width or height. Equal spacing is added on both sides of each sibling.
- **SpaceBetween** (value 3) — Siblings maintain their defined width or height. Equal spacing is added **between** siblings, but no additional space is added **around** siblings.
- **SpaceEvenly** (value 4) — Siblings maintain their defined width or height. Equal spacing is added both **between** and **around** siblings.
