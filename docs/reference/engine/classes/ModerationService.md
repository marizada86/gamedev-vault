---
title: "ModerationService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ModerationService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ModerationService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ModerationService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 09a5f2edb13cb08ce53c7429f4f0a45fabbf8cc41702e7744cfa030d2bc9978d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ModerationService

Server-side service for submitting player captures to content moderation
review and receiving the results asynchronously.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`ModerationService` lets server-side experience code submit user-generated
captures (screenshots taken with [`Class.CaptureService:CaptureScreenshot()`](CaptureService.md)
and videos recorded with [`Class.CaptureService:StartVideoCaptureAsync()`](CaptureService.md)) to
Roblox's content moderation pipeline and receive the review results
asynchronously.

## Methods

### ModerationService:BindReviewableContentEventProcessor

Registers a server-side processor, ordered by `priority`, that is invoked
for each moderation review event on reviewable content.

Binds a callback that the server invokes for each moderation review event
produced for content registered through
[`CreateReviewableContentAsync()`](ModerationService.md).

Once at least one processor is bound, review events are delivered to the
bound processors in `priority` order. The `callback` function receives a
single table with the following fields:

- `Id` — The reviewable-content ID the event refers to.
- `State` — The review state (`ReviewableContentState`).
- `Ref` — The optional caller-supplied reference string passed to
  [`CreateReviewableContentAsync()`](ModerationService.md),
  present only when one was supplied.
- `ModerationResult` — Present when a moderation result is available, a
  table with a `Category` (`ModerationResultCategory`) and, when a
  violation is detected, a `Labels` array of `ModerationResultLabel`
  values.

Processors run as a chain: if a processor returns `true`, the event is
acknowledged, deleted from the backend, and removed from the pending set,
and no further processors run for that event. If it returns `false` (or
does not return a boolean), the next processor runs; if no processor
returns `true`, the event is left unacknowledged and redelivered on a
later poll.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Consequences

**Parameters**

- `priority` (`int`) — Determines the order in which this processor is invoked relative to other bound processors.
- `callback` (`Function`) — The function invoked for each reviewable-content event. It receives a table describing the event and should return `true` to acknowledge the event or `false` to leave it for redelivery.

**Returns**

- `RBXScriptConnection` — A connection that can be disconnected to unregister the processor.

### ModerationService:CreateReviewableContentAsync

Registers user-generated captures for moderation review and triggers the
owning clients to upload them, returning the reviewable-content ID.

Registers one or more captures as a single unit of reviewable content and
starts its moderation review. This is a yielding function that must be
called on the server and is restricted to allow-listed universes; calling
it from a universe that is not permitted to use this API raises an error.

The `config` table accepts:

- `Id` — An optional caller-chosen ID for the reviewable content.
  Supplying an ID that already exists raises an error.
- `Ref` — An optional reference string echoed back on the events delivered
  to processors bound with
  [`BindReviewableContentEventProcessor()`](ModerationService.md).
- `Content` — A list of items (currently limited to one), each containing
  either an `Image` or a `Video` table with a `UserId` (the owning player)
  and a `ContentKey` obtained from
  [`CreateReviewableContentKey()`](ModerationService.md).

The method registers the content with the backend and returns the
reviewable content ID. Review results are later delivered to bound
processors as the moderation review completes.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Consequences

**Parameters**

- `config` (`CreateReviewableContentParams`) — A table of parameters describing the content to review, including an optional `Id`, an optional `Ref`, and a `Content` list of image or video items.

**Returns**

- `string` — The ID of the created reviewable content.

### ModerationService:CreateReviewableContentKey

Returns an opaque key that identifies a screenshot or video capture for
use with
[`CreateReviewableContentAsync()`](ModerationService.md).

Produces an opaque key that describes a single capture so it can be
submitted to
[`CreateReviewableContentAsync()`](ModerationService.md).

The `content` must reference a supported capture (a temporary content URI
produced by [`Class.CaptureService:CaptureScreenshot()`](CaptureService.md), a
[`Class.ScreenshotCapture`](ScreenshotCapture.md) object, or a [`Class.VideoCapture`](VideoCapture.md) object). Any
other content raises an error.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Consequences

**Parameters**

- `content` (`Content`) — A [`Datatype.Content`](../datatypes/Content.md) referring to a screenshot or video capture (a temporary URI from [`Class.CaptureService:CaptureScreenshot()`](CaptureService.md), a [`Class.ScreenshotCapture`](ScreenshotCapture.md), or a [`Class.VideoCapture`](VideoCapture.md)).

**Returns**

- `string` — An opaque content key identifying the capture.
