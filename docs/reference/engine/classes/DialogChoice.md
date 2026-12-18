---
title: "DialogChoice"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DialogChoice.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DialogChoice.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DialogChoice
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b87533c2c6815c9b291e3e0d01c207bafaef2540cf47d49fc14f3ac4b4b26a8e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DialogChoice

Used to craft the further choices available to players who have started a
dialog conversation with an NPC.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

Used to craft the further choices available to players who have started a
dialog conversation with an NPC.

## Properties

### DialogChoice.GoodbyeChoiceActive

Toggles whether the goodbye option will be displayed.

Toggles whether the goodbye option will be displayed. If true, the dialog
will display the content of [`Class.DialogChoice.GoodbyeDialog`](DialogChoice.md) as the last
option after other dialog choices. Clicking on the goodbye option will
exit the dialog.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### DialogChoice.GoodbyeDialog

Sets the sentence that the dialog will show to the player when the chat
ends.

Sets the sentence that the dialog will show to the player when the chat
ends

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### DialogChoice.ResponseDialog

Sets what the NPC will say when the player chooses this DialogChoice.

Sets what the NPC will say when the player chooses this DialogChoice.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### DialogChoice.UserDialog

Sets what the player will say when they choose this DialogChoice.

Sets what the player will say when they choose this DialogChoice.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
