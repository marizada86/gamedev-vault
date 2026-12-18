---
title: "HumanoidController"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HumanoidController.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HumanoidController.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HumanoidController
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7e76f75deaede56f3aa64738f4e8f8fd62894a92fcc214646409971a31e8ce8f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HumanoidController

A [`Class.Controller`](Controller.md) held within [`Class.ControllerService`](ControllerService.md) that translates
player input into movement for the user's character [`Class.Humanoid`](Humanoid.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Controller
- **Code samples:** HumanoidController-Overview

## Description

A HumanoidController translates PlayerAction movements to the user's character
(specifically, their [`Class.Humanoid`](Humanoid.md)).

This object can be found inside of the [`Class.ControllerService`](ControllerService.md), via:
