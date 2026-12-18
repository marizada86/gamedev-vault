---
title: "InsertService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/InsertService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/InsertService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/InsertService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4ca7ae2837769a8331a1f46bd9139470775fab88705a57c258e9c2fcdb1ded29
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InsertService

Used to insert assets from the Roblox website.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

InsertService is used to insert assets from the Roblox website, typically the
[`LoadAsset`](InsertService.md) function.

To load an asset, it must be accessible by the creator of the experience
loading it, which can be either a user or group. Should an experience be
uploaded by a different creator, the asset data would not be accessible. See
the [`LoadAsset()`](InsertService.md) method for more details on
this security check. Note that you should **not** use this service for loading
API keys or other secrets. Use [`Class.HttpService:GetSecret()`](HttpService.md) instead.

###### See Also

- [`Class.AssetService`](AssetService.md), which can provide information about assets you might
  want to load using InsertService

## Properties

### InsertService.AllowInsertFreeModels

Indicates whether ''Free Models'' can be inserted into the game.

The AllowInsertFreeModels property toggles whether ''Free Models'' can be
inserted into the game, regardless of whether the place owner owns the
asset.

- **Type:** `boolean`
- **Tags:** NotReplicated, NotBrowsable, Deprecated
- **Deprecated:** This item was never released. Do not use it in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LoadUnownedAsset

## Methods

### InsertService:ApproveAssetId

Deprecated. Accepts an asset ID for InsertService approval; calling it has
no effect.

Deprecated. Accepts an asset ID that was once used to approve assets for
[`Class.InsertService`](InsertService.md). Calling it has no effect. Retained only for
backward compatibility; do not use it in new work.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated. Do not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `assetId` (`int64`) — The ID of the asset.

**Returns**

- `()`

### InsertService:ApproveAssetVersionId

Deprecated. Accepts an asset version ID for InsertService approval;
calling it has no effect.

Deprecated. Accepts an asset version ID that was once used to approve
assets for [`Class.InsertService`](InsertService.md). Calling it has no effect. Retained only
for backward compatibility; do not use it in new work.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated. Do not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `assetVersionId` (`int64`) — The version ID of the asset.

**Returns**

- `()`

### InsertService:CreateMeshPartAsync

Creates a new [`Class.MeshPart`](MeshPart.md) with specified fidelity values.

Creates a new [`Class.MeshPart`](MeshPart.md) with specified
[`CollisionFidelity`](MeshPart.md) and
[`RenderFidelity`](MeshPart.md). Because
[`Class.MeshPart.MeshId`](MeshPart.md) is read only, this is the way to create a
[`Class.MeshPart`](MeshPart.md) through scripts without having to clone an existing one.
It throws errors if creation fails.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `meshId` (`ContentId`) — Mesh asset ID.
- `collisionFidelity` (`CollisionFidelity`) — Set [`Class.MeshPart.CollisionFidelity`](MeshPart.md).
- `renderFidelity` (`RenderFidelity`) — Set [`Class.MeshPart.RenderFidelity`](MeshPart.md).

**Returns**

- `MeshPart` — New [`Class.MeshPart`](MeshPart.md) instance.

### InsertService:GetBaseCategories

- **Tags:** Yields, Deprecated
- **Deprecated:** This item is deprecated. Do not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Array`

### InsertService:GetBaseSets

Returns an array of dictionaries, containing information about various
Roblox approved sets.

Returns an array of dictionaries, containing information about various
Roblox approved sets.

- **Tags:** Yields, Deprecated
- **Deprecated:** [Sets have been removed](https://devforum.roblox.com/t/sunsetting-sets/189402)
from Roblox.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Array` — An array of dictionaries containing information about Roblox-approved sets.

### InsertService:GetCollection

Returns the most recently uploaded models in the specified category.

Returns the most recently uploaded models in the specified category.

