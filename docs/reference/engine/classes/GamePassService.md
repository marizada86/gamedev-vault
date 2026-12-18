---
title: "GamePassService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GamePassService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GamePassService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GamePassService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6d26da5e23cf9d4887056a10b81aae82fcc050daca4c74b9c93cfb66e34dc5d3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GamePassService

A service associated with the legacy game pass system. Use
[`Class.MarketplaceService`](MarketplaceService.md) for all new work.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

The GamePassService is a service that supports legacy game passes using _Asset
IDs_. [`Class.MarketplaceService`](MarketplaceService.md) should be used for all new game passes.

For more information about game passes, please see
[Game Passes](../../../production/monetization/passes.md).

## Methods

### GamePassService:PlayerHasPass

Returns `true` if the [`Class.Player`](Player.md) has the specified **legacy** game
pass. Does not work with new game passes.

This function will not work with new game passes; use
[`Class.MarketplaceService:UserOwnsGamePassAsync()`](MarketplaceService.md) instead.

This function returns `true` if the [`Class.Player`](Player.md) has the specified
legacy game pass. The result of this function may be cached, meaning it
should not be relied on to give an up to date result.

See [Passes](../../../production/monetization/passes.md) for further
information.

###### Legacy Game Passes

Historically, game passes on Roblox had an **asset ID** associated with
them. Although such game passes still have an asset ID, they now also have
a **pass ID**. All new game passes created **only** have a pass ID.

Whether you are using an **Asset ID** or a **pass ID** determines which
API members you can use.

<table>
    <thead>
        <tr>
            <td></td>
            <td>Asset ID (Legacy)</td>
            <td>Pass ID (Current)</td>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Verify Ownership</td>
            <td><code>Class.GamePassService:PlayerHasPass()</code></td>
            <td><code>Class.MarketplaceService:UserOwnsGamePassAsync()</code></td>
        </tr>
        <tr>
            <td>Prompt a purchase</td>
            <td><code>Class.MarketplaceService:PromptPurchase()</code></td>
            <td><code>Class.MarketplaceService:PromptGamePassPurchase()</code></td>
        </tr>
        <tr>
            <td>Prompted purchase finished</td>
            <td><code>Class.MarketplaceService.PromptPurchaseFinished</code></td>
            <td><code>Class.MarketplaceService.PromptGamePassPurchaseFinished</code></td>
        </tr>
    </tbody>
</table>

- **Tags:** Yields, Deprecated
- **Code samples:** GamePassService-PlayerHasPass1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) for which to check ownership.
- `gamePassId` (`int64`) — The _Asset ID_ of the game pass. This is **not** the _Game Pass ID_ (see above).

**Returns**

- `boolean` — Whether the [`Class.Player`](Player.md) owns the game pass.
