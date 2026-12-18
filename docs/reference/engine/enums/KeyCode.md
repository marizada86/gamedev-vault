---
title: "KeyCode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/KeyCode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/KeyCode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/KeyCode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 07f43c5ebc8e58ee2766d49c811b6dd8c132273ac663c1d66ccd375ae33404b3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# KeyCode

Byte keycodes that represent the key or button involved in user input.

- **Kind:** enum

## Description

The `KeyCode` enum contains a list of byte keycodes that represent the key or
button involved in user input. This enum also includes buttons and axes
present on gamepads, and 96 `World[]` values for non-standard buttons.

Note that keyboard values refer to the physical position of buttons on a
standard QWERTY keyboard. Provided the user's system is configured correctly,
the location of keys (such as
<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>) will remain the same on
other keyboard types such as Dvorak keyboards where it would map to
<kbd>,</kbd><kbd>A</kbd><kbd>O</kbd><kbd>E</kbd>.

See also [`Class.InputObject`](../classes/InputObject.md), used for keyboard and gamepad input.

## Items

### None

- **Value:** 0

### Backspace

The `Backspace` key.

- **Value:** 8

### Tab

The `Tab` key.

- **Value:** 9

### Clear

Only present on certain keyboards.

- **Value:** 12

### Return

Frequently known as **Enter**.

- **Value:** 13

### Pause

Only present on certain keyboards.

- **Value:** 19

### Escape

The `Escape` key.

- **Value:** 27

### Space

The `Space` key.

- **Value:** 32

### QuotedDouble

The `"` key.

- **Value:** 34

### Hash

The `#` key.

- **Value:** 35

### Dollar

The `$` key.

- **Value:** 36

### Percent

The `%` key.

- **Value:** 37

### Ampersand

The `&` key.

- **Value:** 38

### Quote

The `'` key.

- **Value:** 39

### LeftParenthesis

The `(` key.

- **Value:** 40

### RightParenthesis

The `)` key.

- **Value:** 41

### Asterisk

The `*` key.

- **Value:** 42

### Plus

The `+` key.

- **Value:** 43

### Comma

The `,` key.

- **Value:** 44

### Minus

The `-` key.

- **Value:** 45

### Period

The `.` key.

- **Value:** 46

### Slash

The `/` key.

- **Value:** 47

### Zero

The `0` key.

- **Value:** 48

### One

The `1` key.

- **Value:** 49

### Two

The `2` key.

- **Value:** 50

### Three

The `3` key.

- **Value:** 51

### Four

The `4` key.

- **Value:** 52

### Five

The `5` key.

- **Value:** 53

### Six

The `6` key.

- **Value:** 54

### Seven

The `7` key.

- **Value:** 55

### Eight

The `8` key.

- **Value:** 56

### Nine

The `9` key.

- **Value:** 57

### Colon

The `:` key.

- **Value:** 58

### Semicolon

The `;` key.

- **Value:** 59

### LessThan

The `<` key.

- **Value:** 60

### Equals

The `=` key.

- **Value:** 61

### GreaterThan

The `>` key.

- **Value:** 62

### Question

The `?` key.

- **Value:** 63

### At

The `@` key.

- **Value:** 64

### LeftBracket

The `[` key.

- **Value:** 91

### BackSlash

The `\` key.

- **Value:** 92

### RightBracket

The `]` key.

- **Value:** 93

### Caret

The `^` key.

- **Value:** 94

### Underscore

The `_` key.

- **Value:** 95

### Backquote

The `` ` `` key.

- **Value:** 96

### A

The `A` key.

- **Value:** 97

### B

The `B` key.

- **Value:** 98

### C

The `C` key.

- **Value:** 99

### D

The `D` key.

- **Value:** 100

### E

The `E` key.

- **Value:** 101

### F

The `F` key.

- **Value:** 102

### G

The `G` key.

- **Value:** 103

