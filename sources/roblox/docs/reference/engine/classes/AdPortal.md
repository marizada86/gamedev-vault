---
title: "AdPortal"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AdPortal.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AdPortal.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AdPortal
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ea9ce8ec7ca55c79927c3cc9fd566f2688295d2f1e2cd5729ef317c7a5e677b6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AdPortal

A portal that teleports players to a sponsored experience as part of immersive
ads.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

An `AdPortal` is an instance that must be parented to a [`Class.Part`](Part.md) —
attempting to parent it elsewhere throws an error. When added to the data
model, it registers itself with [`Class.AdService`](AdService.md) to be served portal ads on
rotation, and it uses a child [`Class.AdGui`](AdGui.md) to display the current ad's banner
image and destination label above the portal.

When the local player's character touches the parent part, the portal
teleports that player to the sponsored experience associated with the
currently served ad. The portal only teleports while it is valid and has been
served an ad with a destination place (see [`Class.AdPortal.Status`](AdPortal.md)).

## Properties

### AdPortal.PortalInvalidReason

A creator-facing message explaining why the portal is currently invalid,
if it is.

Holds a human-readable explanation of why the [`Class.AdPortal`](AdPortal.md) is not in a
valid, servable state. When the portal passes validation the value is an
empty string; when validation fails it is populated with the specific
reason reported by the portal's validator, such as an unsuitable parent or
a misconfigured child [`Class.AdGui`](AdGui.md).

This property is read-only and defaults to an empty string (`""`). It is
intended for surfacing configuration problems to creators in Studio.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Monetization

### AdPortal.Status

Indicates whether the portal is currently active and able to teleport
players.

Reports the portal's current [`Enum.AdUnitStatus`](../enums/AdUnitStatus.md). The value is
[`Enum.AdUnitStatus.Active`](../enums/AdUnitStatus.md) only when the portal has passed validation and
has been served an ad with a valid destination place; in every other case
it is [`Enum.AdUnitStatus.Inactive`](../enums/AdUnitStatus.md).

A newly created portal reports [`Enum.AdUnitStatus.Inactive`](../enums/AdUnitStatus.md), because its
destination place is unset (`0`) until the ad service fills the portal
with an ad — the portal cannot become [`Enum.AdUnitStatus.Active`](../enums/AdUnitStatus.md), and
therefore cannot teleport, until that happens. This property is read-only.

- **Type:** `AdUnitStatus`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Monetization
