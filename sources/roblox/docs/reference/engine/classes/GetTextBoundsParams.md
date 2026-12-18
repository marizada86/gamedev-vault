---
title: "GetTextBoundsParams"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GetTextBoundsParams.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GetTextBoundsParams.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GetTextBoundsParams
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c8372e3dc0da0bee0011694415748c92b5bcc398ac238de589fbdae5eb9a2f99
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GetTextBoundsParams

Use with [`Class.TextService:GetTextBoundsAsync()`](TextService.md) to measure the size of text.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotReplicated
- **Code samples:** TextService-GetTextBoundsAsync-1

## Description

Pass this instance to [`Class.TextService:GetTextBoundsAsync()`](TextService.md) to measure the
size of text.

## Properties

### GetTextBoundsParams.Font

The [`Datatype.Font`](../datatypes/Font.md) of the text being measured.

The [`Datatype.Font`](../datatypes/Font.md) of the text being measured. Corresponds to the
[`Class.TextLabel.FontFace`](TextLabel.md) property on text objects.

Not to be confused with [`Enum.Font`](../enums/Font.md). This is an object that you can create
using [`Datatype.Font.new()`](../datatypes/Font.md).

- **Type:** [`Datatype.Font`](../datatypes/Font.md)
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GetTextBoundsParams.RichText

Determines whether the measured text is interpreted using rich text
markup.

Determines whether the text being measured is interpreted using
[rich text](../../../ui/rich-text.md) markup. Corresponds to the
[`Class.TextLabel.RichText`](TextLabel.md) property on text objects.

By default, the value is `false`, meaning the
[`Class.GetTextBoundsParams.Text`](GetTextBoundsParams.md) string is measured verbatim. When set to
`true`, rich text formatting tags in the string are parsed rather than
measured as literal characters, so the returned bounds reflect the styled
text.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GetTextBoundsParams.Size

The size of the text being measured.

The size of the text that is being measured. Corresponds to the
[`Class.TextLabel.TextSize`](TextLabel.md) property.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GetTextBoundsParams.Text

The text being measured.

The text being measured.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GetTextBoundsParams.Width

The width of the container for line breaking.

The width of the container for line breaking. By default, the value is 0,
which means no line breaking will be performed. You can set it to the
width of the container that you'll be putting the text into.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