### H

The `H` key.

- **Value:** 104

### I

The `I` key.

- **Value:** 105

### J

The `J` key.

- **Value:** 106

### K

The `K` key.

- **Value:** 107

### L

The `L` key.

- **Value:** 108

### M

The `M` key.

- **Value:** 109

### N

The `N` key.

- **Value:** 110

### O

The `O` key.

- **Value:** 111

### P

The `P` key.

- **Value:** 112

### Q

The `Q` key.

- **Value:** 113

### R

The `R` key.

- **Value:** 114

### S

The `S` key.

- **Value:** 115

### T

The `T` key.

- **Value:** 116

### U

The `U` key.

- **Value:** 117

### V

The `V` key.

- **Value:** 118

### W

The `W` key.

- **Value:** 119

### X

The `X` key.

- **Value:** 120

### Y

The `Y` key.

- **Value:** 121

### Z

The `Z` key.

- **Value:** 122

### LeftCurly

The `{` key.

- **Value:** 123

### Pipe

The `|` key.

- **Value:** 124

### RightCurly

The `}` key.

- **Value:** 125

### Tilde

The `~` key.

- **Value:** 126

### Delete

The `Del` key.

- **Value:** 127

### World0

Deprecated

- **Value:** 160
- **Tags:** Deprecated

### World1

Deprecated

- **Value:** 161
- **Tags:** Deprecated

### World2

Deprecated

- **Value:** 162
- **Tags:** Deprecated

### World3

Deprecated

- **Value:** 163
- **Tags:** Deprecated

### World4

Deprecated

- **Value:** 164
- **Tags:** Deprecated

### World5

Deprecated

- **Value:** 165
- **Tags:** Deprecated

### World6

Deprecated

- **Value:** 166
- **Tags:** Deprecated

### World7

Deprecated

- **Value:** 167
- **Tags:** Deprecated

### World8

Deprecated

- **Value:** 168
- **Tags:** Deprecated

### World9

Deprecated

- **Value:** 169
- **Tags:** Deprecated

### World10

Deprecated

- **Value:** 170
- **Tags:** Deprecated

### World11

Deprecated

- **Value:** 171
- **Tags:** Deprecated

### World12

Deprecated

- **Value:** 172
- **Tags:** Deprecated

### World13

Deprecated

- **Value:** 173
- **Tags:** Deprecated

### World14

Deprecated

- **Value:** 174
- **Tags:** Deprecated

### World15

Deprecated

- **Value:** 175
- **Tags:** Deprecated

### World16

Deprecated

- **Value:** 176
- **Tags:** Deprecated

### World17

Deprecated

- **Value:** 177
- **Tags:** Deprecated

### World18

Deprecated

- **Value:** 178
- **Tags:** Deprecated

### World19

Deprecated

- **Value:** 179
- **Tags:** Deprecated

### World20

Deprecated

- **Value:** 180
- **Tags:** Deprecated

### World21

Deprecated

- **Value:** 181
- **Tags:** Deprecated

### World22

Deprecated

- **Value:** 182
- **Tags:** Deprecated

### World23

Deprecated

- **Value:** 183
- **Tags:** Deprecated

### World24

Deprecated

- **Value:** 184
- **Tags:** Deprecated

### World25

Deprecated

- **Value:** 185
- **Tags:** Deprecated

### World26

Deprecated

- **Value:** 186
- **Tags:** Deprecated

### World27

Deprecated

- **Value:** 187
- **Tags:** Deprecated

### World28

Deprecated

- **Value:** 188
- **Tags:** Deprecated

### World29

Deprecated

- **Value:** 189
- **Tags:** Deprecated

### World30

Deprecated

- **Value:** 190
- **Tags:** Deprecated

### World31

Deprecated

- **Value:** 191
- **Tags:** Deprecated

### World32

Deprecated

- **Value:** 192
- **Tags:** Deprecated

