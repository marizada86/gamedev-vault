---
title: "JavaScriptBridge"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_javascriptbridge.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_javascriptbridge.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_javascriptbridge.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d4302b4248a8b27016cbea3e6527487589a35546a7a033a883444bab51b4308e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# JavaScriptBridge

**Inherits:** [Object](class_object.md)

Singleton that connects the engine with the browser's JavaScript context in Web export.

## Description

The JavaScriptBridge singleton is implemented only in the Web export. It's used to access the browser's JavaScript context. This allows interaction with embedding pages or calling third-party JavaScript APIs.

**Note:** This singleton can be disabled at build-time to improve security. By default, the JavaScriptBridge singleton is enabled. Official export templates also have the JavaScriptBridge singleton enabled. See [Compiling for the Web](../engine_details/development/compiling/compiling_for_web.md) in the documentation for more information.

## Tutorials

- [The JavaScriptBridge singleton](../tutorials/platform/web/javascript_bridge.md)

## Methods

| [JavaScriptObject](class_javascriptobject.md) | [create_callback](class_javascriptbridge.md)(callable\: [Callable](class_callable.md)) |
| --- | --- |
| [Variant](class_variant.md) | [create_object](class_javascriptbridge.md)(object\: [String](class_string.md), ...) \|vararg\| |
| \|void\| | [download_buffer](class_javascriptbridge.md)(buffer\: [PackedByteArray](class_packedbytearray.md), name\: [String](class_string.md), mime\: [String](class_string.md) = "application/octet-stream") |
| [Variant](class_variant.md) | [eval](class_javascriptbridge.md)(code\: [String](class_string.md), use_global_execution_context\: [bool](class_bool.md) = false) |
| \|void\| | [force_fs_sync](class_javascriptbridge.md)() |
| [JavaScriptObject](class_javascriptobject.md) | [get_interface](class_javascriptbridge.md)(interface\: [String](class_string.md)) |
| [bool](class_bool.md) | [is_js_buffer](class_javascriptbridge.md)(javascript_object\: [JavaScriptObject](class_javascriptobject.md)) |
| [PackedByteArray](class_packedbytearray.md) | [js_buffer_to_packed_byte_array](class_javascriptbridge.md)(javascript_buffer\: [JavaScriptObject](class_javascriptobject.md)) |
| [bool](class_bool.md) | [pwa_needs_update](class_javascriptbridge.md)() \|const\| |
| [Error](class_@globalscope.md) | [pwa_update](class_javascriptbridge.md)() |

----

## Signals

**pwa_update_available**() [🔗](class_javascriptbridge.md)

Emitted when an update for this progressive web app has been detected but is waiting to be activated because a previous version is active. See [pwa_update()](class_javascriptbridge.md) to force the update to take place immediately.

----

## Method Descriptions

[JavaScriptObject](class_javascriptobject.md) **create_callback**(callable\: [Callable](class_callable.md)) [🔗](class_javascriptbridge.md)

Creates a reference to a [Callable](class_callable.md) that can be used as a callback by JavaScript. The reference must be kept until the callback happens, or it won't be called at all. See [JavaScriptObject](class_javascriptobject.md) for usage.

**Note:** The callback function must take exactly one [Array](class_array.md) argument, which is going to be the JavaScript [arguments object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments) converted to an array.

----

[Variant](class_variant.md) **create_object**(object\: [String](class_string.md), ...) |vararg| [🔗](class_javascriptbridge.md)

Creates a new JavaScript object using the `new` constructor. The `object` must a valid property of the JavaScript `window`. See [JavaScriptObject](class_javascriptobject.md) for usage.

----

|void| **download_buffer**(buffer\: [PackedByteArray](class_packedbytearray.md), name\: [String](class_string.md), mime\: [String](class_string.md) = "application/octet-stream") [🔗](class_javascriptbridge.md)

Prompts the user to download a file containing the specified `buffer`. The file will have the given `name` and `mime` type.

**Note:** The browser may override the [MIME type](https://en.wikipedia.org/wiki/Media_type) provided based on the file `name`'s extension.

**Note:** Browsers might block the download if [download_buffer()](class_javascriptbridge.md) is not being called from a user interaction (e.g. button click).

**Note:** Browsers might ask the user for permission or block the download if multiple download requests are made in a quick succession.

----

[Variant](class_variant.md) **eval**(code\: [String](class_string.md), use_global_execution_context\: [bool](class_bool.md) = false) [🔗](class_javascriptbridge.md)

Execute the string `code` as JavaScript code within the browser window. This is a call to the actual global JavaScript function `eval()`.

If `use_global_execution_context` is `true`, the code will be evaluated in the global execution context. Otherwise, it is evaluated in the execution context of a function within the engine's runtime environment.

----

|void| **force_fs_sync**() [🔗](class_javascriptbridge.md)

Force synchronization of the persistent file system (when enabled).

**Note:** This is only useful for modules or extensions that can't use [FileAccess](class_fileaccess.md) to write files.

----

[JavaScriptObject](class_javascriptobject.md) **get_interface**(interface\: [String](class_string.md)) [🔗](class_javascriptbridge.md)

Returns an interface to a JavaScript object that can be used by scripts. The `interface` must be a valid property of the JavaScript `window`. The callback must accept a single [Array](class_array.md) argument, which will contain the JavaScript `arguments`. See [JavaScriptObject](class_javascriptobject.md) for usage.

----

[bool](class_bool.md) **is_js_buffer**(javascript_object\: [JavaScriptObject](class_javascriptobject.md)) [🔗](class_javascriptbridge.md)

Returns `true` if the given `javascript_object` is of type [ArrayBuffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer), [DataView](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView), or one of the many [typed array objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray).

----

[PackedByteArray](class_packedbytearray.md) **js_buffer_to_packed_byte_array**(javascript_buffer\: [JavaScriptObject](class_javascriptobject.md)) [🔗](class_javascriptbridge.md)

Returns a copy of `javascript_buffer`'s contents as a [PackedByteArray](class_packedbytearray.md). See also [is_js_buffer()](class_javascriptbridge.md).

----

[bool](class_bool.md) **pwa_needs_update**() |const| [🔗](class_javascriptbridge.md)

Returns `true` if a new version of the progressive web app is waiting to be activated.

**Note:** Only relevant when exported as a Progressive Web App.

----

[Error](class_@globalscope.md) **pwa_update**() [🔗](class_javascriptbridge.md)

Performs the live update of the progressive web app. Forcing the new version to be installed and the page to be reloaded.

**Note:** Your application will be **reloaded in all browser tabs**.

**Note:** Only relevant when exported as a Progressive Web App and [pwa_needs_update()](class_javascriptbridge.md) returns `true`.
