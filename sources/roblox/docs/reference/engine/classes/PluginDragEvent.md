---
title: "PluginDragEvent"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginDragEvent.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginDragEvent.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginDragEvent
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1d6381c9c49d682d3e9ea3cc0e4541392063faa6bcaf7e5444138bb70357a763
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginDragEvent

Provides information about an in-progress drag for the drag events that
plugins can respond to.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

[`Class.PluginDragEvent`](PluginDragEvent.md) provides information about a drag-and-drop operation
that a plugin can respond to. An instance of it is passed as the argument to
the [`Class.PluginGui`](PluginGui.md) drag events ([`Class.PluginGui.PluginDragEntered`](PluginGui.md),
[`Class.PluginGui.PluginDragMoved`](PluginGui.md), [`Class.PluginGui.PluginDragLeft`](PluginGui.md), and
[`Class.PluginGui.PluginDragDropped`](PluginGui.md)) which fire as a drag started with
[`Class.Plugin:StartDrag()`](Plugin.md) moves over, into, out of, or is released on a
plugin widget.

It carries the [`Sender`](PluginDragEvent.md),
[`MimeType`](PluginDragEvent.md), and
[`Data`](PluginDragEvent.md) originally supplied to
[`Class.Plugin:StartDrag()`](Plugin.md), along with the
[`Position`](PluginDragEvent.md) of the cursor within the widget
receiving the drag.

## Properties

### PluginDragEvent.Data

The data payload being transferred by the drag.

The data being transferred by the drag, corresponding to the `Data` value
passed to [`Class.Plugin:StartDrag()`](Plugin.md) when the drag began. This property is
read-only and defaults to an empty string.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### PluginDragEvent.MimeType

The MIME type describing the format of the dragged data, such as
`text/plain`.

Identifies the format of [`Class.PluginDragEvent.Data`](PluginDragEvent.md), corresponding to
the `MimeType` value passed to [`Class.Plugin:StartDrag()`](Plugin.md) when the drag
began. This property is read-only and defaults to an empty string.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### PluginDragEvent.Position

The position of the drag relative to the widget receiving it.

The position, in pixels, of the mouse cursor relative to the
[`Class.PluginGui`](PluginGui.md) widget receiving the drag, updated as the drag moves.
This property is read-only and defaults to `(0, 0)`.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### PluginDragEvent.Sender

A caller-defined string identifying the source of the drag.

A caller-defined string used to identify where the drag originated,
corresponding to the `Sender` value passed to [`Class.Plugin:StartDrag()`](Plugin.md)
when the drag began. This property is read-only and defaults to an empty
string.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
