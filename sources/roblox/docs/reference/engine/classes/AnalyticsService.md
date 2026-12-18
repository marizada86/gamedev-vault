---
title: "AnalyticsService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AnalyticsService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AnalyticsService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AnalyticsService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6318b536d06d2e7c21550660d5c381680fdf72bf6ac76158c0eee2ef63f49123
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnalyticsService

Collection of methods that allows you to track how users interact with your
experiences.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`AnalyticsService` is a collection of methods that allows you to track how
users interact with your experiences, specifically player progression,
in-experience economy, funnels, and custom events. For more information on
using this service, see
[Event types](../../../production/analytics/event-types.md).

## Properties

### AnalyticsService.ApiKey

PlayFab API key. Must be set in order to use
[`FireEvent`](AnalyticsService.md).

This property contains the game's PlayFab API key. It must be set and
valid in order to use [`FireEvent`](AnalyticsService.md).

- **Type:** `string`
- **Tags:** Deprecated
- **Deprecated:** This property is deprecated. Do not use it for new work.
- **security:** `{"read":"LocalUserSecurity","write":"LocalUserSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

## Methods

### AnalyticsService:FireCustomEvent

Fires a custom event with a custom event name and data.

This function triggers a custom event with a custom event name data.

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of
[`Class.AnalyticsService:LogCustomEvent()`](AnalyticsService.md) which should be used instead.
- **Code samples:** analytics-event---custom
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Instance`) — The player who triggered the custom event. `nil` if not player related.
- `eventCategory` (`string`) — User defined category. This should be the name of the event.
- `customData` (`Variant`) — Optional. User defined data, could be a string, a number or a table.

**Returns**

- `()`

### AnalyticsService:FireEvent

Report a custom event to PlayFab.

This function reports a custom event to PlayFab. The event is reported
using a **category** and **value**, where the category is a string and the
value can be a string or table. In order to use PlayFab, you must have a
valid [`ApiKey`](AnalyticsService.md) set.

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated in favor of more descriptive methods,
including [`Class.AnalyticsService:LogCustomEvent()`](AnalyticsService.md),
[`Class.AnalyticsService:LogEconomyEvent()`](AnalyticsService.md), and
[`Class.AnalyticsService:LogProgressionEvent()`](AnalyticsService.md).
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `category` (`string`) — 'The category of event to report. Cannot contain the following characters: comma `,`, double quote `"` or newline characters `\r\n`'.
- `value` (`Variant`) — A value to be serialized and reported. Serialized length must not exceed 1 KiB, or 1024 bytes.

**Returns**

- `()`

### AnalyticsService:FireInGameEconomyEvent

Fire an event used to track player actions pertaining to the in-game

This function triggers an event used to track player actions pertaining to
the in-game economy. For example, it should be called to track when
players acquire or spend virtual items within the economy like currency.

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of
[`Class.AnalyticsService:LogEconomyEvent()`](AnalyticsService.md) which should be used instead.
- **Code samples:** analytics-event---economy
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Instance`) — The player who triggered the economy event.
- `itemName` (`string`) — The name of the item.
- `economyAction` (`AnalyticsEconomyAction`) — Indicates the acquisition or spending of an in game resource.
- `itemCategory` (`string`) — A user defined category for items such as "Vehicle," "Weapon.".
- `amount` (`int`) — The amount of the currency.
- `currency` (`string`) — The currency used. Examples: 'gold', 'gems', 'life.'.
- `location` (`Variant`) — The event location. A dictionary that each key-value represents an entry of location data. The key-value is a string-string pair. With this you can query which are the most popular "stores" then maybe you want to increase/lower the price for the stores. See the example below: ```lua local location = {     ["placeDesc"] = "Dungeon1",     ["levelDesc"] = "level2",     ["mapDesc"] = "LeftChamberMap",     ["storeName"] = "DarkSmith",     ["userDefinedKey"] = "0005" } ```
- `customData` (`Variant`) — Optional. User defined data, could be a string, a number or a table.

**Returns**

- `()` — No return.

### AnalyticsService:FireLogEvent

Fire a log event used to track errors and warnings experienced by players.

This function triggers an event used to track errors and warnings
experienced by players. For example, it could be called to indicate when a
function call fails, such as a datastore save or
[`Class.TeleportService:Teleport()`](TeleportService.md). See the example below.

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated. Do not use it for new work.
- **Code samples:** analytics-event---log
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Instance`) — The player who triggered the error event, `nil` if not player related.
- `logLevel` (`AnalyticsLogLevel`) — The specified log level (e.g. Debug, Error).
- `message` (`string`) — User defined message.
- `debugInfo` (`Variant`) — Optional. A dictionary which contains predefined keys including "errorCode" and "stackTrace". Both keys values are strings. stackTrace is a traceback of the current function call stack.
- `customData` (`Variant`) — Optional. User defined data, could be a string, a number or a table.