### World33

Deprecated

- **Value:** 193
- **Tags:** Deprecated

### World34

Deprecated

- **Value:** 194
- **Tags:** Deprecated

### World35

Deprecated

- **Value:** 195
- **Tags:** Deprecated

### World36

Deprecated

- **Value:** 196
- **Tags:** Deprecated

### World37

Deprecated

- **Value:** 197
- **Tags:** Deprecated

### World38

Deprecated

- **Value:** 198
- **Tags:** Deprecated

### World39

Deprecated

- **Value:** 199
- **Tags:** Deprecated

### World40

Deprecated

- **Value:** 200
- **Tags:** Deprecated

### World41

Deprecated

- **Value:** 201
- **Tags:** Deprecated

### World42

Deprecated

- **Value:** 202
- **Tags:** Deprecated

### World43

Deprecated

- **Value:** 203
- **Tags:** Deprecated

### World44

Deprecated

- **Value:** 204
- **Tags:** Deprecated

### World45

Deprecated

- **Value:** 205
- **Tags:** Deprecated

### World46

Deprecated

- **Value:** 206
- **Tags:** Deprecated

### World47

Deprecated

- **Value:** 207
- **Tags:** Deprecated

### World48

Deprecated

- **Value:** 208
- **Tags:** Deprecated

### World49

Deprecated

- **Value:** 209
- **Tags:** Deprecated

### World50

Deprecated

- **Value:** 210
- **Tags:** Deprecated

### World51

Deprecated

- **Value:** 211
- **Tags:** Deprecated

### World52

Deprecated

- **Value:** 212
- **Tags:** Deprecated

### World53

Deprecated

- **Value:** 213
- **Tags:** Deprecated

### World54

Deprecated

- **Value:** 214
- **Tags:** Deprecated

### World55

Deprecated

- **Value:** 215
- **Tags:** Deprecated

### World56

Deprecated

- **Value:** 216
- **Tags:** Deprecated

### World57

Deprecated

- **Value:** 217
- **Tags:** Deprecated

### World58

Deprecated

- **Value:** 218
- **Tags:** Deprecated

### World59

Deprecated

- **Value:** 219
- **Tags:** Deprecated

### World60

Deprecated

- **Value:** 220
- **Tags:** Deprecated

### World61

Deprecated

- **Value:** 221
- **Tags:** Deprecated

### World62

Deprecated

- **Value:** 222
- **Tags:** Deprecated

### World63

Deprecated

- **Value:** 223
- **Tags:** Deprecated

### World64

Deprecated

- **Value:** 224
- **Tags:** Deprecated

### World65

Deprecated

- **Value:** 225
- **Tags:** Deprecated

### World66

Deprecated

- **Value:** 226
- **Tags:** Deprecated

### World67

Deprecated

- **Value:** 227
- **Tags:** Deprecated

### World68

Deprecated

- **Value:** 228
- **Tags:** Deprecated

### World69

Deprecated

- **Value:** 229
- **Tags:** Deprecated

### World70

Deprecated

- **Value:** 230
- **Tags:** Deprecated

### World71

Deprecated

- **Value:** 231
- **Tags:** Deprecated

### World72

Deprecated

- **Value:** 232
- **Tags:** Deprecated

### World73

Deprecated

- **Value:** 233
- **Tags:** Deprecated

### World74

Deprecated

- **Value:** 234
- **Tags:** Deprecated

### World75

Deprecated

- **Value:** 235
- **Tags:** Deprecated

### World76

Deprecated

- **Value:** 236
- **Tags:** Deprecated

### World77

Deprecated

- **Value:** 237
- **Tags:** Deprecated

### World78

Deprecated

- **Value:** 238
- **Tags:** Deprecated

### World79

Deprecated

- **Value:** 239
- **Tags:** Deprecated

### World80

Deprecated

- **Value:** 240
- **Tags:** Deprecated

