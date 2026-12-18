---
title: "Resolving crashes on Android"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/platform/android/resolving_crashes_on_android.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/platform/android/resolving_crashes_on_android.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/platform/android/resolving_crashes_on_android.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b1088e826f94d3d98836be819d1e894269c489e735c13e64a5154e037fb3d2ec
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Resolving crashes on Android

When your game crashes on Android, you often see obfuscated stack traces in Play Console
or other crash reporting tools like Firebase Crashlytics. To make these stack traces human-readable (symbolicated),
you need native debug symbols that correspond to your game's exported build.

Godot now provides downloadable native debug symbols for each official export template.

## Getting Native Debug symbols for official templates

Native debug symbol files are provided for every official Godot release
and can be downloaded from the [godot-builds releases](https://github.com/godotengine/godot-builds/releases/).

For example, to get the native debug symbols for version `4.8-beta1`:

- Go to the [4.8-beta1 release page](https://github.com/godotengine/godot-builds/releases/tag/4.8-beta1)
- Download the release artifact `Godot_v4.8-beta1_debugsymbols_android_release.zip`

## Getting Native Debug symbols for custom builds

Your exported template and its native debug symbols must come from the **same build**,
so you can use the official symbols only if you are using the **official export templates**.
If you are building **custom export templates**, you need to generate matching symbol files yourself.

To do so, add `debug_symbols=yes separate_debug_symbols=yes` to your scons build command.
This will generate a file named `android-template-release-native-symbols.zip` containing the native debug symbols for your custom build.

For example,

```
scons platform=android target=template_release debug_symbols=yes separate_debug_symbols=yes generate_android_binaries=yes
```

If you are building for multiple architectures, you should include the `separate_debug_symbols=yes` only in the last build command,
similar to how `generate_android_binaries=yes` is used.

```
scons platform=android arch=arm32 target=template_release debug_symbols=yes
scons platform=android arch=arm64 target=template_release debug_symbols=yes
scons platform=android arch=x86_32 target=template_release debug_symbols=yes
scons platform=android arch=x86_64 target=template_release debug_symbols=yes separate_debug_symbols=yes generate_android_binaries=yes
```

## Uploading Symbols to Google Play Console

Follow these steps to upload the native debug symbols:

1. Open [Play Console](https://play.google.com/console).
2. Select any app.
3. In the left menu, navigate to `Test and release > Latest releases and bundles`.

*[image not included]*

4. Now choose the relevant bundle and open it.

*[image not included]*

5. Select the `Downloads` tab, and scroll down to the `Assets` section.

*[image not included]*

6. Next to `Native debug symbols`, click the upload arrow icon.

*[image not included]*

7. Select and upload the corresponding native debug symbols file for that build version.

*[image not included]*

Alternatively, you can upload the symbols when creating a new release:

1. On the Create release page, locate your new release bundle.

*[image not included]*

2. Click the three-dot menu beside it.
3. Choose `Upload native debug symbols (.zip)` from the menu.

*[image not included]*

4. Select and upload the corresponding native debug symbols file for that build version.

## Manually Symbolicating Crash Logs

You can also symbolicate the crash logs manually using the [ndk-stack](https://developer.android.com/ndk/guides/ndk-stack) tool included in the Android NDK.

> **Note**
> If you already have the Android SDK installed, you can find the `ndk-stack` tool inside the `ndk` folder in your SDK location.
> Otherwise, you can download the NDK directly from the [NDK downloads page](https://developer.android.com/ndk/downloads).

1. Extract the native debug symbols zip you downloaded earlier (or generated with your custom build).
2. Save your crash log to a text file (for example, `crash.txt`).

> **Important**
> `ndk-stack` looks for an initial line of asterisks when parsing the crash log.
> Make sure your `crash.txt` starts with the following line:
>
>
>
> ```
> *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** ***
> ```
>

3. Run ndk-stack with the path to the symbol directory that matches the crash's CPU architecture (for example, `arm64-v8a`):

```
ndk-stack -sym path/to/native_debug_symbols/arm64-v8a/ -dump crash.txt
```

4. The output will display a symbolicated trace, showing file names and line numbers in Godot's source code (or your custom build).
