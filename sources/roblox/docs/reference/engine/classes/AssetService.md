---
title: "AssetService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AssetService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AssetService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AssetService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ecd7bf47308227e4ea1cbed60b9adbbdaf8ce918eddbf0d525fc05d34abbe1e9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AssetService

A non-replicated service that handles asset-related queries to the Roblox web
API.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

**AssetService** is a non-replicated service that handles asset-related
queries to the Roblox web API.

## Properties

### AssetService.AllowInsertFreeAssets

Controls whether [`Class.AssetService:LoadAssetAsync()`](AssetService.md) can load assets
that are not owned by the experience creator.

This property can only be modified in Studio's **Experience Settings** by
changing **Allow Loading Third Party Assets**.

When `false` (default), [`Class.AssetService:LoadAssetAsync()`](AssetService.md) can only
load assets that meet one of the following:

- The asset must be **created or owned** by the game creator.
- The asset must be **shared** by the asset owner.
- The asset must be owned by Roblox.

When `true`, [`Class.AssetService:LoadAssetAsync()`](AssetService.md) can additionally load
any public free asset on the Creator Store.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`

## Methods

### AssetService:ComposeDecalAsync

Modifies an existing [`Class.Decal`](Decal.md) to contain a composite PBR textures
created by layering the provided textures in the order they are provided
in the `layers` array. Textures layer based on the alpha value of the
color map.

Modifies an existing [`Class.Decal`](Decal.md) to contain a composed texture derived
from one or more layered texture sets. Each set can include color,
roughness, metalness, and normal maps. Each layer in `layers` is
composited in the order they are provided, with the color map alpha
channel used to determine blending.

- There is a limit of 8 layers.
- Layering order is bottom-to-top: the first layer in the list provides
  the bottom-most textures.
- Each dictionary table should contain the following key-value pairs:
  - **ColorMap**: A [`Datatype.Content`](../datatypes/Content.md) referencing a color (albedo)
    texture by assetId.
  - **RoughnessMap**: A [`Datatype.Content`](../datatypes/Content.md) referencing a roughness texture
    by assetId.
  - **MetalnessMap**: A [`Datatype.Content`](../datatypes/Content.md) referencing a metalness texture
    by assetId.
  - **NormalMap**: A [`Datatype.Content`](../datatypes/Content.md) referencing a normal texture by
    assetId.
- `ColorMap` is mandatory in every layer. The ColorMap's alpha channel is
  used to control blending of the entire layer.
- `NormalMap`, `MetalnessMap`, `RoughnessMap` are optional. If omitted,
  this layer doesn't perform any blending for those maps.

Calling this method on a [`Class.Decal`](Decal.md) that already has a pending
`ComposeDecalAsync` call in progress raises an error; wait for the first
call to resolve before issuing another on the same instance.

- **Tags:** Yields
- **Code samples:** AssetService-ComposeDecalAsync
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `decal` (`Decal`) — A [`Class.Decal`](Decal.md) instance that will be modified to contain a representation of the layers. Any existing maps on this instance will be cleared.
- `layers` (`Array`) — An array of dictionary tables that maps PBR names to [`Datatype.Content`](../datatypes/Content.md) IDs.

**Returns**

- `()`

### AssetService:CreateAssetAsync

Uploads a new asset to Roblox from the given object.

This method uploads a new asset to Roblox from the given object. For new
code,
[`CreatePlatformContentAsync()`](AssetService.md)
is recommended instead. It returns [`Datatype.Content`](../datatypes/Content.md) pinned to the
created version and raises a Structured Error with a `Code` on every
failure, instead of returning an [`Enum.CreateAssetResult`](../enums/CreateAssetResult.md).

Once
[`CreatePlatformContentAsync()`](AssetService.md)
is released, this method follows its security rules and publishes derived
data and nested content the same way. Until then, in Studio, this method
needs the Studio beta feature, can't be called from Creator Store plugins,
and rejects a tree that references an [`Class.EditableImage`](EditableImage.md) or
[`Class.EditableMesh`](EditableMesh.md). Either way, it keeps its own return values and
raises string errors. In Studio's Standalone mode, use
[`CreatePlatformContentAsync()`](AssetService.md).

To migrate, see **Migrating from CreateAssetAsync** under
[`CreatePlatformContentAsync()`](AssetService.md).

- **Tags:** Yields
- **Code samples:** AssetService-CreateAssetAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetCreateUpdate

**Parameters**

- `object` (`Object`) — The object to be created as an asset.
- `assetType` (`AssetType`) — Currently supported types are: - [`Enum.AssetType.Model`](../enums/AssetType.md) – with `object` as any valid [`Class.Instance`](Instance.md)   root. - [`Enum.AssetType.Plugin`](../enums/AssetType.md) – with `object` as any valid   [`Class.Instance`](Instance.md) root. - [`Enum.AssetType.Mesh`](../enums/AssetType.md) – with `object` as any valid   [`Class.EditableMesh`](EditableMesh.md) root. - [`Enum.AssetType.Image`](../enums/AssetType.md) – with `object` as any valid   [`Class.EditableImage`](EditableImage.md) root. - [`Enum.AssetType.Audio`](../enums/AssetType.md) – with `object` as any valid   [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) root.
- `requestParameters` (`Dictionary`, default `nil`) — Options table containing asset metadata: - `Name` – Name of the asset as a string. Defaults to `[object.Name]`. - `Description` – Description of the asset as a string. Defaults to   `"Created with AssetService:CreateAssetAsync"`. - `CreatorId` – ID of the asset creator as a number. Defaults to the   logged in Roblox Studio user for Plugin context. Required for Open   Cloud Luau Execution context. - `CreatorType` – [`Enum.AssetCreatorType`](../enums/AssetCreatorType.md) indicating the type of asset   creator. Defaults to [`Enum.AssetCreatorType.User`](../enums/AssetCreatorType.md). - `IsPackage` – Boolean value, only applicable to the   [`Enum.AssetType.Model`](../enums/AssetType.md) type. Defaults to `true`.

**Returns**

- `Tuple` — The [`Enum.CreateAssetResult`](../enums/CreateAssetResult.md) and asset ID pair if successful.

### AssetService:CreateAssetVersionAsync

Uploads a new version for an existing asset from the given object.

This method uploads a new version for an existing asset from the given
object. For new code in Studio,
[`CreatePlatformContentAsync()`](AssetService.md)
with the `UpdateTarget` option is recommended instead. It returns
[`Datatype.Content`](../datatypes/Content.md) pinned to the created version and raises a Structured
Error with a `Code` on every failure, instead of returning an
[`Enum.CreateAssetResult`](../enums/CreateAssetResult.md). `UpdateTarget` isn't available in Open Cloud
Luau tasks yet, so keep using this method for new versions there.

Once
[`CreatePlatformContentAsync()`](AssetService.md)
is released, this method follows its security rules and publishes derived
data and nested content the same way. Until then, in Studio, this method
needs the Studio beta feature, can't be called from Creator Store plugins,
and rejects a tree that references an [`Class.EditableImage`](EditableImage.md) or
[`Class.EditableMesh`](EditableMesh.md). Either way, it keeps its own return values and
raises string errors. In Studio's Standalone mode, use
[`CreatePlatformContentAsync()`](AssetService.md).

To migrate in Studio, pass the asset as `UpdateTarget` and drop the
creation options; see **Migrating from CreateAssetAsync** under
[`CreatePlatformContentAsync()`](AssetService.md).

- **Tags:** Yields
- **Code samples:** AssetService-CreateAssetVersionAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetCreateUpdate

**Parameters**

- `object` (`Object`) — The object to be created as an asset.
- `assetType` (`AssetType`) — Currently supported types are: - [`Enum.AssetType.Model`](../enums/AssetType.md) – with `object` as any valid [`Class.Instance`](Instance.md)   root. - [`Enum.AssetType.Plugin`](../enums/AssetType.md) – with `object` as any valid   [`Class.Instance`](Instance.md) root. - [`Enum.AssetType.Mesh`](../enums/AssetType.md) – with `object` as any valid   [`Class.EditableMesh`](EditableMesh.md) root. - [`Enum.AssetType.Image`](../enums/AssetType.md) – with `object` as any valid   [`Class.EditableImage`](EditableImage.md) root.
- `assetId` (`int64`) — The ID of the asset for the new version.
- `requestParameters` (`Dictionary`, default `nil`) — Options table containing asset metadata: - `Name` – A `string`. Name of the asset. Default: object.Name. - `Description` – A `string`. Description of the asset. Default:   "Created with AssetService:CreateAssetAsync". - `CreatorId` – A `number`. ID of the asset creator. Default: The   logged in Roblox Studio user for Plugin context. Required for Open   Cloud Luau Execution context. - `CreatorType` – A [`Enum.AssetCreatorType`](../enums/AssetCreatorType.md). Type of asset creator.   Default: [`Enum.AssetCreatorType.User`](../enums/AssetCreatorType.md). - `IsPackage` – A `bool`. Only applicable to the   [`Enum.AssetType.Model`](../enums/AssetType.md) type. Default: true.

**Returns**

- `Tuple` — The [`Enum.CreateAssetResult`](../enums/CreateAssetResult.md) and asset version number pair if successful.

### AssetService:CreateDataModelContentAsync

Creates ephemeral, [`Class.DataModel`](DataModel.md)-scoped content from the provided
content input.

Creates ephemeral, [`Class.DataModel`](DataModel.md)-scoped content from the provided
content input.

If the server storage budget is exhausted during this call, the creation
will fail and the method will return
[`Enum.CreateContentResult.StorageLimitExceeded`](../enums/CreateContentResult.md) alongside an empty
[`Datatype.Content`](../datatypes/Content.md) object.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `content` (`Content`) — Reference to the input content. Currently, this only supports [`Datatype.Content`](../datatypes/Content.md) wrapping a [`Class.EditableMesh`](EditableMesh.md) or [`Class.EditableImage`](EditableImage.md).
- `options` (`Dictionary?`) — Optional dictionary containing configuration controls for the created [`Class.DataModel`](DataModel.md) content. Currently no controls are surfaced and this parameter exists for future functionality.

**Returns**

- `Tuple` — A tuple containing an [`Enum.CreateContentResult`](../enums/CreateContentResult.md) indicating the success or failure of the request, and the resulting [`Class.DataModel`](DataModel.md)-scoped [`Datatype.Content`](../datatypes/Content.md) with a [`SourceType`](../datatypes/Content.md) of [`Enum.ContentSourceType.Opaque`](../enums/ContentSourceType.md).

### AssetService:CreateDecalAsync

Creates a new [`Class.Decal`](Decal.md) object using the provided
[`Class.EditableImage`](EditableImage.md) content maps.

Creates a new [`Class.Decal`](Decal.md) object using the provided color and physically
based rendering (PBR) content maps. Each supported key sets the
corresponding [`Class.Decal`](Decal.md) content property. All maps are optional
individually, but at least one must be provided; a color texture is not
required.

Use [`Datatype.Content.fromObject()`](../datatypes/Content.md) to wrap a [`Class.EditableImage`](EditableImage.md) for
each map. Asset IDs, URI-based content, and [`Datatype.Content.none`](../datatypes/Content.md) are
not accepted. To use an image asset, first load it with
[`Class.AssetService:CreateEditableImageAsync()`](AssetService.md), then wrap the returned
[`Class.EditableImage`](EditableImage.md) with [`Datatype.Content.fromObject()`](../datatypes/Content.md).

Omitted maps remain unset. All other [`Class.Decal`](Decal.md) properties retain their
default values, and the returned decal has no parent. Set its
[`Face`](Decal.md) and parent it to a [`Class.BasePart`](BasePart.md) to display it
on the desired face.

Unrecognized keys are ignored with a warning. The method raises an error
if no supported maps are provided, or if any supported key has a value
that is not [`Datatype.Content`](../datatypes/Content.md) containing a [`Class.EditableImage`](EditableImage.md).

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `content` (`Dictionary`) — Dictionary containing one or more of the following key-value pairs. Each value must be a [`Datatype.Content`](../datatypes/Content.md) object containing a [`Class.EditableImage`](EditableImage.md): - `TextureContent` — The decal's color texture. - `NormalMapContent` — The decal's normal map. - `MetalnessMapContent` — The decal's metalness map. - `RoughnessMapContent` — The decal's roughness map.

**Returns**

- `Decal` — A new [`Class.Decal`](Decal.md) instance with the given maps from the `content` parameter.

### AssetService:CreateEditableImage

Creates a new [`Class.EditableImage`](EditableImage.md).

Creates a new [`Class.EditableImage`](EditableImage.md). By default, the resolution is set at
512&times;512, but you can specify a different size using the method's
option table.

If the device‑specific editable memory budget is exhausted, creation fails
and this method returns `nil`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `editableImageOptions` (`Dictionary?`) — Options table containing controls for the method: - `Size` – A [`Datatype.Vector2`](../datatypes/Vector2.md) that specifies the image's desired   width and height.

**Returns**

- `EditableImage` — The new [`Class.EditableImage`](EditableImage.md), or `nil` if the device-specific editable memory budget is exhausted.

### AssetService:CreateEditableImageAsync

Creates a new [`Class.EditableImage`](EditableImage.md) object populated with the given image.

Creates a new [`Class.EditableImage`](EditableImage.md) object populated with the given
texture. Non-asset texture IDs such as `rbxthumb://` are supported. If
using an image asset, it must be associated with and/or owned by a creator
of the experience, or it must have been created inside the experience. If
the device-specific editable memory budget is exhausted, creation will
fail and this method will return `nil`.