- **Tags:** Yields, Deprecated
- **Deprecated:** [Sets have been removed](https://devforum.roblox.com/t/sunsetting-sets/189402)
from Roblox.
- **Code samples:** InsertService-GetCollection1
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `categoryId` (`int64`) — The ID of the set (category) to retrieve models from.

**Returns**

- `Array` — An array of the most recently uploaded models in the specified set.

### InsertService:GetFreeDecals

Retrieves a list of free Decals from the Catalog.

- **Tags:** Yields, Deprecated
- **Deprecated:** Use [`GetFreeDecalsAsync()`](InsertService.md)
instead.
- **Code samples:** InsertService-GetFreeDecals1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `searchText` (`string`) — String used to search for free decals in the Catalog.
- `pageNum` (`int`) — The page number in the Catalog to return.

**Returns**

- `Array` — A single table (of returned free decals) wrapped in a table.

### InsertService:GetFreeDecalsAsync

Retrieves a list of free Decals from the Catalog.

The GetFreeDecalsAsync function retrieves a list of free
[`Decals`](Decal.md) from the Catalog. The return type for this method is
very odd, as it returns a single table wrapped in a table.

The best way to explain it is to show a visual of the array returned:

```lua
[1] = {
	CurrentStartIndex = 1, -- This can vary depending on the page you input.
	TotalCount = 21, -- Always 21.
	Results = {
		-- All parameters here are pseudo. They can vary depending on the asset.
		[1] = {
			Name = "Asset Name",
			AssetId = 0000000,
			AssetVersionId = 0000000,
			CreatorName = "Roblox",
		},
		-- [2], [3], and so on... up to [21]
	},
}
```

An example for iterating over this list has been provided at the bottom of
this page.

Additionally, if you want to insert [`Models`](Model.md) instead, you can
use the [`Class.InsertService:GetFreeModelsAsync()`](InsertService.md) function.

_Note:_ The page argument starts at 0. So Page 1 = 0, Page 2 = 1, etc.

- **Tags:** Yields
- **Code samples:** InsertService-GetFreeDecals1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `searchText` (`string`) — String used to search for free decals in the Catalog.
- `pageNum` (`int`) — The page number in the Catalog to return.

**Returns**

- `Array` — A single table (of returned free decals) wrapped in a table.

### InsertService:GetFreeModels

Retrieves a list of Free Models from the Catalog.

- **Tags:** Yields, Deprecated
- **Deprecated:** Use [`GetFreeModelsAsync()`](InsertService.md)
instead.
- **Code samples:** InsertService-GetFreeModels1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `searchText` (`string`) — String used to search for free models in the Catalog.
- `pageNum` (`int`) — The page number in the Catalog to return.

**Returns**

- `Array` — A single table (of returned free models) wrapped in a table.

### InsertService:GetFreeModelsAsync

Retrieves a list of Free Models from the Catalog.

The GetFreeModelsAsync function retrieves a list of Free
[`Models`](Model.md) from the Catalog. The return type for this method is
very odd, as it returns a single table wrapped in a table.

The best way to explain it is to show a visual of the array returned:

```lua
[1] = {
	CurrentStartIndex = 1, -- This can vary depending on the page you input.
	TotalCount = 21, -- Always 21.
	Results = {
		-- All parameters here are pseudo. They can vary depending on the asset.
		[1] = {
			Name = "Asset Name",
			AssetId = 0000000,
			AssetVersionId = 0000000,
			CreatorName = "Roblox",
    		}
    		-- [2], [3], and so on... up to [21]
    	}
}
```

An example for iterating over this list has been provided at the bottom of
this page.

Additionally, if you would like to insert free [`Decals`](Decal.md), you
can use the [`Class.InsertService:GetFreeDecalsAsync()`](InsertService.md) function.

- **Tags:** Yields
- **Code samples:** InsertService-GetFreeModels1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `searchText` (`string`) — String used to search for free decals in the Catalog.
- `pageNum` (`int`) — The page number in the Catalog to return.

**Returns**

- `Array` — A single table (of returned free models) wrapped in a table.

### InsertService:GetLatestAssetVersionAsync

Returns the latest AssetVersionId of an asset for assets created by the
place creator. Can be used in combination with
[`Class.InsertService:LoadAssetVersion()`](InsertService.md) to load the latest version of a
model, even if it gets updated while the game is running.

Returns the latest AssetVersionId of an asset for assets created by the
place creator. Can be used in combination with
[`Class.InsertService:LoadAssetVersion()`](InsertService.md) to load the latest version of a
model, even if it gets updated while the game is running.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `assetId` (`int64`) — The ID of the asset to retrieve the latest version for.

**Returns**

- `int64` — The latest asset version ID for the specified asset.

### InsertService:GetUserCategories

- **Tags:** Yields, Deprecated
- **Deprecated:** This item is deprecated. Do not use it for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `userId` (`User`)

**Returns**

- `Array`

### InsertService:GetUserSets

Returns an array of dictionaries, containing information about sets owned
by the user.

Returns an array of dictionaries, containing information about sets owned
by the user. This includes

- Sets the user is subscribed to.
- Sets that the user created.
- A single set containing the models created by the user.
- A single set containing the decals created by the user.

Note:

- All values in the dictionaries are
  <a href="../../../luau/strings.md">strings</a>, even if they are a
  number.

<table>
  <thead>
  <tr>
    <th>Name</th>
    <th>Description</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>Name</td>
    <td>The name of the set.</td>
  </tr>
  <tr>
    <td>Description</td>
    <td>The description of the set.</td>
  </tr>
  <tr>
    <td>ImageAssetId</td>
    <td>An assetId for the icon of the set.</td>
  </tr>
  <tr>
    <td>CreatorName</td>
    <td>The creator of the set.</td>
  </tr>
  <tr>
    <td>AssetSetId</td>
    <td>The set's unique ID on the website.</td>
  </tr>
  <tr>
    <td>CategoryId</td>
    <td>Identical to AssetSetId</td>
  </tr>
  <tr>
    <td>SetType</td>
    <td>The type of set that this set is.</td>
  </tr>
  </tbody>
</table>

- **Tags:** Yields, Deprecated
- **Deprecated:** [Sets have been removed](https://devforum.roblox.com/t/sunsetting-sets/189402)
from Roblox.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `userId` (`User`) — The ID of the user whose sets to retrieve.

**Returns**

- `Array` — An array of dictionaries containing information about the user's sets.

### InsertService:Insert

Inserts [`Class.Instance`](Instance.md) into [`Class.Workspace`](Workspace.md).

This function is a legacy method used to insert an [`Class.Instance`](Instance.md) into
[`Class.Workspace`](Workspace.md).

- **Tags:** Deprecated
- **Deprecated:** This function has been superseded by [`Class.InsertService:LoadAsset()`](InsertService.md)
which should be used in all new work.
- **Code samples:** InsertService-Insert1
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `instance` (`Instance`) — The [`Class.Instance`](Instance.md) to insert into [`Class.Workspace`](Workspace.md).

**Returns**

- `()`

### InsertService:LoadAsset

Returns a [`Class.Model`](Model.md) containing the asset.

The LoadAsset function fetches an asset given its ID and returns a
[`Class.Model`](Model.md) containing the asset. For example, to load this public
[Doge](https://www.roblox.com/library/257489726/Doge) [`Class.Model`](Model.md), which
has the asset ID **_257489726_**, you can use:

```lua
local InsertService = game:GetService("InsertService")
local Workspace = game:GetService("Workspace")

local assetId = 257489726
local model = InsertService:LoadAsset(assetId)
model.Parent = Workspace
```

Calls to this function may fail if a server providing a model is having
problems. As such, it's generally a good idea to wrap calls to this
function in `pcall` to catch these kinds of errors.

```lua
local InsertService = game:GetService("InsertService")
local Workspace = game:GetService("Workspace")

local assetId = 257489726

local success, model = pcall(InsertService.LoadAsset, InsertService, assetId)
if success and model then
	print("Model loaded successfully")
	model.Parent = Workspace
else
	print("Model failed to load!")
end
```

###### Security Check

An asset loaded by this function must meet one of the following:

- The asset must be **created or owned** by the game creator.
- The asset must be **shared** by the asset owner.
- The asset must be owned by Roblox.

Additionally, benign asset types such as t-shirts, shirts, pants and
avatar accessories are loadable from any game as they are `OpenUse`.

To load assets which do not meet the above criteria, such as free Models
published on the Store, you must use [`Class.AssetService:LoadAssetAsync()`](AssetService.md)
and enable [`Class.AssetService.AllowInsertFreeAssets`](AssetService.md).

See also:

- [`Class.AssetService:GetBundleDetailsAsync()`](AssetService.md), to find out which assets
  are associated with a bundle.
- For plugins, see [`Class.DataModel:GetObjects()`](DataModel.md)

- **Tags:** Yields
- **Code samples:** InsertService-LoadAsset1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** LoadOwnedAsset

**Parameters**

- `assetId` (`int64`) — The asset ID of the asset being loaded.

**Returns**

- `Instance` — An instance of the loaded asset.

### InsertService:loadAsset

- **Tags:** Yields, Deprecated
- **Deprecated:** This function is a deprecated variant of [`Class.InsertService:LoadAsset()`](InsertService.md)
which should be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** LoadOwnedAsset

**Parameters**

- `assetId` (`int64`)

**Returns**

- `Instance`

### InsertService:LoadAssetVersion

Returns a model inserted into [`Class.InsertService`](InsertService.md) containing the asset
with the given assetVersionId.

Returns a model inserted into [`Class.InsertService`](InsertService.md) containing the asset
with the given assetVersionId.

- **Tags:** Yields
- **Code samples:** InsertService-LoadAssetVersion1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** LoadOwnedAsset

**Parameters**

- `assetVersionId` (`int64`) — The version ID of the asset to load.

**Returns**

- `Instance` — A [`Class.Model`](Model.md) containing the asset at the specified version.
