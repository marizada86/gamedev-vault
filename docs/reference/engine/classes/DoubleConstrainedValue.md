---
title: "DoubleConstrainedValue"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DoubleConstrainedValue.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DoubleConstrainedValue.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DoubleConstrainedValue
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 50a80c262e325993ea30f3cde66a3d4e70eeec7be813d5d569c256b66bff5356
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DoubleConstrainedValue

An instance which is used to create a number value which can never be less
than the MinValue or more than the MaxValue.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase
- **Tags:** Deprecated
- **Deprecated:** The DoubleConstrainedValue object has been deprecated as developers can now
use the [`Library.math.clamp()`](../libraries/math.md) function to constrain values.

## Description

An instance which is used to create a number value which can never be less
than the MinValue or more than the MaxValue.

## Properties

### DoubleConstrainedValue.ConstrainedValue

- **Type:** `double`
- **Tags:** Hidden, NotReplicated
- **Deprecated:** The [`Class.DoubleConstrainedValue`](DoubleConstrainedValue.md) object has been deprecated as
developers can now use the [`Library.math.clamp()`](../libraries/math.md) function to constrain
values.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`

### DoubleConstrainedValue.MaxValue

The highest number that the [`Class.DoubleConstrainedValue.Value`](DoubleConstrainedValue.md) property
can be.

The highest number that the [`Class.DoubleConstrainedValue.Value`](DoubleConstrainedValue.md) property
can be.

- **Type:** `double`
- **Deprecated:** The [`Class.DoubleConstrainedValue`](DoubleConstrainedValue.md) object has been deprecated as
developers can now use the [`Library.math.clamp()`](../libraries/math.md) function to constrain
values.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### DoubleConstrainedValue.MinValue

The lowest number that the [`Class.DoubleConstrainedValue.Value`](DoubleConstrainedValue.md) property
can be.

The lowest number that the [`Class.DoubleConstrainedValue.Value`](DoubleConstrainedValue.md) property
can be.

- **Type:** `double`
- **Deprecated:** The [`Class.DoubleConstrainedValue`](DoubleConstrainedValue.md) object has been deprecated as
developers can now use the [`Library.math.clamp()`](../libraries/math.md) function to constrain
values.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

### DoubleConstrainedValue.Value

Used to hold a number value between
[`Class.DoubleConstrainedValue.MinValue`](DoubleConstrainedValue.md) and
[`Class.DoubleConstrainedValue.MaxValue`](DoubleConstrainedValue.md).

Used to hold a number value between
[`Class.DoubleConstrainedValue.MinValue`](DoubleConstrainedValue.md) and
[`Class.DoubleConstrainedValue.MaxValue`](DoubleConstrainedValue.md).

- **Type:** `double`
- **Tags:** NotReplicated
- **Deprecated:** The [`Class.DoubleConstrainedValue`](DoubleConstrainedValue.md) object has been deprecated as
developers can now use the [`Library.math.clamp()`](../libraries/math.md) function to constrain
values.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **simulationAccess:** true

## Events

### DoubleConstrainedValue.Changed

Fired whenever the [`Class.DoubleConstrainedValue.Value`](DoubleConstrainedValue.md) of the
[`Class.DoubleConstrainedValue`](DoubleConstrainedValue.md) is changed.

Fired whenever the [`Class.DoubleConstrainedValue.Value`](DoubleConstrainedValue.md) of the
[`Class.DoubleConstrainedValue`](DoubleConstrainedValue.md) is changed.

- **Deprecated:** The [`Class.DoubleConstrainedValue`](DoubleConstrainedValue.md) object has been deprecated as
developers can now use the [`Library.math.clamp()`](../libraries/math.md) function to constrain
values.
- **Code samples:** DoubleConstrainedValue-Changed1
- **security:** None

**Parameters**

- `value` (`double`)

### DoubleConstrainedValue.changed

- **Tags:** Deprecated
- **Deprecated:** This event is a deprecated variant of
[`Class.DoubleConstrainedValue.Changed`](DoubleConstrainedValue.md) which has also been deprecated.
Neither event should be used in new work.
- **security:** None

**Parameters**

- `value` (`double`)
