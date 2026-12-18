---
title: "HttpError"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/HttpError.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/HttpError.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/HttpError
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2ea4d7e179221f7618b4c974ab93a764e4d29e40d46175a486310ca3a6616838
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HttpError

Enum representing errors that can occur when making HTTP requests, unrelated
to HTTP status codes returned by the server.

- **Kind:** enum

## Description

Transport-level errors that can occur when making HTTP requests via
[`Class.HttpService`](../classes/HttpService.md). These values are distinct from HTTP status codes (such as
404 or 500) that a remote server might return in a successful response;
[`Enum.HttpError`](HttpError.md) values indicate that the request did not complete normally at
the network or client level.

When a request callback receives an error code other than [`Enum.HttpError.OK`](HttpError.md),
the associated `HttpResponse` should not be considered valid.

## Items

- **OK** (value 0) — No error occurred; the request completed successfully. This value is unrelated to the HTTP 200 OK status code.
- **InvalidUrl** (value 1) — The request URL is malformed or otherwise invalid; depending on the platform, a bad URL might instead surface as [`Enum.HttpError.DnsResolve`](HttpError.md) or [`Enum.HttpError.ConnectFail`](HttpError.md).
- **DnsResolve** (value 2) — The hostname in the request URL could not be resolved via DNS.
- **ConnectFail** (value 3) — The client failed to establish a TCP connection to the remote host.
- **OutOfMemory** (value 4) — The client ran out of memory while processing the HTTP request or response.
- **TimedOut** (value 5) — The request did not receive a response within the allowed time limit.
- **TooManyRedirects** (value 6) — The server returned more redirects than the client is configured to follow.
- **InvalidRedirect** (value 7) — The server returned a redirect response with an invalid or malformed Location header.
- **NetFail** (value 8) — A general network-level failure occurred that does not fall into a more specific error category.
- **Aborted** (value 9) — The HTTP request was aborted before it could complete.
- **SslConnectFail** (value 10) — The TLS/SSL handshake with the remote server failed during connection establishment.
- **SslVerificationFail** (value 11) — The server's TLS certificate could not be verified.
- **Unknown** (value 12) — An error occurred that does not map to any other [`Enum.HttpError`](HttpError.md) value.
- **ConnectionClosed** (value 13) — The connection was closed by the remote end before the full response was received, typically indicating a server or network problem.
- **ServerProtocolError** (value 14) — An HTTP/2 protocol-level error was returned by the server.
- **CreatorEnvironmentsNotSupportedByService** (value 15) — The request was sent from a non-live environment (such as Studio) and the target service does not support creator environments.
- **InactivityTimeout** (value 16) — A streaming request timed out because no data was transferred during the inactivity window.
- **TooManyOutstandingRequests** (value 17) — The request was rejected because the client has exceeded its limit for concurrent or pending requests.
- **InvalidRangeResponse** (value 18) — The server returned an invalid response to a ranged HTTP request, such as responding with a full 200 status instead of the expected 206 Partial Content.
