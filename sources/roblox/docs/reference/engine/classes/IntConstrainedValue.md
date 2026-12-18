---
title: "IntConstrainedValue"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/IntConstrainedValue.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/IntConstrainedValue.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/IntConstrainedValue
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 469bdea253380eb045ad98363ffe6a4273d33ff9da656296f4740a51b96cf699
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# IntConstrainedValue

An IntConstrainedValue is used to store a value which can never be less than
MinValue and can never be more than MaxValue.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase
- **Tags:** Deprecated
- **Deprecated:** The IntConstrainedValue object has been deprecated as developers can now use
the [`Library.math.clamp()`](../libraries/math.md) function to constrain values.

## Description

An IntConstrainedValue is used to store a value which can never be less than
MinValue and can never be more than MaxValue.

## Properties

### IntConstrainedValue.ConstrainedValue

Hold an `Integer` value between [`Class.IntConstrainedValue.MinValue`](IntConstrainedValue.md) and
[`Class.IntConstrainedValue.MaxValue`](IntConstrainedValue.md). Replaced by
[`Class.IntConstrainedValue.Value`](IntConstrainedValue.md), but still functional.

Hold an `Integer` value between [`Class.IntConstrainedValue.MinValue`](IntConstrainedValue.md) and
[`Class.IntConstrainedValue.MaxValue`](IntConstrainedValue.md). Replaced by
[`Class.IntConstrainedValue.Value`](IntConstrainedValue.md), but still functional.

- **Type:** `int64`
- **Tags:** Hidden, NotReplicated
- **Deprecated:** The IntConstrainedValue object has been deprecated as developers can now
use the [`Library.math.clamp()`](../libraries/math.md) function to constrain values.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`

### IntConstrainedValue.MaxValue

The highest number that the [`Class.IntConstrainedValue.Value`](IntConstrainedValue.md) property can
be.

The highest number that the [`Class.IntConstrainedValue.Value`](IntConstrainedValue.md) property can
be.

- **Type:** `int64`
- **Deprecated:** The IntConstrainedValue object has been deprecated as developers can now
use the [`Library.math.clamp()`](../libraries/math.md) function to constrain values.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### IntConstrainedValue.MinValue

The lowest number that the [`Class.IntConstrainedValue.Value`](IntConstrainedValue.md) property can
be.

The lowest number that the [`Class.IntConstrainedValue.Value`](IntConstrainedValue.md) property can
be.

- **Type:** `int64`
- **Deprecated:** The IntConstrainedValue object has been deprecated as developers can now
use the [`Library.math.clamp()`](../libraries/math.md) function to constrain values.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### IntConstrainedValue.Value

Used to hold an integer value between [`Class.IntConstrainedValue.MinValue`](IntConstrainedValue.md)
and [`Class.IntConstrainedValue.MaxValue`](IntConstrainedValue.md).

Used to hold an integer value between [`Class.IntConstrainedValue.MinValue`](IntConstrainedValue.md)
and [`Class.IntConstrainedValue.MaxValue`](IntConstrainedValue.md).

- **Type:** `int64`
- **Tags:** NotReplicated
- **Deprecated:** The IntConstrainedValue object has been deprecated as developers can now
use the [`Library.math.clamp()`](../libraries/math.md) function to constrain values.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **simulationAccess:** true

## Events

### IntConstrainedValue.Changed

Fired whenever the Value of the IntConstrainedValue is changed.

Fired whenever the Value of the IntConstrainedValue is changed.

- **Deprecated:** The IntConstrainedValue object has been deprecated as developers can now
use the [`Library.math.clamp()`](../libraries/math.md) function to constrain values.
- **Code samples:** IntConstrainedValue-Changed1
- **security:** None

**Parameters**

- `value` (`int64`)

### IntConstrainedValue.changed

- **Tags:** Deprecated
- **Deprecated:** This deprecated event is a variant of [`Class.IntConstrainedValue.Changed`](IntConstrainedValue.md)
which has also been deprecated. Neither event should be used in new work.
- **security:** None

**Parameters**

- `value` (`int64`)
