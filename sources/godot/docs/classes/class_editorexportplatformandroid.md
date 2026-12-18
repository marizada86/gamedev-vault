---
title: "EditorExportPlatformAndroid"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorexportplatformandroid.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorexportplatformandroid.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorexportplatformandroid.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9ffeda8b8a67e606a19efd2384b9e1c258b3fdc087f688992639ba6e3d832084
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorExportPlatformAndroid

**Inherits:** [EditorExportPlatform](class_editorexportplatform.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Exporter for Android.

## Tutorials

- [Exporting for Android](../tutorials/export/exporting_for_android.md)

- [Gradle builds for Android](../tutorials/export/android_gradle_build.md)

- [Android plugins documentation index](../tutorials/platform/index.md)

## Properties

| [bool](class_bool.md) | [architectures/arm64-v8a](class_editorexportplatformandroid.md) |
| --- | --- |
| [bool](class_bool.md) | [architectures/armeabi-v7a](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [architectures/x86](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [architectures/x86_64](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [command_line/extra_args](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [custom_template/debug](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [custom_template/release](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [gesture/swipe_to_dismiss](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [gradle_build/android_source_template](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [gradle_build/compress_native_libraries](class_editorexportplatformandroid.md) |
| [Dictionary](class_dictionary.md) | [gradle_build/custom_theme_attributes](class_editorexportplatformandroid.md) |
| [int](class_int.md) | [gradle_build/export_format](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [gradle_build/gradle_build_directory](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [gradle_build/min_sdk](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [gradle_build/minification](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [gradle_build/target_sdk](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [gradle_build/use_gradle_build](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [graphics/opengl_debug](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [keystore/debug](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [keystore/debug_password](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [keystore/debug_user](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [keystore/release](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [keystore/release_password](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [keystore/release_user](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [launcher_icons/adaptive_background_432x432](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [launcher_icons/adaptive_foreground_432x432](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [launcher_icons/adaptive_monochrome_432x432](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [launcher_icons/main_192x192](class_editorexportplatformandroid.md) |
| [int](class_int.md) | [package/app_category](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [package/exclude_from_recents](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [package/name](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [package/retain_data_on_uninstall](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [package/show_as_launcher_app](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [package/show_in_android_tv](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [package/show_in_app_library](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [package/signed](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [package/unique_name](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/access_checkin_properties](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/access_coarse_location](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/access_fine_location](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/access_location_extra_commands](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/access_media_location](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/access_mock_location](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/access_network_state](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/access_surface_flinger](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/access_wifi_state](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/account_manager](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/add_voicemail](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/authenticate_accounts](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/battery_stats](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bind_accessibility_service](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bind_appwidget](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bind_device_admin](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bind_input_method](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bind_nfc_service](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bind_notification_listener_service](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bind_print_service](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bind_remoteviews](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bind_text_service](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bind_vpn_service](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bind_wallpaper](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bluetooth](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bluetooth_admin](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/bluetooth_privileged](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/brick](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/broadcast_package_removed](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/broadcast_sms](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/broadcast_sticky](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/broadcast_wap_push](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/call_phone](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/call_privileged](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/camera](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/capture_audio_output](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/capture_secure_video_output](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/capture_video_output](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/change_component_enabled_state](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/change_configuration](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/change_network_state](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/change_wifi_multicast_state](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/change_wifi_state](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/clear_app_cache](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/clear_app_user_data](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/control_location_updates](class_editorexportplatformandroid.md) |
| [PackedStringArray](class_packedstringarray.md) | [permissions/custom_permissions](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/delete_cache_files](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/delete_packages](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/device_power](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/diagnostic](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/disable_keyguard](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/dump](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/expand_status_bar](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/factory_test](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/flashlight](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/force_back](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/get_accounts](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/get_package_size](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/get_tasks](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/get_top_activity_info](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/global_search](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/hardware_test](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/inject_events](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/install_location_provider](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/install_packages](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/install_shortcut](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/internal_system_window](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/internet](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/kill_background_processes](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/location_hardware](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/manage_accounts](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/manage_app_tokens](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/manage_documents](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/manage_external_storage](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/manage_media](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/master_clear](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/media_content_control](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/modify_audio_settings](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/modify_phone_state](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/mount_format_filesystems](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/mount_unmount_filesystems](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/nfc](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/persistent_activity](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/post_notifications](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/process_outgoing_calls](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_calendar](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_call_log](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_contacts](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_external_storage](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_frame_buffer](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_history_bookmarks](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_input_state](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_logs](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_media_audio](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_media_images](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_media_video](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_media_visual_user_selected](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_phone_state](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_profile](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_sms](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_social_stream](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_sync_settings](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_sync_stats](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/read_user_dictionary](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/reboot](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/receive_boot_completed](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/receive_mms](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/receive_sms](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/receive_wap_push](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/record_audio](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/reorder_tasks](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/restart_packages](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/send_respond_via_message](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/send_sms](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_activity_watcher](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_alarm](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_always_finish](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_animation_scale](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_debug_app](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_orientation](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_pointer_speed](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_preferred_applications](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_process_limit](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_time](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_time_zone](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_wallpaper](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/set_wallpaper_hints](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/signal_persistent_processes](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/status_bar](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/subscribed_feeds_read](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/subscribed_feeds_write](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/system_alert_window](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/transmit_ir](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/uninstall_shortcut](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/update_device_stats](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/use_credentials](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/use_sip](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/vibrate](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/wake_lock](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_apn_settings](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_calendar](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_call_log](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_contacts](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_external_storage](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_gservices](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_history_bookmarks](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_profile](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_secure_settings](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_settings](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_sms](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_social_stream](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_sync_settings](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [permissions/write_user_dictionary](class_editorexportplatformandroid.md) |
| [Color](class_color.md) | [screen/background_color](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [screen/edge_to_edge](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [screen/immersive_mode](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [screen/support_large](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [screen/support_normal](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [screen/support_small](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [screen/support_xlarge](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [shader_baker/enabled](class_editorexportplatformandroid.md) |
| [Color](class_color.md) | [splash_screen/background_color](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [splash_screen/branding_image](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [splash_screen/disable_godot_boot_splash](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [splash_screen/icon](class_editorexportplatformandroid.md) |
| [bool](class_bool.md) | [user_data_backup/allow](class_editorexportplatformandroid.md) |
| [int](class_int.md) | [version/code](class_editorexportplatformandroid.md) |
| [String](class_string.md) | [version/name](class_editorexportplatformandroid.md) |
| [int](class_int.md) | [xr_features/xr_mode](class_editorexportplatformandroid.md) |

----

## Property Descriptions

[bool](class_bool.md) **architectures/arm64-v8a** [🔗](class_editorexportplatformandroid.md)

If `true`, `arm64` binaries are included into exported project.

----

[bool](class_bool.md) **architectures/armeabi-v7a** [🔗](class_editorexportplatformandroid.md)

If `true`, `arm32` binaries are included into exported project.

----

[bool](class_bool.md) **architectures/x86** [🔗](class_editorexportplatformandroid.md)

If `true`, `x86_32` binaries are included into exported project.

----

[bool](class_bool.md) **architectures/x86_64** [🔗](class_editorexportplatformandroid.md)

If `true`, `x86_64` binaries are included into exported project.

----

[String](class_string.md) **command_line/extra_args** [🔗](class_editorexportplatformandroid.md)

A list of additional command line arguments, separated by space, which the exported project will receive when started.

----

[String](class_string.md) **custom_template/debug** [🔗](class_editorexportplatformandroid.md)

Path to an APK file to use as a custom export template for debug exports. If left empty, default template is used.

**Note:** This is only used if [gradle_build/use_gradle_build](class_editorexportplatformandroid.md) is disabled.

----

[String](class_string.md) **custom_template/release** [🔗](class_editorexportplatformandroid.md)

Path to an APK file to use as a custom export template for release exports. If left empty, default template is used.

**Note:** This is only used if [gradle_build/use_gradle_build](class_editorexportplatformandroid.md) is disabled.

----

[bool](class_bool.md) **gesture/swipe_to_dismiss** [🔗](class_editorexportplatformandroid.md)

If `true`, [Swipe to dismiss](https://developer.android.com/design/ui/wear/guides/components/swipe-to-dismiss) will be enabled.

This functionality is intended for smartwatches and is generally ignored on standard Android devices. However, some devices may not ignore it. Therefore, it is recommended to keep this feature disabled for standard Android apps to avoid unexpected behavior.

**Note:** This is `false` by default. To enable this behavior, [gradle_build/use_gradle_build](class_editorexportplatformandroid.md) is required.

----

[String](class_string.md) **gradle_build/android_source_template** [🔗](class_editorexportplatformandroid.md)

Path to a ZIP file holding the source for the export template used in a Gradle build. If left empty, the default template is used.

----

[bool](class_bool.md) **gradle_build/compress_native_libraries** [🔗](class_editorexportplatformandroid.md)

If `true`, native libraries are compressed when performing a Gradle build.

**Note:** While enabling compression can reduce the size of the binary, it may result in slower application startup because the native libraries must be extracted before use, rather than being loaded directly.

If you're distributing your app via the Play Store, it's generally recommended to keep this option `false`, see [official documentation](https://developer.android.com/build/releases/past-releases/agp-3-6-0-release-notes#extractNativeLibs).

----

[Dictionary](class_dictionary.md) **gradle_build/custom_theme_attributes** [🔗](class_editorexportplatformandroid.md)

A dictionary of custom theme attributes to include in the exported Android project. Each entry defines a theme attribute name and its value, and will be added to the **GodotAppMainTheme**.

For example, the key `android:windowSwipeToDismiss` with the value `false` is resolved to `<item name="android:windowSwipeToDismiss">false</item>`.

**Note:** To add a custom attribute to the **GodotAppSplashTheme**, prefix the attribute name with `[splash]`.

**Note:** Reserved attributes configured via other export options or project settings cannot be overridden by `custom_theme_attributes` and are skipped during export.

----

[int](class_int.md) **gradle_build/export_format** [🔗](class_editorexportplatformandroid.md)

Application export format (`*.apk`, `*.aab`, or `*.aar`).

----

[String](class_string.md) **gradle_build/gradle_build_directory** [🔗](class_editorexportplatformandroid.md)

Path to the Gradle build directory. If left empty, then `res://android` will be used.

----

[String](class_string.md) **gradle_build/min_sdk** [🔗](class_editorexportplatformandroid.md)

Minimum Android API level required for the application to run (used during Gradle build). See [android:minSdkVersion](https://developer.android.com/guide/topics/manifest/uses-sdk-element#uses).

----

[bool](class_bool.md) **gradle_build/minification** [🔗](class_editorexportplatformandroid.md)

If `true`, enables R8 code minification and obfuscation for release Gradle builds.

This reduces application size, removes unused bytecode, and complies with Google Play Console optimization guidelines.

**Note:** Only applies to release builds (**Export With Debug** unchecked) and requires [gradle_build/use_gradle_build](class_editorexportplatformandroid.md).

----

[String](class_string.md) **gradle_build/target_sdk** [🔗](class_editorexportplatformandroid.md)

The Android API level on which the application is designed to run (used during Gradle build). See [android:targetSdkVersion](https://developer.android.com/guide/topics/manifest/uses-sdk-element#uses).

----

[bool](class_bool.md) **gradle_build/use_gradle_build** [🔗](class_editorexportplatformandroid.md)

If `true`, Gradle build is used instead of pre-built APK.

----

[bool](class_bool.md) **graphics/opengl_debug** [🔗](class_editorexportplatformandroid.md)

If `true`, OpenGL ES debug context will be created (additional runtime checking, validation, and logging).

----

[String](class_string.md) **keystore/debug** [🔗](class_editorexportplatformandroid.md)

Path of the debug keystore file.

Can be overridden with the environment variable `GODOT_ANDROID_KEYSTORE_DEBUG_PATH`.

Fallbacks to `EditorSettings.export/android/debug_keystore` if empty.

----

[String](class_string.md) **keystore/debug_password** [🔗](class_editorexportplatformandroid.md)

Password for the debug keystore file.

Can be overridden with the environment variable `GODOT_ANDROID_KEYSTORE_DEBUG_PASSWORD`.

Fallbacks to `EditorSettings.export/android/debug_keystore_pass` if both it and [keystore/debug](class_editorexportplatformandroid.md) are empty.

----

[String](class_string.md) **keystore/debug_user** [🔗](class_editorexportplatformandroid.md)

User name for the debug keystore file.

Can be overridden with the environment variable `GODOT_ANDROID_KEYSTORE_DEBUG_USER`.

Fallbacks to `EditorSettings.export/android/debug_keystore_user` if both it and [keystore/debug](class_editorexportplatformandroid.md) are empty.

----

[String](class_string.md) **keystore/release** [🔗](class_editorexportplatformandroid.md)

Path of the release keystore file.

Can be overridden with the environment variable `GODOT_ANDROID_KEYSTORE_RELEASE_PATH`.

----

[String](class_string.md) **keystore/release_password** [🔗](class_editorexportplatformandroid.md)

Password for the release keystore file.

Can be overridden with the environment variable `GODOT_ANDROID_KEYSTORE_RELEASE_PASSWORD`.

----

[String](class_string.md) **keystore/release_user** [🔗](class_editorexportplatformandroid.md)

User name for the release keystore file.

Can be overridden with the environment variable `GODOT_ANDROID_KEYSTORE_RELEASE_USER`.

----

[String](class_string.md) **launcher_icons/adaptive_background_432x432** [🔗](class_editorexportplatformandroid.md)

Background layer of the application adaptive icon file. See [Design adaptive icons](https://developer.android.com/develop/ui/views/launch/icon_design_adaptive#design-adaptive-icons).

----

[String](class_string.md) **launcher_icons/adaptive_foreground_432x432** [🔗](class_editorexportplatformandroid.md)

Foreground layer of the application adaptive icon file. See [Design adaptive icons](https://developer.android.com/develop/ui/views/launch/icon_design_adaptive#design-adaptive-icons).

----

[String](class_string.md) **launcher_icons/adaptive_monochrome_432x432** [🔗](class_editorexportplatformandroid.md)

Monochrome layer of the application adaptive icon file. See [Design adaptive icons](https://developer.android.com/develop/ui/views/launch/icon_design_adaptive#design-adaptive-icons).

----

[String](class_string.md) **launcher_icons/main_192x192** [🔗](class_editorexportplatformandroid.md)

Application icon file. If left empty, it will fallback to [ProjectSettings.application/config/icon](class_projectsettings.md).

----

[int](class_int.md) **package/app_category** [🔗](class_editorexportplatformandroid.md)

Application category for the Google Play Store. Only define this if your application fits one of the categories well. See [android:appCategory](https://developer.android.com/guide/topics/manifest/application-element#appCategory).

----

[bool](class_bool.md) **package/exclude_from_recents** [🔗](class_editorexportplatformandroid.md)

If `true`, task initiated by main activity will be excluded from the list of recently used applications. See [android:excludeFromRecents](https://developer.android.com/guide/topics/manifest/activity-element#exclude).

----

[String](class_string.md) **package/name** [🔗](class_editorexportplatformandroid.md)

Name of the application.

----

[bool](class_bool.md) **package/retain_data_on_uninstall** [🔗](class_editorexportplatformandroid.md)

If `true`, when the user uninstalls an app, a prompt to keep the app's data will be shown. See [android:hasFragileUserData](https://developer.android.com/guide/topics/manifest/application-element#fragileuserdata).

----

[bool](class_bool.md) **package/show_as_launcher_app** [🔗](class_editorexportplatformandroid.md)

If `true`, the user will be able to set this app as the system launcher in Android preferences.

----

[bool](class_bool.md) **package/show_in_android_tv** [🔗](class_editorexportplatformandroid.md)

If `true`, this app will show in Android TV launcher UI.

----

[bool](class_bool.md) **package/show_in_app_library** [🔗](class_editorexportplatformandroid.md)

If `true`, this app will show in the device's app library.

**Note:** This is `true` by default.

----

[bool](class_bool.md) **package/signed** [🔗](class_editorexportplatformandroid.md)

If `true`, package signing is enabled.

----

[String](class_string.md) **package/unique_name** [🔗](class_editorexportplatformandroid.md)

Unique application identifier in a reverse-DNS format. The reverse DNS format should preferably match a domain name you control, but this is not strictly required. For instance, if you own `example.com`, your package unique name should preferably be of the form `com.example.mygame`. This identifier can only contain lowercase alphanumeric characters (`a-z`, and `0-9`), underscores (`_`), and periods (`.`). Each component of the reverse DNS format must start with a letter: for instance, `com.example.8game` is not valid.

If `$genname` is present in the value, it will be replaced by the project name converted to lowercase. If there are invalid characters in the project name, they will be stripped. If all characters in the project name are stripped, `$genname` is replaced by `noname`.

**Note:** Changing the package name will cause the package to be considered as a new package, with its own installation and data paths. The new package won't be usable to update existing installations.

**Note:** When publishing to Google Play, the package name must be *globally* unique. This means no other apps published on Google Play must be using the same package name as yours. Otherwise, you'll be prevented from publishing your app on Google Play.

----

[bool](class_bool.md) **permissions/access_checkin_properties** [🔗](class_editorexportplatformandroid.md)

Allows read/write access to the "properties" table in the checkin database. See [ACCESS_CHECKIN_PROPERTIES](https://developer.android.com/reference/android/Manifest.permission#ACCESS_CHECKIN_PROPERTIES).

----

[bool](class_bool.md) **permissions/access_coarse_location** [🔗](class_editorexportplatformandroid.md)

Allows access to the approximate location information. See [ACCESS_COARSE_LOCATION](https://developer.android.com/reference/android/Manifest.permission#ACCESS_COARSE_LOCATION).

----

[bool](class_bool.md) **permissions/access_fine_location** [🔗](class_editorexportplatformandroid.md)

Allows access to the precise location information. See [ACCESS_FINE_LOCATION](https://developer.android.com/reference/android/Manifest.permission#ACCESS_FINE_LOCATION).

----

[bool](class_bool.md) **permissions/access_location_extra_commands** [🔗](class_editorexportplatformandroid.md)

Allows access to the extra location provider commands. See [ACCESS_LOCATION_EXTRA_COMMANDS](https://developer.android.com/reference/android/Manifest.permission#ACCESS_LOCATION_EXTRA_COMMANDS).

----

[bool](class_bool.md) **permissions/access_media_location** [🔗](class_editorexportplatformandroid.md)

Allows an application to access any geographic locations persisted in the user's shared collection. See [ACCESS_MEDIA_LOCATION](https://developer.android.com/reference/android/Manifest.permission#ACCESS_MEDIA_LOCATION).

----

[bool](class_bool.md) **permissions/access_mock_location** [🔗](class_editorexportplatformandroid.md)

Allows an application to create mock location providers for testing.

----

[bool](class_bool.md) **permissions/access_network_state** [🔗](class_editorexportplatformandroid.md)

Allows access to the information about networks. See [ACCESS_NETWORK_STATE](https://developer.android.com/reference/android/Manifest.permission#ACCESS_NETWORK_STATE).

----

[bool](class_bool.md) **permissions/access_surface_flinger** [🔗](class_editorexportplatformandroid.md)

Allows an application to use SurfaceFlinger's low level features.

----

[bool](class_bool.md) **permissions/access_wifi_state** [🔗](class_editorexportplatformandroid.md)

Allows access to the information about Wi-Fi networks. See [ACCESS_WIFI_STATE](https://developer.android.com/reference/android/Manifest.permission#ACCESS_WIFI_STATE).

----

[bool](class_bool.md) **permissions/account_manager** [🔗](class_editorexportplatformandroid.md)

Allows applications to call into AccountAuthenticators. See [ACCOUNT_MANAGER](https://developer.android.com/reference/android/Manifest.permission#ACCOUNT_MANAGER).

----

[bool](class_bool.md) **permissions/add_voicemail** [🔗](class_editorexportplatformandroid.md)

Allows an application to add voicemails into the system. See [ADD_VOICEMAIL](https://developer.android.com/reference/android/Manifest.permission#ADD_VOICEMAIL).

----

[bool](class_bool.md) **permissions/authenticate_accounts** [🔗](class_editorexportplatformandroid.md)

Allows an application to act as an AccountAuthenticator for the AccountManager.

----

[bool](class_bool.md) **permissions/battery_stats** [🔗](class_editorexportplatformandroid.md)

Allows an application to collect battery statistics. See [BATTERY_STATS](https://developer.android.com/reference/android/Manifest.permission#BATTERY_STATS).

----

[bool](class_bool.md) **permissions/bind_accessibility_service** [🔗](class_editorexportplatformandroid.md)

Must be required by an AccessibilityService, to ensure that only the system can bind to it. See [BIND_ACCESSIBILITY_SERVICE](https://developer.android.com/reference/android/Manifest.permission#BIND_ACCESSIBILITY_SERVICE).

----

[bool](class_bool.md) **permissions/bind_appwidget** [🔗](class_editorexportplatformandroid.md)

Allows an application to tell the AppWidget service which application can access AppWidget's data. See [BIND_APPWIDGET](https://developer.android.com/reference/android/Manifest.permission#BIND_APPWIDGET).

----

[bool](class_bool.md) **permissions/bind_device_admin** [🔗](class_editorexportplatformandroid.md)

Must be required by device administration receiver, to ensure that only the system can interact with it. See [BIND_DEVICE_ADMIN](https://developer.android.com/reference/android/Manifest.permission#BIND_DEVICE_ADMIN).

----

[bool](class_bool.md) **permissions/bind_input_method** [🔗](class_editorexportplatformandroid.md)

Must be required by an InputMethodService, to ensure that only the system can bind to it. See [BIND_INPUT_METHOD](https://developer.android.com/reference/android/Manifest.permission#BIND_INPUT_METHOD).

----

[bool](class_bool.md) **permissions/bind_nfc_service** [🔗](class_editorexportplatformandroid.md)

Must be required by a HostApduService or OffHostApduService to ensure that only the system can bind to it. See [BIND_NFC_SERVICE](https://developer.android.com/reference/android/Manifest.permission#BIND_NFC_SERVICE).

----

[bool](class_bool.md) **permissions/bind_notification_listener_service** [🔗](class_editorexportplatformandroid.md)

Must be required by a NotificationListenerService, to ensure that only the system can bind to it. See [BIND_NOTIFICATION_LISTENER_SERVICE](https://developer.android.com/reference/android/Manifest.permission#BIND_NOTIFICATION_LISTENER_SERVICE).

----

[bool](class_bool.md) **permissions/bind_print_service** [🔗](class_editorexportplatformandroid.md)

Must be required by a PrintService, to ensure that only the system can bind to it. See [BIND_PRINT_SERVICE](https://developer.android.com/reference/android/Manifest.permission#BIND_PRINT_SERVICE).

----

[bool](class_bool.md) **permissions/bind_remoteviews** [🔗](class_editorexportplatformandroid.md)

Must be required by a RemoteViewsService, to ensure that only the system can bind to it. See [BIND_REMOTEVIEWS](https://developer.android.com/reference/android/Manifest.permission#BIND_REMOTEVIEWS).

----

[bool](class_bool.md) **permissions/bind_text_service** [🔗](class_editorexportplatformandroid.md)

Must be required by a TextService (e.g. SpellCheckerService) to ensure that only the system can bind to it. See [BIND_TEXT_SERVICE](https://developer.android.com/reference/android/Manifest.permission#BIND_TEXT_SERVICE).

----

[bool](class_bool.md) **permissions/bind_vpn_service** [🔗](class_editorexportplatformandroid.md)

Must be required by a VpnService, to ensure that only the system can bind to it. See [BIND_VPN_SERVICE](https://developer.android.com/reference/android/Manifest.permission#BIND_VPN_SERVICE).

----

[bool](class_bool.md) **permissions/bind_wallpaper** [🔗](class_editorexportplatformandroid.md)

Must be required by a WallpaperService, to ensure that only the system can bind to it. See [BIND_WALLPAPER](https://developer.android.com/reference/android/Manifest.permission#BIND_WALLPAPER).

----

[bool](class_bool.md) **permissions/bluetooth** [🔗](class_editorexportplatformandroid.md)

Allows applications to connect to paired bluetooth devices. See [BLUETOOTH](https://developer.android.com/reference/android/Manifest.permission#BLUETOOTH).

----

[bool](class_bool.md) **permissions/bluetooth_admin** [🔗](class_editorexportplatformandroid.md)

Allows applications to discover and pair bluetooth devices. See [BLUETOOTH_ADMIN](https://developer.android.com/reference/android/Manifest.permission#BLUETOOTH_ADMIN).

----

[bool](class_bool.md) **permissions/bluetooth_privileged** [🔗](class_editorexportplatformandroid.md)

Allows applications to pair bluetooth devices without user interaction, and to allow or disallow phonebook access or message access. See [BLUETOOTH_PRIVILEGED](https://developer.android.com/reference/android/Manifest.permission#BLUETOOTH_PRIVILEGED).

----

[bool](class_bool.md) **permissions/brick** [🔗](class_editorexportplatformandroid.md)

Required to be able to disable the device (very dangerous!).

----

[bool](class_bool.md) **permissions/broadcast_package_removed** [🔗](class_editorexportplatformandroid.md)

Allows an application to broadcast a notification that an application package has been removed. See [BROADCAST_PACKAGE_REMOVED](https://developer.android.com/reference/android/Manifest.permission#BROADCAST_PACKAGE_REMOVED).

----

[bool](class_bool.md) **permissions/broadcast_sms** [🔗](class_editorexportplatformandroid.md)

Allows an application to broadcast an SMS receipt notification. See [BROADCAST_SMS](https://developer.android.com/reference/android/Manifest.permission#BROADCAST_SMS).

----

[bool](class_bool.md) **permissions/broadcast_sticky** [🔗](class_editorexportplatformandroid.md)

Allows an application to broadcast sticky intents. See [BROADCAST_STICKY](https://developer.android.com/reference/android/Manifest.permission#BROADCAST_STICKY).

----

[bool](class_bool.md) **permissions/broadcast_wap_push** [🔗](class_editorexportplatformandroid.md)

Allows an application to broadcast a WAP PUSH receipt notification. See [BROADCAST_WAP_PUSH](https://developer.android.com/reference/android/Manifest.permission#BROADCAST_WAP_PUSH).

----

[bool](class_bool.md) **permissions/call_phone** [🔗](class_editorexportplatformandroid.md)

Allows an application to initiate a phone call without going through the Dialer user interface. See [CALL_PHONE](https://developer.android.com/reference/android/Manifest.permission#CALL_PHONE).

----

[bool](class_bool.md) **permissions/call_privileged** [🔗](class_editorexportplatformandroid.md)

Allows an application to call any phone number, including emergency numbers, without going through the Dialer user interface. See [CALL_PRIVILEGED](https://developer.android.com/reference/android/Manifest.permission#CALL_PRIVILEGED).

----

[bool](class_bool.md) **permissions/camera** [🔗](class_editorexportplatformandroid.md)

Required to be able to access the camera device. See [CAMERA](https://developer.android.com/reference/android/Manifest.permission#CAMERA).

----

[bool](class_bool.md) **permissions/capture_audio_output** [🔗](class_editorexportplatformandroid.md)

Allows an application to capture audio output. See [CAPTURE_AUDIO_OUTPUT](https://developer.android.com/reference/android/Manifest.permission#CAPTURE_AUDIO_OUTPUT).

----

[bool](class_bool.md) **permissions/capture_secure_video_output** [🔗](class_editorexportplatformandroid.md)

Allows an application to capture secure video output.

----

[bool](class_bool.md) **permissions/capture_video_output** [🔗](class_editorexportplatformandroid.md)

Allows an application to capture video output.

----

[bool](class_bool.md) **permissions/change_component_enabled_state** [🔗](class_editorexportplatformandroid.md)

Allows an application to change whether an application component (other than its own) is enabled or not. See [CHANGE_COMPONENT_ENABLED_STATE](https://developer.android.com/reference/android/Manifest.permission#CHANGE_COMPONENT_ENABLED_STATE).

----

[bool](class_bool.md) **permissions/change_configuration** [🔗](class_editorexportplatformandroid.md)

Allows an application to modify the current configuration, such as locale. See [CHANGE_CONFIGURATION](https://developer.android.com/reference/android/Manifest.permission#CHANGE_CONFIGURATION).

----

[bool](class_bool.md) **permissions/change_network_state** [🔗](class_editorexportplatformandroid.md)

Allows applications to change network connectivity state. See [CHANGE_NETWORK_STATE](https://developer.android.com/reference/android/Manifest.permission#CHANGE_NETWORK_STATE).

----

[bool](class_bool.md) **permissions/change_wifi_multicast_state** [🔗](class_editorexportplatformandroid.md)

Allows applications to enter Wi-Fi Multicast mode. See [CHANGE_WIFI_MULTICAST_STATE](https://developer.android.com/reference/android/Manifest.permission#CHANGE_WIFI_MULTICAST_STATE).

----

[bool](class_bool.md) **permissions/change_wifi_state** [🔗](class_editorexportplatformandroid.md)

Allows applications to change Wi-Fi connectivity state. See [CHANGE_WIFI_STATE](https://developer.android.com/reference/android/Manifest.permission#CHANGE_WIFI_STATE).

----

[bool](class_bool.md) **permissions/clear_app_cache** [🔗](class_editorexportplatformandroid.md)

Allows an application to clear the caches of all installed applications on the device. See [CLEAR_APP_CACHE](https://developer.android.com/reference/android/Manifest.permission#CLEAR_APP_CACHE).

----

[bool](class_bool.md) **permissions/clear_app_user_data** [🔗](class_editorexportplatformandroid.md)

Allows an application to clear user data.

----

[bool](class_bool.md) **permissions/control_location_updates** [🔗](class_editorexportplatformandroid.md)

Allows enabling/disabling location update notifications from the radio. See [CONTROL_LOCATION_UPDATES](https://developer.android.com/reference/android/Manifest.permission#CONTROL_LOCATION_UPDATES).

----

[PackedStringArray](class_packedstringarray.md) **permissions/custom_permissions** [🔗](class_editorexportplatformandroid.md)

Array of custom permission strings.

----

[bool](class_bool.md) **permissions/delete_cache_files** [🔗](class_editorexportplatformandroid.md)

**Deprecated:** This property may be changed or removed in future versions.

----

[bool](class_bool.md) **permissions/delete_packages** [🔗](class_editorexportplatformandroid.md)

Allows an application to delete packages. See [DELETE_PACKAGES](https://developer.android.com/reference/android/Manifest.permission#DELETE_PACKAGES).

----

[bool](class_bool.md) **permissions/device_power** [🔗](class_editorexportplatformandroid.md)

Allows low-level access to power management.

----

[bool](class_bool.md) **permissions/diagnostic** [🔗](class_editorexportplatformandroid.md)

Allows applications to RW to diagnostic resources. See [DIAGNOSTIC](https://developer.android.com/reference/android/Manifest.permission#DIAGNOSTIC).

----

[bool](class_bool.md) **permissions/disable_keyguard** [🔗](class_editorexportplatformandroid.md)

Allows applications to disable the keyguard if it is not secure. See [DISABLE_KEYGUARD](https://developer.android.com/reference/android/Manifest.permission#DISABLE_KEYGUARD).

----

[bool](class_bool.md) **permissions/dump** [🔗](class_editorexportplatformandroid.md)

Allows an application to retrieve state dump information from system services. See [DUMP](https://developer.android.com/reference/android/Manifest.permission#DUMP).

----

[bool](class_bool.md) **permissions/expand_status_bar** [🔗](class_editorexportplatformandroid.md)

Allows an application to expand or collapse the status bar. See [EXPAND_STATUS_BAR](https://developer.android.com/reference/android/Manifest.permission#EXPAND_STATUS_BAR).

----

[bool](class_bool.md) **permissions/factory_test** [🔗](class_editorexportplatformandroid.md)

Run as a manufacturer test application, running as the root user. See [FACTORY_TEST](https://developer.android.com/reference/android/Manifest.permission#FACTORY_TEST).

----

[bool](class_bool.md) **permissions/flashlight** [🔗](class_editorexportplatformandroid.md)

Allows access to the flashlight.

----

[bool](class_bool.md) **permissions/force_back** [🔗](class_editorexportplatformandroid.md)

Allows an application to force a BACK operation on whatever is the top activity.

----

[bool](class_bool.md) **permissions/get_accounts** [🔗](class_editorexportplatformandroid.md)

Allows access to the list of accounts in the Accounts Service. See [GET_ACCOUNTS](https://developer.android.com/reference/android/Manifest.permission#GET_ACCOUNTS).

----

[bool](class_bool.md) **permissions/get_package_size** [🔗](class_editorexportplatformandroid.md)

Allows an application to find out the space used by any package. See [GET_PACKAGE_SIZE](https://developer.android.com/reference/android/Manifest.permission#GET_PACKAGE_SIZE).

----

[bool](class_bool.md) **permissions/get_tasks** [🔗](class_editorexportplatformandroid.md)

**Deprecated:** Deprecated in API level 21.

----

[bool](class_bool.md) **permissions/get_top_activity_info** [🔗](class_editorexportplatformandroid.md)

Allows an application to retrieve private information about the current top activity.

----

[bool](class_bool.md) **permissions/global_search** [🔗](class_editorexportplatformandroid.md)

Used on content providers to allow the global search system to access their data. See [GLOBAL_SEARCH](https://developer.android.com/reference/android/Manifest.permission#GLOBAL_SEARCH).

----

[bool](class_bool.md) **permissions/hardware_test** [🔗](class_editorexportplatformandroid.md)

Allows access to hardware peripherals.

----

[bool](class_bool.md) **permissions/inject_events** [🔗](class_editorexportplatformandroid.md)

Allows an application to inject user events (keys, touch, trackball) into the event stream and deliver them to ANY window.

----

[bool](class_bool.md) **permissions/install_location_provider** [🔗](class_editorexportplatformandroid.md)

Allows an application to install a location provider into the Location Manager. See [INSTALL_LOCATION_PROVIDER](https://developer.android.com/reference/android/Manifest.permission#INSTALL_LOCATION_PROVIDER).

----

[bool](class_bool.md) **permissions/install_packages** [🔗](class_editorexportplatformandroid.md)

Allows an application to install packages. See [INSTALL_PACKAGES](https://developer.android.com/reference/android/Manifest.permission#INSTALL_PACKAGES).

----

[bool](class_bool.md) **permissions/install_shortcut** [🔗](class_editorexportplatformandroid.md)

Allows an application to install a shortcut in Launcher. See [INSTALL_SHORTCUT](https://developer.android.com/reference/android/Manifest.permission#INSTALL_SHORTCUT).

----

[bool](class_bool.md) **permissions/internal_system_window** [🔗](class_editorexportplatformandroid.md)

Allows an application to open windows that are for use by parts of the system user interface.

----

[bool](class_bool.md) **permissions/internet** [🔗](class_editorexportplatformandroid.md)

Allows applications to open network sockets. See [INTERNET](https://developer.android.com/reference/android/Manifest.permission#INTERNET).

----

[bool](class_bool.md) **permissions/kill_background_processes** [🔗](class_editorexportplatformandroid.md)

Allows an application to call ActivityManager.killBackgroundProcesses(String). See [KILL_BACKGROUND_PROCESSES](https://developer.android.com/reference/android/Manifest.permission#KILL_BACKGROUND_PROCESSES).

----

[bool](class_bool.md) **permissions/location_hardware** [🔗](class_editorexportplatformandroid.md)

Allows an application to use location features in hardware, such as the geofencing api. See [LOCATION_HARDWARE](https://developer.android.com/reference/android/Manifest.permission#LOCATION_HARDWARE).

----

[bool](class_bool.md) **permissions/manage_accounts** [🔗](class_editorexportplatformandroid.md)

Allows an application to manage the list of accounts in the AccountManager.

----

[bool](class_bool.md) **permissions/manage_app_tokens** [🔗](class_editorexportplatformandroid.md)

Allows an application to manage (create, destroy, Z-order) application tokens in the window manager.

----

[bool](class_bool.md) **permissions/manage_documents** [🔗](class_editorexportplatformandroid.md)

Allows an application to manage access to documents, usually as part of a document picker. See [MANAGE_DOCUMENTS](https://developer.android.com/reference/android/Manifest.permission#MANAGE_DOCUMENTS).

----

[bool](class_bool.md) **permissions/manage_external_storage** [🔗](class_editorexportplatformandroid.md)

Allows an application a broad access to external storage in scoped storage. See [MANAGE_EXTERNAL_STORAGE](https://developer.android.com/reference/android/Manifest.permission#MANAGE_EXTERNAL_STORAGE).

----

[bool](class_bool.md) **permissions/manage_media** [🔗](class_editorexportplatformandroid.md)

Allows an application to modify and delete media files on this device or any connected storage device without user confirmation. Applications must already be granted the `READ_EXTERNAL_STORAGE` or `MANAGE_EXTERNAL_STORAGE` permissions for this permission to take effect. See [MANAGE_MEDIA](https://developer.android.com/reference/android/Manifest.permission#MANAGE_MEDIA).

----

[bool](class_bool.md) **permissions/master_clear** [🔗](class_editorexportplatformandroid.md)

See [MASTER_CLEAR](https://developer.android.com/reference/android/Manifest.permission#MASTER_CLEAR).

----

[bool](class_bool.md) **permissions/media_content_control** [🔗](class_editorexportplatformandroid.md)

Allows an application to know what content is playing and control its playback. See [MEDIA_CONTENT_CONTROL](https://developer.android.com/reference/android/Manifest.permission#MEDIA_CONTENT_CONTROL).

----

[bool](class_bool.md) **permissions/modify_audio_settings** [🔗](class_editorexportplatformandroid.md)

Allows an application to modify global audio settings. See [MODIFY_AUDIO_SETTINGS](https://developer.android.com/reference/android/Manifest.permission#MODIFY_AUDIO_SETTINGS).

----

[bool](class_bool.md) **permissions/modify_phone_state** [🔗](class_editorexportplatformandroid.md)

Allows modification of the telephony state - power on, mmi, etc. Does not include placing calls. See [MODIFY_PHONE_STATE](https://developer.android.com/reference/android/Manifest.permission#MODIFY_PHONE_STATE).

----

[bool](class_bool.md) **permissions/mount_format_filesystems** [🔗](class_editorexportplatformandroid.md)

Allows formatting file systems for removable storage. See [MOUNT_FORMAT_FILESYSTEMS](https://developer.android.com/reference/android/Manifest.permission#MOUNT_FORMAT_FILESYSTEMS).

----

[bool](class_bool.md) **permissions/mount_unmount_filesystems** [🔗](class_editorexportplatformandroid.md)

Allows mounting and unmounting file systems for removable storage. See [MOUNT_UNMOUNT_FILESYSTEMS](https://developer.android.com/reference/android/Manifest.permission#MOUNT_UNMOUNT_FILESYSTEMS).

----

[bool](class_bool.md) **permissions/nfc** [🔗](class_editorexportplatformandroid.md)

Allows applications to perform I/O operations over NFC. See [NFC](https://developer.android.com/reference/android/Manifest.permission#NFC).

----

[bool](class_bool.md) **permissions/persistent_activity** [🔗](class_editorexportplatformandroid.md)

**Deprecated:** Deprecated in API level 15.

Allows an application to make its activities persistent.

----

[bool](class_bool.md) **permissions/post_notifications** [🔗](class_editorexportplatformandroid.md)

Allows an application to post notifications. Added in API level 33. See [Notification runtime permission](https://developer.android.com/develop/ui/views/notifications/notification-permission).

----

[bool](class_bool.md) **permissions/process_outgoing_calls** [🔗](class_editorexportplatformandroid.md)

**Deprecated:** Deprecated in API level 29.

Allows an application to see the number being dialed during an outgoing call with the option to redirect the call to a different number or abort the call altogether. See [PROCESS_OUTGOING_CALLS](https://developer.android.com/reference/android/Manifest.permission#PROCESS_OUTGOING_CALLS).

----

[bool](class_bool.md) **permissions/read_calendar** [🔗](class_editorexportplatformandroid.md)

Allows an application to read the user's calendar data. See [READ_CALENDAR](https://developer.android.com/reference/android/Manifest.permission#READ_CALENDAR).

----

[bool](class_bool.md) **permissions/read_call_log** [🔗](class_editorexportplatformandroid.md)

Allows an application to read the user's call log. See [READ_CALL_LOG](https://developer.android.com/reference/android/Manifest.permission#READ_CALL_LOG).

----

[bool](class_bool.md) **permissions/read_contacts** [🔗](class_editorexportplatformandroid.md)

Allows an application to read the user's contacts data. See [READ_CONTACTS](https://developer.android.com/reference/android/Manifest.permission#READ_CONTACTS).

----

[bool](class_bool.md) **permissions/read_external_storage** [🔗](class_editorexportplatformandroid.md)

**Deprecated:** Deprecated in API level 33.

Allows an application to read from external storage. See [READ_EXTERNAL_STORAGE](https://developer.android.com/reference/android/Manifest.permission#READ_EXTERNAL_STORAGE).

----

[bool](class_bool.md) **permissions/read_frame_buffer** [🔗](class_editorexportplatformandroid.md)

Allows an application to take screen shots and more generally get access to the frame buffer data.

----

[bool](class_bool.md) **permissions/read_history_bookmarks** [🔗](class_editorexportplatformandroid.md)

Allows an application to read (but not write) the user's browsing history and bookmarks.

----

[bool](class_bool.md) **permissions/read_input_state** [🔗](class_editorexportplatformandroid.md)

**Deprecated:** Deprecated in API level 16.

----

[bool](class_bool.md) **permissions/read_logs** [🔗](class_editorexportplatformandroid.md)

Allows an application to read the low-level system log files. See [READ_LOGS](https://developer.android.com/reference/android/Manifest.permission#READ_LOGS).

----

[bool](class_bool.md) **permissions/read_media_audio** [🔗](class_editorexportplatformandroid.md)

Allows an application to read audio files from external storage. See [READ_MEDIA_AUDIO](https://developer.android.com/reference/android/Manifest.permission#READ_MEDIA_AUDIO).

----

[bool](class_bool.md) **permissions/read_media_images** [🔗](class_editorexportplatformandroid.md)

Allows an application to read image files from external storage. See [READ_MEDIA_IMAGES](https://developer.android.com/reference/android/Manifest.permission#READ_MEDIA_IMAGES).

----

[bool](class_bool.md) **permissions/read_media_video** [🔗](class_editorexportplatformandroid.md)

Allows an application to read video files from external storage. See [READ_MEDIA_VIDEO](https://developer.android.com/reference/android/Manifest.permission#READ_MEDIA_VIDEO).

----

[bool](class_bool.md) **permissions/read_media_visual_user_selected** [🔗](class_editorexportplatformandroid.md)

Allows an application to read image or video files from external storage that a user has selected via the permission prompt photo picker. See [READ_MEDIA_VISUAL_USER_SELECTED](https://developer.android.com/reference/android/Manifest.permission#READ_MEDIA_VISUAL_USER_SELECTED).

----

[bool](class_bool.md) **permissions/read_phone_state** [🔗](class_editorexportplatformandroid.md)

Allows read only access to phone state. See [READ_PHONE_STATE](https://developer.android.com/reference/android/Manifest.permission#READ_PHONE_STATE).

----

[bool](class_bool.md) **permissions/read_profile** [🔗](class_editorexportplatformandroid.md)

Allows an application to read the user's personal profile data.

----

[bool](class_bool.md) **permissions/read_sms** [🔗](class_editorexportplatformandroid.md)

Allows an application to read SMS messages. See [READ_SMS](https://developer.android.com/reference/android/Manifest.permission#READ_SMS).

----

[bool](class_bool.md) **permissions/read_social_stream** [🔗](class_editorexportplatformandroid.md)

Allows an application to read from the user's social stream.

----

[bool](class_bool.md) **permissions/read_sync_settings** [🔗](class_editorexportplatformandroid.md)

Allows applications to read the sync settings. See [READ_SYNC_SETTINGS](https://developer.android.com/reference/android/Manifest.permission#READ_SYNC_SETTINGS).

----

[bool](class_bool.md) **permissions/read_sync_stats** [🔗](class_editorexportplatformandroid.md)

Allows applications to read the sync stats. See [READ_SYNC_STATS](https://developer.android.com/reference/android/Manifest.permission#READ_SYNC_STATS).

----

[bool](class_bool.md) **permissions/read_user_dictionary** [🔗](class_editorexportplatformandroid.md)

Allows an application to read the user dictionary.

----

[bool](class_bool.md) **permissions/reboot** [🔗](class_editorexportplatformandroid.md)

Required to be able to reboot the device. See [REBOOT](https://developer.android.com/reference/android/Manifest.permission#REBOOT).

----

[bool](class_bool.md) **permissions/receive_boot_completed** [🔗](class_editorexportplatformandroid.md)

Allows an application to receive the Intent.ACTION_BOOT_COMPLETED that is broadcast after the system finishes booting. See [RECEIVE_BOOT_COMPLETED](https://developer.android.com/reference/android/Manifest.permission#RECEIVE_BOOT_COMPLETED).

----

[bool](class_bool.md) **permissions/receive_mms** [🔗](class_editorexportplatformandroid.md)

Allows an application to monitor incoming MMS messages. See [RECEIVE_MMS](https://developer.android.com/reference/android/Manifest.permission#RECEIVE_MMS).

----

[bool](class_bool.md) **permissions/receive_sms** [🔗](class_editorexportplatformandroid.md)

Allows an application to receive SMS messages. See [RECEIVE_SMS](https://developer.android.com/reference/android/Manifest.permission#RECEIVE_SMS).

----

[bool](class_bool.md) **permissions/receive_wap_push** [🔗](class_editorexportplatformandroid.md)

Allows an application to receive WAP push messages. See [RECEIVE_WAP_PUSH](https://developer.android.com/reference/android/Manifest.permission#RECEIVE_WAP_PUSH).

----

[bool](class_bool.md) **permissions/record_audio** [🔗](class_editorexportplatformandroid.md)

Allows an application to record audio. See [RECORD_AUDIO](https://developer.android.com/reference/android/Manifest.permission#RECORD_AUDIO).

----

[bool](class_bool.md) **permissions/reorder_tasks** [🔗](class_editorexportplatformandroid.md)

Allows an application to change the Z-order of tasks. See [REORDER_TASKS](https://developer.android.com/reference/android/Manifest.permission#REORDER_TASKS).

----

[bool](class_bool.md) **permissions/restart_packages** [🔗](class_editorexportplatformandroid.md)

**Deprecated:** Deprecated in API level 15.

----

[bool](class_bool.md) **permissions/send_respond_via_message** [🔗](class_editorexportplatformandroid.md)

Allows an application (Phone) to send a request to other applications to handle the respond-via-message action during incoming calls. See [SEND_RESPOND_VIA_MESSAGE](https://developer.android.com/reference/android/Manifest.permission#SEND_RESPOND_VIA_MESSAGE).

----

[bool](class_bool.md) **permissions/send_sms** [🔗](class_editorexportplatformandroid.md)

Allows an application to send SMS messages. See [SEND_SMS](https://developer.android.com/reference/android/Manifest.permission#SEND_SMS).

----

[bool](class_bool.md) **permissions/set_activity_watcher** [🔗](class_editorexportplatformandroid.md)

Allows an application to watch and control how activities are started globally in the system.

----

[bool](class_bool.md) **permissions/set_alarm** [🔗](class_editorexportplatformandroid.md)

Allows an application to broadcast an Intent to set an alarm for the user. See [SET_ALARM](https://developer.android.com/reference/android/Manifest.permission#SET_ALARM).

----

[bool](class_bool.md) **permissions/set_always_finish** [🔗](class_editorexportplatformandroid.md)

Allows an application to control whether activities are immediately finished when put in the background. See [SET_ALWAYS_FINISH](https://developer.android.com/reference/android/Manifest.permission#SET_ALWAYS_FINISH).

----

[bool](class_bool.md) **permissions/set_animation_scale** [🔗](class_editorexportplatformandroid.md)

Allows to modify the global animation scaling factor. See [SET_ANIMATION_SCALE](https://developer.android.com/reference/android/Manifest.permission#SET_ANIMATION_SCALE).

----

[bool](class_bool.md) **permissions/set_debug_app** [🔗](class_editorexportplatformandroid.md)

Configure an application for debugging. See [SET_DEBUG_APP](https://developer.android.com/reference/android/Manifest.permission#SET_DEBUG_APP).

----

[bool](class_bool.md) **permissions/set_orientation** [🔗](class_editorexportplatformandroid.md)

Allows low-level access to setting the orientation (actually rotation) of the screen.

----

[bool](class_bool.md) **permissions/set_pointer_speed** [🔗](class_editorexportplatformandroid.md)

Allows low-level access to setting the pointer speed.

----

[bool](class_bool.md) **permissions/set_preferred_applications** [🔗](class_editorexportplatformandroid.md)

**Deprecated:** Deprecated in API level 15.

----

[bool](class_bool.md) **permissions/set_process_limit** [🔗](class_editorexportplatformandroid.md)

Allows an application to set the maximum number of (not needed) application processes that can be running. See [SET_PROCESS_LIMIT](https://developer.android.com/reference/android/Manifest.permission#SET_PROCESS_LIMIT).

----

[bool](class_bool.md) **permissions/set_time** [🔗](class_editorexportplatformandroid.md)

Allows applications to set the system time directly. See [SET_TIME](https://developer.android.com/reference/android/Manifest.permission#SET_TIME).

----

[bool](class_bool.md) **permissions/set_time_zone** [🔗](class_editorexportplatformandroid.md)

Allows applications to set the system time zone directly. See [SET_TIME_ZONE](https://developer.android.com/reference/android/Manifest.permission#SET_TIME_ZONE).

----

[bool](class_bool.md) **permissions/set_wallpaper** [🔗](class_editorexportplatformandroid.md)

Allows applications to set the wallpaper. See [SET_WALLPAPER](https://developer.android.com/reference/android/Manifest.permission#SET_WALLPAPER).

----

[bool](class_bool.md) **permissions/set_wallpaper_hints** [🔗](class_editorexportplatformandroid.md)

Allows applications to set the wallpaper hints. See [SET_WALLPAPER_HINTS](https://developer.android.com/reference/android/Manifest.permission#SET_WALLPAPER_HINTS).

----

[bool](class_bool.md) **permissions/signal_persistent_processes** [🔗](class_editorexportplatformandroid.md)

Allow an application to request that a signal be sent to all persistent processes. See [SIGNAL_PERSISTENT_PROCESSES](https://developer.android.com/reference/android/Manifest.permission#SIGNAL_PERSISTENT_PROCESSES).

----

[bool](class_bool.md) **permissions/status_bar** [🔗](class_editorexportplatformandroid.md)

Allows an application to open, close, or disable the status bar and its icons. See [STATUS_BAR](https://developer.android.com/reference/android/Manifest.permission#STATUS_BAR).

----

[bool](class_bool.md) **permissions/subscribed_feeds_read** [🔗](class_editorexportplatformandroid.md)

Allows an application to allow access the subscribed feeds ContentProvider.

----

[bool](class_bool.md) **permissions/subscribed_feeds_write** [🔗](class_editorexportplatformandroid.md)

**Deprecated:** This property may be changed or removed in future versions.

----

[bool](class_bool.md) **permissions/system_alert_window** [🔗](class_editorexportplatformandroid.md)

Allows an app to create windows using the type WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY, shown on top of all other apps. See [SYSTEM_ALERT_WINDOW](https://developer.android.com/reference/android/Manifest.permission#SYSTEM_ALERT_WINDOW).

----

[bool](class_bool.md) **permissions/transmit_ir** [🔗](class_editorexportplatformandroid.md)

Allows using the device's IR transmitter, if available. See [TRANSMIT_IR](https://developer.android.com/reference/android/Manifest.permission#TRANSMIT_IR).

----

[bool](class_bool.md) **permissions/uninstall_shortcut** [🔗](class_editorexportplatformandroid.md)

**Deprecated:** This property may be changed or removed in future versions.

----

[bool](class_bool.md) **permissions/update_device_stats** [🔗](class_editorexportplatformandroid.md)

Allows an application to update device statistics. See [UPDATE_DEVICE_STATS](https://developer.android.com/reference/android/Manifest.permission#UPDATE_DEVICE_STATS).

----

[bool](class_bool.md) **permissions/use_credentials** [🔗](class_editorexportplatformandroid.md)

Allows an application to request authtokens from the AccountManager.

----

[bool](class_bool.md) **permissions/use_sip** [🔗](class_editorexportplatformandroid.md)

Allows an application to use SIP service. See [USE_SIP](https://developer.android.com/reference/android/Manifest.permission#USE_SIP).

----

[bool](class_bool.md) **permissions/vibrate** [🔗](class_editorexportplatformandroid.md)

Allows access to the vibrator. See [VIBRATE](https://developer.android.com/reference/android/Manifest.permission#VIBRATE).

----

[bool](class_bool.md) **permissions/wake_lock** [🔗](class_editorexportplatformandroid.md)

Allows using PowerManager WakeLocks to keep processor from sleeping or screen from dimming. See [WAKE_LOCK](https://developer.android.com/reference/android/Manifest.permission#WAKE_LOCK).

----

[bool](class_bool.md) **permissions/write_apn_settings** [🔗](class_editorexportplatformandroid.md)

Allows applications to write the apn settings and read sensitive fields of an existing apn settings like user and password. See [WRITE_APN_SETTINGS](https://developer.android.com/reference/android/Manifest.permission#WRITE_APN_SETTINGS).

----

[bool](class_bool.md) **permissions/write_calendar** [🔗](class_editorexportplatformandroid.md)

Allows an application to write the user's calendar data. See [WRITE_CALENDAR](https://developer.android.com/reference/android/Manifest.permission#WRITE_CALENDAR).

----

[bool](class_bool.md) **permissions/write_call_log** [🔗](class_editorexportplatformandroid.md)

Allows an application to write (but not read) the user's call log data. See [WRITE_CALL_LOG](https://developer.android.com/reference/android/Manifest.permission#WRITE_CALL_LOG).

----

[bool](class_bool.md) **permissions/write_contacts** [🔗](class_editorexportplatformandroid.md)

Allows an application to write the user's contacts data. See [WRITE_CONTACTS](https://developer.android.com/reference/android/Manifest.permission#WRITE_CONTACTS).

----

[bool](class_bool.md) **permissions/write_external_storage** [🔗](class_editorexportplatformandroid.md)

Allows an application to write to external storage. See [WRITE_EXTERNAL_STORAGE](https://developer.android.com/reference/android/Manifest.permission#WRITE_EXTERNAL_STORAGE).

----

[bool](class_bool.md) **permissions/write_gservices** [🔗](class_editorexportplatformandroid.md)

Allows an application to modify the Google service map. See [WRITE_GSERVICES](https://developer.android.com/reference/android/Manifest.permission#WRITE_GSERVICES).

----

[bool](class_bool.md) **permissions/write_history_bookmarks** [🔗](class_editorexportplatformandroid.md)

Allows an application to write (but not read) the user's browsing history and bookmarks.

----

[bool](class_bool.md) **permissions/write_profile** [🔗](class_editorexportplatformandroid.md)

Allows an application to write (but not read) the user's personal profile data.

----

[bool](class_bool.md) **permissions/write_secure_settings** [🔗](class_editorexportplatformandroid.md)

Allows an application to read or write the secure system settings. See [WRITE_SECURE_SETTINGS](https://developer.android.com/reference/android/Manifest.permission#WRITE_SECURE_SETTINGS).

----

[bool](class_bool.md) **permissions/write_settings** [🔗](class_editorexportplatformandroid.md)

Allows an application to read or write the system settings. See [WRITE_SETTINGS](https://developer.android.com/reference/android/Manifest.permission#WRITE_SETTINGS).

----

[bool](class_bool.md) **permissions/write_sms** [🔗](class_editorexportplatformandroid.md)

Allows an application to write SMS messages.

----

[bool](class_bool.md) **permissions/write_social_stream** [🔗](class_editorexportplatformandroid.md)

Allows an application to write (but not read) the user's social stream data.

----

[bool](class_bool.md) **permissions/write_sync_settings** [🔗](class_editorexportplatformandroid.md)

Allows applications to write the sync settings. See [WRITE_SYNC_SETTINGS](https://developer.android.com/reference/android/Manifest.permission#WRITE_SYNC_SETTINGS).

----

[bool](class_bool.md) **permissions/write_user_dictionary** [🔗](class_editorexportplatformandroid.md)

Allows an application to write to the user dictionary.

----

[Color](class_color.md) **screen/background_color** [🔗](class_editorexportplatformandroid.md)

The background color used for the root window. By default it's [Color.BLACK](class_color.md).

----

[bool](class_bool.md) **screen/edge_to_edge** [🔗](class_editorexportplatformandroid.md)

If `true`, this makes the navigation and status bars translucent and allows the application content to extend edge to edge.

**Note:** You should ensure that none of the application content is occluded by system elements by using the [DisplayServer.get_display_safe_area()](class_displayserver.md) and [DisplayServer.get_display_cutouts()](class_displayserver.md) methods.

----

[bool](class_bool.md) **screen/immersive_mode** [🔗](class_editorexportplatformandroid.md)

If `true`, hides the navigation and status bar. Set [DisplayServer.window_set_mode()](class_displayserver.md) to change this at runtime.

----

[bool](class_bool.md) **screen/support_large** [🔗](class_editorexportplatformandroid.md)

Indicates whether the application supports larger screen form-factors.

----

[bool](class_bool.md) **screen/support_normal** [🔗](class_editorexportplatformandroid.md)

Indicates whether an application supports the "normal" screen form-factors.

----

[bool](class_bool.md) **screen/support_small** [🔗](class_editorexportplatformandroid.md)

Indicates whether the application supports smaller screen form-factors.

----

[bool](class_bool.md) **screen/support_xlarge** [🔗](class_editorexportplatformandroid.md)

Indicates whether the application supports extra large screen form-factors.

----

[bool](class_bool.md) **shader_baker/enabled** [🔗](class_editorexportplatformandroid.md)

If `true`, shaders will be compiled and embedded in the application. This option is only supported when using the Forward+ or Mobile renderers.

**Note:** When exporting as a dedicated server, the shader baker is always disabled since no rendering is performed.

----

[Color](class_color.md) **splash_screen/background_color** [🔗](class_editorexportplatformandroid.md)

The background color used for the system splash screen window.

If not set, it will fallback to [launcher_icons/adaptive_background_432x432](class_editorexportplatformandroid.md).

**Note:** This is only applied if [gradle_build/use_gradle_build](class_editorexportplatformandroid.md) is enabled.

----

[String](class_string.md) **splash_screen/branding_image** [🔗](class_editorexportplatformandroid.md)

System splash screen branding image file. If left empty, no branding image will be used. See [splash-screen dimensions](https://developer.android.com/develop/ui/views/launch/splash-screen#dimensions).

**Note:** Can be used to set an image to be shown at the bottom of the splash screen.

----

[bool](class_bool.md) **splash_screen/disable_godot_boot_splash** [🔗](class_editorexportplatformandroid.md)

If `true`, Godot's boot splash will not be shown, and the system boot splash will remain visible for a longer time, until the mainloop starts.

----

[String](class_string.md) **splash_screen/icon** [🔗](class_editorexportplatformandroid.md)

System splash screen icon file. If left empty, it will fall back to [launcher_icons/adaptive_foreground_432x432](class_editorexportplatformandroid.md). See [splash-screen dimensions](https://developer.android.com/develop/ui/views/launch/splash-screen#dimensions).

**Note:** You can provide an [AnimatedVectorDrawable (AVD)](https://developer.android.com/reference/android/graphics/drawable/AnimatedVectorDrawable) XML. However, the XML file will only be used if [gradle_build/use_gradle_build](class_editorexportplatformandroid.md) is enabled. If not, it will fall back to [launcher_icons/adaptive_background_432x432](class_editorexportplatformandroid.md).

----

[bool](class_bool.md) **user_data_backup/allow** [🔗](class_editorexportplatformandroid.md)

If `true`, allows the application to participate in the backup and restore infrastructure.

----

[int](class_int.md) **version/code** [🔗](class_editorexportplatformandroid.md)

Machine-readable application version. This must be incremented for every new release pushed to the Play Store.

----

[String](class_string.md) **version/name** [🔗](class_editorexportplatformandroid.md)

Application version visible to the user. Falls back to [ProjectSettings.application/config/version](class_projectsettings.md) if left empty.

----

[int](class_int.md) **xr_features/xr_mode** [🔗](class_editorexportplatformandroid.md)

The extended reality (XR) mode for this application.
