---
title: "SelectionHighlightManager"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SelectionHighlightManager.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SelectionHighlightManager.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SelectionHighlightManager
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5158e23b0a32eab89e37b01d0289aadb8deeeb0f6cc1a5873d3920e55ef09463
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SelectionHighlightManager

Studio service that draws selection outline highlights for the local user's
selection and for Team Create collaborators' selections.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

Studio-only service; not intended for experience scripts. Manages the
selection outline highlights shown in the viewport. It tracks the
[`Class.Selection`](Selection.md) service and, for each selected instance, creates a highlight
with color and thickness matching the current selection style. Highlights are
applied to [`Class.PVInstance`](PVInstance.md) objects (excluding the [`Class.Workspace`](Workspace.md) itself)
and recurse into [`Class.Folder`](Folder.md) and [`Class.BasePart`](BasePart.md) containers that have
highlightable descendants; selected [`Class.GuiBase2d`](GuiBase2d.md) UI objects are outlined
with a drawn rectangle.

In Team Create, the service also renders other collaborators' selections using
each collaborator's assigned color, and removes them when a collaborator goes
idle or when a user toggles collaborator selection highlights off.
