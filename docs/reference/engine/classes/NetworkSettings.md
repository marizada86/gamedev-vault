---
title: "NetworkSettings"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/NetworkSettings.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/NetworkSettings.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/NetworkSettings
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 41a5b876eb98a89b43d731cc23215440b0a7669bf5a89fcfde008e14e593291f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NetworkSettings

Settings related to networked engine behaviors.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated, NotBrowsable

## Description

`NetworkSettings` is a class that allows you to debug several features with
Roblox's server/client networking. It can be found in Roblox Studio's settings
under the **Network** tab.

## Properties

### NetworkSettings.EmulatedTotalMemoryInMB

The total device memory, in MiB, that the client emulates when testing
under a simulated device.

Sets the total amount of memory, in MiB, that the client pretends the
device has when testing under a simulated device. Studio's device emulator
writes this property when you select a device to emulate. Values are
clamped to a minimum of `0`, and the property defaults to the machine's
actual total physical memory.

- **Type:** `int`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Network

### NetworkSettings.FreeMemoryMBytes

Describes how much free memory is available, in MiBs.

`FreeMemoryMBytes` is a read-only property that describes how much free
memory is available, in MiBs.

- **Type:** `float`
- **Tags:** Hidden, ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Network

### NetworkSettings.HttpProxyEnabled

Whether the client routes HTTP traffic through the proxy configured by
[`Class.NetworkSettings.HttpProxyURL`](NetworkSettings.md).

When `true`, the client routes its HTTP traffic through the proxy server
specified by [`HttpProxyURL`](NetworkSettings.md). This
property defaults to `false`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Proxy Settings
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.HttpProxyURL

The address of the proxy server used when
[`Class.NetworkSettings.HttpProxyEnabled`](NetworkSettings.md) is `true`.

Specifies the address of the proxy server through which the client routes
its HTTP traffic when
[`HttpProxyEnabled`](NetworkSettings.md) is `true`. This
property defaults to an empty string.

- **Type:** `string`
- **security:** `{"read":"None","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Proxy Settings
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.InboundNetworkJitterMs

Adds jitter to playtest connections in the server-to-client direction.

On [playtest](/studio/testing-modes.md#playtesting) connections, this
property adds variability (jitter) in milliseconds to the latency added to
packets sent from server to client. This variable latency is in addition
to any latency introduced by
[`InboundNetworkMinDelayMs`](NetworkSettings.md).
Per-packet delay sampled from delay and jitter is rounded to 1
millisecond. See
[network simulation](/studio/testing-modes.md#network-simulation) for
additional details.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.InboundNetworkLossPercent

Sets the probability that packets on playtest connections from server to
client are dropped.

On [playtest](/studio/testing-modes.md#playtesting) connections, this
property sets a percent probability that packets sent from server to
client are dropped. To maintain a stable test environment, the value is
capped at 0.5%. See
[network simulation](/studio/testing-modes.md#network-simulation) for
additional details.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.InboundNetworkMinDelayMs

Adds latency to playtest connections in the server-to-client direction.

On [playtest](/studio/testing-modes.md#playtesting) connections, this
property adds a minimum latency in milliseconds for packets sent from
server to client. Per-packet delay sampled from delay and jitter is
rounded to 1 millisecond. See
[network simulation](/studio/testing-modes.md#network-simulation) for
additional details.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.IncomingReplicationLag

Simulates additional network latency in the network receiving path.

This property instructs the engine to simulate additional replication lag
by delaying all incoming messages. Units are seconds.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Diagnostics
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.OutboundNetworkJitterMs

Adds jitter to playtest connections in the client-to-server direction.

On [playtest](/studio/testing-modes.md#playtesting) connections, this
property adds variability (jitter) in milliseconds to the latency added to
packets sent from client to server. This variable latency is in addition
to any latency introduced by
[`OutboundNetworkMinDelayMs`](NetworkSettings.md).
Per-packet delay sampled from delay and jitter is rounded to 1
millisecond. See
[network simulation](/studio/testing-modes.md#network-simulation) for
additional details.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.OutboundNetworkLossPercent

Sets the probability that packets on playtest connections from client to
server are dropped.

On [playtest](/studio/testing-modes.md#playtesting) connections, this
property sets a percent probability that packets sent from client to
server are dropped. To maintain a stable test environment, the value is
capped at 0.5%. See
[network simulation](/studio/testing-modes.md#network-simulation) for
additional details.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.OutboundNetworkMinDelayMs

Adds latency to playtest connections in the client-to-server direction.

On [playtest](/studio/testing-modes.md#playtesting) connections, this
property adds a minimum latency in milliseconds for packets sent from
client to server. Per-packet delay sampled from delay and jitter is
rounded to 1 millisecond. See
[network simulation](/studio/testing-modes.md#network-simulation) for
additional details.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.PrintJoinSizeBreakdown

Prints diagnostic information about data sent on connect.

Prints diagnostic information to the **Output** window after connecting.
The data will indicate the largest individual [`Instances`](Instance.md)
sent, as well as aggregate data about data sent by [`Class.Instance`](Instance.md) type.
The data sent for initial loading is compressed so the contributions are
approximate.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Diagnostics
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.PrintPhysicsErrors

Whether debug messages will be printed to the output pertaining to physics
replication errors.

When set to `true`, debug messages will be printed to the **Output**
window pertaining to physics replication errors. The following are debug
outputs that are made available:

- `Physics-in old packet` prints for a part that has been updated ahead of
  the packet's submission time. This happens if the packet is received
  late, and a newer packet has already been processed.

- `Physics-in of unidentified {GUID}` prints for an unfound part that is
  trying to be updated because the provided [`Class.Instance`](Instance.md) identifier
  was invalid, where `{GUID}` is the unknown [`Class.Instance:GetDebugId()`](Instance.md)
  identifier that is supposed to be targeting the part. This typically
  happens if a part is removed before the physics update packet is
  received.

- `Physics-in of part not in workspace {GUID}` prints for a request to
  update the physics of a part that is not a descendant of the
  [`Class.Workspace`](Workspace.md), where `{GUID}` is the [`Class.Instance:GetDebugId()`](Instance.md)
  identifier of the target part. This happens if the part was just moved
  out of the [`Class.Workspace`](Workspace.md), and was previously being simulated.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Diagnostics
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.PrintStreamInstanceQuota

Whether debug information is printed to the output regarding the
replication of instances when [`Class.Workspace.StreamingEnabled`](Workspace.md) is set to
`true`.

When set to `true`, debug information is printed to the **Output** window
regarding the replication of instances when
[`Class.Workspace.StreamingEnabled`](Workspace.md) is set to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Diagnostics
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.RandomizeJoinInstanceOrder

Special facility to help catch bugs related to how your experience loads.

Emulates the behavior of a server that has been online a long time by
randomizing the order that instances initially arrive on clients. It is
recommended to keep this setting enabled to help discover potential bugs
while testing in Studio.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Advanced
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.RenderStreamedRegions

Whether regions of space that are being streamed to the client will be
outlined in red.

When set to `true`, regions of space that are being streamed to the client
will be outlined in red. This will only be shown if
[`Class.Workspace.StreamingEnabled`](Workspace.md) is set to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network

### NetworkSettings.ShowActiveAnimationAsset

Whether a label will be shown above each player character's head, showing
the current animation being played.

When set to `true`, a label will be shown above each player character's
head, showing the current animation (if any) being played by the
character's [`Class.Humanoid`](Humanoid.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Network, Animation