**Returns**

- `()` — No return.

### AnalyticsService:FirePlayerProgressionEvent

Fire an event used to track player progression through the game.

This function triggers an event used to track player progression through
the game. For example, it should be called when a player starts an in-game
tutorial and again that player finishes the tutorial.

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of
[`Class.AnalyticsService:LogProgressionEvent()`](AnalyticsService.md) which should be used
instead.
- **Code samples:** analytics-event---progression
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Instance`) — The player who triggered the event.
- `category` (`string`) — A user defined category for progression.
- `progressionStatus` (`AnalyticsProgressionStatus`) — Indicates the status of the progression.
- `location` (`Variant`) — The event location. A dictionary that each key-value represents an entry of location data. The key-value is a string-string pair. With this developers can query where is the most frequent location for a specific progression event category. For example, the category could be "LevelUp".
- `statistics` (`Variant`) — Optional. A dictionary that each key-value represents an entry of statistics data that allows developers to track any specific data that they want to collect as players progress through their game. Key-Value is a string-number pair.
- `customData` (`Variant`) — Optional. User defined data, could be a string, a number or a table.

**Returns**

- `()` — No return.

### AnalyticsService:GetPlayerSegmentsAsync

Returns coarse player segment buckets for the current experience.

This server-only method returns coarse segment buckets for a player in the
current experience. Use these buckets at runtime to personalize content or
gate features for specific player groups. If a cached result is not
already available, the method may yield while the engine fetches the
segment data. Successfully fetched results are cached per player for the
lifetime of the server session.

If segment data is unavailable, this method does not throw. Instead, it
returns `HasData = false` and all enum fields are set to `Unknown`.

This method throws only when called from the client or when the `player`
argument is invalid.

The returned dictionary has the following structure:

<table>
	<thead>
		<tr>
			<th>Name</th>
			<th>Type</th>
			<th>Description</th>
		</tr>
	</thead>
	<tr>
		<td><code>HasData</code></td>
		<td>bool</td>
		<td>Whether segment data was successfully retrieved for the player.</td>
	</tr>
	<tr>
		<td><code>ActivePayerStatus</code></td>
		<td><code>Enum.ActivePayerStatus</code></td>
		<td>The player's current payer status bucket for this experience.</td>
	</tr>
	<tr>
		<td><code>WhenUserFirstPlayed</code></td>
		<td><code>Enum.WhenUserFirstPlayed</code></td>
		<td>When the player first played this experience, represented as a bucket.</td>
	</tr>
	<tr>
		<td><code>PlatformSpenderStatus</code></td>
		<td><code>Enum.PlayerPlatformSpenderStatus</code></td>
		<td>The player's platform-wide spender status bucket, including whether the player falls outside the active spender bucket.</td>
	</tr>
	<tr>
		<td><code>ExperienceActivationStatus</code></td>
		<td><code>Enum.ExperienceActivationStatus</code></td>
		<td>Whether the player is new, active, lapsed, or reactivated in this experience, based on the last 30 days.</td>
	</tr>
	<tr>
		<td><code>EngagementLevel</code></td>
		<td><code>Enum.EngagementLevel</code></td>
		<td>How many days the player played this experience in the last 7 days, represented as a bucket.</td>
	</tr>
	<tr>
		<td><code>PlatformActivationStatus</code></td>
		<td><code>Enum.PlayerPlatformActivationStatus</code></td>
		<td>Whether the player is new, active, lapsed, or reactivated on Roblox, based on the last 60 days.</td>
	</tr>
	<tr>
		<td><code>UserNewReturningStatus</code></td>
		<td><code>Enum.UserNewReturningStatus</code></td>
		<td>Whether the player is new to this experience or has played it before.</td>
	</tr>
	<tr>
		<td><code>UserAcquisitionSource</code></td>
		<td><code>Enum.UserAcquisitionSource</code></td>
		<td>How the player first found this experience.</td>
	</tr>
</table>

- **Tags:** Yields
- **Code samples:** AnalyticsService-GetPlayerSegmentsAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Player`) — The player whose segment buckets should be returned.

