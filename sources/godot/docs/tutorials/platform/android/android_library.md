---
title: "Godot Android library"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/platform/android/android_library.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/platform/android/android_library.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/platform/android/android_library.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 613b0921af42f984346cc642515cb82f72d30ea6cc29248d31d62afb4475dfed
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Godot Android library

On Android platforms, the Godot Engine is designed as an [Android library](https://developer.android.com/studio/projects/android-library),
enabling several key features:

- Allows Godot Android projects to leverage components, libraries, and tools from the Android, Java, and Kotlin ecosystems via [Gradle builds for Android](../../export/android_gradle_build.md)

- Provides the ability to make the engine portable and embeddable:

  - Helps accelerate development and improve the capabilities of the [Godot Android Editor](../../editor/using_the_android_editor.md)
  - Allows the integration and reuse of the engine's capabilities within existing codebases

The Godot Android library is packaged as an AAR archive file and hosted on [MavenCentral](https://central.sonatype.com/artifact/org.godotengine/godot) along
with [its documentation](https://javadoc.io/doc/org.godotengine/godot/latest/index.html).

It provides access to Godot APIs and capabilities for the following use-cases.

## Godot Android plugins

Android plugins are tools to extend the capabilities of the Godot Engine
by tapping into the functionality provided by Android platforms and ecosystem.

An Android plugin is an Android library with a dependency on the Godot Android library.
The Godot Android library is used by the plugin to hook into the engine's lifecycle and
access the engine's APIs, granting it capabilities used to update and customize the engine behavior as needed.

For more information, see [Godot Android plugins](android_plugin.md).

## Embedding Godot in existing Android projects

The Godot Android library can be used to embed the Godot Engine within Android applications or libraries,
allowing developers to augment their projects with the full capabilities of the engine.

For more information, see [Embedding Godot in Android projects](embedding_in_android_projects.md).
