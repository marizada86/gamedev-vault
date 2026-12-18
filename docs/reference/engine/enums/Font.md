---
title: "Font"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/Font.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/Font.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/Font
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4ce3f555073c55d8f550860c635096211662e4985e0aa33df5337c96250fa3d4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Font

Determines the font used to render text in GUI objects such as
Class.TextLabel, Class.TextButton, and Class.TextBox. This is a legacy
property. For new work, use [`Datatype.Font`](../datatypes/Font.md),
[`FontFace`](../classes/TextLabel.md), and [`FontFace`](../classes/TextButton.md)
instead.

- **Kind:** enum

## Description

The `Font` enum is used in [`Class.TextBox`](../classes/TextBox.md), [`Class.TextLabel`](../classes/TextLabel.md),
[`Class.TextButton`](../classes/TextButton.md), and similar GUI objects to determine how the element will
render its text.

See also [`Datatype.Font`](../datatypes/Font.md) as a newer alternative to this enum which
encapsulates fonts as a datatype and provides access to more fonts than this
enum allows.

## Items

- **Legacy** (value 0) — *[image not included]*
- **Arial** (value 1) — `Arial` has been removed. Using it will map to the `Arimo` font family of the [`Datatype.Font`](../datatypes/Font.md) data type.
- **ArialBold** (value 2) — `ArialBold` has been removed. Using it will map to the `Arimo` font family of the [`Datatype.Font`](../datatypes/Font.md) data type.
- **SourceSans** (value 3) — *[image not included]*
- **SourceSansBold** (value 4) — *[image not included]*
- **SourceSansLight** (value 5) — *[image not included]*
- **SourceSansItalic** (value 6) — *[image not included]*
- **Bodoni** (value 7) — *[image not included]*
- **Garamond** (value 8) — *[image not included]*
- **Cartoon** (value 9) — *[image not included]*
- **Code** (value 10) — *[image not included]*
- **Highway** (value 11) — *[image not included]*
- **SciFi** (value 12) — *[image not included]*
- **Arcade** (value 13) — *[image not included]*
- **Fantasy** (value 14) — *[image not included]*
- **Antique** (value 15) — *[image not included]*
- **SourceSansSemibold** (value 16) — *[image not included]*
- **Gotham** (value 17) — `Gotham` has been removed. Using it will map to the `Montserrat` font family of the [`Datatype.Font`](../datatypes/Font.md) data type.
- **GothamMedium** (value 18) — `GothamMedium` has been removed. Using it will map to the `Montserrat` font family of the [`Datatype.Font`](../datatypes/Font.md) data type.
- **GothamBold** (value 19) — `GothamBold` has been removed. Using it will map to the `Montserrat` font family of the [`Datatype.Font`](../datatypes/Font.md) data type.
- **GothamBlack** (value 20) — `GothamBlack` has been removed. Using it will map to the `Montserrat` font family of the [`Datatype.Font`](../datatypes/Font.md) data type.
- **AmaticSC** (value 21) — *[image not included]*
- **Bangers** (value 22) — *[image not included]*
- **Creepster** (value 23) — *[image not included]*
- **DenkOne** (value 24) — *[image not included]*
- **Fondamento** (value 25) — *[image not included]*
- **FredokaOne** (value 26) — *[image not included]*
- **GrenzeGotisch** (value 27) — *[image not included]*
- **IndieFlower** (value 28) — *[image not included]*
- **JosefinSans** (value 29) — *[image not included]*
- **Jura** (value 30) — *[image not included]*
- **Kalam** (value 31) — *[image not included]*
- **LuckiestGuy** (value 32) — *[image not included]*
- **Merriweather** (value 33) — *[image not included]*
- **Michroma** (value 34) — *[image not included]*
- **Nunito** (value 35) — *[image not included]*
- **Oswald** (value 36) — *[image not included]*
- **PatrickHand** (value 37) — *[image not included]*
- **PermanentMarker** (value 38) — *[image not included]*
- **Roboto** (value 39) — *[image not included]*
- **RobotoCondensed** (value 40) — *[image not included]*
- **RobotoMono** (value 41) — *[image not included]*
- **Sarpanch** (value 42) — *[image not included]*
- **SpecialElite** (value 43) — *[image not included]*
- **TitilliumWeb** (value 44) — *[image not included]*
- **Ubuntu** (value 45) — *[image not included]*
- **BuilderSans** (value 46) — *[image not included]* See [Builder Font License](../../../resources/builder-font-license.md).
- **BuilderSansMedium** (value 47) — *[image not included]* See [Builder Font License](../../../resources/builder-font-license.md).
- **BuilderSansBold** (value 48) — *[image not included]* See [Builder Font License](../../../resources/builder-font-license.md).
- **BuilderSansExtraBold** (value 49) — *[image not included]* See [Builder Font License](../../../resources/builder-font-license.md).
- **Arimo** (value 50) — *[image not included]*
- **ArimoBold** (value 51) — *[image not included]*
- **Unknown** (value 100) — Set when the GUI object's font face is set to a [`Datatype.Font`](../datatypes/Font.md) that has no corresponding enum value.
