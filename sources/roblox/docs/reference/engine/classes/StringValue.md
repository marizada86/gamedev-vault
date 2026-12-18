---
title: "StringValue"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StringValue.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StringValue.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StringValue
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 556312b27e506242997ee779e289d72bbc3653f83cf29a41aa44219579aeeecb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StringValue

A container object for a single string.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase
- **Code samples:** Changed-Event

## Description

Stores a single [Luau string](https://luau.org/syntax#string-literals). The
length of the string can't be more than 200,000 characters; anything longer
causes a `String too long` error.

If the string is too long to be displayed in the **Value** field within the
**Properties** window, it shows partial string contents and an ellipsis (...).

Like all [`Class.ValueBase`](ValueBase.md) objects, this single value is stored in the
[`Value`](StringValue.md) property. The `Changed` event fires with the
new value being stored in the object, instead of a string representing the
property being changed.

## Properties

### StringValue.Value

The stored string.

The stored <a href="../../../luau/strings.md">string</a>.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

## Events

### StringValue.Changed

Fires whenever [`Class.StringValue.Value`](StringValue.md) is changed.

Fires whenever the [`Class.IntValue.Value`](IntValue.md) changes. It runs with the new
value being stored in the argument object, instead of a string
representing the property being changed.

Listening for the `Changed` signal can be useful in games that use
`StringValues` to track values like NPC names or item descriptions.

- **Code samples:** how-to-use-stringvalue-changed
- **security:** None

**Parameters**

- `value` (`string`) — The new value after the change.

### StringValue.changed

- **Tags:** Deprecated
- **Deprecated:** This deprecated event is a variant of [`Class.StringValue.Changed`](StringValue.md) which
should be used instead.
- **security:** None

**Parameters**

- `value` (`string`)
