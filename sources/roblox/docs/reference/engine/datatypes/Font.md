---
title: "Font"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Font.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Font.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Font
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 09fbf18483ff641fc11c32bf56d9b8cd19103aa30fa4e0e423ad81da911d3509
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Font

Describes the font used to render text.

- **Kind:** datatype

## Description

Describes the font used to render text. Every font consists of a **font
family**, a **weight** like `Enum.FontWeight.Bold`, and a **style** like
[`Enum.FontStyle.Italic`](../enums/FontStyle.md).

Font families are a type of asset, like images or meshes. Each font family
contains a number of font faces, and each face has a different weight and
style.

[`Datatype.Font`](Font.md) is used by the [`Class.TextLabel.FontFace`](../classes/TextLabel.md),
[`Class.TextButton.FontFace`](../classes/TextButton.md), [`Class.TextBox.FontFace`](../classes/TextBox.md), and similar properties.
See also [`Enum.Font`](../enums/Font.md) as an older alternative to this datatype that is required
by some methods and properties.

<table size="small">
<thead>
<tr>
  <th width="25%">Name</th>
  <th width="75%">Asset ID / Weights / Appearance</th>
</tr>
</thead>
<tbody>
<tr>
  <td>Accanthis ADF Std</td>
  <td><code>rbxasset://fonts/families/AccanthisADFStd.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Amatic SC</td>
  <td><code>rbxasset://fonts/families/AmaticSC.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Arimo</td>
  <td><code>rbxasset://fonts/families/Arimo.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Balthazar</td>
  <td><code>rbxasset://fonts/families/Balthazar.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Bangers</td>
  <td><code>rbxasset://fonts/families/Bangers.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Builder Extended</td>
  <td><code>rbxasset://fonts/families/BuilderExtended.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Builder Mono</td>
  <td><code>rbxasset://fonts/families/BuilderMono.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Builder Sans</td>
  <td><code>rbxasset://fonts/families/BuilderSans.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Comic Neue Angular</td>
  <td><code>rbxasset://fonts/families/ComicNeueAngular.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Creepster</td>
  <td><code>rbxasset://fonts/families/Creepster.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Denk One</td>
  <td><code>rbxasset://fonts/families/DenkOne.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Fondamento</td>
  <td><code>rbxasset://fonts/families/Fondamento.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Fredoka One</td>
  <td><code>rbxasset://fonts/families/FredokaOne.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Grenze Gotisch</td>
  <td><code>rbxasset://fonts/families/GrenzeGotisch.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Guru</td>
  <td><code>rbxasset://fonts/families/Guru.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Highway Gothic</td>
  <td><code>rbxasset://fonts/families/HighwayGothic.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Inconsolata</td>
  <td><code>rbxasset://fonts/families/Inconsolata.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Indie Flower</td>
  <td><code>rbxasset://fonts/families/IndieFlower.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Josefin Sans</td>
  <td><code>rbxasset://fonts/families/JosefinSans.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Jura</td>
  <td><code>rbxasset://fonts/families/Jura.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Kalam</td>
  <td><code>rbxasset://fonts/families/Kalam.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Luckiest Guy</td>
  <td><code>rbxasset://fonts/families/LuckiestGuy.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Merriweather</td>
  <td><code>rbxasset://fonts/families/Merriweather.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Michroma</td>
  <td><code>rbxasset://fonts/families/Michroma.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Montserrat</td>
  <td><code>rbxasset://fonts/families/Montserrat.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Nunito</td>
  <td><code>rbxasset://fonts/families/Nunito.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Oswald</td>
  <td><code>rbxasset://fonts/families/Oswald.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Patrick Hand</td>
  <td><code>rbxasset://fonts/families/PatrickHand.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Permanent Marker</td>
  <td><code>rbxasset://fonts/families/PermanentMarker.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Press Start 2P</td>
  <td><code>rbxasset://fonts/families/PressStart2P.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Roboto</td>
  <td><code>rbxasset://fonts/families/Roboto.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Roboto Condensed</td>
  <td><code>rbxasset://fonts/families/RobotoCondensed.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Roboto Mono</td>
  <td><code>rbxasset://fonts/families/RobotoMono.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Roman Antique</td>
  <td><code>rbxasset://fonts/families/RomanAntique.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Sarpanch</td>
  <td><code>rbxasset://fonts/families/Sarpanch.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Source Sans Pro</td>
  <td><code>rbxasset://fonts/families/SourceSansPro.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Special Elite</td>
  <td><code>rbxasset://fonts/families/SpecialElite.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Titillium Web</td>
  <td><code>rbxasset://fonts/families/TitilliumWeb.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Ubuntu</td>
  <td><code>rbxasset://fonts/families/Ubuntu.json</code><br /><br />*[image not included]*</td>
