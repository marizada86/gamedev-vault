---
title: "Controller"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Controller.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Controller.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Controller
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d513a3bbbb864e7e2d9ddbf1f9541138a49516297af85d95a087e7a3909bc41e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Controller

The base class for controller objects, such as the [`Class.HumanoidController`](HumanoidController.md)
object.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** HumanoidController, SkateboardController, VehicleController

## Description

The base class for controller objects, such as the [`Class.HumanoidController`](HumanoidController.md)
object.

## Methods

### Controller:BindButton

Activates an overriding bind on the specified button.

Activates an overriding bind on the specified button.

- **Code samples:** Controller-BindButton1
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `button` (`Button`) — The [`Enum.Button`](../enums/Button.md) to bind.
- `caption` (`string`) — The text to display for the bound button.

**Returns**

- `()`

### Controller:bindButton

- **Tags:** Deprecated
- **Deprecated:** This function is a deprecated variant of [`Class.Controller:BindButton()`](Controller.md)
which should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `button` (`Button`)
- `caption` (`string`)

**Returns**

- `()`

### Controller:GetButton

Returns whether or not Button is being pressed.

Returns whether or not Button is being pressed.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `button` (`Button`) — The [`Enum.Button`](../enums/Button.md) whose pressed state to check.

**Returns**

- `boolean` — Whether the specified button is currently pressed.

### Controller:getButton

- **Tags:** Deprecated
- **Deprecated:** This function is a deprecated variant of [`Class.Controller:GetButton()`](Controller.md)
which should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `button` (`Button`)

**Returns**

- `boolean`

### Controller:UnbindButton

Removes the bind on button.

Removes the bind on button.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `button` (`Button`) — The [`Enum.Button`](../enums/Button.md) to unbind.

**Returns**

- `()`

## Events

### Controller.ButtonChanged

Fired when the pressed state of a bound button is changed. This event can
be used in conjunction with [`Class.Controller:GetButton()`](Controller.md) to see whether
a bound button is being pressed down or not.

Fired when the pressed state of a bound button is changed. This event can
be used in conjunction with [`Class.Controller:GetButton()`](Controller.md) to see whether
a bound button is being pressed down or not.

- **security:** None

**Parameters**

- `button` (`Button`) — The [`Enum.Button`](../enums/Button.md) whose pressed state changed.
