---
title: "KeyInterpolationMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/KeyInterpolationMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/KeyInterpolationMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/KeyInterpolationMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2b2253946cb7e258552048a27e12c885ebec8217b77a94faa924f4c58e9f7fe9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# KeyInterpolationMode

Describes the interpolation method between two keys.

- **Kind:** enum

## Description

Describes the interpolation method for a [`Class.FloatCurve`](../classes/FloatCurve.md) or
[`Class.RotationCurve`](../classes/RotationCurve.md) segment between the key for which this mode is set and
the next key in the curve.

## Items

- **Constant** (value 0) — The segment starting at this key will constantly evaluate to the value set at this key.
- **Linear** (value 1) — The segment starting at this key will evaluate using a linear interpolation at this key and the value at the next key.
- **Cubic** (value 2) — The segment starting at this key will evaluate using cubic interpolation of this key value using its right tangent and the next key value and its left tangent.