See the [`Class.EditableImage`](EditableImage.md) documentation for special considerations
when using this API.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `content` (`Content`) — Reference to asset content stored externally or as an object within the place, wrapping a single value of one of the supported [`Enum.ContentSourceType`](../enums/ContentSourceType.md) values.
- `editableImageOptions` (`Dictionary?`) — Table containing options for the created [`Class.EditableImage`](EditableImage.md). Currently no options are available since resizing via [`Size`](EditableImage.md) is not supported.

**Returns**

- `EditableImage` — A new [`Class.EditableImage`](EditableImage.md) containing the provided image.

### AssetService:CreateEditableMesh

Creates a new, empty [`Class.EditableMesh`](EditableMesh.md).

Creates a new, empty [`Class.EditableMesh`](EditableMesh.md). Vertices, triangles, and their
attributes can be added dynamically to it. If the device‑specific editable
memory budget is exhausted, creation will fail and this method will return
`nil`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `editableMeshOptions` (`Dictionary?`) — Table containing options for the created [`Class.EditableMesh`](EditableMesh.md). Currently no options are available since [`FixedSize`](EditableMesh.md) will always be `false` for empty editable meshes.

**Returns**

- `EditableMesh` — The new [`Class.EditableMesh`](EditableMesh.md), or `nil` if the device-specific editable memory budget is exhausted.

