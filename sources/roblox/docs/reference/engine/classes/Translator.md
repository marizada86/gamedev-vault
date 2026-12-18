---
title: "Translator"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Translator.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Translator.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Translator
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a34e0cdd1d3f9413399fc792a0d90b8db94f7951f608dbe357a7c72f411815b4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Translator

The role of a Translator is to manufacture/return strings localized for the
viewing player.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

The role of a Translator is to manufacture/return strings localized for the
viewing player. It can be used to retrieve display-ready localized text from a
[`Class.LocalizationTable`](LocalizationTable.md). The source of the [`Class.Translator.LocaleId`](Translator.md)
property, the set of tables it will search, and the order it will search them
in depends on which method was used to create the Translator instance.

The input for a Translator is the original development language string and a
context, where all or part of the context can be used to find a more
precise/situational translation for the source string.

The Translator can also be used to manufacture translated strings with inserts
(data replacements) which may change order based on the target language.

## Properties

### Translator.LocaleId

The locale of translated strings.

The Roblox locale of the output translated strings from this table, for
example "en-us" or "es-es." Defaults to "en-us".

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic

## Methods

### Translator:FormatByKey

Returns the localized text string in a [`Class.LocalizationTable`](LocalizationTable.md) based on
its [`Class.Translator`](Translator.md) locale, by key.

Returns the localized text string in a [`Class.LocalizationTable`](LocalizationTable.md) based on
its [`Class.Translator`](Translator.md) locale, by key. The optional **args** table is used
for filling format parameters in the matching text entry.

Note that this method will throw an error in the following cases:

- If none of the [`LocalizationTables`](LocalizationTable.md) available to
  this [`Class.Translator`](Translator.md) include a value for the given key.
- If the
  [format string](../../../production/localization/translate-dynamic-content.md)
  for the key uses numbered parameters and **args** is not an array.
- If the
  [format string](../../../production/localization/translate-dynamic-content.md)
  uses named parameters and **args** is not a table of key-value pairs.
- If **args** is missing values for parameters that are used in the
  matching
  [format string](../../../production/localization/translate-dynamic-content.md).

See
[Localize with scripting](../../../production/localization/localize-with-scripting.md)
for more details and usage examples of this function.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `key` (`string`) — The **Key** value to look up and translate.
- `args` (`Variant`) — To be provided if the **Source** text and translations contain format strings. Will be a Luau table of values **or** key-value pairs, depending on whether the format strings are numbered or named.

**Returns**

- `string` — The localized text string associated with the given **key**, with any format parameters filled in from **args**.

### Translator:Translate

Returns the localized text string in a [`Class.LocalizationTable`](LocalizationTable.md) based on
its [`Class.Translator`](Translator.md) locale, by source lookup.

Returns the localized text string in a [`Class.LocalizationTable`](LocalizationTable.md) based on
its [`Class.Translator`](Translator.md) locale. This string will be in the context of the
provided object, given the provided **Source** text.

See
[Localize with scripting](../../../production/localization/localize-with-scripting.md)
for more details and usage examples of this function.

###### Context Overrides

In some cases, duplicate **Source** strings may have completely different
translations in other languages. For example, the English noun "Screen"
can indicate both a computer screen and a window screen, but the Spanish
translations are completely different:

<table>
<tbody>
    <tr>
      <td width="12%">A</td>
      <td width="16%">B</td>
      <td width="18%">C</td>
      <td width="12%">D</td>
      <td width="18%">E</td>
    </tr>
    <tr>
      <td>Key</td>
      <td>Context</td>
      <td><b>Source</b></td>
      <td>Example</td>
      <td><b>es</b></td>
    </tr>
    <tr>
      <td></td>
      <td></td>
      <td>Screen</td>
      <td></td>
      <td>Pantalla</td>
    </tr>
    <tr>
      <td></td>
      <td></td>
      <td>Screen</td>
      <td></td>
      <td>Mosquitero</td>
    </tr>
    <tr>
      <td> </td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
    </tr>
  </tbody>
</table>

In these cases, the first argument to this function &mdash; a valid
in-game [`Class.Instance`](Instance.md) &mdash; can be used as a "tie breaker" when
multiple GUI objects use the same source string. To implement this,
specify the "path" to the [`Class.Instance`](Instance.md) you'd like to override as the
**Context** value of the translation data:

<table>
<tbody>
    <tr>
      <td width="12%">A</td>
      <td width="36%">B</td>
      <td width="18%">C</td>
      <td width="12%">D</td>
      <td width="18%">E</td>
    </tr>
    <tr>
      <td>Key</td>
      <td><b>Context</b></td>
      <td>Source</td>
      <td>Example</td>
      <td>es</td>
    </tr>
    <tr>
      <td></td>
      <td>workspace.ComputerScreen.SurfaceGui.TextLabel</td>
      <td>Screen</td>
      <td></td>
      <td>Pantalla</td>
    </tr>
    <tr>
      <td></td>
      <td></td>
      <td>Screen</td>
      <td></td>
      <td>Mosquitero</td>
    </tr>
    <tr>
      <td> </td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
    </tr>
  </tbody>
</table>

Then, when calling this function in a script, pass the same
[`Class.Instance`](Instance.md) as the first argument, followed by the **Source** lookup
text as the second argument:

- **Code samples:** Translator-Translate
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `context` (`Instance`) — A valid in-game [`Class.Instance`](Instance.md) to use for context override as outlined above. Note that this argument can be arbitrary, for example `game`, if you don't require a context override.
- `text` (`string`) — The **Source** text to look up and translate.

**Returns**

- `string` — The translated text.
