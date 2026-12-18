---
title: "ClientReplicator"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ClientReplicator.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ClientReplicator.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ClientReplicator
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ece0a06cdf682061c06071b323a43175773899ab8e831f68605f0badb0665d8f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ClientReplicator

The client-side [`Class.NetworkReplicator`](NetworkReplicator.md) that manages replication of data
model changes between the server and itself.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** NetworkReplicator
- **Tags:** NotCreatable, NotReplicated

## Description

The ClientReplicator is in charge of replicating changes from the server over
to the client. It represents the client's connection to a server.