### AssetService:CreateEditableMeshAsync

Returns a new [`Class.EditableMesh`](EditableMesh.md) object created from an existing mesh
content ID.

Returns a new [`Class.EditableMesh`](EditableMesh.md) object created from an existing
[`Class.EditableMesh`](EditableMesh.md) or mesh [`Datatype.Content`](../datatypes/Content.md) ID. By default, an
[`Class.EditableMesh`](EditableMesh.md) created from this method will be fixed size such that
mesh data can only be modified, not added nor removed. A fixed size
[`Class.EditableMesh`](EditableMesh.md) consumes less memory and should be preferred when
possible.

If the device-specific editable memory budget is exhausted, creation will
fail and this method will return `nil`.

See the **Enabling for Published Experiences** and **Permissions**
sections of [`Class.EditableMesh`](EditableMesh.md) for special considerations when using
this API.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `content` (`Content`) — Reference to asset content stored externally or as an object within the place, wrapping a single value of one of the supported [`Enum.ContentSourceType`](../enums/ContentSourceType.md) values.
- `editableMeshOptions` (`Dictionary?`) — Options table containing controls for the method: - `FixedSize` – A `bool`. Default value is `true`, and the returned   [`Class.EditableMesh`](EditableMesh.md) will not allow you to add or remove vertices,   only modify their values. Set to `false` if the ability to change   the mesh topology is required, at the expense of using more memory.

**Returns**

- `EditableMesh` — The new [`Class.EditableMesh`](EditableMesh.md) object.

### AssetService:CreateMeshPartAsync

Creates a new [`Class.MeshPart`](MeshPart.md) with a specified mesh ID and an optional
table of fidelity values.

This method creates a [`Class.MeshPart`](MeshPart.md) with a specified
[`CollisionFidelity`](MeshPart.md),
[`RenderFidelity`](MeshPart.md), and
[`FluidFidelity`](MeshPart.md). Because
[`Class.MeshPart.MeshId`](MeshPart.md) is read only, this method is for creating a mesh
with any mesh ID through scripts, without having to clone an existing
[`Class.MeshPart`](MeshPart.md). It throws errors if creation fails.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `meshContent` (`Content`) — Reference to asset content stored externally or as an object within the place, wrapping a single value of one of the supported [`Enum.ContentSourceType`](../enums/ContentSourceType.md) values.
- `options` (`Dictionary`, default `nil`) — Options table containing one or more controls for the method: - `CollisionFidelity` – The value of   [`CollisionFidelity`](MeshPart.md) in the   resulting part. Defaults to [`Enum.CollisionFidelity.Default`](../enums/CollisionFidelity.md) if the   option is absent or the `options` table is `nil`. - `RenderFidelity` – The value of   [`RenderFidelity`](MeshPart.md) in the resulting   part. Defaults to [`Enum.RenderFidelity.Automatic`](../enums/RenderFidelity.md) if the option is   absent or the `options` table is `nil`. - `FluidFidelity` – The value of   [`FluidFidelity`](MeshPart.md) in the resulting part.   Defaults to [`Enum.FluidFidelity.Automatic`](../enums/FluidFidelity.md) if the option is absent   or the `options` table is `nil`.

**Returns**

- `MeshPart` — The new [`Class.MeshPart`](MeshPart.md) with the specified mesh and fidelity settings applied.

### AssetService:CreatePlaceAsync

Clones a place through the given `templatePlaceID`.

Clones a place through the given `templatePlaceID` and returns the
[`PlaceId`](DataModel.md) of the new place, which you can use with
[`Class.TeleportService`](TeleportService.md). The clone place displays within the inventory of
the place's creator with the given name and description.

Note that the template place must have template copying enabled through
place settings. You cannot use this method to clone places that you don't
own.

Frequent use of this API is not recommended, particularly if the created
places contain scripts, as updating the code in a large volume of places
quickly becomes infeasible. For user-generated worlds, consider
serializing user creations and saving them in [`DataStores`](DataStore.md)
instead.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetCreateUpdate

**Parameters**

- `placeName` (`string`) — Name of the new place.
- `templatePlaceID` (`int64`) — [`PlaceId`](DataModel.md) of the place to clone.
- `description` (`string`) — Description of the new place.

**Returns**

- `int64` — [`PlaceId`](DataModel.md) of the new place.

### AssetService:CreatePlaceInPlayerInventoryAsync

Clones a place through the given `templatePlaceID` and puts it into the
inventory of the given player.

This method was removed in release 471 and no longer functions; calling it
raises an error. It previously cloned the place identified by
`templatePlaceID` and placed the copy into the given player's inventory.
There is no direct replacement.

- **Tags:** Yields
- **Deprecated:** This method has been removed and is no longer functional.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetCreateUpdate

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) whose inventory receives the cloned place.
- `placeName` (`string`) — Name for the new place.
- `templatePlaceID` (`int64`) — [`PlaceId`](DataModel.md) of the place to clone.
- `description` (`string`) — Description for the new place.

**Returns**

- `int64` — [`PlaceId`](DataModel.md) of the new place.

### AssetService:CreatePlatformContentAsync

Publishes an object as a new Roblox asset, or as a new version of an
existing asset, and returns [`Datatype.Content`](../datatypes/Content.md) pinned to the created
version.

Publishes `object` as a new Roblox asset of type `assetType`, or as a new
version of the asset given by `options.UpdateTarget`. The method returns
[`Datatype.Content`](../datatypes/Content.md) pinned to the version it created, such as
`rbxassetid://123&version=1`. You can assign the result to a
[`Datatype.Content`](../datatypes/Content.md) property such as [`Class.MeshPart.MeshContent`](MeshPart.md), pass it
to another API that accepts [`Datatype.Content`](../datatypes/Content.md), or pass it back as
`UpdateTarget`.

This method replaces [`Class.AssetService:CreateAssetAsync()`](AssetService.md) and
[`Class.AssetService:CreateAssetVersionAsync()`](AssetService.md). It doesn't prompt the user
before it uploads, except for the one-time permission prompt for Creator
Store plugins (see **Security**).

