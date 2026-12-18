---
title: "AdService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AdService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AdService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AdService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d928d410cba8a8462d81fa65c1ade7016e9fb7d5f21741478988de06b1253e8a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AdService

The service responsible for in-experience advertising.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

[`Class.AdService`](AdService.md) is responsible for in-experience advertising. This includes
[rewarded video](../../../production/promotion/rewarded-video-ads.md) and
[ad integrations](../../../production/promotion/ad-integrations.md), including
eligibility checks, ad disclosures, and viewable impression measurement.

## Methods

### AdService:CreateAdRewardFromDevProductId

Creates an [`Datatype.AdReward`](../datatypes/AdReward.md) to give users who watch a video ad.

Constructs an [`Datatype.AdReward`](../datatypes/AdReward.md) that wraps the given developer product
so it can be passed to
[`ShowRewardedVideoAdAsync`](AdService.md).
When the user watches the entire rewarded video ad, the developer product
identified by `devProductId` is granted through the
[`ProcessReceipt`](MarketplaceService.md) callback with a
`ProductPurchaseChannel` of [`Enum.ProductPurchaseChannel.AdReward`](../enums/ProductPurchaseChannel.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `devProductId` (`int64`) — The ID of the developer product you want to grant as a reward.

**Returns**

- `AdReward` — An [`Datatype.AdReward`](../datatypes/AdReward.md) configured as a developer product reward for the specified product.

### AdService:GetAdAvailabilityNowAsync

Checks if an ad with the specified format is available to be shown to the
[`LocalPlayer`](Players.md).

This method may only be called from a [`Class.Script`](Script.md) with
[`Enum.RunContext.Client`](../enums/RunContext.md).

Note that you should call this method as close as possible to the moment
you plan to show the ad. For example, if you have a "Watch video ad to get
a reward" button in a shop menu, only call this method when the user opens
the shop menu. This approach improves performance by preventing ads from
unnecessarily being held in memory, and it benefits CPM (cost-per-thousand
impressions) and earnings by optimizing the ad fill rate.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `adFormat` (`AdFormat`) — The format of the requested ad. For example, [`Enum.AdFormat.RewardedVideo`](../enums/AdFormat.md).

**Returns**

- `GetAdAvailabilityNowResult` — A dictionary that looks like `{ AdAvailabilityResult: Enum.AdAvailabilityResult }`.

### AdService:GetCampaignEligibilityAsync

Checks a [`Class.Player`](Player.md)'s eligibility to be shown an
[ad integration](../../../production/promotion/ad-integrations.md)
campaign.

[`GetCampaignEligibilityAsync`](AdService.md)
checks whether a [`Class.Player`](Player.md) is eligible to be shown a specific
[ad integration](../../../production/promotion/ad-integrations.md)
campaign, returning a dictionary that looks like
`{ IsEligible: boolean }`.

Call this method and confirm that `result.IsEligible` is `true` before you
display any of the campaign's ad integration assets, register their
disclosure buttons with
[`RegisterDisclosureButton`](AdService.md), or
register their impression sources with
[`RegisterImpressionSource`](AdService.md). All
ad integration assets should remain hidden until the [`Class.Player`](Player.md) is
confirmed eligible.

When called from the client, the `player` argument defaults to the
[`LocalPlayer`](Players.md). When called from the server,
`player` is required. The call raises an error if the supplied
`campaignId` exceeds the maximum allowed length.

- **Tags:** Yields
- **Code samples:** AdService-AdIntegrations
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `campaignId` (`string`) — The ID of the campaign that you want to check a [`Class.Player`](Player.md)'s eligibility for.
- `player` (`Player?`, default `nil`) — The [`Class.Player`](Player.md) you want to check eligibility for. If omitted, it will default to the [`LocalPlayer`](Players.md). On the server, `player` argument is required.

**Returns**

- `GetCampaignEligibilityResult` — A dictionary that looks like `{ IsEligible: boolean }`.

### AdService:RegisterAdOpportunityAsync

Tracks how many times a user had the chance to watch a video ad and the
rate at which they actually watched the ad.

This method may only be called from a [`Class.Script`](Script.md) with
[`Enum.RunContext.Client`](../enums/RunContext.md).

Registers a [`Class.GuiButton`](GuiButton.md) for ad opportunity tracking. Once
registered, the system periodically checks whether the button is visible
and unobstructed (the topmost input-sinking element at its center point).
These visibility transitions are reported as ad opportunity impressions
and used to measure the rate at which users are presented with, and choose
to watch, rewarded video ads.

The `instance` must be a [`Class.GuiButton`](GuiButton.md) that is a descendant of a
[`Class.ScreenGui`](ScreenGui.md) under [`Class.PlayerGui`](PlayerGui.md). If the instance is moved out of
a valid hierarchy at runtime, tracking pauses automatically and resumes
when it returns to a valid ancestor. Call
[`UnregisterAdOpportunity`](AdService.md) to
stop tracking the instance.

- **Tags:** Yields
- **Code samples:** AdService-RegisterAdOpportunityAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `instance` (`Instance`) — The [`Class.GuiButton`](GuiButton.md) to track as a rewarded video ad opportunity. Must be a descendant of a [`Class.ScreenGui`](ScreenGui.md).
- `placementId` (`int64?`) — The ID of the placement of the rewarded video ad inside the experience. Allows for reporting on the performance of individual ad placements.

**Returns**

- `()`

### AdService:RegisterDisclosureButton

Registers an ad disclosure button for an
[ad integration](../../../production/promotion/ad-integrations.md).

This method may only be called from a [`Class.Script`](Script.md) with
[`Enum.RunContext.Client`](../enums/RunContext.md).

[`RegisterDisclosureButton`](AdService.md)
marks a button in your experience as an ad disclosure for an ad
integration. When a user clicks it, they can see who is paying for the ad.
See
[ad integrations](../../../production/promotion/ad-integrations.md#labeling-and-disclosure)
for guidance on what the disclosures should look like and when they should
be visible.

Note: you must verify that the [`LocalPlayer`](Players.md) is
eligible to see the associated ad integration campaign by calling
[`GetCampaignEligibilityAsync`](AdService.md)
and verifying that `result.IsEligible` is `true` before attempting to
register a disclosure button for it. If you do not wait, or the
[`LocalPlayer`](Players.md) is not eligible to see the
associated campaign, then
[`RegisterDisclosureButton`](AdService.md) will
raise an error.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `disclosureButton` (`GuiButton`) — The [`Class.GuiButton`](GuiButton.md) you want to mark as an ad integration disclosure. The [`Class.GuiButton`](GuiButton.md) must follow labeling guidelines outlined [here](../../../production/promotion/ad-integrations.md#labeling-and-disclosure).
- `adIntegrationPlacementId` (`string`) — The ID of the placement that this disclosure is attached to.

**Returns**

- `()`

### AdService:RegisterImpressionSource

Registers a part as an impression source so that viewable impressions can
be measured for an
[ad integration](../../../production/promotion/ad-integrations.md)
placement.

This method may only be called from a [`Class.Script`](Script.md) with
[`Enum.RunContext.Client`](../enums/RunContext.md).

[`RegisterImpressionSource`](AdService.md)
marks a [`Class.Part`](Part.md) in your experience as an impression source for an ad
integration placement. While a registered part is a descendant of
[`Class.Workspace`](Workspace.md), Roblox periodically checks whether the user can
actually see it, based on its size on screen, its distance from the
camera, whether it is occluded, and how long it stays in view. Viewable
impressions are used to measure
[qualified visits](../../../production/promotion/ad-integrations.md#qualified-visits)
for the associated campaign.

The `instance` must be a [`Class.Part`](Part.md) with its [`Shape`](Part.md)
set to [`Enum.PartType.Block`](../enums/PartType.md), and it should cover the visible ad content
of the placement. The part can be transparent, so you can use an invisible
bounding part around ad content that is made of other instances. Ad
content in the user interface, such as a [`Class.ScreenGui`](ScreenGui.md), is not
currently supported as an impression source. You can register more than
one part for the same placement, for example one for each side of a
billboard, but each part can only be registered for one placement.
Registering a part again for the same placement has no effect. A
registered part is tracked from every direction, and there is currently no
way to track only one of its faces. To measure only one side of an object,
such as the front of a billboard, register a thin part placed just in
front of that side, so that the object itself blocks the part from other
directions. Tracking pauses while the part is outside of [`Class.Workspace`](Workspace.md)
and stops when the part is destroyed.

Note: you must verify that the [`LocalPlayer`](Players.md) is
eligible to see the associated ad integration campaign by calling
[`GetCampaignEligibilityAsync`](AdService.md)
and verifying that `result.IsEligible` is `true` before attempting to
register an impression source for it. If you do not wait, or the
[`LocalPlayer`](Players.md) is not eligible to see the
associated campaign, then
[`RegisterImpressionSource`](AdService.md) will
raise an error. It also raises an error if `instance` is not a
block-shaped [`Class.Part`](Part.md), if the part is already registered for a
different placement, or if too many impression sources are registered.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `instance` (`Instance`) — The [`Class.Part`](Part.md) that covers the visible ad content of the placement. Its [`Shape`](Part.md) must be [`Enum.PartType.Block`](../enums/PartType.md).
- `adIntegrationPlacementId` (`string`) — The ID of the placement that this impression source belongs to.

**Returns**

- `()`

### AdService:ShowRewardedVideoAdAsync

Plays the video ad to the current user inside the experience.

**Warning**: Rewarded Video ads must be user opt-in and clearly disclosed.
For details, review our
[eligibility requirements](../../../production/promotion/rewarded-video-ads.md#eligibility-requirements)
and
[advertising standards](https://en.help.roblox.com/hc/en-us/articles/13722260778260-Advertising-Standards).

This method may only be called from a [`Class.Script`](Script.md) with
[`Enum.RunContext.Server`](../enums/RunContext.md).

Note: before calling this method, you must first verify that the specified
user has a rewarded video ad available to show by calling
[`GetAdAvailabilityNowAsync`](AdService.md).
If the client does not have an available ad, then
[`ShowRewardedVideoAdAsync`](AdService.md) will
return [`Enum.ShowAdResult.AdNotReady`](../enums/ShowAdResult.md).

- **Tags:** Yields
- **Code samples:** AdService-RewardedVideo-Client, AdService-RewardedVideo-Server
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI, Monetization

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) to trigger a rewarded video ad play for.
- `reward` (`AdReward`) — The [`Datatype.AdReward`](../datatypes/AdReward.md) to grant the user after they view the ad.
- `placementId` (`int64?`) — The ID of the placement of the rewarded video ad inside the experience. Allows for reporting on the performance of individual ad placements.

**Returns**

- `ShowAdResult` — The [`Enum.ShowAdResult`](../enums/ShowAdResult.md) of the client's ad presentation. You should not use this result to grant the reward. Instead, you should grant the reward from your [`ProcessReceipt`](MarketplaceService.md) implementation. For [developer products](../../../production/monetization/developer-products.md) earned through rewarded video ads, the `receipt.ProductPurchaseChannel` will be [`Enum.ProductPurchaseChannel.AdReward`](../enums/ProductPurchaseChannel.md).

### AdService:ShowVideoAd

Show mobile video advertisements.

Show mobile video advertisements.

- **Tags:** Deprecated
- **Deprecated:** [`ShowVideoAd`](AdService.md) has been decommissioned and is
no longer operational.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Returns**

- `()`

### AdService:UnregisterAdOpportunity

Stops tracking an instance that was previously registered with
[`RegisterAdOpportunityAsync`](AdService.md).

Removes `instance` from the ad opportunity tracker so that it no longer
counts toward the rewarded video ad opportunity reporting started by
[`RegisterAdOpportunityAsync()`](AdService.md).
Call it once an instance should no longer be treated as an ad opportunity,
such as when its associated UI is closed or removed.

If the supplied `instance` is not currently being tracked, this method has
no effect.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `instance` (`Instance`) — The instance to stop tracking. This should be an instance that you previously passed to [`RegisterAdOpportunityAsync()`](AdService.md).

**Returns**

- `()`

## Events

### AdService.VideoAdClosed

Fires when an [`Class.AdService`](AdService.md) video closes.

Fires when an [`Class.AdService`](AdService.md) video closes.

- **Tags:** Deprecated
- **Deprecated:** [`VideoAdClosed`](AdService.md) has been decommissioned and
is no longer operational.
- **security:** None
- **capabilities:** Monetization

**Parameters**

- `adShown` (`boolean`)
