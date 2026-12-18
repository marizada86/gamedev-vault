---
title: "InstanceAdornment"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/InstanceAdornment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/InstanceAdornment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/InstanceAdornment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bdbb8d0bde29827d1bdb3edc926aece41f69dc8dfe07a564d59531c4a3ceb5d2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InstanceAdornment

A base class for all objects that adorn [`Class.Instance`](Instance.md) classes.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GuiBase3d
- **Tags:** NotCreatable
- **Descendants:** SelectionBox

## Description

A base class for 3D GUI elements ([`Class.GuiBase3d`](GuiBase3d.md)) that adorn objects of the
[`Class.Instance`](Instance.md) class. Unlike [`Class.PartAdornment`](PartAdornment.md) and [`Class.PVAdornment`](PVAdornment.md),
whose adornee is restricted to a [`Class.BasePart`](BasePart.md) or [`Class.PVInstance`](PVInstance.md)
respectively, an [`Class.InstanceAdornment`](InstanceAdornment.md) can adorn any [`Class.Instance`](Instance.md) set
through its [`Class.InstanceAdornment.Adornee`](InstanceAdornment.md) property. Like other
[`Class.GuiBase3d`](GuiBase3d.md) objects, it renders in 3D relative to its adornee when it is
a descendant of the [`Class.Workspace`](Workspace.md) or another location where GUI objects
are rendered.

## Properties

### InstanceAdornment.Adornee

Which [`Class.Instance`](Instance.md) to adorn.

Since adornments are usually parented to some GUI, this property
determines which [`Class.Instance`](Instance.md) they are adorning. They render in 3D
positioned relative to the "adornee", not to their parent.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
