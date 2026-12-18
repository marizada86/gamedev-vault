---
title: "MaterialService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MaterialService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MaterialService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MaterialService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d289690641bfa5b4bd06985f2dd3a8b9ef533bd45973b09c8b332698a43db9fe
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MaterialService

The game service responsible for managing materials.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

MaterialService is the game service responsible for managing materials. It is
the container for global [`Class.MaterialVariant`](MaterialVariant.md) instances.
[`Class.MaterialVariant`](MaterialVariant.md) can be child or descendant of MaterialService. For
each base Material type, MaterialService internally keeps a set of
MaterialVariant references. [`Class.MaterialVariant.Name`](MaterialVariant.md) is the key to access
it. The [`Class.MaterialVariant.Name`](MaterialVariant.md) and [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
are combined to work as an identifier. If more than one MaterialVariant object
has the same name and BaseMaterial under MaterialService, only one of them can
be used.

MaterialService has some (Material)Name properties. Assigning a
MaterialVariant Name replaces the built-in material with the specified
MaterialVariant. If the MaterialService can't find a matching MaterialVariant,
it falls back to built-in material. Note BaseMaterial should also match, for
example, a MaterialVariant with BaseMaterial Grass can only be assigned to
MaterialService.GrassName, not AsphaltName or any other names. These
properties are not scriptable but can read and write using
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) function.

MaterialService has a [`Class.MaterialService.Use2022Materials`](MaterialService.md) property that
switches between legacy materials and new materials introduced in year 2022.
Because legacy and user-generated (new) terrain materials use different
encoding, using legacy terrain materials and MaterialVariant at the same time
has a performance penalty. If your game is using pre-2022 terrain materials,
avoid overriding any built-in materials. Migrate to 2022 materials if
possible.

## Properties

### MaterialService.AsphaltName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Asphalt.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Asphalt. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Asphalt. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.BasaltName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Basalt.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Basalt. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Basalt. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.BrickName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Brick.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Brick. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Brick. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.CardboardName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Cardboard.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Cardboard. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Cardboard. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.CarpetName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Carpet.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Carpet. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Carpet. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.CeramicTilesName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in CeramicTiles.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in CeramicTiles.
The Specified MaterialVariant must have
[`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md) set to CeramicTiles. This property is
not scriptable; use [`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.ClayRoofTilesName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in ClayRoofTiles.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in ClayRoofTiles.
The Specified MaterialVariant must have
[`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md) set to ClayRoofTiles. This property
is not scriptable; use [`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md)
and [`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.CobblestoneName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Cobblestone.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Cobblestone. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Cobblestone. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.ConcreteName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Concrete.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Concrete. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Concrete. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.CorrodedMetalName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in CorrodedMetal.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in CorrodedMetal.
The Specified MaterialVariant must have
[`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md) set to CorrodedMetal. This property
is not scriptable; use [`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md)
and [`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.CrackedLavaName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in CrackedLava.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in CrackedLava. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to CrackedLava. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.DiamondPlateName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in DiamondPlate.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in DiamondPlate.
The Specified MaterialVariant must have
[`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md) set to DiamondPlate. This property is
not scriptable; use [`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.FabricName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Fabric.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Fabric. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Fabric. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.FoilName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Foil.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Foil. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Foil. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.GlacierName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Glacier.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Glacier. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Glacier. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.GraniteName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Granite.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Granite. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Granite. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.GrassName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Grass.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Grass. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Grass. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.GroundName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Ground.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Ground. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Ground. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.IceName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Ice.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Ice. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Ice. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.LeafyGrassName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in LeafyGrass.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in LeafyGrass. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to LeafyGrass. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.LeatherName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Leather.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Leather. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Leather. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.LimestoneName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Limestone.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Limestone. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Limestone. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.MarbleName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Marble.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Marble. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Marble. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.MetalName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Metal.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Metal. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Metal. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.MudName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Mud.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Mud. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Mud. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.PavementName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Pavement.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Pavement. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Pavement. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.PebbleName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Pebble.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Pebble. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Pebble. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.PlasterName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Plaster.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Plaster. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Plaster. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.PlasticName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Plastic.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Plastic. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Plastic. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.RockName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Rock.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Rock. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Rock. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.RoofShinglesName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in RoofShingles.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in RoofShingles.
The Specified MaterialVariant must have
[`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md) set to RoofShingles. This property is
not scriptable; use [`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.RubberName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Rubber.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Rubber. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Rubber. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.SaltName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Salt.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Salt. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Salt. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.SandName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Sand.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Sand. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Sand. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.SandstoneName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Sandstone.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Sandstone. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Sandstone. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.SlateName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Slate.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Slate. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Slate. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.SmoothPlasticName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in SmoothPlastic.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in SmoothPlastic.
The Specified MaterialVariant must have
[`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md) set to SmoothPlastic. This property
is not scriptable; use [`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md)
and [`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.SnowName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Snow.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Snow. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Snow. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.Use2022Materials

Switch built-in material pack.

When it's false, built-in materials use the material pack before 2022.
When it's true, built-in materials use the material pack released in 2022.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Pack
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Material

### MaterialService.WoodName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Wood.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in Wood. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to Wood. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialService.WoodPlanksName

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in WoodPlanks.

Specify [`Class.MaterialVariant`](MaterialVariant.md) name to override built-in WoodPlanks. The
Specified MaterialVariant must have [`Class.MaterialVariant.BaseMaterial`](MaterialVariant.md)
set to WoodPlanks. This property is not scriptable; use
[`Class.MaterialService:GetBaseMaterialOverride()`](MaterialService.md) and
[`Class.MaterialService:SetBaseMaterialOverride()`](MaterialService.md) to access it from
scripts.

- **Type:** `string`
- **Tags:** NotScriptable
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Material Overrides
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

## Methods

### MaterialService:GetBaseMaterialOverride

Get the override [`Class.MaterialVariant`](MaterialVariant.md) name of specified Material type.

Get the override [`Class.MaterialVariant`](MaterialVariant.md) name of specified Material type.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Material

**Parameters**

- `material` (`Material`) — Material type to be fetched.

**Returns**

- `string` — MaterialVariant name currently set as override.

### MaterialService:GetMaterialVariant

Get the effective MaterialVariant reference given a name and Material.

Get the effective MaterialVariant reference given a MaterialVariant name
and BaseMaterial. This MaterialVariant must be a descendant of
MaterialService. Returns `nil` if no matching instance exists.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Material

**Parameters**

- `material` (`Material`) — BaseMaterial of MaterialVariant.
- `name` (`string`) — Name of MaterialVariant.

**Returns**

- `MaterialVariant` — A MaterialVariant instance that matches parameters.

### MaterialService:SetBaseMaterialOverride

Set a [`Class.MaterialVariant`](MaterialVariant.md) name that overrides a built-in material.

Set a [`Class.MaterialVariant`](MaterialVariant.md) name that overrides a built-in material.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Material

**Parameters**

- `material` (`Material`) — The Material type to be changed.
- `name` (`string`) — Name of the MaterialVariant object.

**Returns**

- `()`
