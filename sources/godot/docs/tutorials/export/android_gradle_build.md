---
title: "Gradle builds for Android"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/export/android_gradle_build.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/export/android_gradle_build.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/export/android_gradle_build.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 67746e3905343faf29bafebe0cf17abbc23f2fcc56fd34e82cfdfbec4a2e6cc2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Gradle builds for Android

Godot provides the option to build using the [Gradle](https://gradle.org/) build system.
Instead of using the pre-built template, an Android template project gets installed into your project folder.
Godot will then build it and use it as an export template every time you export the project.

There are some reasons why you may want to do this:

- Export an AAB binary for Google Play.
- Export an AAR binary that can be [embedded within an Android application](../platform/android/embedding_in_android_projects.md).
- Modify and customize the Android template project used to export the project.
- Add Android / Java / Kotlin SDKs and libraries that build with your project.

The native portion of the template (the `.so` library included in the exported binary)
remains precompiled. This means that unlike
[compiling a custom Android export template](../../engine_details/development/compiling/compiling_for_android.md),
you don't need to install a C++ toolchain or clone the Godot source code.

Configuring the Gradle build is a fairly straightforward process. But first,
you need to follow the steps in [exporting for android](exporting_for_android.md)
up to [Setting it up in Godot](exporting_for_android.md).
After doing that, follow the steps below.

## Set up the Gradle build environment

Go to the Project menu, and select `Setup Android Build...`:

*[image not included]*

Make sure export templates are downloaded. If not, this menu will help you
download them.

A Gradle-based Android project will be created under `res://android/build`.
Editing these files is not needed unless you really need to modify the project.

## Performing Gradle builds from the Android editor

Since Godot 4.6, it is possible to perform Gradle builds from the Android editor.
This requires installing the
[Godot Android Build Environment (GABE)](https://godotengine.org/download/android/#gabe)
application on the same device the Android editor is running on.

> **Note**
> This application is *not* required when exporting from the Android editor with
> pre-built APK templates, or when exporting to other platforms.

This application lets you install everything required to build Android projects with Gradle.
It is called by the Android editor to perform Gradle builds when exporting to Android.

To set up the build environment, open the app and follow these instructions:

- Ensure you have an active Internet connection.
- Open the `Rootfs` tab from the bottom navigation bar.
- Click `Install Rootfs`.

After the installation completes, you can export projects using Gradle builds
from the Godot Android editor.

## Enabling the Gradle build and exporting

When setting up the Android project in the **Project > Export** dialog,
**Gradle Build** needs to be enabled:

*[image not included]*

From now on, attempting to export the project or one-click deploy will call the
Gradle build system to generate fresh templates. The templates built will be
used automatically afterwards, so no further configuration is needed.

> **Note**
> When using the Gradle Android build system, assets that are placed within a
> folder whose name begins with an underscore will not be included in the
> generated APK. This does not apply to assets whose *file* name begins with
> an underscore.
>
> For example, `_example/image.png` will **not** be included as an asset,
> but `_image.png` will.
