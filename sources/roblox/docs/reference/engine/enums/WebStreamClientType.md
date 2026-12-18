---
title: "WebStreamClientType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/WebStreamClientType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/WebStreamClientType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/WebStreamClientType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2ac146b131d53f6e3a48cc4b29db6e0ef2addd8229219f27645638c183b3ad11
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WebStreamClientType

Specifies what type of streaming to use when creating a
[`Class.WebStreamClient`](../classes/WebStreamClient.md).

- **Kind:** enum

## Description

Specifies what type of streaming to use when creating a
[`Class.WebStreamClient`](../classes/WebStreamClient.md).

## Items

- **SSE** (value 0) — Traditional Server-Sent Events (SSE) client. Requires `text/event-stream` to be returned in the `Content-Type` header. Messages in the stream will follow the [event stream format](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events#event_stream_format).
- **RawStream** (value 1) — General purpose HTTP streaming client. It can connect to any server that provides streaming data transfer (e.g. [chunked encoding](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Transfer-Encoding)). It provides no guarantees about the stream format.
- **WebSocket** (value 2) — [WebSocket](https://en.wikipedia.org/wiki/WebSocket) client that provides a bidirectional communication channel over a TCP connection.