A successful call returns one new asset or version of `assetType`, and
also publishes the assets described in
[Derived Data and Nested Content](#derived-data-and-nested-content).

###### Asset Types

| `assetType` | `object`                  | New asset   | `UpdateTarget`    |
| ----------- | ------------------------- | ----------- | ----------------- |
| Model       | any [`Class.Instance`](Instance.md)      | Yes         | Studio only       |
| Plugin      | any [`Class.Instance`](Instance.md)      | Yes         | Studio only       |
| Animation   | any [`Class.AnimationClip`](AnimationClip.md) | Yes         | Studio only       |
| Mesh        | [`Class.EditableMesh`](EditableMesh.md)      | Yes         | Not yet supported |
| Image       | [`Class.EditableImage`](EditableImage.md)     | Yes         | Not yet supported |
| Audio       | [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) | Studio only | Not yet supported |

`UpdateTarget` on a type that doesn't support versions yet raises
`InvalidArgument`.

###### Publishing a New Version

Set `options.UpdateTarget` to the asset that gets the new version:

- `UpdateTarget` accepts a URI-backed [`Datatype.Content`](../datatypes/Content.md) or an
  `rbxassetid` string. Only the asset ID is used; any `&version=` is
  ignored, so you can pass an earlier result of this method or the value
  of a [`Datatype.Content`](../datatypes/Content.md) property directly.
- A non-URI [`Datatype.Content`](../datatypes/Content.md), a scheme other than `rbxassetid`, or a URI
  without a positive asset ID raises `InvalidArgument`.
- `UpdateTarget` isn't available in Open Cloud Luau tasks yet and raises
  `UnsupportedContext` there; Open Cloud pipelines should keep using
  [`Class.AssetService:CreateAssetVersionAsync()`](AssetService.md) for new versions for now.
- The caller needs permission to edit the target asset. A target that the
  caller can't edit, or that doesn't exist, raises `PermissionDenied`. A
  target of a different type than `assetType` raises `InvalidArgument`
  with `Argument` set to `"UpdateTarget"`.
- The new version keeps the asset's creator, name, description, and
  package setting. The engine uses the target asset's creator for
  permission checks and as the owner of any side assets and nested assets
  it publishes.

###### Security

| Caller                                       | Access                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Command bar                                  | Allowed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Local plugins                                | Allowed when the Studio setting **Allow Local Plugins To Create Assets** is on. The setting is off by default and covers all local plugins.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Creator Store plugins                        | Allowed after the user allows the plugin. The first call raises `NotAllowed` with `Reason` set to `"Prompted"`, and Studio asks the user whether to allow the plugin to create and update assets on Roblox. The call doesn't wait for the answer. Calls made while the prompt is open raise `NotAllowed` with `Reason` set to `"Declined"`. After the user selects **Allow**, later calls succeed. Dismissing the prompt counts as **Don't allow**. Studio saves the answer per user and plugin, and the user can change it in **Manage Plugins**. The answer also applies to [`Class.AssetService:CreateAssetAsync()`](AssetService.md) and [`Class.AssetService:CreateAssetVersionAsync()`](AssetService.md). |
| MCP                                          | Follows the user's Open Cloud `asset:write` permission in Assistant permissions for the current experience, which the default Balanced preset includes. When it isn't granted, this method raises `NotAllowed` with `Reason` set to `"Declined"` (`"Unavailable"` when Studio can't read the user's Assistant permissions), and [`Class.AssetService:CreateAssetAsync()`](AssetService.md) and [`Class.AssetService:CreateAssetVersionAsync()`](AssetService.md) raise a string error; both messages name `asset:write`.                                                                                                                                                                                        |
| Roblox built-in plugins, including Assistant | Allowed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Open Cloud Luau tasks                        | Allowed. The task publishes with its own credentials, and `CreatorId` is required for new assets.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Experiences                                  | Not available. The call raises `UnsupportedContext`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

###### Errors

Failures inside the method raise a Structured Error: a table with a `Code`
string, a `Message` string, and the extra fields listed below. Call the
method with `pcall()` and branch on `Code`. `Message` gives the detail,
including the reason the Roblox backend returned. Its text may change, so
don't parse it.

| `Code`               | When                                                                                                                                                                                                                                                                                                               | Extra fields                                                                                                                                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `UnsupportedContext` | The call isn't made in Studio's Edit or Standalone [`Class.DataModel`](DataModel.md) or in an Open Cloud Luau task, for example in an experience or a play test. Also raised for callers that run with an execution grant, such as some MCP executions, for Audio outside Studio, and for `UpdateTarget` in Open Cloud Luau tasks. |                                                                                                                                                                                                                                                  |
| `NotAllowed`         | The local-plugin setting is off, the user hasn't allowed this Creator Store plugin, or MCP code runs without `asset:write`.                                                                                                                                                                                        | `Reason`: `"SettingOff"`, `"Prompted"`, `"Declined"`, or `"Unavailable"` (Studio couldn't load a plugin's saved answers, or couldn't read the user's Assistant permissions for MCP code).                                                        |
| `InvalidArgument`    | An unsupported pair of object and asset type, an unknown, mistyped, or inapplicable option, a missing name or creator, an invalid `UpdateTarget`, or nested content that can't be published.                                                                                                                       | `Argument`: `"object"` for a `nil` object, a mismatch between object and type, or rejected nested content; `"assetType"` for an unsupported type; otherwise the name of the option at fault.                                                     |
| `RateLimited`        | Studio's per-minute upload limit is reached, or the Roblox backend rate-limited the request. The Studio limit is shared by all callers in the session, and Audio has a lower limit of its own.                                                                                                                     | `RetryAfter`: a `number` of seconds until Studio's per-minute limit admits the upload. Not set when the backend rate-limited the request.                                                                                                        |
| `TooLarge`           | The upload exceeds the size limit of the current context or of the backend. In Open Cloud Luau tasks, an upload of 20 MiB or more raises this error.                                                                                                                                                               |                                                                                                                                                                                                                                                  |
| `PermissionDenied`   | The Roblox backend refused the request: the caller can't create assets for that creator, or can't edit or find the `UpdateTarget` asset.                                                                                                                                                                           |                                                                                                                                                                                                                                                  |
| `ContentRejected`    | Validation or moderation rejected the asset during upload. Moderation after the call works as for any other asset.                                                                                                                                                                                                 |                                                                                                                                                                                                                                                  |
| `UploadFailed`       | A backend or network failure.                                                                                                                                                                                                                                                                                      | `Retryable`: a best-effort hint. `true` when the upload failed before the backend could accept it; `false` when the backend may have accepted it, so a retry could create a second asset, for example when checking the upload status timed out. |

Some calls are rejected before the method runs and raise a string error
instead: a script without the `AssetCreateUpdate` capability, and a call
with an argument of the wrong Luau type.

```lua
local AssetService = game:GetService("AssetService")

local function publishModel(model: Model): Content?
	for _ = 1, 3 do
		local ok, result = pcall(AssetService.CreatePlatformContentAsync, AssetService, model, Enum.AssetType.Model, {
			Name = model.Name,
		})
		if ok then
			return result
		end
		if typeof(result) ~= "table" then
			warn(`publish rejected: {result}`)
			return nil
		end
		if result.Code == "RateLimited" then
			task.wait(result.RetryAfter or 60)
		elseif result.Code == "UploadFailed" and result.Retryable then
			task.wait(5)
		elseif result.Code == "NotAllowed" and result.Reason == "Prompted" then
			warn("Allow this plugin to create assets, then try again.")
			return nil
		else
			warn(`publish failed: {result.Code}: {result.Message}`)
			return nil
		end
	end
	return nil
end

local treeContent = publishModel(workspace.Tree)
if treeContent then
	print(treeContent.Uri) -- rbxassetid://123&version=1

	local ok, newVersion = pcall(AssetService.CreatePlatformContentAsync, AssetService, workspace.Tree,
		Enum.AssetType.Model, { UpdateTarget = treeContent })
	if ok then
		print(newVersion.Uri) -- rbxassetid://123&version=2
	end
end
```

###### Derived Data and Nested Content

The method works on its copy of `object`. It never changes an instance in
your [`Class.DataModel`](DataModel.md) or an [`Class.EditableImage`](EditableImage.md) or [`Class.EditableMesh`](EditableMesh.md)
that the tree uses. Your instances keep their references. To point your
own tree at the new assets, assign them in a separate step.

**Derived data** is data the engine or Studio generates from the object to
store or render it: the geometry of unions, [`Class.SurfaceAppearance`](SurfaceAppearance.md)
texture packs, layered clothing data such as hidden surface removal and
temporary cages, and [`Class.WrapDeformer`](WrapDeformer.md) data. The engine publishes it as
side assets, in Studio and in Open Cloud Luau tasks, after the nested
content below. Side assets are owned by the same creator, except hidden
surface removal data, which the hidden surface removal service publishes.
If an item of derived data can't be uploaded at all, for example because
hidden surface removal data can't be generated or the item is too large,
the method skips that item, uploads the rest of the asset, and prints one
warning to the Output window for each skipped item, naming the instance
and the reason. In Open Cloud Luau tasks, the warnings appear in the
task's logs. If an upload of derived data fails, the call fails with that
upload's error before it uploads the root, as for nested content. Assets
the call already created stay, and a retry uploads them again.

**Nested content** is content in the tree that could be an asset by
itself. When `object` is an [`Class.Instance`](Instance.md) tree, the engine publishes
each nested item as a new asset before it uploads the root, and replaces
the reference in its copy with the new asset's URI: the pinned
`rbxassetid://<id>&version=1` for Image and Mesh assets, and
`rbxassetid://<id>` for TexturePack assets, which have no versions:

| Nested content                                                                                                                                                                                                                                                           | Result                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| An [`Class.EditableImage`](EditableImage.md) in any [`Datatype.Content`](../datatypes/Content.md) property, such as [`Class.ImageLabel.ImageContent`](ImageLabel.md) or [`Class.MeshPart.TextureContent`](MeshPart.md)                                                                                                                                  | One new Image asset per distinct image. Images with identical size and pixels share one asset.                                                                                                                                                                                                                                                                                                                   |
| An [`Class.EditableMesh`](EditableMesh.md) in any [`Datatype.Content`](../datatypes/Content.md) property, such as [`Class.MeshPart.MeshContent`](MeshPart.md)                                                                                                                                                                         | One new Mesh asset per distinct [`Class.EditableMesh`](EditableMesh.md).                                                                                                                                                                                                                                                                                                                                                            |
| Opaque [`Datatype.Content`](../datatypes/Content.md) with mesh, image, or texture pack data, such as a result of [`Class.AssetService:CreateDataModelContentAsync()`](AssetService.md)                                                                                                                                 | One new Mesh, Image, or TexturePack asset per distinct [`Datatype.Content`](../datatypes/Content.md).                                                                                                                                                                                                                                                                                                                                       |
| An [`Class.EditableMesh`](EditableMesh.md) or opaque mesh [`Datatype.Content`](../datatypes/Content.md) on a [`Class.WrapDeformer`](WrapDeformer.md), or on a [`Class.MeshPart`](MeshPart.md) or wrap that a [`Class.WrapDeformer`](WrapDeformer.md) deforms                                                                                                                | Not published as its own asset. The [`Class.WrapDeformer`](WrapDeformer.md) output replaces it and is published as derived data. If the [`Class.WrapDeformer`](WrapDeformer.md) can't publish, for example because its [`Class.MeshPart`](MeshPart.md) has no [`Class.WrapTarget`](WrapTarget.md) or [`Class.WrapLayer`](WrapLayer.md) for it to deform, the method skips its output with a warning and publishes the mesh as ordinary nested content. If its output fails to publish, the call fails. |
| Opaque [`Datatype.Content`](../datatypes/Content.md) that the engine can't copy into an asset, such as text, a kind of content other than mesh, image, or texture pack, image data that isn't PNG, or [`Datatype.Content`](../datatypes/Content.md) that can't be loaded into an [`Class.EditableImage`](EditableImage.md) or [`Class.EditableMesh`](EditableMesh.md) | Skipped with a warning. The property is empty in the uploaded asset.                                                                                                                                                                                                                                                                                                                                             |
| An [`Class.EditableMesh`](EditableMesh.md) with no faces, or any other object in a [`Datatype.Content`](../datatypes/Content.md) property                                                                                                                                                                              | `InvalidArgument`                                                                                                                                                                                                                                                                                                                                                                                                |

The method checks all nested content when it copies `object`, before it
uploads anything. A rejection raises `InvalidArgument` with `Argument` set
to `"object"`, and `Message` names each rejected property by its path from
`object`, such as `Crate.Body.MeshContent`. Each skipped item prints one
warning to the Output window, naming the property by the same path; in
Open Cloud Luau tasks, the warnings appear in the task's logs.

- **Ownership** - Nested assets belong to the root asset's creator:
  `CreatorId` and `CreatorType` for a new asset, or the target asset's
  creator with `UpdateTarget`. Nested content is always published as new
  assets, never as new versions, including when you use `UpdateTarget`.
- **Names** - Each nested asset uses the `Name` option, or else
  `object.Name`, or else its asset type (`"Image"`, `"Mesh"`, or
  `"TexturePack"`) when both are empty. It uses the `Description` option,
  or else the default description. With `UpdateTarget`, that means
  `object.Name` and the default description. Validation and moderation
  apply to each nested asset as to any new asset.
- **Snapshot** - The engine encodes each [`Class.EditableImage`](EditableImage.md) and
  [`Class.EditableMesh`](EditableMesh.md) when it copies `object`, so later edits don't
  affect the upload.
- **Open Cloud Luau tasks** - Creating an [`Class.EditableImage`](EditableImage.md) or
  [`Class.EditableMesh`](EditableMesh.md) in a task has the same requirements as anywhere
  else (see [`Class.EditableImage`](EditableImage.md) and [`Class.EditableMesh`](EditableMesh.md)). To give a
  [`Class.SurfaceAppearance`](SurfaceAppearance.md) Editable maps in a task, create it with
  [`Class.AssetService:CreateSurfaceAppearanceAsync()`](AssetService.md); its map properties
  can't be set directly, because they need the Plugin capability.
- **Result** - The method returns only the root asset's
  [`Datatype.Content`](../datatypes/Content.md). To reuse one [`Class.EditableImage`](EditableImage.md) or
  [`Class.EditableMesh`](EditableMesh.md) across several assets, publish it with its own call
  and assign the result to your instances.
- **Limits** - In Studio, each nested asset counts as one upload against
  the per-minute limit when it is uploaded; side assets for derived data
  don't count. An opaque texture pack also counts one upload for each
  runtime map it publishes as an Image asset first; maps that are already
  assets, or that the call already uploads as an Image, don't count again.
  If the limit is reached partway through, the call raises `RateLimited`
  with `RetryAfter` and doesn't upload the root; nested assets already
  created stay. Size limits (`TooLarge`) apply to each nested asset; in
  Open Cloud Luau tasks the method checks the 20 MiB limit for every
  nested asset before it uploads anything.
- **Failures** - If a nested upload fails, the method doesn't upload the
  root and raises that upload's `Code`, and `Message` names an instance
  that references the failed content. Nested assets created before a
  failure, including a failed root upload, stay in the creator's
  inventory. An `UploadFailed` from a nested upload has `Retryable` set to
  `true`, because the root wasn't submitted. A retry publishes all nested
  content again.

###### Migrating from CreateAssetAsync

[`Class.AssetService:CreateAssetAsync()`](AssetService.md) and
[`Class.AssetService:CreateAssetVersionAsync()`](AssetService.md) return a tuple of
[`Enum.CreateAssetResult`](../enums/CreateAssetResult.md) and an asset ID, version number, or error
message. This method returns one [`Datatype.Content`](../datatypes/Content.md) and raises all
failures, so check for errors with `pcall()` only. To publish a version,
pass the asset as `UpdateTarget`. A version takes no creation options, so
`Name`, `Description`, `CreatorId`, `CreatorType`, and `IsPackage` are
dropped.

```lua
-- Before
local result, assetIdOrError = AssetService:CreateAssetAsync(model, Enum.AssetType.Model, { Name = "Tree" })
local result2, versionOrError = AssetService:CreateAssetVersionAsync(model, Enum.AssetType.Model, assetId, {
	CreatorId = groupId,
	CreatorType = Enum.AssetCreatorType.Group,
})

-- After, inside pcall()
local content = AssetService:CreatePlatformContentAsync(model, Enum.AssetType.Model, { Name = "Tree" })
local updated = AssetService:CreatePlatformContentAsync(model, Enum.AssetType.Model, {
	UpdateTarget = "rbxassetid://" .. assetId,
})

-- If a pipeline still needs the numeric asset ID
local newAssetId = tonumber(string.match(content.Uri :: string, "^rbxassetid://(%d+)"))
```

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetCreateUpdate

**Parameters**

- `object` (`Object`) — The object to publish. The engine uploads a copy of it taken at call time, so later edits don't affect the upload. The accepted object depends on `assetType`: - [`Enum.AssetType.Model`](../enums/AssetType.md) – any [`Class.Instance`](Instance.md). - [`Enum.AssetType.Plugin`](../enums/AssetType.md) – any [`Class.Instance`](Instance.md). - [`Enum.AssetType.Animation`](../enums/AssetType.md) – any [`Class.AnimationClip`](AnimationClip.md), such as a   [`Class.KeyframeSequence`](KeyframeSequence.md). - [`Enum.AssetType.Mesh`](../enums/AssetType.md) – an [`Class.EditableMesh`](EditableMesh.md). - [`Enum.AssetType.Image`](../enums/AssetType.md) – an [`Class.EditableImage`](EditableImage.md). - [`Enum.AssetType.Audio`](../enums/AssetType.md) – an [`Class.AudioTextToSpeech`](AudioTextToSpeech.md). Studio only.
- `assetType` (`AssetType`) — The type of asset to create. It is required because one [`Class.Instance`](Instance.md) can be published as a Model, a Plugin, or an Animation. See `object` for the supported types.
- `options` (`Dictionary?`) — Optional dictionary with the following keys. Every key is optional: - `Name` – A `string`. Name of a new asset. Defaults to `object.Name`.   Required when `object` is an [`Class.EditableMesh`](EditableMesh.md) or   [`Class.EditableImage`](EditableImage.md). - `Description` – A `string`. Description of a new asset. Defaults to   `"Created with CreatePlatformContentAsync"`. - `CreatorId` – A `number`. ID of the user or group that owns a new   asset. Defaults to the logged-in Studio user. Required in Open Cloud   Luau tasks and when `CreatorType` is [`Enum.AssetCreatorType.Group`](../enums/AssetCreatorType.md). - `CreatorType` – An [`Enum.AssetCreatorType`](../enums/AssetCreatorType.md). Type of the owner of a   new asset. Defaults to [`Enum.AssetCreatorType.User`](../enums/AssetCreatorType.md). - `IsPackage` – A `boolean`. Whether a new Model asset is a package.   Defaults to `true`. - `UpdateTarget` – A `string` or [`Datatype.Content`](../datatypes/Content.md) that identifies an   existing asset, such as `"rbxassetid://123"` or an earlier result of   this method. When set, the method publishes a new version of that   asset instead of a new asset. See **Publishing a New Version**. An unknown or mistyped key raises `InvalidArgument`. A key that doesn't apply to the call also raises `InvalidArgument`: `Name`, `Description`, `CreatorId`, `CreatorType`, or `IsPackage` together with `UpdateTarget`; `IsPackage` for any type other than Model; and any key other than `Name` for a new Audio asset.

**Returns**

- `Content` — A URI-backed [`Datatype.Content`](../datatypes/Content.md) pinned to the created version, in the form `rbxassetid://<assetId>&version=<n>`. A new asset returns `version=1`.

### AssetService:CreateSurfaceAppearanceAsync

Creates a new [`Class.SurfaceAppearance`](SurfaceAppearance.md) object using the provided content
maps.

Creates a new [`Class.SurfaceAppearance`](SurfaceAppearance.md) object using the provided content
maps.

Default values are used for all other [`Class.SurfaceAppearance`](SurfaceAppearance.md)
properties. The content assigned to each map cannot be reassigned or
swapped after the [`Class.SurfaceAppearance`](SurfaceAppearance.md) is created.

###### Technical Considerations

[`EditableImages`](EditableImage.md) don't currently replicate from server
to client. If you assign an [`Class.EditableImage`](EditableImage.md) to a
[`Class.SurfaceAppearance`](SurfaceAppearance.md) map on the server, clients see only a
checkerboard.

[`SurfaceAppearances`](SurfaceAppearance.md) without an
[`Class.EditableImage`](EditableImage.md) use less memory, at the cost of latency and visual
quality. This is recommended for most cases.

[`Class.EditableImage`](EditableImage.md)-based [`SurfaceAppearances`](SurfaceAppearance.md)
use more memory but look slightly better, appear immediately, and update
whenever the underlying [`Class.EditableImage`](EditableImage.md) changes. Use them only where
necessary, such as when the image will be edited.

- **Tags:** Yields
- **Code samples:** AssetService-CreateSurfaceAppearanceAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `content` (`Dictionary`) — Dictionary containing the following key-value pairs: - `ColorMap` — A [`Datatype.Content`](../datatypes/Content.md) object that contains the color   map. Default is `nil`. - `MetalnessMap` — A [`Datatype.Content`](../datatypes/Content.md) object that contains the   metalness map. If more than one channel is present, only the red   channel is used. Default is `nil`. - `NormalMap` — A [`Datatype.Content`](../datatypes/Content.md) object that contains the normal   map. Default is `nil`. - `RoughnessMap` — A [`Datatype.Content`](../datatypes/Content.md) object that contains the   roughness map. If more than one channel is present, only the red   channel is used. Default is `nil`. - `EmissiveMask` — A [`Datatype.Content`](../datatypes/Content.md) object that contains the   emissive mask. If more than one channel is present, only the red   channel is used. Default is `nil`.

**Returns**

- `SurfaceAppearance` — A new [`Class.SurfaceAppearance`](SurfaceAppearance.md) instance with the given maps from the `content` parameter.

### AssetService:GetAssetIdsForPackage

Returns an array of asset IDs that are contained in a specified package.

This deprecated method returns an array of asset IDs contained in the
specified package. Use
[`GetAssetIdsForPackageAsync()`](AssetService.md)
instead.

- **Tags:** Yields, Deprecated
- **Deprecated:** Use
[`GetAssetIdsForPackageAsync()`](AssetService.md)
instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `packageAssetId` (`int64`) — The asset ID of the package to query.

**Returns**

- `Array` — Asset IDs that are contained in a specified package.

### AssetService:GetAssetIdsForPackageAsync

Returns an array of asset IDs that are contained in a specified package.

Returns an array of asset IDs that are contained in a specified package.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `packageAssetId` (`int64`) — The asset ID of the package to query.

**Returns**

- `Array` — Asset IDs that are contained in a specified package.

### AssetService:GetAudioMetadataAsync

Provides relevant metadata about a specific audio source.

Provides relevant metadata about a specific audio source (artist, title,
duration, type, etc.).

- **Tags:** Yields
- **Code samples:** AssetService-GetAudioMetadataAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `idList` (`Array`) — Array of asset or content IDs for which to retrieve metadata. Max batch size is 30.

**Returns**

- `Array` — Array of dictionary tables in the same order as the request, where each dictionary contains the following metadata for its asset/content: - `AssetId` (string) - `Title` (string) - `Artist` (string) - `Duration` (number) in seconds - `AudioType` ([`Enum.AudioSubType`](../enums/AudioSubType.md)) Note that if an error occurs on fetching metadata for any of the requested assets, for example the asset ID doesn't exist, its dictionary table is still included in the returned array but it only contains the `AssetId` field for reference purposes. Additionally, if the `AudioType` cannot be determined for a given asset (perhaps because it's private audio), the resulting dictionary will not contain an `AudioType` entry.

