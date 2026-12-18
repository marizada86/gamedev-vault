---
title: "FunctionalTest"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/FunctionalTest.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/FunctionalTest.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/FunctionalTest
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8f44f64f1278d140bec43be3836dcf28b17b081f772feeaae57ddb83e245bbce
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FunctionalTest

Deprecated container for automated test scripts; use [`Class.TestService`](TestService.md)
instead.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** Deprecated
- **Deprecated:** FunctionalTest has been deprecated, developers are advised to use
[`Class.TestService`](TestService.md) instead.

## Description

A deprecated container for automated test scripts that delegates its
test-result methods to [`Class.TestService`](TestService.md) and then signals test completion.
New scripts should use [`Class.TestService`](TestService.md) directly.

## Properties

### FunctionalTest.Description

The description of the FunctionalTest.

The description of the FunctionalTest.

- **Type:** `string`
- **Deprecated:** FunctionalTest has been deprecated, developers are advised to use
[`Class.TestService`](TestService.md) instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

## Methods

### FunctionalTest:Error

Prints a red failure message to the output and signals test completion.

Prints a red message to the output, prefixed by _"TestService: "_, then
signals test completion. Same behavior as [`Class.FunctionalTest:Failed()`](FunctionalTest.md).

- **Deprecated:** FunctionalTest has been deprecated, developers are advised to use
[`Class.TestService`](TestService.md) instead.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `message` (`string`)

**Returns**

- `()`

### FunctionalTest:Failed

Prints a red message to the output, prefixed by _"TestService: "_.

Prints a red message to the output, prefixed by _"TestService: "_.

- **Deprecated:** FunctionalTest has been deprecated, developers are advised to use
[`Class.TestService`](TestService.md) instead.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `message` (`string`)

**Returns**

- `()`

### FunctionalTest:Pass

Records a successful test result and signals test completion.

Records a successful test result and signals test completion. Same
behavior as [`Class.FunctionalTest:Passed()`](FunctionalTest.md).

- **Deprecated:** FunctionalTest has been deprecated, developers are advised to use
[`Class.TestService`](TestService.md) instead.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `message` (`string`)

**Returns**

- `()`

### FunctionalTest:Passed

Records a successful test result and signals test completion.

Records a successful test result and signals test completion. Same
behavior as [`Class.FunctionalTest:Pass()`](FunctionalTest.md).

- **Deprecated:** FunctionalTest has been deprecated, developers are advised to use
[`Class.TestService`](TestService.md) instead.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `message` (`string`)

**Returns**

- `()`

### FunctionalTest:Warn

Prints if a condition is true, otherwise prints a warning.

Prints if a condition is true, otherwise prints a warning.

- **Deprecated:** FunctionalTest has been deprecated, developers are advised to use
[`Class.TestService`](TestService.md) instead.
- **Code samples:** FunctionalTest-Warn1
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `message` (`string`)

**Returns**

- `()`
