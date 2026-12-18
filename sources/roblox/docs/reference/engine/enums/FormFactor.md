---
title: "FormFactor"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FormFactor.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FormFactor.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FormFactor
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fda7796d928d0b5c6c218d74fb1f4b15e118098b18fd7d069b0f5c55f4b4dbf3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FormFactor

Deprecated enum that previously controlled the minimum size and resize
increment of a [`Class.FormFactorPart`](../classes/FormFactorPart.md) along each axis.

- **Kind:** enum
- **Deprecated:** This item is deprecated as parts no longer contain a FormFactor to determine
their minimum size. The minimum size of all parts now behaves like "Custom" by
default.

## Description

The FormFactor Enum for [`Class.FormFactorPart.FormFactor`](../classes/FormFactorPart.md).

Minimum size along a given axis is 1 \* RateOfIncrease for that axis, except
in the case of the "Custom" FormFactor, which has a minimum size of 0.2 along
all axes.

## Items

- **Symmetric** (value 0) — Increases by a rate of 1 along all axes.
- **Brick** (value 1) — Increases by a rate of 1 along the x- and z- axes, 1.2 along the y-axis.
- **Plate** (value 2) — Increases by a rate of 1 along the x- and z- axes, 0.4 along the y-axis.
- **Custom** (value 3) — Increases by a rate as low as .001 along all axes.
