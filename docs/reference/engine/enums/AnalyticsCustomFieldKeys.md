---
title: "AnalyticsCustomFieldKeys"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AnalyticsCustomFieldKeys.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AnalyticsCustomFieldKeys.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AnalyticsCustomFieldKeys
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cde97af5bbe8ce658f4ce7c1033f81eced4da0eaee6117deb0ff6b3dd922b494
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnalyticsCustomFieldKeys

Used to form a dictionary of custom fields to provide breakdowns in
Roblox-provided charts.

- **Kind:** enum

## Description

Used to form a dictionary of custom fields to provide breakdowns in
Roblox-provided charts. For example:

```lua
local customFields = {
	[Enum.AnalyticsCustomFieldKeys.CustomField01.Name] = "value1",
	[Enum.AnalyticsCustomFieldKeys.CustomField02.Name] = "value2",
	[Enum.AnalyticsCustomFieldKeys.CustomField03.Name] = "value3",
}
```

## Items

- **CustomField01** (value 0) — The first custom field key, used to provide a breakdown dimension in Roblox-provided analytics charts.
- **CustomField02** (value 1) — The second custom field key, used to provide a breakdown dimension in Roblox-provided analytics charts.
- **CustomField03** (value 2) — The third custom field key, used to provide a breakdown dimension in Roblox-provided analytics charts.
