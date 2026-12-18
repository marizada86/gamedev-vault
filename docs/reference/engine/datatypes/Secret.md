---
title: "Secret"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Secret.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Secret.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Secret
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: aea6961826e28c9a56358961bdf634e63b410f0df33eacff2ce8b1d0a608838a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Secret

Stores secret non-printable content.

- **Kind:** datatype
- **Code samples:** Secret-Overview

## Description

The [`Datatype.Secret`](Secret.md) data type stores the secret content returned by
[`Class.HttpService:GetSecret()`](../classes/HttpService.md). It cannot be printed or logged, but can be
modified using built-in functions:

## Methods

### Secret:AddPrefix

Prepends a string to the secret content.

Returns a secret formed by concatenating the supplied string to the secret
content, for example prepending `"Bearer"` to the API key.

- **Code samples:** Secret-AddPrefix

**Parameters**

- `prefix` (`string`) — The string to prepend to the secret content.

**Returns**

- `Secret` — A new Secret with the prefix prepended to the original secret value.

### Secret:AddSuffix

Appends a string to the secret content.

Returns a secret formed by concatenating the original secret and the
supplied string parameter. Useful when creating a URL containing a key and
query parameters.

- **Code samples:** Secret-AddSuffix

**Parameters**

- `suffix` (`string`) — The string to append to the secret content.

**Returns**

- `Secret` — A new Secret with the suffix appended to the original secret value.

### Secret:addPrefix

Prepends a string to the secret content.

Prepends a string to the secret content.

- **Deprecated:** This method is functionally equivalent to [`Datatype.Secret:AddPrefix()`](Secret.md).

**Parameters**

- `prefix` (`string`) — The string to prepend to the secret content.

**Returns**

- `Secret` — A new Secret with the prefix prepended to the original secret value.

### Secret:addSuffix

Appends a string to the secret content.

Appends a string to the secret content.

- **Deprecated:** This method is functionally equivalent to [`Datatype.Secret:AddSuffix()`](Secret.md).

**Parameters**

- `suffix` (`string`) — The string to append to the secret content.

**Returns**

- `Secret` — A new Secret with the suffix appended to the original secret value.
