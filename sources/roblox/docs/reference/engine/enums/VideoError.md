---
title: "VideoError"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VideoError.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VideoError.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VideoError
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3e5ace7293c511e9f269187eaef10ab01645ab7c02f1fac49a76a0abdf5f1519
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VideoError

Indicates the result of a video operation in the engine's video subsystem.

- **Kind:** enum

## Description

`VideoError` represents the outcome of video operations performed by the
engine. Values are surfaced through video-related callbacks and APIs to
describe why an operation succeeded or failed.

## Items

- **Ok** (value 0) — The video operation completed successfully without error.
- **Eof** (value 1) — The end of the video stream or file has been reached.
- **EAgain** (value 2) — No data is available at this moment; the caller should retry the operation.
- **BadParameter** (value 3) — An invalid or out-of-range parameter was supplied to the video operation.
- **AllocFailed** (value 4) — A memory allocation required for the video operation failed.
- **CodecInitFailed** (value 5) — The video codec failed to initialize.
- **CodecCloseFailed** (value 6) — The video codec failed to shut down cleanly.
- **DecodeFailed** (value 7) — The video decoder failed to decode a frame from the stream.
- **ParsingFailed** (value 8) — Parsing the video stream or container format failed.
- **Unsupported** (value 9) — The requested video operation or format is not supported on this platform.
- **Generic** (value 10) — A generic or unclassified error occurred in the video subsystem.
- **DownloadFailed** (value 11) — The video asset could not be downloaded.
- **StreamNotFound** (value 12) — The requested video stream could not be found.
- **EncodeFailed** (value 13) — The video encoder failed to encode a frame.
- **CreateFailed** (value 14) — Creating a required video resource or object failed.
- **NoPermission** (value 15) — The video operation was denied because the required permission, such as camera access, has not been granted.
- **NoService** (value 16) — The required video service is unavailable on this device or platform.
- **ReleaseFailed** (value 17) — Releasing a video resource failed.
- **Unknown** (value 18) — An unknown or unrecognized error occurred; this value covers errors that have no specific classification in this enum.
