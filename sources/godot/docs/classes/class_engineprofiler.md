---
title: "EngineProfiler"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_engineprofiler.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_engineprofiler.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_engineprofiler.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 20960cc3084a2ad52b3d904505c6d9ca288c82f3dc1619b5de679931f8826e02
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EngineProfiler

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Base class for creating custom profilers.

## Description

This class can be used to implement custom profilers that are able to interact with the engine and editor debugger.

See [EngineDebugger](class_enginedebugger.md) and [EditorDebuggerPlugin](class_editordebuggerplugin.md) for more information.

## Methods

| \|void\| | [_add_frame](class_engineprofiler.md)(data\: [Array](class_array.md)) \|virtual\| |
| --- | --- |
| \|void\| | [_tick](class_engineprofiler.md)(frame_time\: [float](class_float.md), process_time\: [float](class_float.md), physics_time\: [float](class_float.md), physics_frame_time\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_toggle](class_engineprofiler.md)(enable\: [bool](class_bool.md), options\: [Array](class_array.md)) \|virtual\| |

----

## Method Descriptions

|void| **_add_frame**(data\: [Array](class_array.md)) |virtual| [🔗](class_engineprofiler.md)

Called when data is added to profiler using [EngineDebugger.profiler_add_frame_data()](class_enginedebugger.md).

----

|void| **_tick**(frame_time\: [float](class_float.md), process_time\: [float](class_float.md), physics_time\: [float](class_float.md), physics_frame_time\: [float](class_float.md)) |virtual| [🔗](class_engineprofiler.md)

Called once every engine iteration when the profiler is active with information about the current frame. All time values are in seconds. Lower values represent faster processing times and are therefore considered better.

----

|void| **_toggle**(enable\: [bool](class_bool.md), options\: [Array](class_array.md)) |virtual| [🔗](class_engineprofiler.md)

Called when the profiler is enabled/disabled, along with a set of `options`.