### AssetService:GetBundleDetailsAsync

Returns details of the contents of specified bundle.

This function returns details of the contents of the specified bundle.

If the bundle ID does not exist, it throws `HTTP 400 (Bad Request)`. If
`bundleId` is not convertible to an integer, it throws
`Unable to cast string to int64`.

- **Tags:** Yields
- **Code samples:** getting-bundle-details
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `bundleId` (`int64`) — The ID of the specified bundle.

**Returns**

- `Dictionary` — Dictionary with the following key-value pairs containing details about the specified bundle: - `Id` — Bundle ID (same as passed `bundleId` argument) - `Name` — Bundle name - `Description` — Bundle description - `BundleType` — String representing the [`Enum.BundleType`](../enums/BundleType.md), for   example `"BodyParts"` or `"DynamicHead"` - `Items` — Array of items in the bundle, each with details   represented through the following keys:   - `Id` — Item ID   - `Name` — Item name   - `Type` — Item type such as `"Asset"`   - `AssetType` — String representing the [`Enum.AvatarAssetType`](../enums/AvatarAssetType.md)   - `SupportsHeadShapes` — Whether the asset supports head shape     swapping. Only present if `AssetType` is `"DynamicHead"`.

### AssetService:GetComposedDecalLayers

Returns the layers that [`Class.AssetService:ComposeDecalAsync()`](AssetService.md) composed
onto a [`Class.Decal`](Decal.md).

