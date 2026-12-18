---
title: "GamepadService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GamepadService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GamepadService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GamepadService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f44e6c47e7df372803f9d79c3526737f30795ec1e19ee1b730b3827cabc58933
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GamepadService

The GamepadService is internally responsible for handling inputs from various
controllers, such as Xbox One or PlayStation DualShock controllers.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

The GamepadService is internally responsible for handling inputs from various
controllers, such as Xbox One or PlayStation DualShock controllers. It also
handles APIs used with the gamepad virtual cursor. You can enable the gamepad
cursor for your experience by setting [`Enum.VirtualCursorMode`](../enums/VirtualCursorMode.md) under
[`StarterGui`](StarterGui.md) to `Enabled`.

## Properties

### GamepadService.GamepadCursorEnabled

The state of the gamepad virtual cursor.

This boolean is a read only variable that maintains the state of the
gamepad virtual cursor. You can read this property but not write to it.

- **Type:** `boolean`
- **Code samples:** GamepadService-GamepadCursorEnabled
- **security:** `{"read":"None","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

## Methods

### GamepadService:DisableGamepadCursor

Disables the gamepad cursor, if currently enabled.

This function disables the gamepad cursor, if it's currently enabled.

- **Code samples:** GamepadService-DisableGamepadCursor
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `()`

### GamepadService:EnableGamepadCursor

Enables the gamepad cursor or updates its position.

This function enables the gamepad cursor if it's currently disabled. If
the cursor is already enabled, calling the API updates the cursor's
position. The function accepts an optional [`GuiObject`](GuiObject.md)
parameter, but there are some invalid cases. To set the cursor to the
default position, pass `nil` or omit the argument.

<table>
  <thread>
    <tr>
      <th>Input GuiObject</th>
      <th>Cursor Starting Position</th>
    </tr>
  </thread>
  <tbody>
    <tr>
      <td><code>Nil</code></td>
      <td>Default position</td>
    </tr>
    <tr>
      <td>Not a GuiObject</td>
      <td>Cursor does not appear, errors<td>
    </tr>
    <tr>
      <td>Not a child of BasePlayerGui</td>
      <td>Cursor does not appear, errors</td>
    </tr>
    <tr>
      <td>GuiObject has Visible 2 set to false or any parent visible set 
          to false</td>
      <td>Default position with warning</td>
    </tr>
    <tr>
      <td>Child of ScreenGui 1 with Enabled 1 set to false</td>
      <td>Default position with warning</td>
    </tr>
    <tr>
      <td>Child of BillboardGui 4 or SurfaceGui</td>
      <td>Default position with warning</td>
    </tr>
    <tr>
      <td>GuiObject outside the viewport (Or, any part of the gui object 
        that is off screen)</td>
      <td>Default position with warning</td>
    </tr>
    <tr>
      <td>Child of ScrollingFrame with clipping set to false: GuiObject 
        outside of scrolling frame (Object child of scrolling frame and 
        not visible on screen)</td>
      <td>Default position with warning</td>
    </tr>
    <tr>
      <td>Child of ScrollingFrame with clipping set to true: GuiObject 
        outside scrolling frame window but inside viewport</td>
      <td>GuiObject moves into the scrolling frame and starts the cursor 
        centered over the object</td>
    </tr>
    <tr>
      <td>GuiObject inside the frame and visible</td>
      <td>Cursor starts centered on the GuiObject</td>
    </tr>
  </tbody>
</table>

- **Code samples:** GamepadService-EnableGamepadCursor
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `guiObject` (`GuiObject?`, default `nil`) — A [`Class.GuiObject`](GuiObject.md) to center the virtual cursor on when enabled, or `nil` to use the default cursor position.

**Returns**

- `()`