### World81

Deprecated

- **Value:** 241
- **Tags:** Deprecated

### World82

Deprecated

- **Value:** 242
- **Tags:** Deprecated

### World83

Deprecated

- **Value:** 243
- **Tags:** Deprecated

### World84

Deprecated

- **Value:** 244
- **Tags:** Deprecated

### World85

Deprecated

- **Value:** 245
- **Tags:** Deprecated

### World86

Deprecated

- **Value:** 246
- **Tags:** Deprecated

### World87

Deprecated

- **Value:** 247
- **Tags:** Deprecated

### World88

Deprecated

- **Value:** 248
- **Tags:** Deprecated

### World89

Deprecated

- **Value:** 249
- **Tags:** Deprecated

### World90

Deprecated

- **Value:** 250
- **Tags:** Deprecated

### World91

Deprecated

- **Value:** 251
- **Tags:** Deprecated

### World92

Deprecated

- **Value:** 252
- **Tags:** Deprecated

### World93

Deprecated

- **Value:** 253
- **Tags:** Deprecated

### World94

Deprecated

- **Value:** 254
- **Tags:** Deprecated

### World95

Deprecated

- **Value:** 255
- **Tags:** Deprecated

### KeypadZero

The `0` key on the keypad cluster.

- **Value:** 256

### KeypadOne

The `1` key on the keypad cluster.

- **Value:** 257

### KeypadTwo

The `2` key on the keypad cluster.

- **Value:** 258

### KeypadThree

The `3` key on the keypad cluster.

- **Value:** 259

### KeypadFour

The `4` key on the keypad cluster.

- **Value:** 260

### KeypadFive

The `5` key on the keypad cluster.

- **Value:** 261

### KeypadSix

The `6` key on the keypad cluster.

- **Value:** 262

### KeypadSeven

The `7` key on the keypad cluster.

- **Value:** 263

### KeypadEight

The `8` key on the keypad cluster.

- **Value:** 264

### KeypadNine

The `9` key on the keypad cluster.

- **Value:** 265

### KeypadPeriod

The `.` key on the keypad cluster.

- **Value:** 266

### KeypadDivide

The `/` key on the keypad cluster.

- **Value:** 267

### KeypadMultiply

The `*` key on the keypad cluster.

- **Value:** 268

### KeypadMinus

The `-` key on the keypad cluster.

- **Value:** 269

### KeypadPlus

The `+` key on the keypad cluster.

- **Value:** 270

### KeypadEnter

The `Enter` key on the keypad cluster.

- **Value:** 271

### KeypadEquals

The `=` key on the keypad cluster.

- **Value:** 272

### Up

The `↑` arrow key.

- **Value:** 273

### Down

The `↓` arrow key.

- **Value:** 274

### Right

The `→` arrow key.

- **Value:** 275

### Left

The `←` arrow key.

- **Value:** 276

### Insert

The `Insert` key.

- **Value:** 277

### Home

The `Home` key.

- **Value:** 278

### End

The `End` key.

- **Value:** 279

### PageUp

The `PgUp` key.

- **Value:** 280

### PageDown

The `PgDown` key.

- **Value:** 281

### F1

The `F1` key.

- **Value:** 282

### F2

The `F2` key.

- **Value:** 283

### F3

The `F3` key.

- **Value:** 284

### F4

The `F4` key.

- **Value:** 285

### F5

The `F5` key.

- **Value:** 286

### F6

The `F6` key.

- **Value:** 287

### F7

The `F7` key.

- **Value:** 288

### F8

The `F8` key.

- **Value:** 289

### F9

The `F9` key.

- **Value:** 290

### F10

The `F10` key.

- **Value:** 291

### F11

The `F11` key.

- **Value:** 292

### F12

The `F12` key.

- **Value:** 293

### F13

The `F13` key. Only present on certain keyboards.

- **Value:** 294

### F14

