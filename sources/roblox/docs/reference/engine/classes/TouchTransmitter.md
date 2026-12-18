---
title: "TouchTransmitter"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TouchTransmitter.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TouchTransmitter.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TouchTransmitter
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ae5371b89da8a01e84e684a2fbffb8b24898ee043044c111375753e8f753db59
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TouchTransmitter

An internal object used by networking and replication code to transmit
[`Class.BasePart.Touched`](BasePart.md) and [`Class.BasePart.TouchEnded`](BasePart.md) events.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotBrowsable

## Description

An internal object used by networking and replication code to transmit
[`Class.BasePart.Touched`](BasePart.md) and [`Class.BasePart.TouchEnded`](BasePart.md) events.

The TouchTransmitter object named 'TouchInterest' is created and parented to a
[`Class.BasePart`](BasePart.md) when the [`Class.BasePart.Touched`](BasePart.md) or
[`Class.BasePart.TouchEnded`](BasePart.md) events are listened (connected) to.

Removing the TouchTransmitter will prevent the touched events from working.
The TouchTransmitter object can also be removed exclusively on the client.
This will prevent collisions from models the client has network ownership of
(such as the player's character) from registering.

Note, in almost all circumstances developers should disconnect the connection
using [`Datatype.RBXScriptConnection:Disconnect()`](../datatypes/RBXScriptConnection.md) method rather than removing
the TouchTransmitter. Otherwise the connection will not be cleaned up which
can cause performance issues over time.