</tr>
<tr>
  <td>Zekton</td>
  <td><code>rbxasset://fonts/families/Zekton.json</code><br /><br />*[image not included]*</td>
</tr>
</tbody>
</table>

## Constructors

### Font.new

Creates a new [`Datatype.Font`](Font.md).

Creates a new [`Datatype.Font`](Font.md).

- **Code samples:** datatype-Font-new

**Parameters**

- `family` (`Content`) — The asset ID for the font family, starting with `rbxasset://` or `rbxassetid://`.
- `weight` (`FontWeight`, default `Enum.FontWeight.Regular`) — How thick the text is.
- `style` (`FontStyle`, default [`Enum.FontStyle.Normal`](../enums/FontStyle.md)) — Whether the text is normal or italic.

### Font.fromEnum

Creates a [`Datatype.Font`](Font.md) from an [`Enum.Font`](../enums/Font.md) value.

Creates a [`Datatype.Font`](Font.md) from an [`Enum.Font`](../enums/Font.md) value. Throws an error when
called with [`Enum.Font.Unknown`](../enums/Font.md).

The following table indicates how each [`Enum.Font`](../enums/Font.md) value maps to a font
[`Family`](Font.md).

<table size="small">
<thead>
<tr>
  <th>Font Enums</th>
  <th>Equivalent Family</th>
</tr>
</thead>
<tbody>
<tr>
  <td><code>Enum.Font.AmaticSC|AmaticSC</code></td>
  <td><code>rbxasset://fonts/families/AmaticSC.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Antique|Antique</code></td>
  <td><code>rbxasset://fonts/families/RomanAntique.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Arcade|Arcade</code></td>
  <td><code>rbxasset://fonts/families/PressStart2P.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Arimo|Arimo</code>, <code>Enum.Font.ArimoBold|ArimoBold</code></td>
  <td><code>rbxasset://fonts/families/Arimo.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Bangers|Bangers</code></td>
  <td><code>rbxasset://fonts/families/Bangers.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Bodoni|Bodoni</code></td>
  <td><code>rbxasset://fonts/families/AccanthisADFStd.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.BuilderSans|BuilderSans</code>, <code>Enum.Font.BuilderSansMedium|BuilderSansMedium</code>, <code>Enum.Font.BuilderSansBold|BuilderSansBold</code>, <code>Enum.Font.BuilderSansExtraBold|BuilderSansExtraBold</code></td>
  <td><code>rbxasset://fonts/families/BuilderSans.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Cartoon|Cartoon</code></td>
  <td><code>rbxasset://fonts/families/ComicNeueAngular.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Code|Code</code></td>
  <td><code>rbxasset://fonts/families/Inconsolata.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Creepster|Creepster</code></td>
  <td><code>rbxasset://fonts/families/Creepster.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.DenkOne|DenkOne</code></td>
  <td><code>rbxasset://fonts/families/DenkOne.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Fantasy|Fantasy</code></td>
  <td><code>rbxasset://fonts/families/Balthazar.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Fondamento|Fondamento</code></td>
  <td><code>rbxasset://fonts/families/Fondamento.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.FredokaOne|FredokaOne</code></td>
  <td><code>rbxasset://fonts/families/FredokaOne.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Garamond|Garamond</code></td>
  <td><code>rbxasset://fonts/families/Guru.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.GrenzeGotisch|GrenzeGotisch</code></td>
  <td><code>rbxasset://fonts/families/GrenzeGotisch.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Highway|Highway</code></td>
  <td><code>rbxasset://fonts/families/HighwayGothic.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.IndieFlower|IndieFlower</code></td>
  <td><code>rbxasset://fonts/families/IndieFlower.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.JosefinSans|JosefinSans</code></td>
  <td><code>rbxasset://fonts/families/JosefinSans.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Jura|Jura</code></td>
  <td><code>rbxasset://fonts/families/Jura.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Kalam|Kalam</code></td>
  <td><code>rbxasset://fonts/families/Kalam.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Legacy|Legacy</code></td>
  <td><code>rbxasset://fonts/families/LegacyArial.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.LuckiestGuy|LuckiestGuy</code></td>
  <td><code>rbxasset://fonts/families/LuckiestGuy.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Merriweather|Merriweather</code></td>
  <td><code>rbxasset://fonts/families/Merriweather.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Michroma|Michroma</code></td>
  <td><code>rbxasset://fonts/families/Michroma.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Nunito|Nunito</code></td>
  <td><code>rbxasset://fonts/families/Nunito.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Oswald|Oswald</code></td>
  <td><code>rbxasset://fonts/families/Oswald.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.PatrickHand|PatrickHand</code></td>
  <td><code>rbxasset://fonts/families/PatrickHand.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.PermanentMarker|PermanentMarker</code></td>
  <td><code>rbxasset://fonts/families/PermanentMarker.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Roboto|Roboto</code></td>
  <td><code>rbxasset://fonts/families/Roboto.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.RobotoCondensed|RobotoCondensed</code></td>
  <td><code>rbxasset://fonts/families/RobotoCondensed.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.RobotoMono|RobotoMono</code></td>
  <td><code>rbxasset://fonts/families/RobotoMono.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Sarpanch|Sarpanch</code></td>
  <td><code>rbxasset://fonts/families/Sarpanch.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.SciFi|SciFi</code></td>
  <td><code>rbxasset://fonts/families/Zekton.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.SourceSans|SourceSans</code>, <code>Enum.Font.SourceSansBold|SourceSansBold</code>, <code>Enum.Font.SourceSansItalic|SourceSansItalic</code>, <code>Enum.Font.SourceSansLight|SourceSansLight</code>, <code>Enum.Font.SourceSansSemibold|SourceSansSemibold</code></td>
  <td><code>rbxasset://fonts/families/SourceSansPro.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.SpecialElite|SpecialElite</code></td>
  <td><code>rbxasset://fonts/families/SpecialElite.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.TitilliumWeb|TitilliumWeb</code></td>
  <td><code>rbxasset://fonts/families/TitilliumWeb.json</code></td>
