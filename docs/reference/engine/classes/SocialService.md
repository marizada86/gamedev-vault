---
title: "SocialService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SocialService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SocialService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SocialService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b533bfce7e69904d9a2c8f633f57487d2e73d866999da5e22b4cd004d2e06c7a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SocialService

Facilitates social functions that impact relationships made on the Roblox
platform.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

**SocialService** facilitates social functions that impact relationships made
on the Roblox platform. Its primary usage is to show
[invite prompts](../../../production/promotion/invite-prompts.md) and the
phone book to players, allowing them to send invitation requests to their
friends through [`PromptGameInvite()`](SocialService.md)
and [`PromptPhoneBook()`](SocialService.md) respectively.
You may leverage signals when such requests are made.

## Methods

### SocialService:CanSendCallInviteAsync

Indicates whether the given [`Class.Player`](Player.md) can invite other players to a
call.

Returns `true` if the given [`Class.Player`](Player.md) can send a call invite to a
friend. You should always use the result of this method before calling
[`PromptPhoneBook()`](SocialService.md) since the
ability to open the phone book may vary depending on the player.

- **Tags:** Yields, Deprecated
- **Code samples:** SocialService-PromptPhoneBook
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) instance of the player potentially sending a call invite.

**Returns**

- `boolean` — Whether the specified player can send a call invite.

### SocialService:CanSendGameInviteAsync

Indicates whether the given [`Class.Player`](Player.md) can invite other players.

[`CanSendGameInviteAsync()`](SocialService.md)
returns `true` if the given [`Class.Player`](Player.md) can invite other players to the
current experience. You should always use the result of this method before
calling [`PromptGameInvite()`](SocialService.md) since
the ability to invite players may vary depending on the platform or
player.

See
[Player Invite Prompts](../../../production/promotion/invite-prompts.md)
for more details on implementing player invite prompts, customizing
prompts and notifications, and using launch data.

- **Tags:** Yields
- **Code samples:** sending-a-game-invite
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) instance of the player potentially sending an invite.
- `recipientId` (`User`, default `U1.AQAAAAAAAAAAAAAAAAAAAAA`) — Optional [`Class.Player.UserId`](Player.md) of the potential **recipient**, used to check whether the sender can invite that specific recipient.

**Returns**

- `boolean` — Whether the specified player can send an invite.

### SocialService:GetEventRsvpStatusAsync

Returns the local player's RSVP status for the given event.

Returns the local player's RSVP status for the given event. Events must be
in the current experience and must not have already started. If the event
has already started, this method will return an error.

Use
[`GetUpcomingExperienceEventsAsync()`](SocialService.md)
to obtain a valid event ID at runtime rather than hardcoding one. Note
that you can use
[`PromptRsvpToEventAsync()`](SocialService.md) to
prompt the player to change their RSVP status for the event.

- **Tags:** Yields
- **Code samples:** SocialService-PromptRsvpToEventAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `eventId` (`string`) — The event ID of the event to prompt the player to change their RSVP status for. This must be a valid event ID that exists in the current experience, represented as a string (not a number).

**Returns**

- `RsvpStatus` — Returns an [`Enum.RsvpStatus`](../enums/RsvpStatus.md) indicating the player's current RSVP status for the event. If the player has not RSVP'd to the event, this will return [`Enum.RsvpStatus.None`](../enums/RsvpStatus.md).

### SocialService:GetExperienceEventAsync

Returns details for the specified experience event or `nil` if it is
unavailable.

`GetExperienceEventAsync()` yields until the request completes and then
returns a dictionary describing the requested event. The dictionary
contains the following fields:

- `Id` (string)
- `Title` (string)
- `Subtitle` (string)
- `Description` (string)
- `DisplayTitle` (string)
- `DisplaySubtitle` (string)
- `DisplayDescription` (string)
- `ThumbnailIds` (array of numbers): Asset IDs for the event thumbnails.
  The first ID is the primary thumbnail.
- `StartTime` (dictionary)
  - `Day` (number)
  - `Year` (number)
  - `Month` (number)
  - `Minute` (number)
  - `Millisecond` (number)
  - `Hour` (number)
  - `Second` (number)
- `EndTime` (dictionary)
  - `Day` (number)
  - `Year` (number)
  - `Month` (number)
  - `Minute` (number)
  - `Millisecond` (number)
  - `Hour` (number)
  - `Second` (number)
