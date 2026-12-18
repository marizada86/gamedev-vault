---
title: "MatchmakingService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MatchmakingService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MatchmakingService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MatchmakingService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 01158d048942083e0c7ec12aae394ad51d4dbc1d5b4a4ff6848656ab0e51c9bc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MatchmakingService

The service responsible for managing custom matchmaking data.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

[`Class.MatchmakingService`](MatchmakingService.md) is responsible for managing custom matchmaking
attributes. Use it to read and write matchmaking data.

## Methods

### MatchmakingService:GetServerAttribute

Retrieves the value of a specific server attribute.

Retrieves the value of a specific server attribute.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `name` (`string`) — The name of the server attribute. Limited to a maximum of 50 characters.

**Returns**

- `Tuple` — Returns the server attribute value if the attribute is found and if the error is `nil`. Otherwise, returns `nil` for the attribute value and an error message.

### MatchmakingService:InitializeServerAttributesForStudio

Initiates the server attribute schema and its values to test in Studio.

Initiates the server attribute schema and its values to test in Studio.
This method is optional and has no effect when running outside of Studio.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `serverAttributes` (`Dictionary`) — An array of attribute name-value pairs.

**Returns**

- `Tuple` — Returns `true` if the call succeeded. Otherwise, returns `false` and an error message.

### MatchmakingService:SetServerAttribute

Assigns a value to a specific server attribute.

Assigns a value to a specific server attribute.

- **Code samples:** Matchmaking-Service-Code-Sample
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `name` (`string`) — The name of the server attribute. Limited to a maximum of 50 characters.
- `value` (`Variant`) — The value of the server attribute. Limited to a maximum of 50 characters.

**Returns**

- `Tuple` — Returns `true` if the call succeeded. Otherwise, returns `false` and an error message.
