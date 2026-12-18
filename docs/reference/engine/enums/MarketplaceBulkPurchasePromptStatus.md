---
title: "MarketplaceBulkPurchasePromptStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MarketplaceBulkPurchasePromptStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MarketplaceBulkPurchasePromptStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MarketplaceBulkPurchasePromptStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ec1f11bdbb868b1ac58fb5ed2aa632247230ac5a84c8ccb6cee6f7275bb9fcbc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MarketplaceBulkPurchasePromptStatus

The status of the BulkPurchasePrompt after player interaction.

- **Kind:** enum

## Description

The status of the BulkPurchasePrompt after player interaction.

## Items

- **Completed** (value 1) — User confirmed the purchase and the transaction has been processed.
- **Aborted** (value 2) — User closed the prompt.
- **Error** (value 3) — User confirmed the purchase, but the transaction cannot be sent to the backend for processing.