**Returns**

- `Dictionary` — A dictionary containing coarse player segment buckets for the current experience.

### AnalyticsService:LogCustomEvent

Logs an event used to track custom metrics of a user in experience.

Logs an event used to track custom metrics of a user in experience. For
more information, see
[Custom events](../../../production/analytics/custom-events.md).

- **Code samples:** Log-Custom-Event
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Player`) — The user who triggered the event.
- `eventName` (`string`) — The name of the custom event.
- `value` (`double`, default `1`) — The value of the event that will be used in aggregation.
- `customFields` (`Dictionary`, default `nil`) — Optional dictionary of custom fields that will provide breakdowns in Roblox-provided charts. Only specific keys, provided by [`Enum.AnalyticsCustomFieldKeys`](../enums/AnalyticsCustomFieldKeys.md), will be used for these breakdowns. Limited to 8,000 unique combinations of values across the three custom fields per experience.

**Returns**

- `()`

### AnalyticsService:LogEconomyEvent

Logs an event used to track player actions related in experience.

Logs an event used to track player actions related in experience. For more
information, see
[Economy events](../../../production/analytics/economy-events.md).

- **Code samples:** AnalyticsService-LogEconomyEvent-IAP
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Player`) — The user who triggered the event.
- `flowType` (`AnalyticsEconomyFlowType`) — Should specify the direction that currency is flowing using [`Enum.AnalyticsEconomyFlowType`](../enums/AnalyticsEconomyFlowType.md).
- `currencyType` (`string`) — The name of the currency being added or removed, for example `"gold"`, `"gems"`, or `"energy"`. Limited to 5 unique currency types per experience.
- `amount` (`float`) — The amount of currency being added or removed. This value should always be positive.
- `endingBalance` (`float`) — The user's balance after the currency has been added or removed. This value should always be greater than or equal to `0`.
- `transactionType` (`string`) — The type of transaction that occurred. While you're free to use any transaction type, it's recommended to use the provided types from [`Enum.AnalyticsEconomyTransactionType`](../enums/AnalyticsEconomyTransactionType.md) such as `"IAP"` or `"ContextualPurchase"` to enable future insights from Roblox tools and charts. Because this field type is a string, you'll need to pass the `Name` value of the enum. For example [`Enum.AnalyticsEconomyTransactionType.IAP.Name`](../enums/AnalyticsEconomyTransactionType.md). Limited to 20 unique types per experience.
- `itemSku` (`string`) — Optional SKU of the item or bundle being purchased. This is a unique identifier for the item being purchased. Limited to 100 unique SKUs per experience.
- `customFields` (`Dictionary`, default `nil`) — Optional dictionary of custom fields that will provide breakdowns in Roblox-provided charts. Only specific keys, provided by [`Enum.AnalyticsCustomFieldKeys`](../enums/AnalyticsCustomFieldKeys.md), will be used for these breakdowns. Limited to 8,000 unique combinations of values across the three custom fields per experience.

**Returns**

- `()`

### AnalyticsService:LogFunnelStepEvent

Logs an event used to track user actions stepping through a pre-planned
funnel.

Logs an event used to track user actions stepping through a pre-planned
funnel. Funnel breakdowns only consider the user and event values from the
first step in a funnel session. See
[Funnel events](../../../production/analytics/funnel-events.md).

