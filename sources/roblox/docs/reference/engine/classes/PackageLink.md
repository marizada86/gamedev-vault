---
title: "PackageLink"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PackageLink.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PackageLink.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PackageLink
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 99e43bd75722c3c023fd4ee2a82eb686ac002e46e8788703b43bddf40d39a2e3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PackageLink

Links a [`Class.DataModel`](DataModel.md) instance to a corresponding asset in the cloud.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotBrowsable

## Description

The purpose of the [`Class.PackageLink`](PackageLink.md) object is to link a [`Class.DataModel`](DataModel.md)
instance to a corresponding asset in the cloud. This improves flows for
collaboration, version control, and sharing for models. The
[`Class.PackageLink`](PackageLink.md) instance will be a child of the root of the entire package
hierarchy.

[`PackageLinks`](PackageLink.md) are not creatable through
[`Scripts`](Script.md). They can only be added through interaction with Studio
and can only be parented to [`Instances`](Instance.md) that can be published
independently of [`Class.DataModel`](DataModel.md) publish. The [`Class.PackageLink`](PackageLink.md) instance
will always be the first child shown in the tree view, regardless of sorting.

## Properties

### PackageLink.AutoUpdate

When this property is set to true, the package associated with the given
[`Class.PackageLink`](PackageLink.md) automatically updates to the latest version.

When this property is set to true, the package associated with the given
[`Class.PackageLink`](PackageLink.md) will be automatically updated to the latest version.
By default, this property is false upon creation of a package.

This property lets you decide if a given package should be automatically
updated to the latest version when entering a given place. The game
periodically checks for new updates while a place is open.

This property is visible and configurable in the Properties window in
Studio.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Link
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead

### PackageLink.Creator

The creator of the package asset.

The creator of the package asset.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AssetRead

### PackageLink.DefaultName

Engine-managed name of the package's root instance as it was last
published, kept as a baseline for detecting local name changes.

Managed by the engine and not writable from scripts. Stores the name of
the package's root instance as recorded when the package was last
published or synced. It defaults to an empty string and is populated from
the base root node's name.

This value is the as-published baseline the engine compares against the
current instance name to detect local name customizations and preserve
them during a three-way merge when the package is updated.

- **Type:** `string`
- **security:** `{"read":"None","write":"NotAccessibleSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Link
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead

### PackageLink.PackageAssetName

The asset name of the package.

The asset name of the package.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AssetRead

### PackageLink.PackageContent

Read-only [`Datatype.Content`](../datatypes/Content.md) URL for the model asset backing this package.

A read-only [`Datatype.Content`](../datatypes/Content.md) that references the package's model asset.
The value is the same asset that [`Class.PackageLink.PackageId`](PackageLink.md) points to,
expressed as a [`Datatype.Content`](../datatypes/Content.md) URL rather than a `ContentId` string.
This property cannot be written from a [`Class.Script`](Script.md).

- **Type:** `Content`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Link
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** AssetRead

### PackageLink.PackageId

The ID of the asset this package corresponds to.

The ID of the asset this package corresponds to.

- **Type:** `ContentId`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Link
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** AssetRead

### PackageLink.PermissionLevel

The package permission for the current Studio user.

The package permission for the current Studio user.

- **Type:** `PackagePermission`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AssetRead

### PackageLink.SerializedDefaultAttributes

Engine-managed serialized snapshot of the attributes on the package's root
instance as it was last published, kept as a baseline for detecting local
attribute changes.

Managed by the engine and not writable from scripts. Stores a serialized
(binary) snapshot of the attributes on the package's root instance as
recorded when the package was last published or synced. It defaults to an
empty value and is populated from the base root node's serialized
attributes.

This snapshot is the as-published baseline for a three-way merge: the
engine compares the root instance's current attributes against it to
preserve local customizations when the package is updated.

- **Type:** `BinaryString`
- **security:** `{"read":"None","write":"NotAccessibleSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Link
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AssetRead

### PackageLink.Status

The status of the package.

The status of the package. It can be one of the following statuses: Up To
Date, Changed, New Version Available, Changed + New Version Available.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Link
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AssetRead

### PackageLink.VersionNumber

Refers to a revision of a specific package.

This property refers to a revision of a specific package

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"NotAccessibleSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Link
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AssetRead
