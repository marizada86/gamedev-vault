---
title: "PolicyService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PolicyService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PolicyService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PolicyService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cf00a64b120e7ee6dc4de4caf1bfce75e696986c52cd3b4e74c5e63057f8e870
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PolicyService

Helps you query information regarding policy compliance for players around the
world based on age range, location, and platform type.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`PolicyService` helps you query information regarding policy compliance for
players around the world based on age range, location, and platform type.

## Methods

### PolicyService:CanViewBrandProjectAsync

Determines if a user can see brand project assets inside your experience.

Determines if a user can see brand project assets inside your experience.
This method lets you work with brands to only show commercial assets to
brand-compliant audiences.

To use `CanViewBrandProjectAsync`, you must use a brand project ID
provided by Roblox. To request a brand project ID,
<a href="https://docs.google.com/forms/d/e/1FAIpQLSfGTRQwATB2wUg0P4HUSTtyXrhptFahJifo1ew84SyqtfSBfg/viewform">contact
us</a>.

You must call this method on a server-side Script and wrap it in a
[`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md).

- **Tags:** Yields
- **Code samples:** PolicyService-BrandProjectIntegrationServer, PolicyService-BrandProjectIntegrationClient
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Player`) — The `Player` object you're trying to show the brand project to.
- `brandProjectId` (`string`) — The brand project ID provided by Roblox. Represents all assets associated with a brand project.

**Returns**

- `boolean` — Whether or not the brand project can be shown to the specific user.

### PolicyService:GetPolicyInfoForPlayerAsync

Returns policy information about a player based on geolocation, age group,
and platform.

Returns policy information about a player based on geolocation, age group,
and platform. The structure of the returned dictionary is as follows:

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Required for</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>AreAdsAllowed</code></td>
<td>Boolean</td>
<td>Any experience that includes <a href="../../../production/monetization/immersive-ads.md">immersive ads</a>.</td>
<td>When <code>true</code>, the player might see immersive ads within an experience.</td>
</tr>
<tr>
<td><code>ArePaidRandomItemsRestricted</code></td>
<td>Boolean</td>
<td>Any experience that has paid random items.</td>
<td>When <code>true</code>, the player can <b>not</b> interact with paid random item generators, either via in‑experience currency bought with Robux or Robux directly.</td>
</tr>
<tr>
<td><code>IsContentSharingAllowed</code></td>
<td>Boolean</td>
<td>Any feature in the experience that enables users to create content (e.g. text, images, video, audio) that other users can see in the experience or allows user to share content within experiences.</td>
<td>When <code>true</code>, the player can use features related to sharing UGC within an experience, such as uploading a screen capture, sharing a video, or posting an image to a content feed that other users can see.</td>
</tr>
<tr>
<td><code>IsEligibleToPurchaseCommerceProduct</code></td>
<td>Boolean</td>
<td>Any experience that wants to sell <a href="../../../production/monetization/commerce-products.md">commerce products</a>.</td>
<td>When <code>true</code>, the player is eligible to purchase commerce products within an experience.</td>
</tr>
<tr>
<td><code>IsEligibleToPurchaseSubscription</code></td>
<td>Boolean</td>
<td>Any experience that wants to sell subscriptions.</td>
<td>When <code>true</code>, the player is eligible to purchase subscriptions within an experience.</td>
</tr>
<tr>
<td><code>IsPaidItemTradingAllowed</code></td>
<td>Boolean</td>
<td>Any experience that allows users to purchase virtual items that they can trade with other players.</td>
<td>When <code>true</code>, the player can trade virtual items that they purchased with in-experience currency or Robux.</td>
</tr>
<tr>
<td><code>IsPhotoToAvatarAllowed</code></td>
<td>Boolean</td>
<td>Any experience that uses the Photo-to-Avatar APIs.</td>
<td>When <code>true</code>, the player is permitted by policy to use the Photo-to-Avatar API [`Class.AvatarCreationService:PromptSelectAvatarGenerationImageAsync()`](AvatarCreationService.md). This flag reflects age (for example, users under 13) and regional restrictions, which are evaluated server-side. Check it before calling Photo-to-Avatar APIs to avoid policy-related errors. Note that a <code>true</code> value does not by itself guarantee the prompt will succeed: camera and photo-library availability is checked separately on the player's device, so calls can still fail on platforms where camera access is unavailable.</td>
</tr>
<tr>
<td><code>IsSubjectToChinaPolicies</code></td>
<td>Boolean</td>
<td>Any experience that is available in China.</td>
<td>When <code>true</code>, an experience should enforce compliance changes. See <a href="https://devforum.roblox.com/t/new-programs-available-roblox-china-licensed-to-operate/1023361">this forum post</a> for more information.</td>
</tr>
<tr>
<td><code>AllowedExternalLinkReferences</code></td>
<td>Array</td>
<td>Not required.</td>
<td>This is a legacy field. It always returns an empty array.</td>
</tr>
<tr>
<td><code>IsEndlessContentLoadAllowed</code></td>
<td>Boolean</td>
<td>Any experience that includes a feature where content loads automatically and endlessly as the user scrolls, such as a feed, providing an endless flow of media content without requiring the user to engage in any specific interaction such as manual "load more" actions or separate pagination.</td>
<td>When <code>true</code>, the player can use features with endless content loading within an experience.</td>
</tr>
<tr>
<td><code>IsEndlessContentAutoplayAllowed</code></td>
<td>Boolean</td>
<td>Any experience that contains media content (video or audio) that automatically and endlessly plays without requiring user interaction or initiation, for example clicking a play button.</td>
<td>When <code>true</code>, the player can use features within an experience that automatically and endlessly play media content.</td>
</tr>
</tbody>
</table>

###### Exceptions

Like any async call, this method needs to be wrapped in
[`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md) and error-handled properly. A full list of
possible error messages and their reasons is:

<table>
<thead>
<tr>
<th>Message</th>
<th>Reason</th>
</tr>
</thead>
<tbody>
<tr>
<td>Instance was not a player</td>
<td>The <code>player</code> parameter is not a <code>Class.Player</code> instance.</td>
</tr>
<tr>
<td>Players not found</td>
<td>Internal error that the <code>Class.Players</code> object is missing.</td>
</tr>
 <tr>
<td>This method cannot be called on the client for a non-local player</td>
<td>This method cannot be called on the client for a non-local <code>Class.Player</code>.</td>
</tr>
<tr>
<td>GetPolicyInfoForPlayerAsync is called too many times</td>
<td>Internal error that <code>GetPolicyInfoForPlayerAsync()</code> is called more than 100 (current setting) times before an HTTP response comes back.</td>
</tr>
</tbody>
</table>

See also [`Class.LocalizationService:GetCountryRegionForPlayerAsync()`](LocalizationService.md)
which returns a country/region code string according to the player's
client IP geolocation.

- **Tags:** Yields
- **Code samples:** getting-policy-information-for-a-player, getting-policy-for-a-player-for-commerce-products
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) to get policy information for.

**Returns**

- `Dictionary` — A dictionary containing information about the policy information of the requested player; see above for the dictionary structure.
