---
title: "ForceLimitMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ForceLimitMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ForceLimitMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ForceLimitMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 50b2a96ff2f209f87f17312004cf5d2ca70f004189ef5f468739f71220f60fe1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ForceLimitMode

The **ForceLimitMode** enum determines how the maximum force for a constraint
is specified and how that limit is enforced by the constraint.

- **Kind:** enum

## Description

This enum is used to determine how the maximum force for a constraint is
specified and how that limit will be enforced by the constraint.

## Items

- **Magnitude** (value 0) — A single number is used to specify the magnitude of the maximum constraint force. The constraint will ensure that the force it applies will have a magnitude that is less than this limit.
- **PerAxis** (value 1) — A vector is used to specify the maximum force value along each axis of a given reference frame. The constraint will ensure that each component of the force will have an absolute value that's less than the corresponding vector entry.
