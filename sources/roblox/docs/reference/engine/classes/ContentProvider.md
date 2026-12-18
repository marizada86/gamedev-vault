---
title: "ContentProvider"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ContentProvider.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ContentProvider.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ContentProvider
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e01c5c828f597c51ab6053589abf6668ea3e43f455770793297e3ea44740bf25
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ContentProvider

Service that is used to load content, or assets, into a game.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated
- **Code samples:** ContentProvider1

## Description

Service that loads content (assets) into a game.

Roblox servers stream all assets to the client at runtime: objects in the
Workspace, mesh assets, texture assets, etc. Assets such as mesh visual data,
textures, decals, and sounds are streamed in as required, regardless of
whether [Streaming](../../../workspace/streaming/index.md) is enabled.

In some cases, this behavior is undesirable, as it can lead to a delay before
the content loads into the experience.

`ContentProvider` lets you preload assets into an experience using the
[`Class.ContentProvider:PreloadAsync()`](ContentProvider.md) method. You might want to display a
loading screen, preload critical assets, and only then allow the player into
the experience.

###### Best Practices for Preloading

- Only preload essential assets, **not** the entire [`Class.Workspace`](Workspace.md). You
  might get occasional pop-in, but it decreases load times and generally
  doesn't disrupt the player experience. Assets that are good candidates for
  preloading include those required for the loading screen, the UI, or the
  starting area.
- Let players skip the loading screen, or automatically skip it after a
  certain amount of time.

## Properties

### ContentProvider.BaseUrl

Used by the [`Class.ContentProvider`](ContentProvider.md) to download assets from the Roblox
website.

Used by the [`Class.ContentProvider`](ContentProvider.md) to download assets from the Roblox
website.

This URL points to a Roblox hosted website from which assets are
downloaded and is pulled from the AppSettings.xml file, located in the
version-hash folder.

It is possible to overwrite this property using the
[`Class.ContentProvider:SetBaseUrl()`](ContentProvider.md) function in the command bar; however,
this is not recommended and may cause asset loading issues.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** AssetManagement

### ContentProvider.RequestQueueSize

Gives the number of items in the [`Class.ContentProvider`](ContentProvider.md) request queue
that need to be downloaded.

Gives the number of items in the [`Class.ContentProvider`](ContentProvider.md) request queue
that need to be downloaded.

Items are added to the client's request queue when an asset is used for
the first time or [`Class.ContentProvider:PreloadAsync()`](ContentProvider.md) is called.

Developers are advised not to use RequestQueueSize to create loading bars.
This is because the queue size can both increase and decrease over time as
new assets are added and downloaded. Developers looking to display loading
progress should load assets one at a time (see example below).

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** ContentProvider-Loading-Bar
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** AssetManagement

## Methods

### ContentProvider:GetAssetFetchStatus

Gets the current [`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md) of the `contentId` provided.

Gets the current [`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md) of the `contentId` provided. Use
[`GetAssetFetchStatusChangedSignal()`](ContentProvider.md)
to listen for changes to this value.

- **Code samples:** ContentProvider-GetAssetFetchStatus1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `contentId` (`ContentId`) — The ID of the content to fetch the status for.

**Returns**

- `AssetFetchStatus` — The [`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md) of the content.

### ContentProvider:GetAssetFetchStatusChangedSignal

A signal that fires when the [`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md) of the provided
content changes.

A signal that fires when the [`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md) of the provided
content changes. Connect to this signal by using a callback with one
argument of type [`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md). This is particularly useful for
assets that might update themselves automatically like the thumbnail of a
user when they change clothes.

- **Code samples:** ContentProvider-GetAssetFetchStatus1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `contentId` (`ContentId`) — The ID of the content to monitor for fetch status changes.

**Returns**

- `RBXScriptSignal` — An [`Datatype.RBXScriptSignal`](../datatypes/RBXScriptSignal.md) that fires when the [`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md) of the given content changes.

### ContentProvider:ListEncryptedAssets

Returns an array of the asset IDs that currently have a registered
encryption key.

Returns an array containing every asset ID that currently has an
encryption key registered on this [`Class.ContentProvider`](ContentProvider.md), whether the key
was registered directly through
[`RegisterEncryptedAsset()`](ContentProvider.md)
or through
[`RegisterSessionEncryptedAsset()`](ContentProvider.md).

The default key set through
[`RegisterDefaultEncryptionKey()`](ContentProvider.md)
is not included, because it isn't associated with any specific asset.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Returns**

- `Array` — An array of the asset IDs that currently have an encryption key registered on this [`Class.ContentProvider`](ContentProvider.md).

### ContentProvider:Preload

Queues an asset to be downloaded by the [`Class.ContentProvider`](ContentProvider.md).

Usually, content is loaded only when it starts being used. That explains
why it often takes a moment for an image to appear in a [`Class.GuiObject`](GuiObject.md),
or a `Mesh|mesh` to appear in a [`part`](BasePart.md), or why a
[`sound`](Sound.md) doesn't play for the first time. All because the asset
has not yet finished loading. Preload is used to load this content
beforehand, so that it works instantly.

- **Tags:** Deprecated
- **Deprecated:** This item has been superseded by [`Class.ContentProvider:PreloadAsync()`](ContentProvider.md)
which should be used in all new work.
- **Code samples:** ContentProvider-Preload1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `contentId` (`ContentId`) — The content URL of the asset to preload.

**Returns**

- `()`

### ContentProvider:PreloadAsync

Yields until all of the assets associated with the given
[`Instances`](Instance.md) have loaded.

Yields until all of the assets associated with the given
[`Instances`](Instance.md) have loaded. This can be used to pause a script
and not use content until it is certain that the content has been loaded
into the experience.

When called, the engine identifies links to content for each item in the
list. For any of the [`Instances`](Instance.md) which have properties that
define links to content, such as a [`Decal`](Decal.md) or a
[`Sound`](Sound.md), the engine attempts to load these assets from Roblox.
For each requested asset, the callback function runs, indicating the
asset's final [`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md).

