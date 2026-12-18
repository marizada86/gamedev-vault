---
title: "Capture"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Capture.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Capture.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Capture
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a345a5b422216b706f3e41f24b3e2b84f56f89723e63f60071b6c60f6c8f76c1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Capture

A class which defines a piece of content, such as a screenshot or video, taken
in-experience.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated
- **Descendants:** ScreenshotCapture, VideoCapture

## Description

Represents a single piece of content — a screenshot or a video — captured
within an experience. A [`Class.Capture`](Capture.md) records metadata about that content,
including when it was taken ([`Class.Capture.CaptureTime`](Capture.md)), what kind of
content it is ([`Class.Capture.CaptureType`](Capture.md)), the place and experience it
originated from ([`Class.Capture.SourcePlaceId`](Capture.md) and
[`Class.Capture.SourceUniverseId`](Capture.md)), and where its underlying file is stored
([`Class.Capture.LocalId`](Capture.md) and [`Class.Capture.FilePathString`](Capture.md)).

## Properties

### Capture.CaptureTime

The date and time at which the capture was taken.

The date and time at which the capture was taken, as a
[`Datatype.DateTime`](../datatypes/DateTime.md). It defaults to the moment the [`Class.Capture`](Capture.md) is
created. This property is read-only.

- **Type:** `DateTime`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Capture

### Capture.CaptureType

Indicates whether the capture is a screenshot or a video.

Indicates the kind of content the capture holds, as an [`Enum.CaptureType`](../enums/CaptureType.md)
value. Defaults to [`Enum.CaptureType.Screenshot`](../enums/CaptureType.md). This property is
read-only.

- **Type:** `CaptureType`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Capture

### Capture.FilePathString

The local filesystem path to the capture's file, as a string.

The path to the capture's file on the local filesystem, returned as a
string. It resolves to the file backing the capture in local capture
storage, or an empty string when no file is associated with the capture.
This property is read-only.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Capture

### Capture.LocalId

A temporary local identifier for the capture's stored file.

A local identifier for the capture's stored file, in the form
`rbxtemp://<key>`. It is empty until the capture has been saved to local
capture storage, after which it references the stored file by key. This
property is read-only.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Capture

### Capture.SourcePlaceId

The ID of the place in which the capture was taken.

The [`PlaceId`](DataModel.md) of the place in which the capture
was taken. Defaults to `0` when the source place is unknown or unset. This
property is read-only.

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Capture

### Capture.SourceUniverseId

The ID of the experience in which the capture was taken.

The universe (experience) ID of the experience in which the capture was
taken. Defaults to `0` when the source universe is unknown or unset. This
property is read-only.

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Capture
