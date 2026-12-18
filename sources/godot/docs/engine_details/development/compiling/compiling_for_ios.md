---
title: "Compiling for iOS"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/compiling/compiling_for_ios.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/compiling/compiling_for_ios.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/compiling/compiling_for_ios.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 06cb5b5d20bae8d871b310812d64754817e885f3a31201b593e6b397c15717c8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Compiling for iOS

> **See also**
> This page describes how to compile iOS export template binaries from source.
> If you're looking to export your project to iOS instead, read [Exporting for iOS](../../../tutorials/export/exporting_for_ios.md).

## Requirements

- [Python 3.10+](https://www.python.org/downloads/macos/).

  - If using Python 3.10 to 3.13, also run `pip install --user zstandard` to install Zstandard support for Python.
    This is not required on Python 3.14 and above, which include Zstandard support by default.

- [SCons 4.4+](https://scons.org/pages/download.html) build system.
- [Xcode](https://apps.apple.com/us/app/xcode/id497799835).
    - Launch Xcode once and install iOS support. If you have already launched
      Xcode and need to install iOS support, go to *Xcode -> Settings... -> Platforms*.
    - Go to *Xcode -> Settings... -> Locations -> Command Line Tools* and select
      an installed version. Even if one is already selected, re-select it.
-  Download and follow README instructions to build a static `.xcframework`
   from the [MoltenVK SDK](https://github.com/KhronosGroup/MoltenVK#fetching-moltenvk-source-code).

> **Note**
> If you have [Homebrew](https://brew.sh/) installed, you can easily
>
> install SCons using the following command:
>
>
>
> ```
> brew install scons
> ```
>
> Installing Homebrew will also fetch the Command Line Tools
> for Xcode automatically if you don't have them already.
>
> Similarly, if you have [MacPorts](https://www.macports.org/)
> installed, you can easily install SCons using the
> following command:
>
>
>
> ```
> sudo port install scons
> ```
>

> **See also**
> To get the Godot source code for compiling, see
>
>
> For a general overview of SCons usage for Godot, see
> [Introduction to the buildsystem](introduction_to_the_buildsystem.md).

## Compiling

Open a Terminal, go to the root folder of the engine source code and type
the following to compile a debug build:

```
scons platform=ios target=template_debug generate_bundle=yes
```

To compile a release build:

```
scons platform=ios target=template_release generate_bundle=yes
```

To create an Xcode project like in the official builds, you need to use the
template located in `misc/dist/apple_embedded_xcode`. The release and debug libraries
should be placed in `libgodot.ios.debug.xcframework` and
`libgodot.ios.release.xcframework` respectively. Camera module libraries
should be placed in `libgodot_camera.ios.debug.xcframework` and
`libgodot_camera.ios.release.xcframework`. This process can be automated
by using the `generate_bundle=yes` option on the *last* SCons command used to
build export templates (so that all binaries can be included).

The MoltenVK static `.xcframework` folder must also be placed in the
`apple_embedded_xcode` folder once it has been created. MoltenVK is always statically
linked on iOS; there is no dynamic linking option available, unlike macOS.

> **Warning**
> The iOS simulator only supports the `Compatibility` renderer.
>
> Apple Silicon Macs can run iOS apps natively, so you can run exported iOS projects
> directly on an Apple Silicon Mac without iOS simulator limitations.

## Run

To run on a device, follow these instructions:
[Exporting for iOS](../../../tutorials/export/exporting_for_ios.md).

iOS exports can run directly on an Apple Silicon Mac. To run exported iOS project
on Mac, open exported project in Xcode and select `My Mac` in the `Run Destinations`
dropdown.

## Troubleshooting

### Fatal error: 'cstdint' file not found

If you get a compilation error of this form early on, it's likely because
the Xcode command line tools installation needs to be repaired after
a macOS or Xcode update:

```
./core/typedefs.h:45:10: fatal error: 'cstdint' file not found
45 | #include <cstdint>
   |          ^~~~~~~~~
```

Run these two commands to reinstall Xcode command line tools
(enter your administrator password as needed):

```
sudo rm -rf /Library/Developer/CommandLineTools
sudo xcode-select --install
```

If it still does not work, try updating Xcode from the Mac App Store and try again.