- `HasStarted` (boolean)
- `HasEnded` (boolean)
- `Status` ([`Enum.ExperienceEventStatus`](../enums/ExperienceEventStatus.md))
- `UserRsvpStatus` ([`Enum.RsvpStatus`](../enums/RsvpStatus.md) or `nil`)

If the event cannot be found, belongs to a different experience, or the
response is malformed, this method returns `nil`. Requests may also fail
with a `HttpError <status>` message if the service returns an unexpected
error code.

- **Tags:** Yields
- **Code samples:** SocialService-GetUpcomingExperienceEventsAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `eventId` (`string`) — The string identifier of the event to retrieve. Must correspond to an event in the current experience.

**Returns**

- `ExperienceEvent?` — A dictionary describing the event, or `nil` if the event does not exist, belongs to another experience, or is otherwise unavailable.

### SocialService:GetPartyAsync

Returns an array of dictionaries containing data for all members of the
specified party who are currently in the experience.

Returns an array of dictionaries containing data for all members
associated with the given `partyId`. The returned array reflects the
current state of the party across all active server instances within the
experience and it is ordered by the time each party member accepted the
party invite. This means the first element in the array is the earliest to
accept and the last is the most recent.

This method is useful for retrieving up-to-date information about all
party members currently in the experience and across different servers,
enabling coordinated group behavior such as teleportation, matchmaking, or
party-based gameplay logic.

Each dictionary in the returned array contains the following fields:

<table>
<thead>
  <tr>
    <th>Key</th>
    <th>Value Type</th>
    <th>Description</th>
  </tr>
</thead>
<tbody>
  <tr>
    <th><code>UserId</code></th>
    <td>number</td>
    <td>The player's <code>Class.Player.UserId</code> property.</td>
  </tr>
  <tr>
    <th><code>PlaceId</code></th>
    <td>number</td>
    <td>The <code>Class.DataModel.PlaceId</code> of the place the party member is currently in.</td>
  </tr>
  <tr>
    <th><code>JobId</code></th>
    <td>string</td>
    <td>The <code>Class.DataModel.JobId</code> of the server instance the user currently resides in.</td>
  </tr>
  <tr>
    <th><code>PrivateServerId</code></th>
    <td>string</td>
    <td>If applicable, the <code>Class.DataModel.PrivateServerId</code> when the party member is in a private or reserved server.</td>
  </tr>
  <tr>
    <th><code>ReservedServerAccessCode</code></th>
    <td>string</td>
    <td>If applicable, the legacy access code for the reserved server that the user currently resides in. For new work, use <code>Class.TeleportOptions.ReservedServerId</code> with <code>Class.TeleportService:TeleportAsync()</code> instead.</td>
  </tr>
</tbody>
</table>

