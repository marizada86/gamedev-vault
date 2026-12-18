---
title: "StudioTheme"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StudioTheme.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StudioTheme.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StudioTheme
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8caffe4c84129f3855cd3a484d18601b6faab8fc83bf18746c01df84ffda1fe7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StudioTheme

A collection of colors that make up a Roblox Studio theme, letting a plugin
query the color of a Studio UI element for the theme the user currently has
active.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

A **StudioTheme** represents one of Roblox Studio's UI color themes, such as
the built-in **Light** and **Dark** themes, as a palette of colors loaded from
the theme's definition. Each color is identified by a
[`Enum.StudioStyleGuideColor`](../enums/StudioStyleGuideColor.md) element (the UI element) together with a
[`Enum.StudioStyleGuideModifier`](../enums/StudioStyleGuideModifier.md) (the element's state, which defaults to
`Default`), so a plugin can match its appearance to whichever theme the user
currently has active.

Access the currently active theme through [`Class.Studio.Theme`](Studio.md), then call
[`Class.StudioTheme:GetColor()`](StudioTheme.md) to look up an individual color:

```lua
local theme = settings().Studio.Theme
local color = theme:GetColor(Enum.StudioStyleGuideColor.MainBackground)
```

Because a user can switch the active theme at any time, listen for
[`Class.Studio.ThemeChanged`](Studio.md) to refresh your plugin's colors when the theme
changes.

## Methods

### StudioTheme:GetColor

Returns the color corresponding to the arguments provided.

The **GetColor()** function returns the [`Datatype.Color3`](../datatypes/Color3.md) corresponding to
the arguments provided. For instance, if you would like to get the
[`Datatype.Color3`](../datatypes/Color3.md) of the Studio "MainButton" when it's **disabled**, you
can use the following code:

```lua
settings().Studio.Theme:GetColor(Enum.StudioStyleGuideColor.MainButton, Enum.StudioStyleGuideModifier.Disabled)
```

See the [`Enum.StudioStyleGuideColor`](../enums/StudioStyleGuideColor.md) reference for a list of Studio
elements and [`Enum.StudioStyleGuideModifier`](../enums/StudioStyleGuideModifier.md) for a list of modifiers.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `styleguideitem` (`StudioStyleGuideColor`) — The element you want to get the theme color for.
- `modifier` (`StudioStyleGuideModifier`, default `Default`) — The modifier you want to place on the `StyleGuideColor` element.

**Returns**

- `Color3` — The corresponding Color3 theme value.
