---
title: "AdGui"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AdGui.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AdGui.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AdGui
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5596a996faf81c8268aaf4e18bbfadd1e805e147ef7aee2b2819ced59598a514
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AdGui

A surface-based GUI that displays immersive ads on a face of a [`Class.Part`](Part.md) in
the 3D world.

- **Kind:** class
- **Memory category:** Internal
- **Inherits:** SurfaceGuiBase

## Description

[`Class.AdGui`](AdGui.md) is a [`Class.SurfaceGuiBase`](SurfaceGuiBase.md) that renders immersive display ads
onto a face of the [`Class.Part`](Part.md) it's adorned to. When no ad is available, it
shows the creator-supplied [`Class.AdGui.FallbackImage`](AdGui.md), or a default Roblox
fallback image when that property is empty.

To render ads, the [`Class.AdGui`](AdGui.md) must be adorned to a block [`Class.Part`](Part.md)
that's a descendant of [`Class.Workspace`](Workspace.md), must be the only surface GUI on that
face, and must be at least the minimum eligible size. When these conditions
aren't met, the object displays a placeholder image in Studio's edit view and
renders nothing in a running experience.

## Properties

### AdGui.AdShape

Determines the shape of the ad displayed by the [`Class.AdGui`](AdGui.md).

Determines the shape of the ad rendered by the [`Class.AdGui`](AdGui.md), including
the creative's aspect ratio on the part surface. Defaults to
[`HorizontalRectangle`](../enums/AdShape.md), which is the only served shape aside
from the sentinel [`Undefined`](../enums/AdShape.md).

- **Type:** `AdShape`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### AdGui.EnableVideoAds

Enables the AdGui to serve video ads.

The property enables the AdGui to serve video ads.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI, Monetization

### AdGui.FallbackImage

The image the [`Class.AdGui`](AdGui.md) displays when no ad is available to serve.

A creator-supplied image that the [`Class.AdGui`](AdGui.md) displays when it has no
served ad to render. Defaults to an empty content string; while empty, the
[`Class.AdGui`](AdGui.md) renders a default Roblox fallback image instead.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### AdGui.FallbackImageContent

The [`Datatype.Content`](../datatypes/Content.md) equivalent of [`Class.AdGui.FallbackImage`](AdGui.md) that
supports asset URIs and [`Class.EditableImage`](EditableImage.md) objects.

A [`Datatype.Content`](../datatypes/Content.md)-typed property that holds the fallback image the
[`Class.AdGui`](AdGui.md) displays when no served ad is available. It is the
content-typed backing for [`Class.AdGui.FallbackImage`](AdGui.md) (a legacy
`TextureId` string); writing to either property updates the same
underlying storage. Unlike `FallbackImage`, this property accepts
[asset URIs](../../../projects/assets/index.md#asset-uris) and references
to [`Class.EditableImage`](EditableImage.md) objects. When empty, the [`Class.AdGui`](AdGui.md) renders a
default Roblox fallback image instead.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### AdGui.Status

Indicates whether the [`Class.AdGui`](AdGui.md) is currently displaying a served ad.

A read-only property that reports whether the [`Class.AdGui`](AdGui.md) is actively
displaying a served ad. It's [`Active`](../enums/AdUnitStatus.md) when the
[`Class.AdGui`](AdGui.md) is rendering ad content, and [`Inactive`](../enums/AdUnitStatus.md)
otherwise.

- **Type:** `AdUnitStatus`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI, Monetization

## Callbacks

### AdGui.OnAdEvent

Used to react to the AdGui events.

- **Tags:** Deprecated
- **Deprecated:** This callback has been deprecated and will never be called.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, Monetization

**Parameters**

- `eventInfo` (`Dictionary`) — Options table for the method: - `PlayerId` – The user ID of the player related to the ad event. - `AdEventType` – A `Enum.AdEventType` enum value describing the AdGui   events.

**Returns**

- `boolean` — Whether the callback has successfully reacted to the event.