To test this service in your experience, use the
[Party Simulator](../../../studio/testing-modes.md#party-simulation) in
Roblox Studio or publish the experience and play it in the Roblox
application.

- **Tags:** Yields
- **Code samples:** SocialService-GetPartyAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `partyId` (`string`) — The unique identifier of the party to retrieve member data for, corresponding to a [`Class.Player.PartyId`](Player.md) value.

**Returns**

- `Array` — An array of dictionaries representing the members of the specified party who are currently in the experience.

### SocialService:GetPlayersByPartyId

Returns a table of all presently connected [`Class.Player`](Player.md) objects whose
[`Class.Player.PartyId`](Player.md) property matches the passed `partyId`.

Returns a table of all presently connected [`Class.Player`](Player.md) objects whose
[`Class.Player.PartyId`](Player.md) property matches the provided `partyId`. This
method behaves similarly to [`Class.Players:GetPlayers()`](Players.md) but filters the
results to include only those players belonging to the specified party.

To test this service in your experience, use the
[Party Simulator](../../../studio/testing-modes.md#party-simulation) in
Roblox Studio or publish the experience and play it in the Roblox
application.

- **Code samples:** SocialService-GetPlayersByPartyId, Party-Team-Integration
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `partyId` (`string`) — The unique identifier of the party to filter players by, corresponding to a [`Class.Player.PartyId`](Player.md) value.

**Returns**

- `List<Player>` — A table of [`Class.Player`](Player.md) objects whose [`Class.Player.PartyId`](Player.md) property matches the passed `partyId`.

### SocialService:GetUpcomingExperienceEventsAsync

Returns active and upcoming experience events for the current experience.

`GetUpcomingExperienceEventsAsync()` yields while the client requests data
for the current experience and then returns an array of dictionaries, each
with the same structure described in
[`GetExperienceEventAsync()`](SocialService.md).
The array includes only events that are currently active or have not yet
ended, excluding cancelled, moderated, or unpublished events. Results are
sorted so the soonest start time appears first.

Use this method to discover valid event IDs at runtime rather than
hardcoding them; hardcoded IDs become stale when events end and cause RSVP
prompts to fail until the experience is republished.

If the service indicates there are no matching events, this method returns
an empty array. Requests may raise a `HttpError <status>` message if the
service returns an unexpected error code.

- **Tags:** Yields
- **Code samples:** SocialService-GetUpcomingExperienceEventsAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Returns**

- `List<ExperienceEvent>` — An array of dictionaries describing each active or upcoming event in the current experience, ordered by soonest start time first.

### SocialService:HideSelfView

Hides the calling player's self view.

Hides the calling player's self view. If this method is called while the
self view is already hidden, it does nothing.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Returns**

- `()`

### SocialService:PromptFeedbackSubmissionAsync

Prompts the player to submit feedback or a player support ticket about the
current experience.

Displays a dialog to the player, allowing them to provide feedback about
their experience or submit a player support ticket.

- The submitted feedback becomes available to developers in the Creator
  Dashboard under the **Audience** > **Feedback** section.
- The submitted player support requests become available to developers in
  the Creator Dashboard under the **Audience** > **Player Support**
  section. The Player Support flow is currently in **alpha** and is only
  available to select experiences.

This method yields until the player either submits feedback, dismisses the
dialog, or a timeout is reached. As an asynchronous operation, it should
be called using `task.spawn()` or within a coroutine.

###### Feedback Types

The `FeedbackType` key in the options dictionary determines which flow is
displayed:

- `Enum.FeedbackType.Feedback` (default) — Displays a general feedback
  prompt where the player can rate and comment on the experience.
- `Enum.FeedbackType.PlayerSupport` — (**Alpha; select experiences only**)
  Displays a player support flow where the player can submit a categorized
  support ticket directly to the experience developer. This enables
  in-experience customer support without requiring players to leave the
  game.

###### Feedback Flow

When `FeedbackType` is `Enum.FeedbackType.Feedback` (or omitted), the
player is shown a general feedback prompt where they can rate and
optionally comment on the experience. Submitted feedback appears in the
Creator Dashboard under **Audience** > **Feedback**. Players can submit
feedback once per day per experience.

###### Player Support Flow (Alpha)

When `FeedbackType` is set to `Enum.FeedbackType.PlayerSupport`, the
player is guided through a support ticket submission flow. This flow is
currently in **alpha** and is only available to select experiences. The
prompt presents a form where the player selects a category, writes a
description of their issue, and chooses whether to share their user ID
with the developer. The available categories are:

<table>
<thead>
  <tr>
    <th>Category</th>
    <th>Description</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>Bug Report</td>
    <td>The player is reporting a bug or technical issue.</td>
  </tr>
  <tr>
    <td>Data Restore Request</td>
    <td>The player is requesting that lost or corrupted data be restored.</td>
  </tr>
  <tr>
    <td>Purchasing Issue</td>
    <td>The player has an issue with an in-experience purchase.</td>
  </tr>
  <tr>
    <td>Other</td>
    <td>A general issue that does not fit the other categories.</td>
  </tr>
</tbody>
</table>

The player also chooses whether to share their [`Class.Player.UserId`](Player.md) with
the developer as part of the ticket.

###### Eligibility

Before showing the prompt, this method performs an eligibility check. The
eligibility rules differ depending on the feedback type.

A player is ineligible for the **Feedback** flow if:

- The player is the experience owner (developers cannot submit feedback
  for their own experiences).
- The player has been rate limited (submitted too many reviews recently).
- The player does not meet age requirements.

A player is ineligible for the **Player Support** flow if:

- The player does not meet age requirements.
- The player already has 5 in-progress tickets.
- The player is banned from the experience.

If the player is ineligible, the prompt displays a message indicating that
feedback or support is unavailable and the method returns without error.

###### Notes

- This service does not work during playtesting in Roblox Studio. To test
  the feedback prompt, you must publish the experience and play it in the
  Roblox application.
- The method will time out and resume if the player does not interact with
  the prompt within a reasonable period.
- If the submission fails due to a text filter violation or network error,
  the player is notified within the dialog.

- **Tags:** Yields
- **Code samples:** PromptFeedbackSubmissionAsync, PromptFeedbackSubmissionAsync-PlayerSupport
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `options` (`PromptFeedbackOptions`) — Optional `Dictionary` configuring the prompt. Supported keys: - `FeedbackType` (`Enum.FeedbackType`). Selects which feedback flow to display. Defaults to `Enum.FeedbackType.Feedback`.

**Returns**

- `()`

### SocialService:PromptGameInvite

Prompts the given [`Class.Player`](Player.md) with the invite screen.

[`PromptGameInvite()`](SocialService.md) displays an
invite prompt to the local player through which they may invite their
friends to the current experience. Before calling this method, you should
use
[`CanSendGameInviteAsync()`](SocialService.md) to
determine whether the player can send an invite, as this ability may vary
depending on the platform or player.

See
[Player Invite Prompts](../../../production/promotion/invite-prompts.md)
for more details on implementing invite prompts, customizing prompts and
notifications, and using launch data.

- **Code samples:** sending-a-game-invite
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) to prompt with the invite popup.
- `experienceInviteOptions` (`Instance`, default `nil`) — Optional [`Class.ExperienceInviteOptions`](ExperienceInviteOptions.md) object for customizing the prompt.

**Returns**

- `()`

### SocialService:PromptLinkSharing

- **Tags:** Yields, Deprecated
- **Deprecated:** Use
[`PromptLinkSharingAsync()`](SocialService.md)
instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `player` (`Player`) — Prompts the given [`Class.Player`](Player.md) with a Roblox platform-level share sheet with a generated share link.
- `options` (`LinkSharingOptions`, default `nil`) — `Dictionary` that specifies the configuration for the generated link. It includes the following optional key-value pairs: - `FallbackLinkId` (string). Determines how this share link will   direct player to once expired. Default to experience join link. - `ExpirationSeconds` (number). Determines time to expiration once the   share link is created. Truncates to nearest integer. Defaults to   86,400. - `PreviewTitle` (string) Preview title of the share link. - `PreviewDescription` (string) Preview description of the share link. - `PreviewAssetId` (number) Image asset ID used for share link   preview. - `LaunchData` (string). Used to set a parameter in   [`Class.Player:GetJoinData()`](Player.md) when a player joined using the   generated share link.

**Returns**

- `Tuple` — A tuple containing an `Enum.PromptLinkSharingResult` indicating the result of the link sharing prompt.

### SocialService:PromptLinkSharingAsync

Generates an expiring share link and prompts the given [`Class.Player`](Player.md) with
the platform share sheet.

This call is restricted to server scripts. After a link is successfully
generated, the target player will either be prompted to open a share sheet
with the generated link, or the link will be copied directly to the
clipboard if share sheet functionality is not available to the player.

- **Tags:** Yields
- **Code samples:** SocialService-PromptLinkSharingAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `player` (`Player`) — Prompts the given [`Class.Player`](Player.md) with a Roblox platform-level share sheet with a generated share link.
- `options` (`LinkSharingOptions`, default `nil`) — `Dictionary` that specifies the configuration for the generated link. It includes the following optional key-value pairs: - `FallbackLinkId` (string). Determines how this share link will   direct player to once expired. Default to experience join link. - `ExpirationSeconds` (number). Determines time to expiration once the   share link is created. Truncates to nearest integer. Defaults to   86,400. - `PreviewTitle` (string) Preview title of the share link. - `PreviewDescription` (string) Preview description of the share link. - `PreviewAssetId` (number) Image asset ID used for share link   preview. - `LaunchData` (string). Used to set a parameter in   [`Class.Player:GetJoinData()`](Player.md) when a player joined using the   generated share link.

**Returns**

- `Tuple` — A tuple containing an `Enum.PromptLinkSharingResult` indicating the result of the link sharing prompt.

### SocialService:PromptPhoneBook

Prompts the given [`Class.Player`](Player.md) with the phone book.

Prompts the given [`Class.Player`](Player.md) with the phone book. If the player
chooses to call someone, the
[`CallInviteStateChanged`](SocialService.md) event
fires. You should use
[`CanSendCallInviteAsync()`](SocialService.md)
prior to calling [`PromptPhoneBook()`](SocialService.md)
since the ability to see the phone book may vary depending on the player.

If a player is not eligible to open the phone book, an error dialog is
shown.

- **Tags:** Deprecated
- **Code samples:** SocialService-PromptPhoneBook
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `player` (`Instance`) — The player to prompt with the phone book.
- `tag` (`string`) — String to help differentiate between various phone book "entry points" or similar. For example, you can pass a string defining what region of an experience the calling player's character is currently in.

**Returns**

- `()`

### SocialService:PromptRsvpToEventAsync

Prompts the local [`Class.Player`](Player.md) with a prompt to change their RSVP status
to the given event.

`PromptRsvpToEventAsync()` displays a prompt to the local player through
which they may change their RSVP status to the given event.

Events must be in the current experience and must not have already
started. If the event has already started, this method will return an
error.

Note that you can use
[`GetEventRsvpStatusAsync()`](SocialService.md)
to check the player's current RSVP status before calling this method.

- **Tags:** Yields
- **Code samples:** SocialService-PromptRsvpToEventAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `eventId` (`string`) — The event ID of the event to prompt the player to change their RSVP status for. This must be a valid event ID that exists in the current experience, represented as a string (not a number).

**Returns**

- `RsvpStatus` — Returns a [`Enum.RsvpStatus`](../enums/RsvpStatus.md) indicating the player's new RSVP status after the prompt is closed. If the player closes the prompt without changing their RSVP status, this will return [`Enum.RsvpStatus.None`](../enums/RsvpStatus.md) or their old [`Enum.RsvpStatus`](../enums/RsvpStatus.md) if they had already selected a status.

### SocialService:ShowSelfView

Shows the calling player's self view.

Shows the calling player's self view. If this method is called while the
self view is already visible, it does nothing.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `selfViewPosition` (`SelfViewPosition`, default `LastPosition`) — The position to place the self view .

**Returns**

- `()`

## Events

### SocialService.CallInviteStateChanged

Fires when a player's call invite state changes.

This event fires when a player's call invite state changes.

- **Tags:** Deprecated
- **Code samples:** SocialService-CallInviteStateChanged
- **security:** None
- **capabilities:** Social

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) instance of the player who had a call invite state change.
- `inviteState` (`InviteState`) — The new call invite state.

