---
title: "Tracy"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/development/profiling/tracy.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/development/profiling/tracy.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/development/profiling/tracy.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: db6da89157846aa1df432b7ef186795741b91acf9813ab3b5a94ae5c86810836
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Tracy

> **See also**
> Please see the [tracing profiler instructions](index.md) for more information.
>

[Tracy](https://github.com/wolfpld/tracy) is an Open Source profiler that runs on a wide variety of platforms,
including Windows, Linux, and macOS. While it is primarily a tracing profiler,
it can also periodically sample data like a
[sampling profiler](index.md), giving some of the benefits
of both approaches.

## Build Godot with Tracy support

First, clone the latest version of the Tracy source code ("0.13.0" at the
time of writing) using Git:

```shell
git clone -b v0.13.0 --single-branch https://github.com/wolfpld/tracy.git
```

This will create a `tracy` directory - you can place this anywhere.

Next, build the release templates for your platform using `scons`, but adding
the `profiler=tracy profiler_path=path/to/tracy` arguments with the real path
to the `tracy` directory, as well as `debug_symbols=yes` to allow Tracy's
sampling features to work.

> **Note**
> You don't have to build release templates, you could also build debug
> templates, or even the editor. However, it's generally recommended to
> profile release templates, because that is the version your players will
> use, and it will perform differently than other types of builds.

For example, to build release templates for Windows:

```shell
scons platform=windows target=template_release debug_symbols=yes profiler=tracy profiler_path=path/to/tracy
```

## Get the Tracy "server"

In Tracy terminology, the application you are profiling is the "client", and
the one receiving the data is the "server".

If you are on Windows, you can download a pre-built `tracy-profiler.exe`
from the Tracy [releases page](https://github.com/wolfpld/tracy/releases).

However, if you're on Linux or macOS, you'll either need to find a pre-built
binary from a package manager (like `brew` or `nix`), or build it from
source yourself.

> **Note**
> If you do use a pre-built binary, be sure to use the same version that
> you used when building Godot.

### Build the Tracy server from source

In order to build Tracy, you'll need to install `cmake`, which can be
downloaded from the [CMake website](https://cmake.org/download/), or
possibly installed via a package manager (like `brew` or `nix`).

The full instructions for building Tracy from source can be found in the
[Tracy manual](https://github.com/wolfpld/tracy/releases/latest/download/tracy.pdf),
but here is the TL;DR:

```shell
# On Linux, Tracy uses Wayland by default, so if you use X11 add -DLEGACY=1
cmake -B profiler/build -S profiler -DCMAKE_BUILD_TYPE=Release
cmake --build profiler/build --config Release --parallel
```

This will place the binary at `tracy/profiler/build/tracy-profiler` or
`tracy/profiler/build/tracy-profiler.exe` (on Windows).

## Record a trace

Launch the Tracy server - you'll see something like this:

*[image not included]*

Press "connect". This will ensure tracy makes a connection immediately when
the game launches. If you forget to press "connect", Tracy will store system
events in RAM, which can quickly blow up your memory usage (see the
`TRACY_ON_DEMAND` documentation).

Now, export your game using the release templates you built above, and run it.
As soon as both are running, and you have pressed the "Connect" button in
Tracy, you'll see data coming in:

*[image not included]*

When you think you've gathered enough data, press the "Stop" button. If you
clicked somewhere and the box with the "Stop" button disappeared, you can
click the top-left most icon to bring it back.

## Examining the trace

Here are some of the basic controls:

- Zoom in/out with the mouse wheel
- Right click and drag to move forward/backward on the timeline
- In the top bar, click the left and right arrow buttons by "Frames" to move a single frame on the timeline

To learn more, see the
[Tracy manual](https://github.com/wolfpld/tracy/releases/latest/download/tracy.pdf).
