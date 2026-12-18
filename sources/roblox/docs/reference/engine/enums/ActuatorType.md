---
title: "ActuatorType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ActuatorType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ActuatorType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ActuatorType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6e21feda1542cb1d2c182bad897a4629c2f197e85864c723853ee5faec17f013
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ActuatorType

The active physics component of the constraint.

- **Kind:** enum

## Description

The active physics component of the constraint.

## Items

- **None** (value 0) — The motor and servo components are both disabled.
- **Motor** (value 1) — The motor component is enabled. Motor properties are active and the actuator will apply continuous force.
- **Servo** (value 2) — The servo component is enabled. Servo properties are active and the actuator will apply force to approach the servo's target.