- **Code samples:** AnalyticsService-LogFunnelStepEvent-Shop
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Player`) — The user who triggered the event.
- `funnelName` (`string`) — The name of the funnel. This should be the same for all steps in the funnel. Limited to 10 unique funnels per experience.
- `funnelSessionId` (`string`) — Optional unique identifier for the funnel session. This should be the same for all steps in the funnel. Note that this field is only necessary for **recurring** funnels, for example a purchase flow funnel or an item upgrade funnel. If you don't have a natural funnel session identifier, it's recommended to use [`Class.HttpService:GenerateGUID()`](HttpService.md).
- `step` (`int`, default `1`) — The step number in the funnel. This should be unique for each step in the funnel. All funnels start at step 1. Limited to steps 1-100. Repeated steps by the same user in the same funnel session, or when `funnelSessionId` is `nil` will be ignored. Note that if any steps are skipped, the intermediate steps will be considered completed.
- `stepName` (`string`) — Optional name of the step in the funnel. This field is only used for display purposes in Roblox-provided charts.
- `customFields` (`Dictionary`, default `nil`) — Optional dictionary of custom fields that will provide breakdowns in Roblox-provided charts. Only specific keys, provided by [`Enum.AnalyticsCustomFieldKeys`](../enums/AnalyticsCustomFieldKeys.md), will be used for these breakdowns. Limited to 8,000 unique combinations of values across the three custom fields per experience.

**Returns**

- `()`

### AnalyticsService:LogJourneyEvent

Logs a journey event used to track non-linear player paths through an
experience.

Logs a journey event used to track non-linear player paths through an
experience. Unlike funnels, which track ordered sequential steps, journeys
track graph-like player paths where players can move between named nodes
in any order. Each call records that a player reached a specific node
within a named journey. The resulting data is visualized as a Sankey
diagram in Creator Hub, showing how players distribute across paths in the
experience.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Player`) — The player who triggered the journey event.
- `journeyName` (`string`) — The name of the journey. This should be the same for all nodes in the journey. Cannot be empty and cannot contain a comma `,`, double quote `"`, single quote `'`, or newline character.
- `nodeName` (`string`) — The name of the node the player reached in the journey. Cannot be empty, cannot contain a comma `,`, double quote `"`, single quote `'`, or newline character, and cannot start with `__` (double underscore), which is reserved.
- `journeySessionId` (`string`) — Optional unique identifier for the journey session. This should be the same for all nodes in a single session of the journey. If provided, cannot contain a comma `,`, double quote `"`, single quote `'`, or newline character.
- `customFields` (`Dictionary`, default `nil`) — Optional dictionary of custom fields that will provide breakdowns in Roblox-provided charts. Only specific keys, provided by [`Enum.AnalyticsCustomFieldKeys`](../enums/AnalyticsCustomFieldKeys.md), will be used for these breakdowns. Limited to 8,000 unique combinations of values across the three custom fields per experience.

**Returns**

- `()`

### AnalyticsService:LogOnboardingFunnelStepEvent

Logs an event used to track user actions stepping through an onboarding
funnel.

Logs an event used to track user actions stepping through an onboarding
funnel. Funnel breakdowns only consider the user and event values from the
first step in a funnel session. See
[Funnel events](../../../production/analytics/funnel-events.md).

- **Code samples:** AnalyticsService-LogOnboardingFunnelStepEvent-TwoSteps
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Player`) — The user who triggered the event.
- `step` (`int`) — The step number in the funnel. This should be unique for each step in the funnel. All funnels start at step 1. Limited to steps 1-100. Note that if any steps are skipped, the intermediate steps will be considered completed.
- `stepName` (`string`) — Optional name of the step in the funnel. This field is only used for display purposes in Roblox-provided charts.
- `customFields` (`Dictionary`, default `nil`) — Optional dictionary of custom fields that will provide breakdowns in Roblox-provided charts. Only specific keys, provided by [`Enum.AnalyticsCustomFieldKeys`](../enums/AnalyticsCustomFieldKeys.md), will be used for these breakdowns. Limited to 8,000 unique combinations of values across the three custom fields per experience.

**Returns**

- `()`

### AnalyticsService:LogProgressionCompleteEvent

Logs an event for when a user has completed a level attempt.

Logs an event for when a user has completed a level attempt. This event
does not currently display in any Roblox-provided charts.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Player`) — The player who triggered the event.
- `progressionPathName` (`string`) — The name of the progression path this event belongs to, such as a world, chapter, or level group. This groups related progression events together. Cannot be empty and cannot contain a comma `,`, double quote `"`, single quote `'`, or newline character.
- `level` (`int`) — The numeric level the player is progressing through within the progression path.
- `levelName` (`string`) — The name of the level associated with this event. This field is used for display purposes in Roblox-provided charts.
- `customFields` (`Dictionary`, default `nil`) — Optional dictionary of custom fields that will provide breakdowns in Roblox-provided charts. Only specific keys, provided by [`Enum.AnalyticsCustomFieldKeys`](../enums/AnalyticsCustomFieldKeys.md), will be used for these breakdowns. Limited to 8,000 unique combinations of values across the three custom fields per experience.

