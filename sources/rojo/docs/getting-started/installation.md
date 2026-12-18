---
title: "Installation"
tags:
  - rojo
roles:
  - miyazaki
vault_kind: guide
vault_source: rojo-rbx/rojo.space
vault_source_path: docs/getting-started/installation.mdx
vault_source_url: https://github.com/rojo-rbx/rojo.space/blob/8dbffe025b928e2ff62969b386813a88b5eb593f/docs/getting-started/installation.mdx
vault_page_url: https://rojo.space/docs/getting-started/installation
vault_commit: 8dbffe025b928e2ff62969b386813a88b5eb593f
vault_license: "MIT"
vault_attribution: "Copyright (c) 2021 Lucien Greathouse"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7f563cdb2794c0a1395904bd9d09f71a9a7ef14cae49ad5320ed264b3eb3bb5b
vault_modified: "frontmatter replaced by provenance block; Docusaurus/JSX scaffolding (imports, tabs, embeds) removed or flattened; local images replaced by a marker; prose kept verbatim"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Rojo project or its maintainers."
---
# Installation

There are two supported ways to install Rojo:

**VS Code**

If you use Visual Studio Code, you can install [the Rojo VS Code extension][extension], which allows for both halves of Rojo to work within Visual Studio Code, with a nifty UI to sync files and start/stop the Rojo server!

:::info
The VS Code extension does not add `rojo` to your system PATH. In order to use Rojo from the terminal, you'll need to install the CLI separately.
:::

[extension]: https://marketplace.visualstudio.com/items?itemName=evaera.vscode-rojo

**CLI**

Rojo has two pieces that need to be installed:

- The Server
- The Roblox Studio plugin

## Installing the Server

**With Rokit**

[Rokit] is our in-house toolchain manager that is useful for managing tools like Rojo for Roblox projects. To install it, follow these [instructions][rokit-installation-instructions].

To install the latest release of Rojo, run the following commands:

```bash
rokit add rojo-rbx/rojo
rokit install
```

[Rokit]: https://github.com/rojo-rbx/rokit
[rokit-installation-instructions]: https://github.com/rojo-rbx/rokit#installation

**From GitHub**

There are pre-built binaries available for Windows, macOS, and Linux from Rojo's [GitHub Releases page][rojo-releases].

The Rojo CLI must be run from the command line, like `cmd.exe` on Windows or `Terminal.app` on macOS. It's recommended that you put the Rojo CLI executable on your system `PATH` to make this easier.

**From crates.io**

It's also possible to install Rojo releases using [Rust](https://www.rust-lang.org/). This will compile Rojo from source and install it on your machine.

To install Rojo 7, use:

```sh
cargo install rojo --version ^7
```

## Installing the Plugin

**Using the CLI**

Once you've installed the Rojo server, you can use it to install or upgrade the Rojo plugin from the command line.

```bash
rojo plugin install
```

**From GitHub**

The Rojo plugin is available from Rojo's GitHub Releases page.

[Rojo GitHub Releases](https://github.com/rojo-rbx/rojo/releases)

:::info
Rojo has a separate plugin for each major version. Make sure you install the correct one!
:::

Download the attached `rbxm` file and put it into your Roblox Studio plugins folder. You can find that folder by pressing **Plugins Folder** from your Plugins toolbar in Roblox Studio:

*(image omitted: 'Plugins Folder' button in Roblox Studio)*

**From Roblox.com**

The Rojo plugin can be installed from Roblox.com.

[Rojo 7 Plugin on Roblox.com](https://www.roblox.com/library/13916111004/Rojo)

Press the 'Install' button on the plugin page to add it to Roblox Studio.

[rojo-releases]: https://github.com/rojo-rbx/rojo/releases