Returns the layer stack that [`Class.AssetService:ComposeDecalAsync()`](AssetService.md)
composed onto `decal`, bottom layer first. Composing clears the decal's
individual map properties, so this is the only way to read what a composed
decal is made of.

Each layer is a dictionary with the same keys
[`Class.AssetService:ComposeDecalAsync()`](AssetService.md) accepts:

- `ColorMap`, `NormalMap`, `MetalnessMap`, `RoughnessMap`, and
  `EmissiveMap`: a [`Datatype.Content`](../datatypes/Content.md) for each map the layer has. Maps the
  layer doesn't have are left out.
- `UVScale` and `UVOffset`: a [`Datatype.Vector2`](../datatypes/Vector2.md), present only when the
  layer has a UV transform.

For a decal composed by [`Class.AssetService:ComposeDecalAsync()`](AssetService.md), passing
the result back to it composes another decal that looks the same. Layers
without any maps aren't returned, and layers past the limit of 8 were
never stored. Decals composed by the engine, such as avatar makeup, skip
[`Class.AssetService:ComposeDecalAsync()`](AssetService.md) validation, so passing their
layers to it can fail.

The method returns an empty array if `decal` isn't composed, including
after any of its maps has been set, which clears the composition. It
throws if `decal` is `nil` or its composed data can't be read.