If any of the assets fail to load, an error message appears in the output.
The method itself will not error and it will continue executing until it
has processed each requested instance.

###### Limitations

[`Class.SurfaceAppearance`](SurfaceAppearance.md) and [`Class.MaterialVariant`](MaterialVariant.md) are not supported by
[`PreloadAsync()`](ContentProvider.md) because these
objects rely on processed texture pack assets rather than directly loading
individual textures. Calling it on a [`Class.SurfaceAppearance`](SurfaceAppearance.md) instance
will not do anything, but the associated textures will still be streamed
in during runtime.

If PreloadAsync is called on [`Instances`](Instance.md) that are not
currently visible, such as a [`Class.Decal`](Decal.md) or an [`Class.ImageLabel`](ImageLabel.md), the
Engine will download and store textures used by those Instances in its
disk cache. Because the [`Instances`](Instance.md) are not visible in
these cases, the Engine may reduce memory consumption by unloading the
textures after preloading them.

- **Tags:** Yields
- **Code samples:** ContentProvider-PreloadAsync1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `contentIdList` (`Array`) — An array of instances to load.
- `callbackFunction` (`Function`, default `nil`) — The function called when each asset request completes. Returns the [`content`](../datatypes/Content.md) string and the asset's final [`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md).

**Returns**

- `()`

### ContentProvider:RegisterDefaultEncryptionKey

Registers a fallback encryption key used to decrypt any encrypted asset
that doesn't have its own key registered.

Sets a fallback encryption key that the [`Class.ContentProvider`](ContentProvider.md) uses to
decrypt any encrypted asset that isn't matched by a key registered for a
specific asset through
[`RegisterEncryptedAsset()`](ContentProvider.md).
When an asset is fetched, the engine first looks for a key registered for
that asset's ID; if none exists, it falls back to this default key.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `encryptionKey` (`string`) — The key to use as the default for decrypting encrypted assets.

**Returns**

- `()`

### ContentProvider:RegisterDefaultSessionKey

Decrypts the provided session key and registers the result as the default
encryption key.

Decrypts `sessionKey` using the session's cryptographic context and then
registers the decrypted result as the default encryption key, exactly as
[`RegisterDefaultEncryptionKey()`](ContentProvider.md)
does. Use this variant when the key is delivered to the client in
session-encrypted form rather than as plaintext.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `sessionKey` (`string`) — The session-encrypted key to decrypt and register as the default encryption key.

**Returns**

- `()`

### ContentProvider:RegisterEncryptedAsset

Registers an encryption key used to decrypt a specific encrypted asset.

Associates `encryptionKey` with the given `assetId` so that, when the
[`Class.ContentProvider`](ContentProvider.md) fetches that asset, it uses the key to decrypt the
downloaded file. A key registered for a specific asset takes precedence
over the default key set through
[`RegisterDefaultEncryptionKey()`](ContentProvider.md).
The method throws an error if `assetId` isn't a valid asset ID.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `assetId` (`ContentId`) — The asset to associate the encryption key with.
- `encryptionKey` (`string`) — The key used to decrypt the specified asset.

**Returns**

- `()`

### ContentProvider:RegisterSessionEncryptedAsset

Decrypts the provided session key and registers it as the encryption key
for a specific asset.

Decrypts `sessionKey` using the session's cryptographic context and then
registers the decrypted result as the encryption key for `contentId`,
exactly as
[`RegisterEncryptedAsset()`](ContentProvider.md)
does. Use this variant when the per-asset key is delivered to the client
in session-encrypted form rather than as plaintext.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `contentId` (`ContentId`) — The asset to associate the decrypted key with.
- `sessionKey` (`string`) — The session-encrypted key to decrypt and register for the specified asset.

**Returns**

- `()`

### ContentProvider:UnregisterDefaultEncryptionKey

Clears the default encryption key previously set on the
[`Class.ContentProvider`](ContentProvider.md).

Removes the default encryption key registered through
[`RegisterDefaultEncryptionKey()`](ContentProvider.md),
so that assets without a specifically registered key are no longer
decrypted with a fallback key. Keys registered for individual assets
through
[`RegisterEncryptedAsset()`](ContentProvider.md)
are unaffected.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Returns**

- `()`

### ContentProvider:UnregisterEncryptedAsset

Removes the encryption key registered for a specific asset.

Removes the encryption key associated with `assetId` by
[`RegisterEncryptedAsset()`](ContentProvider.md),
so the asset is no longer decrypted with that key. If no key is registered
for the asset, the call has no effect.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `assetId` (`ContentId`) — The asset whose registered encryption key should be removed.

**Returns**

- `()`

## Events

### ContentProvider.AssetFetchFailed

Fires when the [`Class.ContentProvider`](ContentProvider.md) fails to fetch an asset, passing
the asset's ID.

Fires when an asset requested through the [`Class.ContentProvider`](ContentProvider.md) fails to
be fetched, passing the content ID of the asset that failed.

- **security:** None
- **capabilities:** AssetManagement

**Parameters**

- `assetId` (`ContentId`) — The content ID of the asset that failed to load.
