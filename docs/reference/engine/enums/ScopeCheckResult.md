---
title: "ScopeCheckResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ScopeCheckResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ScopeCheckResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ScopeCheckResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4ad6dd7ba8417c430ba99a173236c239152b279976cf0b86a95f4be864a1c796
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScopeCheckResult

Indicates the outcome of an `ExperienceAuthService` scope-authorization
request.

- **Kind:** enum

## Description

Returned by an `ExperienceAuthService` scope-authorization callback to
indicate whether the player granted, denied, or failed to complete a
permission-consent flow. Callers such as [`Class.AssetService`](../classes/AssetService.md) and
[`Class.AvatarCreationService`](../classes/AvatarCreationService.md) inspect this value to decide whether to proceed
with the authorized action or surface an appropriate error to the developer.

## Items

- **ConsentAccepted** (value 0) — The player accepted the authorization prompt and a valid token was issued for the requested scopes.
- **InvalidScopes** (value 1) — The requested scopes are not recognized or are not permitted for the calling context.
- **Timeout** (value 2) — The scope-check request exceeded the configured timeout period before the player responded.
- **NoUserInput** (value 3) — The authorization prompt was dismissed without any explicit player action, such as when the player disconnects or the UI is closed without a response.
- **BackendError** (value 4) — The Roblox backend returned an error or unexpected HTTP status when exchanging the consent grant for an authorization token.
- **UnexpectedError** (value 5) — An unexpected error occurred that is not covered by a more specific result code.
- **InvalidArgument** (value 6) — One or more arguments passed to the scope-check call were invalid, such as an empty scope list, a null player instance, or a player who is no longer in the experience.
- **ConsentDenied** (value 7) — The player explicitly declined the authorization prompt.
