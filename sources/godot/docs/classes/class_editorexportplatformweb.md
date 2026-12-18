---
title: "EditorExportPlatformWeb"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorexportplatformweb.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorexportplatformweb.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorexportplatformweb.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: be56e63cab0951438393dd268a7776662a5f2370c6653843cbd6742218d40e12
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorExportPlatformWeb

**Inherits:** [EditorExportPlatform](class_editorexportplatform.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Exporter for the Web.

## Description

The Web exporter customizes how a web build is handled. In the editor's "Export" window, it is created when adding a new "Web" preset.

**Note:** Godot on Web is rendered inside a `<canvas>` tag. Normally, the canvas cannot be positioned or resized manually, but otherwise acts as the main [Window](class_window.md) of the application.

## Tutorials

- [Exporting for the Web](../tutorials/export/exporting_for_web.md)

- [Web documentation index](../tutorials/platform/web/index.md)

## Properties

| [String](class_string.md) | [custom_template/debug](class_editorexportplatformweb.md) |
| --- | --- |
| [String](class_string.md) | [custom_template/release](class_editorexportplatformweb.md) |
| [int](class_int.md) | [html/canvas_resize_policy](class_editorexportplatformweb.md) |
| [String](class_string.md) | [html/custom_html_shell](class_editorexportplatformweb.md) |
| [bool](class_bool.md) | [html/experimental_virtual_keyboard](class_editorexportplatformweb.md) |
| [bool](class_bool.md) | [html/export_icon](class_editorexportplatformweb.md) |
| [bool](class_bool.md) | [html/focus_canvas_on_start](class_editorexportplatformweb.md) |
| [String](class_string.md) | [html/head_include](class_editorexportplatformweb.md) |
| [Color](class_color.md) | [progressive_web_app/background_color](class_editorexportplatformweb.md) |
| [int](class_int.md) | [progressive_web_app/display](class_editorexportplatformweb.md) |
| [bool](class_bool.md) | [progressive_web_app/enabled](class_editorexportplatformweb.md) |
| [bool](class_bool.md) | [progressive_web_app/ensure_cross_origin_isolation_headers](class_editorexportplatformweb.md) |
| [String](class_string.md) | [progressive_web_app/icon_144x144](class_editorexportplatformweb.md) |
| [String](class_string.md) | [progressive_web_app/icon_180x180](class_editorexportplatformweb.md) |
| [String](class_string.md) | [progressive_web_app/icon_512x512](class_editorexportplatformweb.md) |
| [String](class_string.md) | [progressive_web_app/offline_page](class_editorexportplatformweb.md) |
| [int](class_int.md) | [progressive_web_app/orientation](class_editorexportplatformweb.md) |
| [int](class_int.md) | [threads/emscripten_pool_size](class_editorexportplatformweb.md) |
| [int](class_int.md) | [threads/godot_pool_size](class_editorexportplatformweb.md) |
| [bool](class_bool.md) | [variant/extensions_support](class_editorexportplatformweb.md) |
| [bool](class_bool.md) | [variant/thread_support](class_editorexportplatformweb.md) |
| [bool](class_bool.md) | [vram_texture_compression/for_desktop](class_editorexportplatformweb.md) |
| [bool](class_bool.md) | [vram_texture_compression/for_mobile](class_editorexportplatformweb.md) |

----

## Property Descriptions

[String](class_string.md) **custom_template/debug** [🔗](class_editorexportplatformweb.md)

File path to the custom export template used for debug builds. If left empty, the default template is used.

----

[String](class_string.md) **custom_template/release** [🔗](class_editorexportplatformweb.md)

File path to the custom export template used for release builds. If left empty, the default template is used.

----

[int](class_int.md) **html/canvas_resize_policy** [🔗](class_editorexportplatformweb.md)

Determines how the canvas should be resized by Godot.

- **None:** The canvas is not automatically resized.

- **Project:** The size of the canvas is dependent on the [ProjectSettings](class_projectsettings.md).

- **Adaptive:** The canvas is automatically resized to fit as much of the web page as possible.

----

[String](class_string.md) **html/custom_html_shell** [🔗](class_editorexportplatformweb.md)

The custom HTML page that wraps the exported web build. If left empty, the default HTML shell is used.

For more information, see the [Customizing HTML5 Shell](../tutorials/platform/web/customizing_html5_shell.md) tutorial.

----

[bool](class_bool.md) **html/experimental_virtual_keyboard** [🔗](class_editorexportplatformweb.md)

**Experimental:** This property may be changed or removed in future versions.

If `true`, embeds support for a virtual keyboard into the web page, which is shown when necessary on touchscreen devices.

----

[bool](class_bool.md) **html/export_icon** [🔗](class_editorexportplatformweb.md)

If `true`, the project icon will be used as the favicon for this application's web page.

----

[bool](class_bool.md) **html/focus_canvas_on_start** [🔗](class_editorexportplatformweb.md)

If `true`, the canvas will be focused as soon as the application is loaded, if the browser window is already in focus.

----

[String](class_string.md) **html/head_include** [🔗](class_editorexportplatformweb.md)

Additional HTML tags to include inside the `<head>`, such as `<meta>` tags.

**Note:** You do not need to add a `<title>` tag, as it is automatically included based on the project's name.

----

[Color](class_color.md) **progressive_web_app/background_color** [🔗](class_editorexportplatformweb.md)

The background color used behind the web application.

----

[int](class_int.md) **progressive_web_app/display** [🔗](class_editorexportplatformweb.md)

The [display mode](https://developer.mozilla.org/en-US/docs/Web/Manifest/display/) to use for this progressive web application. Different browsers and platforms may not behave the same.

- **Fullscreen:** Displays the app in fullscreen and hides all of the browser's UI elements.

- **Standalone:** Displays the app in a separate window and hides all of the browser's UI elements.

- **Minimal UI:** Displays the app in a separate window and only shows the browser's UI elements for navigation.

- **Browser:** Displays the app as a normal web page.

----

[bool](class_bool.md) **progressive_web_app/enabled** [🔗](class_editorexportplatformweb.md)

If `true`, turns this web build into a [progressive web application](https://en.wikipedia.org/wiki/Progressive_web_app) (PWA).

----

[bool](class_bool.md) **progressive_web_app/ensure_cross_origin_isolation_headers** [🔗](class_editorexportplatformweb.md)

When enabled, the progressive web app will make sure that each request has cross-origin isolation headers (COEP/COOP).

This can simplify the setup to serve the exported game.

----

[String](class_string.md) **progressive_web_app/icon_144x144** [🔗](class_editorexportplatformweb.md)

File path to the smallest icon for this web application. If not defined, defaults to the project icon.

**Note:** If the icon is not 144×144, it will be automatically resized for the final build.

----

[String](class_string.md) **progressive_web_app/icon_180x180** [🔗](class_editorexportplatformweb.md)

File path to the small icon for this web application. If not defined, defaults to the project icon.

**Note:** If the icon is not 180×180, it will be automatically resized for the final build.

----

[String](class_string.md) **progressive_web_app/icon_512x512** [🔗](class_editorexportplatformweb.md)

File path to the largest icon for this web application. If not defined, defaults to the project icon.

**Note:** If the icon is not 512×512, it will be automatically resized for the final build.

----

[String](class_string.md) **progressive_web_app/offline_page** [🔗](class_editorexportplatformweb.md)

The page to display, should the server hosting the page not be available. This page is saved in the client's machine.

----

[int](class_int.md) **progressive_web_app/orientation** [🔗](class_editorexportplatformweb.md)

The orientation to use when the web application is run through a mobile device.

- **Any:** No orientation is forced.

- **Landscape:** Forces a horizontal layout (wider than it is taller).

- **Portrait:** Forces a vertical layout (taller than it is wider).

----

[int](class_int.md) **threads/emscripten_pool_size** [🔗](class_editorexportplatformweb.md)

The number of threads that emscripten will allocate at startup. A smaller value will allocate fewer threads and consume fewer system resources, but you may run the risk of running out of threads in the pool and needing to allocate more threads at run time which may cause a deadlock.

**Note:** Some browsers have a hard cap on the number of threads that can be allocated, so it is best to be cautious and keep this number low.

----

[int](class_int.md) **threads/godot_pool_size** [🔗](class_editorexportplatformweb.md)

Override for the default size of the [WorkerThreadPool](class_workerthreadpool.md). This setting is used when [ProjectSettings.threading/worker_pool/max_threads](class_projectsettings.md) size is set to `-1` (which it is by default). This size must be smaller than [threads/emscripten_pool_size](class_editorexportplatformweb.md) otherwise deadlocks may occur.

When using threads, this size needs to be large enough to accommodate features that rely on having a dedicated thread like [ProjectSettings.physics/2d/run_on_separate_thread](class_projectsettings.md) or [ProjectSettings.rendering/driver/threads/thread_model](class_projectsettings.md). In general, it is best to ensure that this is at least `4` and is at least `2` or `3` less than [threads/emscripten_pool_size](class_editorexportplatformweb.md).

----

[bool](class_bool.md) **variant/extensions_support** [🔗](class_editorexportplatformweb.md)

If `true` enables [GDExtension](class_gdextension.md) support for this web build.

----

[bool](class_bool.md) **variant/thread_support** [🔗](class_editorexportplatformweb.md)

If `true`, the exported game will support threads. It requires [a "cross-origin isolated" website](https://web.dev/articles/coop-coep), which may be difficult to set up and is limited for security reasons (such as not being able to communicate with third-party websites).

If `false`, the exported game will not support threads. As a result, it is more prone to performance and audio issues, but will only require to be run on an HTTPS website.

----

[bool](class_bool.md) **vram_texture_compression/for_desktop** [🔗](class_editorexportplatformweb.md)

If `true`, allows textures to be optimized for desktop through the S3TC/BPTC algorithm.

----

[bool](class_bool.md) **vram_texture_compression/for_mobile** [🔗](class_editorexportplatformweb.md)

If `true` allows textures to be optimized for mobile through the ETC2/ASTC algorithm.
