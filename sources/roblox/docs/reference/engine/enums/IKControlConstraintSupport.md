---
title: "IKControlConstraintSupport"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/IKControlConstraintSupport.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/IKControlConstraintSupport.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/IKControlConstraintSupport
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a65318f30dd22cb21eeacc7830f313b7840682fbc949ee48ae196f556dead3e9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# IKControlConstraintSupport

Values for [`Class.Workspace.IKControlConstraintSupport`](../classes/Workspace.md). Sets the support for
constraints for [`IKControls`](../classes/IKControl.md) in your experience.

- **Kind:** enum

## Description

Values for [`Class.Workspace.IKControlConstraintSupport`](../classes/Workspace.md). Sets the support for
constraints for [`IKControls`](../classes/IKControl.md) in your experience.

## Items

- **Default** (value 0) — The default option for [`IKControls`](../classes/IKControl.md). The default is currently set to `Enabled`.
- **Disabled** (value 1) — Disables support for constraints for [`IKControls`](../classes/IKControl.md). When disabled, [`IKControls`](../classes/IKControl.md) still work, but ignore physics constraints.
- **Enabled** (value 2) — Enables support for constraints for [`IKControls`](../classes/IKControl.md).
