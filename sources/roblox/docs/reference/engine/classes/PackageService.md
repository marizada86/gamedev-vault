---
title: "PackageService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PackageService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PackageService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PackageService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: acfb1e5f88fcad1c65e21f0ed062c515752be226a2e1167a6f6da94bceb4f534
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PackageService

Manages Roblox Studio packages, tracking their metadata and versions and
handling updates to package contents.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

[`Class.PackageService`](PackageService.md) manages packages in Roblox Studio. A package is a
reusable asset built from an instance tree that keeps a link back to its
source asset so changes can be published to and pulled from every place that
uses it.

The service tracks lightweight metadata for each package, including its latest
published version number, the creator's identity, and the current user's
access permissions. It also drives operations on package contents: requesting
and loading a package's instances, checking whether a package has been
modified relative to its published version, and updating a package tree to a
newer version or reverting it to its published state.
