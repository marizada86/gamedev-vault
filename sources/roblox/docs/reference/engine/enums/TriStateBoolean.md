---
title: "TriStateBoolean"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TriStateBoolean.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TriStateBoolean.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TriStateBoolean
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9cae31d4c429594ce671b61cf0b4bc7736d858347717ad4059308ec3e66c1f36
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TriStateBoolean

A three-state boolean enumeration used by [`Class.PolicyService`](../classes/PolicyService.md) to represent a
value that is explicitly `True`, explicitly `False`, or not yet resolved
(`Unknown`).

- **Kind:** enum

## Description

A three-state boolean that extends a standard boolean with
[`Enum.TriStateBoolean.Unknown`](TriStateBoolean.md) for values not yet determined. Used by
[`Class.PolicyService`](../classes/PolicyService.md) for region-specific platform states that may be unknown
before policy queries complete. Defaults to [`Enum.TriStateBoolean.Unknown`](TriStateBoolean.md)
until explicitly set.

## Items

- **Unknown** (value 0) — Indicates the condition has not yet been determined or resolved; the default value.
- **True** (value 1) — Indicates the condition is explicitly true.
- **False** (value 2) — Indicates the condition is explicitly false.