- **Code samples:** AssetService-GetComposedDecalLayers
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PluginOrOpenCloud

**Parameters**

- `decal` (`Decal`) — The [`Class.Decal`](Decal.md) to read the composed layers from.

**Returns**

- `{ { [string]: Content | Vector2 } }` — An array of layer dictionaries in the format [`Class.AssetService:ComposeDecalAsync()`](AssetService.md) accepts, or an empty array if the decal isn't composed.

### AssetService:GetCreatorAssetID

Returns the UserId of the account who created the creationID asset.

The GetCreatorAssetID function returns the [`Class.Player.UserId`](Player.md) of the
account who created the _creationID_ asset.

This member is broken and doesn't function correctly. Avoid using it.

- **Tags:** Yields, Deprecated
- **Deprecated:** This item is deprecated and no longer functions correctly. Do not use it
for new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `creationID` (`int64`) — The asset ID to look up for creator information.

**Returns**

- `int64` — The [`Class.Player.UserId`](Player.md) of the account that created the asset.

### AssetService:GetGamePlacesAsync

Returns a [`Class.StandardPages`](StandardPages.md) object which contains the name and
[`PlaceId`](DataModel.md) of places within the current experience.

Returns a [`Class.StandardPages`](StandardPages.md) object which contains the name and
[`PlaceId`](DataModel.md) of places within the current experience.

- **Tags:** Yields
- **Code samples:** AssetService-GetGamePlacesAsync1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Returns**

- `Instance` — A [`Class.StandardPages`](StandardPages.md) object whose pages contain the name and [`PlaceId`](DataModel.md) of each place in the current experience.

### AssetService:LoadAssetAsync

Loads a [`Class.Model`](Model.md) instance given its asset ID. This is the modern
replacement for [`Class.InsertService:LoadAsset()`](InsertService.md) and supports loading
third-party assets.

