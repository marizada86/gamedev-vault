---
title: "Folder"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Folder.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Folder.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Folder
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1c3846cfb2c2b327c9346ec2eed68e6b8f3c24881b64e5642e18806517b44eb8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Folder

A simple container used to hold and organize Roblox instances.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Descendants:** GeneratedFolder

## Description

A simple container used to hold and organize Roblox instances. Unlike other
container classes like [`Class.Model`](Model.md), a folder generally offers no additional
functionality. Folders behave the same way as folders in a computer file
system, meaning they can also be parented to each other.

###### Usage in UI Hierarchies

Each [`Class.Folder`](Folder.md) in your UI hierarchy can define its own [`Class.UILayout`](UILayout.md)
([`Class.UIListLayout`](UIListLayout.md), [`Class.UIGridLayout`](UIGridLayout.md), [`Class.UIPageLayout`](UIPageLayout.md),
[`Class.UITableLayout`](UITableLayout.md)), or use a default position-based layout. For example,
you can set up a [`Class.Frame`](Frame.md) with multiple [`Class.Folder`](Folder.md) children, each
with a different [`Class.UILayout`](UILayout.md) type. Additionally, [`Class.Folder`](Folder.md) contents
are exempt from the effects of a [`Class.UILayout`](UILayout.md) sibling.
