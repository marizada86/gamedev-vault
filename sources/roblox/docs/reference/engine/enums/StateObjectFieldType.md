---
title: "StateObjectFieldType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/StateObjectFieldType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/StateObjectFieldType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/StateObjectFieldType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0bb99ab737c4fe6c988b95b9381ab15b8047a0758c7a805c63897b82a46ed74b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StateObjectFieldType

Identifies the data type of a field in a deprecated `StateObject`; all values
are deprecated and the enum is retained only for backward compatibility.

- **Kind:** enum

## Description

`StateObjectFieldType` formerly described the data type of a field within a
`StateObject`. All enum values are deprecated. The enum itself is not used by
engine code and is preserved solely so that existing creator scripts that
reference it continue to function. New code should not depend on this enum.

## Items

### Boolean

A boolean field.

- **Value:** 0
- **Tags:** Deprecated

### CFrame

A [`Datatype.CFrame`](../datatypes/CFrame.md) field.

- **Value:** 1
- **Tags:** Deprecated

### Color3

A [`Datatype.Color3`](../datatypes/Color3.md) field.

- **Value:** 2
- **Tags:** Deprecated

### Float

A floating-point number field.

- **Value:** 3
- **Tags:** Deprecated

### Instance

An [`Class.Instance`](../classes/Instance.md) reference field.

- **Value:** 4
- **Tags:** Deprecated

### Random

A [`Datatype.Random`](../datatypes/Random.md) field.

- **Value:** 5
- **Tags:** Deprecated

### Vector2

A [`Datatype.Vector2`](../datatypes/Vector2.md) field.

- **Value:** 6
- **Tags:** Deprecated

### Vector3

A [`Datatype.Vector3`](../datatypes/Vector3.md) field.

- **Value:** 7
- **Tags:** Deprecated

### INVALID

An invalid or unrecognized field type.

- **Value:** 8
- **Tags:** Deprecated
