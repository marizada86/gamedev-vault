---
title: "SlimTranscoderStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SlimTranscoderStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SlimTranscoderStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SlimTranscoderStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f36ad146a485f105c1b9fc6e78e181c1b526fb7300bf0884a47be13e55237d5f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SlimTranscoderStatus

Describes the backend transcoding state of a SLIM model, from upload through
transcoding to success or failure.

- **Kind:** enum

## Description

Describes the backend transcoding state of a SLIM model. The status progresses
as the model is uploaded to the content-delivery network and transcoded into
SLIM assets. The **DebugVisualizations** panel in the Developer Console can
color-code models by this status to surface which models have successfully
transcoded and which have failed.

## Items

- **Unknown** (value 0) — The transcoding status has not yet been determined. This is the initial state before the model has been queried. Shown as yellow in the debug tint overlay.
- **Transcoding** (value 1) — SLIM transcoding is currently in progress on the backend. The model is expected to transition to Succeeded or Failed once transcoding completes. Shown as blue in the debug tint overlay.
- **Succeeded** (value 2) — Transcoding completed successfully and the SLIM assets are available for streaming. Shown as green in the debug tint overlay.
- **Failed** (value 3) — Transcoding did not complete successfully. Shown as red in the debug tint overlay.