The `F14` key. Only present on certain keyboards.

- **Value:** 295

### F15

The `F15` key. Only present on certain keyboards.

- **Value:** 296

### NumLock

The `Num Lock` key on the keypad cluster.

- **Value:** 300

### CapsLock

The `Caps Lock` key.

- **Value:** 301

### ScrollLock

The `Scr Lock` key.

- **Value:** 302

### RightShift

The right side `Shift` key.

- **Value:** 303

### LeftShift

The left side `Shift` key.

- **Value:** 304

### RightControl

The right side `Ctrl` key.

- **Value:** 305

### LeftControl

The left side `Ctrl` key.

- **Value:** 306

### RightAlt

The right side `Alt` key.

- **Value:** 307

### LeftAlt

The left side `Alt` key.

- **Value:** 308

### RightMeta

The right side `Meta` key.

- **Value:** 309

### LeftMeta

The left side `Meta` key.

- **Value:** 310

### LeftSuper

The left side `Super` key. Better known as the Windows key or
<kbd>Cmd</kbd> key.

- **Value:** 311

### RightSuper

The right side `Super` key. Better known as the Windows key or
<kbd>Cmd</kbd> key.

- **Value:** 312

### Mode

Only present on certain keyboards.

- **Value:** 313

### Compose

Only present on certain keyboards.

- **Value:** 314

### Help

Only present on certain keyboards.

- **Value:** 315

### Print

Only present on certain keyboards.

- **Value:** 316

### SysReq

Only present on certain keyboards.

- **Value:** 317

### Break

Only present on certain keyboards.

- **Value:** 318

### Menu

The `Menu` key.

- **Value:** 319

### Power

Only present on certain keyboards.

- **Value:** 320

### Euro

The `€` key. Only present on certain keyboards.

- **Value:** 321

### Undo

Only present on certain keyboards.

- **Value:** 322

### ButtonX

Gamepad `X` button.

- **Value:** 1000

### ButtonY

Gamepad `Y` button.

- **Value:** 1001

### ButtonA

Gamepad `A` button.

- **Value:** 1002

### ButtonB

Gamepad `B` button.

- **Value:** 1003

### ButtonR1

Gamepad `R1` button.

- **Value:** 1004

### ButtonL1

Gamepad `L1` button.

- **Value:** 1005

### ButtonR2

Gamepad `R2` button.

- **Value:** 1006

### ButtonL2

Gamepad `L2` button.

- **Value:** 1007

### ButtonR3

Gamepad `R3` button.

- **Value:** 1008

### ButtonL3

Gamepad `L3` button.

- **Value:** 1009

### ButtonStart

Gamepad `Start` button.

- **Value:** 1010

### ButtonSelect

Gamepad `Select` button.

- **Value:** 1011

### DPadLeft

Left arrow on a gamepad D-pad.

- **Value:** 1012

### DPadRight

Right arrow on a gamepad D-pad.

- **Value:** 1013

### DPadUp

Up arrow on a gamepad D-pad.

- **Value:** 1014

### DPadDown

Down arrow on a gamepad D-pad.

- **Value:** 1015

### Thumbstick1

Gamepad primary thumbstick.

- **Value:** 1016

### Thumbstick2

Gamepad secondary thumbstick.

- **Value:** 1017

### Thumbstick1Up

Up vector on the gamepad primary thumbstick. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1018

### Thumbstick1Down

Down vector on the gamepad primary thumbstick. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1019

### Thumbstick1Left

Left vector on the gamepad primary thumbstick. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1020

### Thumbstick1Right

Right vector on the gamepad primary thumbstick. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1021

### Thumbstick2Up

Up vector on the gamepad secondary thumbstick. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1022

### Thumbstick2Down

Down vector on the gamepad secondary thumbstick. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1023

### Thumbstick2Left

Left vector on the gamepad secondary thumbstick. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1024

### Thumbstick2Right

