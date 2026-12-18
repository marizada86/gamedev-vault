---
title: "VideoCaptureService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VideoCaptureService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VideoCaptureService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VideoCaptureService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7f285ef6dc27a681ea91ad28af063394afcf2b9c7ea93602ef72c430237d12c1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VideoCaptureService

Service that manages camera capture for features such as avatar
facial-animation tracking. Requires `RobloxScript` security; not callable from
experience scripts.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

[`Class.VideoCaptureService`](VideoCaptureService.md) manages camera capture, for example for avatar
facial-animation tracking. It enumerates the available camera devices,
resolves and applies the requested device, and reports capture state through
its events. All of its members require `RobloxScript` security; not callable
from experience scripts.
