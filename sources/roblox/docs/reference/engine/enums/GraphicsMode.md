---
title: "GraphicsMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/GraphicsMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/GraphicsMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/GraphicsMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 674b9729c0cff302a21250b203b646f8e66d34bd4bb9ece70fd2c4d12536d86e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GraphicsMode

Used to set the graphics API that Roblox uses to render the game.

- **Kind:** enum

## Description

Used to set the graphics API that Roblox uses to render the game.

## Items

- **Automatic** (value 1) — Roblox will automatically decide what graphics mode to use, depending on what best suits your device's specifications.
- **Direct3D11** (value 2) — Direct3D Version 11 (Microsoft).
- **OpenGL** (value 4) — OpenGL (Khronos Group).
- **Metal** (value 5) — Metal (Apple).
- **Vulkan** (value 6) — Vulkan (Khronos Group).
- **NoGraphics** (value 9) — Game will not be rendered, and instead a _Diagnostics_ window is rendered on screen.
