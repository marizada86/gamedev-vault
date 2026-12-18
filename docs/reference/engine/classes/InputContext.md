---
title: "InputContext"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/InputContext.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/InputContext.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/InputContext
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 434bcf195efe71e1e53115d865e1eaaa40766258a80683cb5f968b9d70a02306
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InputContext

Collection of actions which holds related actions and defines how they
interact with other contexts/actions.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

An `InputContext` is a collection of actions which holds related
[`InputActions`](InputAction.md) and defines how they interact with other
contexts and actions. Nested `InputContext` instances will have no effect and
ordering/priority is managed through [`Enabled`](InputContext.md),
[`Priority`](InputContext.md), and [`Sink`](InputContext.md).

## Properties

### InputContext.Enabled

Determines if this `InputContext` is enabled or not.

Determines if this `InputContext` is enabled or not. When `false`, all of
the descendant actions of the context do not receive any signals except
when `Enabled` is toggled from `true` to `false`, in which case a final
"end" signal is triggered if a key is pressed or a two-directional input
is not zero.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputContext.Priority

The priority level at which the context should be run.

The priority level at which the context should be run (higher priority
`InputContext` instances run before lower ones).

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputContext.Sink

Determines whether input bindings of lower priority will be processed.

When `Sink` is set to `true`, inputs will not be processed for connected
[`Class.InputAction`](InputAction.md) bindings within contexts of lower
[`Priority`](InputContext.md). Contexts with the same priority
will receive the input.

For example, if multiple contexts contain an [`Class.InputAction`](InputAction.md) with a
binding to [`Enum.KeyCode.E`](../enums/KeyCode.md) and a higher priority context has `Sink` set
to `true`, the lower priority contexts will not receive the input signal
for [`Enum.KeyCode.E`](../enums/KeyCode.md) and will fire no events for it.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input