**Returns**

- `()`

### AnalyticsService:LogProgressionEvent

Logs an event for when a user has started, completed, or failed a level
attempt.

Logs an event for when a user has started, completed, or failed a level
attempt. This event does not currently display in any Roblox-provided
charts.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Player`) — The player who triggered the event.
- `progressionPathName` (`string`) — The name of the progression path this event belongs to, such as a world, chapter, or level group. This groups related progression events together. Cannot be empty and cannot contain a comma `,`, double quote `"`, single quote `'`, or newline character.
- `status` (`AnalyticsProgressionType`) — The progression status to record, provided as an [`Enum.AnalyticsProgressionType`](../enums/AnalyticsProgressionType.md) value such as `Start`, `Complete`, or `Fail`. The [`Class.AnalyticsService:LogProgressionStartEvent()`](AnalyticsService.md), [`Class.AnalyticsService:LogProgressionCompleteEvent()`](AnalyticsService.md), and [`Class.AnalyticsService:LogProgressionFailEvent()`](AnalyticsService.md) methods are shortcuts that set this status for you.
- `level` (`int`) — The numeric level the player is progressing through within the progression path.
- `levelName` (`string`) — The name of the level associated with this event. This field is used for display purposes in Roblox-provided charts.
- `customFields` (`Dictionary`, default `nil`) — Optional dictionary of custom fields that will provide breakdowns in Roblox-provided charts. Only specific keys, provided by [`Enum.AnalyticsCustomFieldKeys`](../enums/AnalyticsCustomFieldKeys.md), will be used for these breakdowns. Limited to 8,000 unique combinations of values across the three custom fields per experience.

**Returns**

- `()`

### AnalyticsService:LogProgressionFailEvent

Logs an event for when a user has failed a level attempt.

Logs an event for when a user has failed a level attempt. This event does
not currently display in any Roblox-provided charts.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Player`) — The user who triggered the event.
- `progressionPathName` (`string`) — The name of the progression path this event belongs to, such as a world, chapter, or level group. This groups related progression events together. Cannot be empty and cannot contain a comma `,`, double quote `"`, single quote `'`, or newline character.
- `level` (`int`) — The numeric level the player is progressing through within the progression path.
- `levelName` (`string`) — The name of the level associated with this event. This field is used for display purposes in Roblox-provided charts.
- `customFields` (`Dictionary`, default `nil`) — Optional dictionary of custom fields that will provide breakdowns in Roblox-provided charts. Only specific keys, provided by [`Enum.AnalyticsCustomFieldKeys`](../enums/AnalyticsCustomFieldKeys.md), will be used for these breakdowns. Limited to 8,000 unique combinations of values across the three custom fields per experience.

**Returns**

- `()`

### AnalyticsService:LogProgressionStartEvent

Logs an event for when a user has started a level attempt.

Logs an event for when a user has started a level attempt. This event does
not currently display in any Roblox-provided charts.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `player` (`Player`) — The player who triggered the event.
- `progressionPathName` (`string`) — The name of the progression path this event belongs to, such as a world, chapter, or level group. This groups related progression events together. Cannot be empty and cannot contain a comma `,`, double quote `"`, single quote `'`, or newline character.
- `level` (`int`) — The numeric level the player is progressing through within the progression path.
- `levelName` (`string`) — The name of the level associated with this event. This field is used for display purposes in Roblox-provided charts.
- `customFields` (`Dictionary`, default `nil`) — Optional dictionary of custom fields that will provide breakdowns in Roblox-provided charts. Only specific keys, provided by [`Enum.AnalyticsCustomFieldKeys`](../enums/AnalyticsCustomFieldKeys.md), will be used for these breakdowns. Limited to 8,000 unique combinations of values across the three custom fields per experience.

**Returns**

- `()`
