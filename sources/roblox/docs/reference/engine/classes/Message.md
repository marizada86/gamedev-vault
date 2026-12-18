---
title: "Message"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Message.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Message.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Message
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6ac5e71536ae49594782860fc21239dd000e3e5da3d3243e0eb71e231517a1a9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Message

Fills the entire screen with a semi-transparent grey background, with centered
text in the middle of the screen.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** Deprecated
- **Deprecated:** With the introduction of Roblox's GUI features hints have been deprecated and
[`TextLabels`](TextLabel.md) should be used instead for new work. The
[`Class.TextLabel`](TextLabel.md) object offers a wide range of features for displaying and
customizing text that messages do not.
- **Descendants:** Hint

## Description

Fills the entire screen with a semi-transparent grey background, with centered
text in the middle of the screen.

Messages will not display if the [`Class.Message.Text`](Message.md) field is empty.

## Properties

### Message.Text

Sets the text of a [`Class.Message`](Message.md) or [`Class.Hint`](Hint.md).

Sets the text of a [`Class.Message`](Message.md) or [`Class.Hint`](Hint.md).

A [`Class.Message`](Message.md) will be invisible if its [`Class.Message.Text`](Message.md) property
is blank, however the black bar of a [`Class.Hint`](Hint.md) will remain visible.

- **Type:** `string`
- **Deprecated:** [`Messages`](Message.md) and [`Hints`](Hint.md) have been deprecated;
[`TextLabels`](TextLabel.md) should be used instead in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
