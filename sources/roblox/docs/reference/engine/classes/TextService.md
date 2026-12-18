---
title: "TextService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6d7aa67576fad2457fdadca720d5bffe3c6d1932548f6fc029b60dacccf844ae
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextService

Service internally responsible for handling the display of text.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`TextService` is internally responsible for handling the display of text.

If your game displays player-written text that doesn't go through
[`Class.TextChatService`](TextChatService.md), such as sign text or pet names, you must filter it
with [`Class.TextService:FilterStringAsync()`](TextService.md). See
[text filtering](../../../ui/text-filtering.md) for usage guidelines and
examples, and [chat system guidelines](../../../chat/guidelines.md) for the
rate limits that editable text must also meet.

## Methods

### TextService:FilterAndTranslateStringAsync

Filters and translates a string.

This method is no longer supported and should not be used. Translating
chat messages is only available via [`Class.TextChatService`](TextChatService.md).

- **Tags:** Yields
- **Deprecated:** This method is no longer supported and should not be used. All calls
return an empty object.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `stringToFilter` (`string`)
- `fromUserId` (`int64`)
- `targetLocales` (`Array`)
- `textContext` (`TextFilterContext`, default `PrivateChat`)

**Returns**

- `TextFilterTranslatedResult`

### TextService:FilterStringAsync

Filters a string being received from a user and returns a

This method filters a string being received from a user and returns a
[`Class.TextFilterResult`](TextFilterResult.md) which can be used to distribute the correctly
filtered text accordingly.

This method should be called once each time a user submits a message. If
it fails, do not display the text to any user.

See [text filtering](../../../ui/text-filtering.md) for usage guidelines
and examples.

###### Notes

- This method always yields to make a text filtering service call.
- This method may throw if there is a service error that cannot be
  resolved. In such cases, do not retry the request, as this method
  implements its own retry logic internally.
- This method currently throws if `fromUserId` is not online on the
  current server.

- **Tags:** Yields
- **Code samples:** pet-name-filter-example
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `stringToFilter` (`string`) — The text to be filtered.
- `fromUserId` (`int64`) — The [`Class.Player.UserId`](Player.md) of the player filtering the text.
- `textContext` (`TextFilterContext`, default `PrivateChat`) — The context that the filtered message will be used in. This parameter does not impact the filtered result of the query and is only used to improve Roblox's text filtering.

**Returns**

- `TextFilterResult` — A [`Class.TextFilterResult`](TextFilterResult.md) that wraps the filtered text and exposes methods for retrieving it in the form appropriate for each audience.

### TextService:GetFamilyInfoAsync

Returns a table containing the name and faces of a font family.

Returns a table containing the name and faces of a font family. If the
font family has already been loaded by a previous call to
`GetFamilyInfoAsync()`, [`Class.ContentProvider:PreloadAsync()`](ContentProvider.md), or a text
object with the [`Class.TextLabel.FontFace`](TextLabel.md) property set, then the method
returns without yielding.

This method can fail because of network errors and should be wrapped in
[`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md) to catch and handle errors.

- **Tags:** Yields
- **Code samples:** TextService-GetFamilyInfoAsync-1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `assetId` (`ContentId`) — Asset ID of the font family to look up.

**Returns**

- `Dictionary` — The information about the font family.

### TextService:GetTextBoundsAsync

Computes the [`Datatype.Vector2`](../datatypes/Vector2.md) dimensions (in pixels) that will be taken
up with text when using a [`Class.GetTextBoundsParams`](GetTextBoundsParams.md) object.

Computes the [`Datatype.Vector2`](../datatypes/Vector2.md) dimensions (in pixels) that will be taken
up with text when using parameters defined in a
[`Class.GetTextBoundsParams`](GetTextBoundsParams.md) object. This method is similar to
[`GetTextSize()`](TextService.md) but uses the
[`Datatype.Font`](../datatypes/Font.md) object which has access to more fonts than [`Enum.Font`](../enums/Font.md).

This method is a useful alternative to the `TextBounds` property of the
[`Class.TextLabel`](TextLabel.md)/[`Class.TextButton`](TextButton.md) objects, since `GetTextBoundsAsync()`
can calculate the dimensions required by a particular text string in a
[`Class.TextLabel`](TextLabel.md) or [`Class.TextButton`](TextButton.md) before such an object is created
or text property set.

This is a yielding method because some fonts may need to be loaded in
order to measure them. As a result, it should be wrapped in
[`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md) to catch and handle errors. If the font is
already loaded, it will not yield; [`Class.ContentProvider:PreloadAsync()`](ContentProvider.md)
can be used to make sure a font is loaded.

