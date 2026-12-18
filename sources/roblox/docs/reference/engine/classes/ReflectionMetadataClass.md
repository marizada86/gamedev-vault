---
title: "ReflectionMetadataClass"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ReflectionMetadataClass.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ReflectionMetadataClass.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ReflectionMetadataClass
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6840a856d4593f5c65a1be40e423f58cc9193111704c63e95ba9536e9e8abe51
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ReflectionMetadataClass

Registers information about a class, and its members. Should be parented to
[`Class.ReflectionMetadataClasses`](ReflectionMetadataClasses.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ReflectionMetadataItem

## Description

Registers information about a class, and its members. Should be parented to
[`Class.ReflectionMetadataClasses`](ReflectionMetadataClasses.md)

## Properties

### ReflectionMetadataClass.ExplorerImageIndex

A number index, which refers to a specific class icon.

A number index, which refers to a specific class icon.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataClass.ExplorerOrder

Determines how this class is sorted in the Explorer compared to other
classes.

Determines how this class is sorted in the Explorer compared to other
classes.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataClass.Insertable

Toggles whether or not this object can be inserted through the Advanced
Objects menu.

Toggles whether or not this object can be inserted through the Advanced
Objects menu.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataClass.PreferredParent

Sets the class that this class would prefer parenting to.

Sets the class that this class would prefer parenting to.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`
