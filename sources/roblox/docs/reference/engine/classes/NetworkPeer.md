---
title: "NetworkPeer"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/NetworkPeer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/NetworkPeer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/NetworkPeer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dc9f5cbb480ec0fae4d034eb50f685fd22f66f2b44f4a1ab0b6d21c60672eb4b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NetworkPeer

The `NetworkPeer` object is the most basic class of the network objects.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotBrowsable
- **Descendants:** NetworkClient, NetworkServer

## Description

The `NetworkPeer` object is the most basic class of the network objects.

## Methods

### NetworkPeer:SetOutgoingKBPSLimit

Sets the maximum outgoing bandwidth that Roblox can use.

Sets the maximum outgoing bandwidth (in 1,000 bits/second) that Roblox can
use.

- **Code samples:** NetworkPeer-SetOutgoingKBPSLimit1
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `limit` (`int`) — The maximum outgoing bandwidth, in kilobits per second (1,000 bits/second). The value is clamped to the range `10`–`10,000`; a value of `0` or less removes the limit entirely.

**Returns**

- `()`