- **Tags:** Yields
- **Code samples:** TextService-GetTextBoundsAsync-1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `params` (`GetTextBoundsParams`) — A reference to a [`Class.GetTextBoundsParams`](GetTextBoundsParams.md) object.

**Returns**

- `Vector2` — The size of the text as a [`Datatype.Vector2`](../datatypes/Vector2.md).

### TextService:GetTextSize

Computes the [`Datatype.Vector2`](../datatypes/Vector2.md) dimensions (in pixels) that will be taken
up with text when using the specified formatting parameters and size
constraints.

Computes the [`Datatype.Vector2`](../datatypes/Vector2.md) dimensions (in pixels) that will be taken
up with text when using the specified formatting parameters and size
constraints.

This method is a useful alternative to the `TextBounds` property of the
[`Class.TextLabel`](TextLabel.md)/[`Class.TextButton`](TextButton.md) objects, since `GetTextSize()` can
calculate the dimensions required by a particular text string in a
[`Class.TextLabel`](TextLabel.md) or [`Class.TextButton`](TextButton.md) before such an object is created
or text property set.

This method is limited to fonts under [`Enum.Font`](../enums/Font.md). To access more fonts
under [`Datatype.Font`](../datatypes/Font.md), use
[`GetTextBoundsAsync()`](TextService.md) instead.

- **Code samples:** textservice-getting-the-text-size
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `string` (`string`) — The string for which the text size is to be calculated.
- `fontSize` (`int`) — The integer representing the font size used. Does not accept an [`Enum.FontSize`](../enums/FontSize.md) value.
- `font` ([`Enum.Font`](../enums/Font.md)) — The font used.
- `frameSize` (`Vector2`) — The [`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md) of the text object to be used. Required to compute how the text will wrap.

**Returns**

- `Vector2` — The size of the space required, in pixels, by the string with the specified formatting.

### TextService:GetTextSizeOffsetAsync

Returns the offset used to up-scale text based on the current
[`Class.GuiService.PreferredTextSize`](GuiService.md) setting.

Returns the offset used to up-scale text based on
[`Class.GuiService.PreferredTextSize`](GuiService.md), a property which may change through
the player's setting in the Roblox or in‑experience **Settings** menus.

This offset can be used as an additive value to adjust the core height
value of a [`Class.TextLabel`](TextLabel.md) or [`Class.TextButton`](TextButton.md) based on
[`PreferredTextSize`](GuiService.md).

Note that, currently, the `fontSize` and `font` parameters do not affect
the outcome and this method returns merely the offset as described above.
Also note that this method can fail because of network errors and should
be wrapped in [`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md) to catch and handle errors.

- **Tags:** Yields
- **Code samples:** TextService-GetTextSizeOffsetAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `fontSize` (`int`) — The font size, in offsets. This parameter currently does not affect the returned offset.
- `font` ([`Datatype.Font`](../datatypes/Font.md)) — The font. This parameter currently does not affect the returned offset.

**Returns**

- `float` — The offset, in pixels, to add to the height of a [`Class.TextLabel`](TextLabel.md) or [`Class.TextButton`](TextButton.md) to up-scale it for the player's current [`PreferredTextSize`](GuiService.md) setting.
