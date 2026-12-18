---
title: "TextFilterTranslatedResult"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextFilterTranslatedResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextFilterTranslatedResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextFilterTranslatedResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fc429e5462baabc2b5854a046c979553531d9ebb68ff3aa33c2b8d003e0b2ffd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextFilterTranslatedResult

Holds the filtered source text and its filtered translations produced by
[`Class.TextService:FilterAndTranslateStringAsync()`](TextService.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

A [`Class.TextFilterTranslatedResult`](TextFilterTranslatedResult.md) is the object returned by
[`Class.TextService:FilterAndTranslateStringAsync()`](TextService.md). It bundles the filtered
source text together with filtered translations of that text into each
requested target locale.

Read [`Class.TextFilterTranslatedResult.SourceText`](TextFilterTranslatedResult.md) and
[`Class.TextFilterTranslatedResult.SourceLanguage`](TextFilterTranslatedResult.md) for the filtered original
text and its language, call
[`Class.TextFilterTranslatedResult:GetTranslationForLocale()`](TextFilterTranslatedResult.md) to retrieve the
filtered translation for a single locale, or call
[`Class.TextFilterTranslatedResult:GetTranslations()`](TextFilterTranslatedResult.md) to retrieve all of them
at once.

Instances of this class cannot be created, parented, or replicated; they are
only produced by the engine as the return value of the filtering call. That
call, [`Class.TextService:FilterAndTranslateStringAsync()`](TextService.md), is deprecated, so
new work should filter and translate chat through [`Class.TextChatService`](TextChatService.md)
instead.

## Properties

### TextFilterTranslatedResult.SourceLanguage

The language of the original text that was filtered.

The language string of the original text that was submitted to
[`Class.TextService:FilterAndTranslateStringAsync()`](TextService.md). This is the source
language that the translations returned by
[`Class.TextFilterTranslatedResult:GetTranslations()`](TextFilterTranslatedResult.md) were translated from.
This property is read-only.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### TextFilterTranslatedResult.SourceText

The filtered form of the original, untranslated text.

A [`Class.TextFilterResult`](TextFilterResult.md) representing the filtered form of the original
text that was submitted to
[`Class.TextService:FilterAndTranslateStringAsync()`](TextService.md), in its
[`Class.TextFilterTranslatedResult.SourceLanguage`](TextFilterTranslatedResult.md). Use the returned
[`Class.TextFilterResult`](TextFilterResult.md) to obtain the correctly filtered string for each
recipient before displaying the untranslated text. This property is
read-only.

- **Type:** `TextFilterResult`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

## Methods

### TextFilterTranslatedResult:GetTranslationForLocale

Returns the filtered translation of the source text for the given locale.

Returns the filtered [`Class.TextFilterResult`](TextFilterResult.md) for the translation of the
source text into `locale`, or `nil` if the result contains no translation
for that locale. The `locale` argument is normalized to its language
before lookup, so locale variants that share a language resolve to the
same translation.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `locale` (`string`) — The locale identifier of the translation to retrieve.

**Returns**

- `TextFilterResult` — The filtered [`Class.TextFilterResult`](TextFilterResult.md) for the requested locale, or `nil` if the result contains no translation for it.

### TextFilterTranslatedResult:GetTranslations

Returns all filtered translations of the source text, keyed by language.

Returns a dictionary that maps each translation's language string to its
filtered [`Class.TextFilterResult`](TextFilterResult.md). The keys are the languages that the
source text was translated into for the requested target locales; use
[`Class.TextFilterTranslatedResult:GetTranslationForLocale()`](TextFilterTranslatedResult.md) to look up a
single locale directly.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `Dictionary` — A dictionary mapping each translation's language string to its filtered [`Class.TextFilterResult`](TextFilterResult.md).