### SocialService.GameInvitePromptClosed

Fires when a player closes an invite prompt.

This event fires when a player closes an invite prompt.

- **security:** None
- **capabilities:** Social

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) instance of the player who closed the prompt.
- `recipientIds` (`Array`) — No longer populated; an empty array.

### SocialService.PhoneBookPromptClosed

Fires when a player closes the phone book prompt.

Fires when a player closes the phone book prompt.

- **Tags:** Deprecated
- **security:** None
- **capabilities:** Social

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) instance of the player who closed the phone book.

### SocialService.ShareSheetClosed

Fires when the player closes the share sheet opened by
[`PromptLinkSharingAsync()`](SocialService.md).

Fires on the server when the player closes or dismisses the platform share
sheet that was opened as a result of a successful call to
[`PromptLinkSharingAsync()`](SocialService.md).
The `player` argument is the [`Class.Player`](Player.md) who closed the share sheet.

- **security:** None
- **capabilities:** Social

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) who closed the share sheet.

## Callbacks

### SocialService.OnCallInviteInvoked

Callback for when a call is placed from the phone book.

A callback to process when a call is placed from the phone book. The `tag`
parameter can be used to differentiate between different "entry points" or
similar, as described in
[`PromptPhoneBook()`](SocialService.md). Only one
callback can be set.

- **Tags:** Deprecated
- **Code samples:** SocialService-OnCallInviteInvoked
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Social

**Parameters**

- `tag` (`string`) — String to help differentiate between various phone book entry points.
- `callParticipantIds` (`Array`) — Array containing all of the players involved in the call. The caller will always be the first player in the array.

**Returns**

- `Instance` — Table including the `PlaceId` and `ReservedServerAccessCode` keys whose values are the [`Class.DataModel.PlaceId`](DataModel.md) and the server access code returned by [`Class.TeleportService:ReserveServerAsync()`](TeleportService.md), respectively.