Loads the latest version of an asset from the given `assetId` and returns
it wrapped in a [`Class.Model`](Model.md). This method is the modern replacement for
[`Class.InsertService:LoadAsset()`](InsertService.md) and
[`Class.InsertService:LoadAssetVersion()`](InsertService.md) methods.

Calls to this function may fail if the asset does not exist, or if the
server providing the model is having problems. It is recommended to wrap
calls to this function in `pcall()` to handle potential errors.

```lua
local AssetService = game:GetService("AssetService")

local assetId = 257489726

local success, model = pcall(AssetService.LoadAssetAsync, AssetService, assetId)
if success and model then
	print("Model loaded successfully")
	model.Parent = workspace
else
	warn("Model failed to load:", model) -- 'model' will contain the error message
end
```

###### Script Sandbox Security

For enhanced security, the returned [`Class.Model`](Model.md) is sandboxed by default
([`Sandboxed`](Model.md) is `true`) and has no script
[`Capabilities`](../enums/SecurityCapability.md). This prevents untrusted scripts
descending from the returned Model from running. To enable scripts in a
model you trust, you can manually grant a safe set of
[`Capabilities`](../enums/SecurityCapability.md) on the Model after loading.

###### Third-Party Asset Loading

Unlike [`Class.InsertService:LoadAsset()`](InsertService.md), this method can load public
assets created by **third parties** (assets not owned by the experience
creator). To enable this functionality, toggle on **Allow Loading Third
Party Assets** in Studio's **Experience Settings**.

If this setting is disabled (which it is by default), `LoadAssetAsync`
will only load assets that are owned by the experience creator, behaving
identically to the old [`Class.InsertService:LoadAsset()`](InsertService.md) security check.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** LoadUnownedAsset

**Parameters**

- `assetId` (`int64`) — The asset ID number of the asset being loaded.

**Returns**

- `Instance` — A [`Class.Model`](Model.md) instance containing the loaded asset.

### AssetService:PromptCreatePlatformContentAsync

Allows in-experience asset creation for users by prompting a publish
dialog.

Allows in-experience asset creation for users by prompting a publish
dialog. When called, it presents a dialog to the user, allowing them to
enter a name, description, and preview the asset. Upon submitting, it
saves the asset to the user's inventory. Can only be invoked on the server
side.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetCreateUpdate

**Parameters**

- `player` (`Player`) — The user who submits an asset creation.
- `object` (`Object`) — The source object for the asset to be created. Currently can only be an `EditableImage`.
- `assetType` (`AssetType`) — The asset type. Currently can only be [`Enum.AssetType.Image`](../enums/AssetType.md).

**Returns**

- `Tuple` — The `Enum.PromptCreatePlatformContentResult` and asset ID pair if successful.

### AssetService:PromptImportAnimationClipFromVideoAsync

Prompts the specified player to select and upload a video, which is then
converted into an [`Class.AnimationClip`](AnimationClip.md).

Prompts the given `player` to select and upload a video on their own
client, then converts the uploaded video into an [`Class.AnimationClip`](AnimationClip.md) and
returns it. The player must grant consent through the prompt before the
upload proceeds; if they decline or provide no input, the method resolves
with [`Enum.AnimationClipFromVideoStatus.Cancelled`](../enums/AnimationClipFromVideoStatus.md) and no clip.

This method can only be called from the server. The returned
[`Enum.AnimationClipFromVideoStatus`](../enums/AnimationClipFromVideoStatus.md) reports success or the reason
processing failed.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetManagement

**Parameters**

- `player` (`Player`) — The player who is prompted, on their own client, to select and upload a video. The player's consent is required before the video is uploaded.
- `progressCallback` (`Function`) — A function that receives status updates (an [`Enum.AnimationClipFromVideoStatus`](../enums/AnimationClipFromVideoStatus.md) value) while the video is uploaded and processed.

**Returns**

- `Tuple` — A tuple containing an [`Enum.AnimationClipFromVideoStatus`](../enums/AnimationClipFromVideoStatus.md) describing the outcome and, on success, the resulting [`Class.AnimationClip`](AnimationClip.md) (`nil` otherwise).

### AssetService:SavePlaceAsync

Saves the state of the current place.

Saves the current state of the place. Keep in mind the following
guidelines and restrictions:

- This method only works for places that are created with
  [`Class.AssetService:CreatePlaceAsync()`](AssetService.md) or that have the API enabled
  through the place's settings.
- This method overwrites the previous state of the place. To revert a
  save, publish an older version of the place.
- There are cases when saves can occur simultaneously in Studio and in
  multiple experience servers. The order of the saves happen in the order
  they are called.
- An active Team Create session in Studio blocks all saves from occurring.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetCreateUpdate

**Parameters**

- `requestParameters` (`Dictionary?`) — Optional dictionary that includes `SaveWithoutPublish`, a boolean indicating whether to save with publish or without publish, and `PlaceId`, the destination place ID to save over. An example usage would be: AssetService:SavePlaceAsync({PlaceId = 1, SaveWithoutPublish = true}). If PlaceId is not provided, the default behavior will save over the current original place which is calling SavePlaceAsync. If SaveWithoutPublish is not provided, the default behavior is SaveWithoutPublish=false.

**Returns**

- `()`

### AssetService:SearchAudio

Finds audio assets matching a variety of search criteria.

This deprecated method finds audio assets matching a variety of search
criteria. Use [`SearchAudioAsync()`](AssetService.md)
instead.

- **Tags:** Yields, Deprecated
- **Deprecated:** Use [`SearchAudioAsync()`](AssetService.md) instead.
- **Code samples:** printing-search-audio-result-titles
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `searchParameters` (`AudioSearchParams`) — A [`Class.AudioSearchParams`](AudioSearchParams.md) object defining the search criteria such as keyword, title, artist, audio type, and duration range.

**Returns**

- `AudioPages` — An [`Class.AudioPages`](AudioPages.md) object containing the paginated results of the audio search.

### AssetService:SearchAudioAsync

Finds audio assets matching a variety of search criteria.

Returns a [`Class.AudioPages`](AudioPages.md) object containing the result of the given
search. Will not return fields with empty values.

Note that this method has a low HTTP request limit and can throw an error,
so it should always be wrapped in `pcall()` for error handling. Possible
error messages include:

<table>
  <thead>
	<tr>
		<th>Error Message</th>
		<th>Reason</th>
	</tr>
  </thead>
  <tbody>
	<tr>
		<td>HTTP 429 (Too Many Requests)</td>
		<td><code>Class.AssetService:SearchAudio()</code> has been called too many times.</td>
	</tr>
	<tr>
		<td>Unexpected type for data, expected array got null</td>
		<td>The keyword argument was filtered.</td>
	</tr>
  </tbody>
</table>

- **Tags:** Yields
- **Code samples:** printing-search-audio-result-titles
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `searchParameters` (`AudioSearchParams`) — A [`Class.AudioSearchParams`](AudioSearchParams.md) object defining the search criteria such as keyword, title, artist, audio type, and duration range.

**Returns**

- `AudioPages` — An [`Class.AudioPages`](AudioPages.md) object containing the paginated results of the audio search.
