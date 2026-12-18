---
title: "Web export JavaScript reference"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/platform/web/html5_shell_classref.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/platform/web/html5_shell_classref.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/platform/web/html5_shell_classref.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 05a513bb6cda9113f480d930d5b9f9af76c61ac16f6db086738eede821a835dd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Web export JavaScript reference

Projects exported for the Web expose the :js`Engine` class to the JavaScript environment, that allows
fine control over the engine's start-up process.

This API is built in an asynchronous manner and requires basic understanding
of [Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises).

## Engine

The `Engine` class provides methods for loading and starting exported projects on the Web. For default export
settings, this is already part of the exported HTML page. To understand practical use of the `Engine` class,
see [Custom HTML page for Web export](customizing_html5_shell.md).

### Static Methods

| Promise | :js`load` **(** string basePath *[, number size=0 ]* **)** |
| --- | --- |
| void | :js`unload` **(** **)** |
| boolean | :js`isWebGLAvailable` **(** *[ number majorVersion=1 ]* **)** |
| boolean | :js`isFetchAvailable` **(** **)** |
| boolean | :js`isSecureContext` **(** **)** |
| boolean | :js`isCrossOriginIsolated` **(** **)** |
| boolean | :js`isSharedArrayBufferAvailable` **(** **)** |
| boolean | :js`isAudioWorkletAvailable` **(** **)** |
| Array.<string> | :js`getMissingFeatures` **(** *[ Object supportedFeatures ]* **)** |

### Instance Methods

| Promise | :js`init` **(** *[ string basePath ]* **)** |
| --- | --- |
| Promise | :js`preloadFile` **(** string\\|ArrayBuffer file *[, string path ]* **)** |
| Promise | :js`start` **(** EngineConfig override **)** |
| Promise | :js`startGame` **(** EngineConfig override **)** |
| void | :js`copyToFS` **(** string path, ArrayBuffer buffer **)** |
| void | :js`requestQuit` **(** **)** |
| void | :js`forceQuit` **(** **)** |
| void | :js`addDebuggerSession` **(** MessagePort port **)** |
| Promise | :js`installServiceWorker` **(** **)** |

## Engine configuration

An object used to configure the Engine instance based on godot export options, and to override those in custom HTML
templates if needed.

### Properties

| type | name |
| --- | --- |
| boolean | :js`unloadAfterInit` |
| HTMLCanvasElement | :js`canvas` |
| string | :js`executable` |
| string | :js`mainPack` |
| string | :js`locale` |
| number | :js`canvasResizePolicy` |
| Array.<string> | :js`args` |
| boolean | :js`focusCanvas` |
| boolean | :js`experimentalVK` |
| string | :js`serviceWorker` |
| MessagePort | :js`debugPort` |
| number | :js`pid` |
| function | :js`onExecute` |
| function | :js`onTerminatePID` |
| function | :js`onExit` |
| function | :js`onProgress` |
| function | :js`onPrint` |
| function | :js`onPrintError` |

