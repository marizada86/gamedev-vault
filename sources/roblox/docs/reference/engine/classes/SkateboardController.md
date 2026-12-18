---
title: "SkateboardController"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SkateboardController.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SkateboardController.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SkateboardController
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 91b69834065dc7ab6c9da9eb25a8faef89f1cd6112d10f3084bfd18dfcfd4b40
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SkateboardController

Translates player input into throttle and steer axis values for a
[`Class.SkateboardPlatform`](SkateboardPlatform.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Controller

## Description

A SkateboardController is an object responsible for translating PlayerActions
to movements with a [`Class.SkateboardPlatform`](SkateboardPlatform.md).

## Properties

### SkateboardController.Steer

The direction of movement, tied to the keys A and D. Must be 1 (right), 0
(straight), or -1 (left). Will refresh back to 0 unless constantly set.

The direction of movement, tied to the keys A and D. Must be 1 (right), 0
(straight), or -1 (left). Will refresh back to 0 unless constantly set.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Axes
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

### SkateboardController.Throttle

The direction of movement, tied to the keys W and S. Must be an integer 1
(forward), 0 (null), or -1 (reverse). Will refresh back to 0 unless
constantly set.

The direction of movement, tied to the keys W and S. Must be an integer 1
(forward), 0 (null), or -1 (reverse). Will refresh back to 0 unless
constantly set.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Axes
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

## Events

### SkateboardController.AxisChanged

Fired when any input state of the skateboard controller is updated.

Fired when any input state of the skateboard controller is updated. The
`axis` is fired with either `"Throttle"` if the throttle state of the
skateboard was updated or `"Steer"` if the steering state of the
skateboard was updated.

- **security:** None
- **capabilities:** Basic

**Parameters**

- `axis` (`string`) — A string, either `"Throttle"` or `"Steer"`, indicating which input state of the skateboard controller changed.
