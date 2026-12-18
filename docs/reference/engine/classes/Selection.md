---
title: "Selection"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Selection.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Selection.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Selection
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 87c1d63ea5c1a6f547fc2f5d6888c7f8095a4825fcf050e1a2ec3fd9f0ab4bf3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Selection

The Selection service controls the [`Instances`](Instance.md) that are
selected in Roblox Studio.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service
- **Code samples:** Selection1

## Description

The Selection service controls the [`Instances`](Instance.md) that are
selected in Roblox Studio.

This service is particularly useful when developing [`Plugins`](Plugin.md), as
it allows the developer to access and manipulate the current selection.

Currently selected [`Instances`](Instance.md) can be obtained and set using
the [`Class.Selection:Get()`](Selection.md) and [`Class.Selection:Set()`](Selection.md) functions. The
[`Class.Selection.SelectionChanged`](Selection.md) event fires whenever the current selection
changes.

For more information on using [`Class.Selection`](Selection.md) and [`Plugins`](Plugin.md),
see [`Class.Plugin`](Plugin.md).

Selection is also often used in the command bar, to set hidden properties or
run functions for selected [`Instances`](Instance.md).

Note this class only applies to Roblox Studio and has no applicability to
games.

## Properties

### Selection.SelectionThickness

The thickness of the selection highlight outline drawn around selected
[`Instances`](Instance.md) in Roblox Studio's viewport.

The thickness of the selection highlight outline drawn around selected
[`Instances`](Instance.md) in Roblox Studio's viewport.

This read-only property returns the current outline thickness as a float.
The default value is `0.02`. The value is controlled by Roblox Studio and
cannot be changed through the scripting API.

This property can be read in [`Plugins`](Plugin.md) to query the current
selection visualization setting, such as when drawing custom overlays that
need to match the built-in selection appearance.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

## Methods

### Selection:Add

Adds the given [`Instances`](Instance.md) to the current selection in
Roblox Studio.

Adds the [`Instances`](Instance.md) in the given array to the current
selection. [`Instances`](Instance.md) that are already selected remain
selected.

Calling this function fires the [`Class.Selection.SelectionChanged`](Selection.md) event
if any new [`Instances`](Instance.md) are added to the selection.

Note this function can only be used in [`Plugins`](Plugin.md) or the
command bar. For setting the selection to an entirely new set of
instances, see [`Class.Selection:Set()`](Selection.md). For removing instances from the
current selection, see [`Class.Selection:Remove()`](Selection.md).

- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `instancesToAdd` (`Instances`) — An array of [`Instances`](Instance.md) to add to the current selection.

**Returns**

- `()`

### Selection:Get

Returns an array of currently selected [`Instances`](Instance.md) in
Roblox Studio.

Returns an array of currently selected [`Instances`](Instance.md) in
Roblox Studio.

If no [`Instances`](Instance.md) are selected, the array returned will be
empty. This function can be used in conjunction with the
[`Class.Selection.SelectionChanged`](Selection.md) event to get the selection whenever it
changes.

Note, this function can only be used in [`Plugins`](Plugin.md) or the
command line.

For changing the current selection, please see [`Class.Selection:Set()`](Selection.md).

- **Code samples:** Selection1, Selection-SelectionChanged1
- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `Instances` — An array of currently selected [`Instances`](Instance.md).

### Selection:Remove

Removes the given [`Instances`](Instance.md) from the current selection in
Roblox Studio.

Removes the [`Instances`](Instance.md) in the given array from the current
selection. [`Instances`](Instance.md) that are not currently selected are
ignored.

Calling this function fires the [`Class.Selection.SelectionChanged`](Selection.md) event
if any [`Instances`](Instance.md) are removed from the selection.

Note this function can only be used in [`Plugins`](Plugin.md) or the
command bar. For adding instances to the current selection, see
[`Class.Selection:Add()`](Selection.md). For replacing the selection entirely, see
[`Class.Selection:Set()`](Selection.md).

- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `instancesToRemove` (`Instances`) — An array of [`Instances`](Instance.md) to remove from the current selection.

**Returns**

- `()`

### Selection:Set

Sets the currently selected objects in Roblox Studio to
[`Instances`](Instance.md) in the given array.

Sets the currently selected objects in Roblox Studio to
[`Instances`](Instance.md) in the given array.

Calling this function will cause the [`Class.Selection.SelectionChanged`](Selection.md)
event to fire, unless the new selection set is identical to the previous
selection.

Note this function overwrites the existing selection. However, using
[`Class.Selection:Get()`](Selection.md) an [`Class.Instance`](Instance.md) can be added to the existing
selection like so:

- **Code samples:** SelectionSet1, Selection-Set
- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `selection` (`Instances`) — An array of [`Instances`](Instance.md) to set the current selection to.

**Returns**

- `()`

## Events

### Selection.SelectionChanged

Fires when the [`Instances`](Instance.md) selected in Roblox Studio
changes.

Fires when the [`Instances`](Instance.md) selected in Roblox Studio
changes.

Note this event does not give the new selection. Developers will need to
use the [`Class.Selection:Get()`](Selection.md) function to obtain the current selection.

Although this event can be used outside of plugins and the command bar, it
only applies to the selection in Roblox Studio and therefore has no
functionality outside of Studio.

To change the selection use the [`Class.Selection:Set()`](Selection.md) function.

- **Code samples:** Selection-SelectionChanged1
- **security:** None
- **capabilities:** Basic
