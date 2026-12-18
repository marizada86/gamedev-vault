---
title: "Color3Value"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Color3Value.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Color3Value.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Color3Value
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 81b3af37200d682b968d5138982f56fd3891484117bc9e58de51d3d9588548d3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Color3Value

A container object for a single Color3 value.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase
- **Code samples:** Set-Color3Value

## Description

A container object for a single [`Datatype.Color3`](../datatypes/Color3.md) value.

## Properties

### Color3Value.Value

The stored [`Datatype.Color3`](../datatypes/Color3.md).

The stored [`Datatype.Color3`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

## Events

### Color3Value.Changed

Fired whenever the [`Class.Color3Value.Value`](Color3Value.md) is changed.

Fired whenever the [`Class.Color3Value.Value`](Color3Value.md) of the [`Class.Color3Value`](Color3Value.md) is
changed. It will run with the new value being stored in the argument
object, instead of a string representing the property being changed.

This event, like other changed events, can be used to track when an
Color3Value changes and to track the different values that it may change
to.

For instance, this may be useful in games that rely on Color3Values to
track values such as colors for games using customizable outfits or items.

Equivalent changed events exist for similar objects, such as
[`Class.NumberValue`](NumberValue.md) and [`Class.StringValue`](StringValue.md), depending on what object type
best suits the need.

- **Code samples:** how-to-use-color3value-changed
- **security:** None

**Parameters**

- `value` (`Color3`) — The new value after the change.

### Color3Value.changed

- **Tags:** Deprecated
- **Deprecated:** This deprecated event is a variant of [`Class.Color3Value.Changed`](Color3Value.md) which
should be used instead.
- **security:** None

**Parameters**

- `value` (`Color3`)
