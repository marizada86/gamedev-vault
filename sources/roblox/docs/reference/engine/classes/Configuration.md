---
title: "Configuration"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Configuration.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Configuration.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Configuration
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 11ce2183c513ad504065815981ed8e67bb6607f56af81b3f5c6a6272b5f47c33
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Configuration

A container object designed to hold value objects. Makes values used in
[`Tools`](Tool.md) or any model using [`Scripts`](Script.md) more accessible.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

The `Configuration` object is a container object. It's designed to hold value
objects to make their values more accessible to [`Tools`](Tool.md) or any
model that uses [`Scripts`](Script.md).

#### How does the Configuration object work?

The `Configuration` object is just a container and does not automatically
offer any additional functionality to a [`Class.Folder`](Folder.md).

Configurations should hold value objects ([`Class.BrickColorValue`](BrickColorValue.md),
[`Class.NumberValue`](NumberValue.md), [`Class.IntValue`](IntValue.md), [`Class.ObjectValue`](ObjectValue.md), etc.). These value
objects should be read by the [`Class.Script`](Script.md) or [`Class.LocalScript`](LocalScript.md) associated
with the configuration to determine constants such as damage, speed, or color.

For example, a script might include a damage variable:

```lua
local damage = 10
```

With a `Configuration` object, that code becomes:

```lua
local configuration = tool:FindFirstChildWhichIsA("Configuration", true)
damage = configuration:FindFirstChild("Damage").Value -- a NumberValue
```

The `Configuration` object is intended to be placed inside a [`Class.BasePart`](BasePart.md)
in a [`Class.Model`](Model.md) or [`Class.Tool`](Tool.md). You can then edit its values in the Roblox
Studio Properties window rather than having to update the code.

Typically, you would place the script within the same model or tool as the
configuration, so you would have some confidence that the configuration
existed and had certain values. If you fetch the configuration from an outside
script, you should program more defensively, with `if` statements to check
that the configuration and values exist and fallback values in the event that
the `Find()` methods fail.

#### Why should I use the Configuration object?

Configurations can be convenient for tools and models that you want to use
across a range of games or distribute in the Creator Store. The object makes
it clear that all variables for the tool or model can be found in this one
place, and other creators can make changes without having to modify your code.

For variables that you only want to use within a single game and that you want
the flexibility to tune without publishing your experience, see
[Experience configs](../../../production/configs.md).