Right vector on the gamepad secondary thumbstick. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1025

### MouseLeftButton

The left mouse button, also commonly referred to as "button 1" on a
generic mouse. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1026

### MouseRightButton

The right mouse button, also commonly referred to as "button 2" on a
generic mouse. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1027

### MouseMiddleButton

The middle mouse button, also commonly referred to as "button 3" on a
generic mouse. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1028

### MouseBackButton

- **Value:** 1029
- **Tags:** Deprecated
- **Deprecated:** This enum is deprecated and flagged for removal.

### MouseNoButton

- **Value:** 1030
- **Tags:** Deprecated
- **Deprecated:** This enum is deprecated and flagged for removal.

### MouseX

- **Value:** 1031
- **Tags:** Deprecated
- **Deprecated:** This enum is deprecated and flagged for removal.

### MouseY

- **Value:** 1032
- **Tags:** Deprecated
- **Deprecated:** This enum is deprecated and flagged for removal.

### MousePosition

The position of a mouse in the viewport. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1033

### TouchPosition

The position of a touch in the viewport. Primarily used in the
[Input Action System](../../../input/input-action-system.md).

- **Value:** 1034

### MouseWheel

The scroll delta (change) of a mouse wheel. Primarily used in the
[Input Action System](../../../input/input-action-system.md), returning a
velocity in scroll units per second (where one scroll unit is
approximately equivalent to a standard mouse wheel notch) under a
[`Direction1D`](InputActionType.md) action type.

- **Value:** 1035

### TrackpadPan

The pan delta (change) from a trackpad two-finger pan gesture. Primarily
used in the [Input Action System](../../../input/input-action-system.md),
returning a velocity in pixels per second under a
[`Direction2D`](InputActionType.md) action type.

- **Value:** 1040

### TrackpadPinch

The scale delta (change) from a trackpad two-finger pinch gesture.
Primarily used in the
[Input Action System](../../../input/input-action-system.md), returning a
velocity in scroll units per second (where one scroll unit is
approximately equivalent to a standard mouse wheel notch) under a
[`Direction1D`](InputActionType.md) action type.

- **Value:** 1045

### MouseDelta

The movement delta (change) of the mouse cursor. Primarily used in the
[Input Action System](../../../input/input-action-system.md), returning a
velocity in pixels per second under a [`Direction2D`](InputActionType.md)
action type.

- **Value:** 1048

### TouchDelta

The movement delta (change) of a touch input. Primarily used in the
[Input Action System](../../../input/input-action-system.md), returning a
velocity in pixels per second under a [`Direction2D`](InputActionType.md)
action type.

- **Value:** 1049

### TouchPinch

The scale delta (change) from a touch two-finger pinch gesture. Primarily
used in the [Input Action System](../../../input/input-action-system.md),
returning a velocity in pixels per second under a
[`Direction1D`](InputActionType.md) action type.

- **Value:** 1050

### ButtonCenter

TV remote `Center` button.

- **Value:** 1051

### ButtonBack

TV remote `Back` button.

- **Value:** 1052

### ButtonUp

[MicroGamepad](https://create.roblox.com/docs/reference/engine/enums/PreferredInput#MicroGamepad)
(including TV remotes) `Up` directional button.

- **Value:** 1053

### ButtonDown

[MicroGamepad](https://create.roblox.com/docs/reference/engine/enums/PreferredInput#MicroGamepad)
(including TV remotes) `Down` directional button.

- **Value:** 1054

### ButtonLeft

[MicroGamepad](https://create.roblox.com/docs/reference/engine/enums/PreferredInput#MicroGamepad)
(including TV remotes) `Left` directional button.

- **Value:** 1055

### ButtonRight

[MicroGamepad](https://create.roblox.com/docs/reference/engine/enums/PreferredInput#MicroGamepad)
(including TV remotes) `Right` directional button.

- **Value:** 1056
