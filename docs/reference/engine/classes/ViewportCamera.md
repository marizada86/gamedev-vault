---
title: "ViewportCamera"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ViewportCamera.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ViewportCamera.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ViewportCamera
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 56587dbfb376d230b5d52ca59ff321be7723530350511740e01def047025fa68
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ViewportCamera

A [`Class.Camera`](Camera.md) that replicates and is saved as authored content, for use
with [`ViewportFrames`](ViewportFrame.md) or as a ThumbnailCamera.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Camera

## Description

`ViewportCamera` is a [`Class.Camera`](Camera.md) intended for cameras that you set up at
design time, such as a camera assigned to [`Class.ViewportFrame.CurrentCamera`](ViewportFrame.md)
or a `ThumbnailCamera` inside a [`Class.Model`](Model.md). It has the same properties,
methods, and events as [`Class.Camera`](Camera.md), but unlike [`Class.Camera`](Camera.md) it
replicates, so it works as expected in Team Create and when replicated from
the server to clients.

Use a [`Class.Camera`](Camera.md) for the camera that renders the 3D world, accessible
through [`Class.Workspace.CurrentCamera`](Workspace.md). Use a `ViewportCamera` for any other
camera that you author and want saved with the place.

###### Autoupgrade behavior

When you paste copied content containing a [`Class.Camera`](Camera.md) in Studio, any
Cameras are automatically converted into `ViewportCamera`s with the same
properties. This is to facilitate the common workflow of setting up a camera
by positioning the main workspace camera, and then copy-pasting that camera.