</tr>
<tr>
  <td><code>Enum.Font.Ubuntu|Ubuntu</code></td>
  <td><code>rbxasset://fonts/families/Ubuntu.json</code></td>
</tr>
</tbody>
</table>

- **Code samples:** datatype-Font-fromEnum

**Parameters**

- `font` (`Font`) — The enum value of the font to use.

### Font.fromName

Creates a [`Datatype.Font`](Font.md) from a name like `FredokaOne`.

This is a convenience method for creating fonts from the content folder.
The name you pass in will be converted into an asset ID like
`rbxasset://fonts/families/BuilderSans.json`.

The name can only contain alphabetical characters, digits, `_`
(underscore), and `-` (hyphen). It can't contain any spaces.

- **Code samples:** datatype-Font-fromName

**Parameters**

- `name` (`string`) — The name of the font.
- `weight` (`FontWeight`, default `Enum.FontWeight.Regular`) — How thick the text is.
- `style` (`FontStyle`, default [`Enum.FontStyle.Normal`](../enums/FontStyle.md)) — Whether the text is normal or italic.

### Font.fromId

Creates a [`Datatype.Font`](Font.md) from a numerical asset ID.

This is a convenience method for creating fonts from an asset ID number.

- **Code samples:** datatype-Font-fromId

**Parameters**

- `id` (`number`) — The asset ID of the font as a number.
- `weight` (`FontWeight`, default `Enum.FontWeight.Regular`) — How thick the text is.
- `style` (`FontStyle`, default [`Enum.FontStyle.Normal`](../enums/FontStyle.md)) — Whether the text is normal or italic.

## Properties

### Font.Family

The asset ID for the font family.

The asset ID for the font family. These start with either `rbxasset://` or
`rbxassetid://`.

- **Type:** `Content`

### Font.Weight

How thick the text is.

How thick the text is. The default value is `Enum.FontWeight.Regular`.

When set, [`Datatype.Font.Bold`](Font.md) is updated and becomes `true` if the weight
is `Enum.FontWeight.SemiBold` or thicker.

- **Type:** `FontWeight`

### Font.Style

Whether the font is italic.

Whether the font is italic. The default value is [`Enum.FontStyle.Normal`](../enums/FontStyle.md).

- **Type:** `FontStyle`

### Font.Bold

Whether the font is bold.

Whether the font is bold. Sets [`Datatype.Font.Weight`](Font.md) to
`Enum.FontWeight.Bold` when `true`, or to `Enum.FontWeight.Regular`
otherwise.

- **Type:** `bool`
