---
title: "ServerReplicator"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ServerReplicator.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ServerReplicator.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ServerReplicator
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1e99b84480046a3e0bff3b4b9f97570a1445c5784eec6f06659b4f376a683eda
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ServerReplicator

The server-side [`Class.NetworkReplicator`](NetworkReplicator.md) that manages replication of data
model changes between the server to a single connected client.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** NetworkReplicator
- **Tags:** NotCreatable, NotReplicated

## Description

The ServerReplicator's job is to replicate changes from other clients and the
server over to a certain client.
