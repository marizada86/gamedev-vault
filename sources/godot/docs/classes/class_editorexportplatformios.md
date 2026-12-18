---
title: "EditorExportPlatformIOS"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorexportplatformios.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorexportplatformios.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorexportplatformios.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 755ca6b5c3751a62dcddf903c60f0b4e7d20b5fb215034db719634ee1cb1a682
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorExportPlatformIOS

**Inherits:** [EditorExportPlatformAppleEmbedded](class_editorexportplatformappleembedded.md) **<** [EditorExportPlatform](class_editorexportplatform.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Exporter for iOS.

## Tutorials

- [Exporting for iOS](../tutorials/export/exporting_for_ios.md)

- [iOS plugins documentation index](../tutorials/platform/ios/index.md)

## Properties

| [String](class_string.md) | [application/additional_plist_content](class_editorexportplatformios.md) |
| --- | --- |
| [String](class_string.md) | [application/app_store_team_id](class_editorexportplatformios.md) |
| [String](class_string.md) | [application/bundle_identifier](class_editorexportplatformios.md) |
| [String](class_string.md) | [application/code_sign_identity_debug](class_editorexportplatformios.md) |
| [String](class_string.md) | [application/code_sign_identity_release](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [application/delete_old_export_files_unconditionally](class_editorexportplatformios.md) |
| [int](class_int.md) | [application/export_method_debug](class_editorexportplatformios.md) |
| [int](class_int.md) | [application/export_method_release](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [application/export_project_only](class_editorexportplatformios.md) |
| [int](class_int.md) | [application/icon_interpolation](class_editorexportplatformios.md) |
| [String](class_string.md) | [application/min_ios_version](class_editorexportplatformios.md) |
| [String](class_string.md) | [application/provisioning_profile_specifier_debug](class_editorexportplatformios.md) |
| [String](class_string.md) | [application/provisioning_profile_specifier_release](class_editorexportplatformios.md) |
| [String](class_string.md) | [application/provisioning_profile_uuid_debug](class_editorexportplatformios.md) |
| [String](class_string.md) | [application/provisioning_profile_uuid_release](class_editorexportplatformios.md) |
| [String](class_string.md) | [application/short_version](class_editorexportplatformios.md) |
| [String](class_string.md) | [application/signature](class_editorexportplatformios.md) |
| [int](class_int.md) | [application/targeted_device_family](class_editorexportplatformios.md) |
| [String](class_string.md) | [application/version](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [architectures/arm64](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [capabilities/access_wifi](class_editorexportplatformios.md) |
| [PackedStringArray](class_packedstringarray.md) | [capabilities/additional](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [capabilities/performance_a12](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [capabilities/performance_gaming_tier](class_editorexportplatformios.md) |
| [String](class_string.md) | [custom_template/debug](class_editorexportplatformios.md) |
| [String](class_string.md) | [custom_template/release](class_editorexportplatformios.md) |
| [String](class_string.md) | [entitlements/additional](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [entitlements/game_center](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [entitlements/increased_memory_limit](class_editorexportplatformios.md) |
| [String](class_string.md) | [entitlements/push_notifications](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/app_store_1024x1024](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/app_store_1024x1024_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/app_store_1024x1024_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/icon_1024x1024](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/icon_1024x1024_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/icon_1024x1024_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ios_128x128](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ios_128x128_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ios_128x128_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ios_136x136](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ios_136x136_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ios_136x136_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ios_192x192](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ios_192x192_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ios_192x192_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ipad_152x152](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ipad_152x152_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ipad_152x152_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ipad_167x167](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ipad_167x167_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/ipad_167x167_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/iphone_120x120](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/iphone_120x120_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/iphone_120x120_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/iphone_180x180](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/iphone_180x180_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/iphone_180x180_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/notification_40x40](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/notification_40x40_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/notification_40x40_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/notification_60x60](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/notification_60x60_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/notification_60x60_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/notification_76x76](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/notification_76x76_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/notification_76x76_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/notification_114x114](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/notification_114x114_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/notification_114x114_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/settings_58x58](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/settings_58x58_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/settings_58x58_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/settings_87x87](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/settings_87x87_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/settings_87x87_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/spotlight_80x80](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/spotlight_80x80_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/spotlight_80x80_tinted](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/spotlight_120x120](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/spotlight_120x120_dark](class_editorexportplatformios.md) |
| [String](class_string.md) | [icons/spotlight_120x120_tinted](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [modules/camera](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/active_keyboard_access_reasons](class_editorexportplatformios.md) |
| [String](class_string.md) | [privacy/camera_usage_description](class_editorexportplatformios.md) |
| [Dictionary](class_dictionary.md) | [privacy/camera_usage_description_localized](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/advertising_data/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/advertising_data/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/advertising_data/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/advertising_data/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/audio_data/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/audio_data/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/audio_data/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/audio_data/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/browsing_history/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/browsing_history/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/browsing_history/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/browsing_history/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/coarse_location/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/coarse_location/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/coarse_location/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/coarse_location/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/contacts/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/contacts/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/contacts/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/contacts/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/crash_data/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/crash_data/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/crash_data/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/crash_data/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/credit_info/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/credit_info/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/credit_info/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/credit_info/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/customer_support/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/customer_support/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/customer_support/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/customer_support/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/device_id/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/device_id/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/device_id/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/device_id/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/email_address/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/email_address/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/email_address/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/email_address/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/emails_or_text_messages/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/emails_or_text_messages/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/emails_or_text_messages/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/emails_or_text_messages/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/environment_scanning/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/environment_scanning/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/environment_scanning/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/environment_scanning/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/fitness/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/fitness/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/fitness/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/fitness/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/gameplay_content/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/gameplay_content/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/gameplay_content/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/gameplay_content/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/hands/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/hands/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/hands/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/hands/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/head/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/head/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/head/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/head/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/health/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/health/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/health/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/health/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/name/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/name/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/name/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/name/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_contact_info/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/other_contact_info/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_contact_info/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_contact_info/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_data_types/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/other_data_types/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_data_types/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_data_types/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_diagnostic_data/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/other_diagnostic_data/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_diagnostic_data/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_diagnostic_data/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_financial_info/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/other_financial_info/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_financial_info/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_financial_info/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_usage_data/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/other_usage_data/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_usage_data/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_usage_data/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_user_content/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/other_user_content/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_user_content/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_user_content/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/payment_info/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/payment_info/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/payment_info/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/payment_info/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/performance_data/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/performance_data/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/performance_data/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/performance_data/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/phone_number/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/phone_number/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/phone_number/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/phone_number/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/photos_or_videos/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/photos_or_videos/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/photos_or_videos/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/photos_or_videos/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/physical_address/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/physical_address/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/physical_address/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/physical_address/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/precise_location/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/precise_location/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/precise_location/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/precise_location/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/product_interaction/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/product_interaction/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/product_interaction/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/product_interaction/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/purchase_history/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/purchase_history/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/purchase_history/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/purchase_history/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/search_history/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/search_history/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/search_history/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/search_history/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/sensitive_info/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/sensitive_info/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/sensitive_info/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/sensitive_info/used_for_tracking](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/user_id/collected](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/collected_data/user_id/collection_purposes](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/user_id/linked_to_user](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/collected_data/user_id/used_for_tracking](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/disk_space_access_reasons](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/file_timestamp_access_reasons](class_editorexportplatformios.md) |
| [String](class_string.md) | [privacy/microphone_usage_description](class_editorexportplatformios.md) |
| [Dictionary](class_dictionary.md) | [privacy/microphone_usage_description_localized](class_editorexportplatformios.md) |
| [String](class_string.md) | [privacy/photolibrary_usage_description](class_editorexportplatformios.md) |
| [Dictionary](class_dictionary.md) | [privacy/photolibrary_usage_description_localized](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/system_boot_time_access_reasons](class_editorexportplatformios.md) |
| [PackedStringArray](class_packedstringarray.md) | [privacy/tracking_domains](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [privacy/tracking_enabled](class_editorexportplatformios.md) |
| [int](class_int.md) | [privacy/user_defaults_access_reasons](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [shader_baker/enabled](class_editorexportplatformios.md) |
| [Color](class_color.md) | [storyboard/custom_bg_color](class_editorexportplatformios.md) |
| [String](class_string.md) | [storyboard/custom_image@2x](class_editorexportplatformios.md) |
| [String](class_string.md) | [storyboard/custom_image@3x](class_editorexportplatformios.md) |
| [int](class_int.md) | [storyboard/image_scale_mode](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [storyboard/use_custom_bg_color](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [user_data/accessible_from_files_app](class_editorexportplatformios.md) |
| [bool](class_bool.md) | [user_data/accessible_from_itunes_sharing](class_editorexportplatformios.md) |

----

## Property Descriptions

[String](class_string.md) **application/additional_plist_content** [🔗](class_editorexportplatformios.md)

Additional data added to the root `<dict>` section of the [Info.plist](https://developer.apple.com/documentation/bundleresources/information_property_list) file. The value should be an XML section with pairs of key-value elements, e.g.:

```text
<key>key_name</key>
<string>value</string>
```

----

[String](class_string.md) **application/app_store_team_id** [🔗](class_editorexportplatformios.md)

Apple Team ID, unique 10-character string. To locate your Team ID check the "Membership details" section in your Apple developer account dashboard, or "Organizational Unit" of your code signing certificate. See [Locate your Team ID](https://developer.apple.com/help/account/manage-your-team/locate-your-team-id).

----

[String](class_string.md) **application/bundle_identifier** [🔗](class_editorexportplatformios.md)

Unique application identifier in a reverse-DNS format, can only contain alphanumeric characters (`A-Z`, `a-z`, and `0-9`), hyphens (`-`), and periods (`.`).

----

[String](class_string.md) **application/code_sign_identity_debug** [🔗](class_editorexportplatformios.md)

The "Full Name", "Common Name", or SHA-1 hash of the signing identity used for debug export.

----

[String](class_string.md) **application/code_sign_identity_release** [🔗](class_editorexportplatformios.md)

The "Full Name", "Common Name", or SHA-1 hash of the signing identity used for release export.

----

[bool](class_bool.md) **application/delete_old_export_files_unconditionally** [🔗](class_editorexportplatformios.md)

If `true`, existing "project name" and "project name.xcodeproj" in the export destination directory will be unconditionally deleted during export.

----

[int](class_int.md) **application/export_method_debug** [🔗](class_editorexportplatformios.md)

Application distribution target (debug export).

----

[int](class_int.md) **application/export_method_release** [🔗](class_editorexportplatformios.md)

Application distribution target (release export).

----

[bool](class_bool.md) **application/export_project_only** [🔗](class_editorexportplatformios.md)

If `true`, exports iOS project files without building an XCArchive or `.ipa` file. If `false`, exports iOS project files and builds an XCArchive and `.ipa` file at the same time. When combining Godot with Fastlane or other build pipelines, you may want to set this to `true`.

----

[int](class_int.md) **application/icon_interpolation** [🔗](class_editorexportplatformios.md)

Interpolation method used to resize application icon.

----

[String](class_string.md) **application/min_ios_version** [🔗](class_editorexportplatformios.md)

Minimum version of iOS required for this application to run in the `major.minor.patch` or `major.minor` format, can only contain numeric characters (`0-9`) and periods (`.`).

----

[String](class_string.md) **application/provisioning_profile_specifier_debug** [🔗](class_editorexportplatformios.md)

Name of the provisioning profile. Sets Xcode `PROVISIONING_PROFILE_SPECIFIER` for debug. [Used for manual provisioning](https://developer.apple.com/documentation/xcode/build-settings-reference#Provisioning-Profile).

Can be overridden with the environment variable `GODOT_APPLE_PLATFORM_PROFILE_SPECIFIER_DEBUG`.

----

[String](class_string.md) **application/provisioning_profile_specifier_release** [🔗](class_editorexportplatformios.md)

Name of the provisioning profile. Sets Xcode `PROVISIONING_PROFILE_SPECIFIER` for release. [Used for manual provisioning](https://developer.apple.com/documentation/xcode/build-settings-reference#Provisioning-Profile).

Can be overridden with the environment variable `GODOT_APPLE_PLATFORM_PROFILE_SPECIFIER_RELEASE`.

----

[String](class_string.md) **application/provisioning_profile_uuid_debug** [🔗](class_editorexportplatformios.md)

UUID of the provisioning profile. If left empty, Xcode will download or create a provisioning profile automatically. See [Edit, download, or delete provisioning profiles](https://developer.apple.com/help/account/manage-profiles/edit-download-or-delete-profiles).

Can be overridden with the environment variable `GODOT_APPLE_PLATFORM_PROVISIONING_PROFILE_UUID_DEBUG`.

----

[String](class_string.md) **application/provisioning_profile_uuid_release** [🔗](class_editorexportplatformios.md)

UUID of the provisioning profile. If left empty, Xcode will download or create a provisioning profile automatically. See [Edit, download, or delete provisioning profiles](https://developer.apple.com/help/account/manage-profiles/edit-download-or-delete-profiles).

Can be overridden with the environment variable `GODOT_APPLE_PLATFORM_PROVISIONING_PROFILE_UUID_RELEASE`.

----

[String](class_string.md) **application/short_version** [🔗](class_editorexportplatformios.md)

Application version visible to the user. Can only contain numeric characters (`0-9`) and periods (`.`). Falls back to [ProjectSettings.application/config/version](class_projectsettings.md) if left empty.

**Note:** This value is used for the *Identity > Version* value in the generated Xcode project.

----

[String](class_string.md) **application/signature** [🔗](class_editorexportplatformios.md)

A four-character creator code that is specific to the bundle. Optional.

----

[int](class_int.md) **application/targeted_device_family** [🔗](class_editorexportplatformios.md)

Supported device family.

----

[String](class_string.md) **application/version** [🔗](class_editorexportplatformios.md)

Machine-readable application version in the `major.minor.patch` format. Can only contain numeric characters (`0-9`) and periods (`.`). This must be incremented with every new release pushed to the App Store. Falls back to [ProjectSettings.application/config/version](class_projectsettings.md) if left empty.

**Note:** This value is used for the *Identity > Build* value in the generated Xcode project.

----

[bool](class_bool.md) **architectures/arm64** [🔗](class_editorexportplatformios.md)

If `true`, `arm64` binaries are included in the exported project.

----

[bool](class_bool.md) **capabilities/access_wifi** [🔗](class_editorexportplatformios.md)

If `true`, networking features related to Wi-Fi access are enabled. See [Required Device Capabilities](https://developer.apple.com/support/required-device-capabilities/).

----

[PackedStringArray](class_packedstringarray.md) **capabilities/additional** [🔗](class_editorexportplatformios.md)

Additional data added to the `UIRequiredDeviceCapabilities` array of the `Info.plist` file.

----

[bool](class_bool.md) **capabilities/performance_a12** [🔗](class_editorexportplatformios.md)

Requires the graphics performance and features of the A12 Bionic and later chips (devices supporting all Vulkan renderer features).

Enabling this option limits supported devices to: iPhone XS, iPhone XR, iPad Mini (5th gen.), iPad Air (3rd gen.), iPad (8th gen), and newer.

----

[bool](class_bool.md) **capabilities/performance_gaming_tier** [🔗](class_editorexportplatformios.md)

Requires the graphics performance and features of the A17 Pro and later chips.

Enabling this option limits supported devices to: iPhone 15 Pro and newer.

----

[String](class_string.md) **custom_template/debug** [🔗](class_editorexportplatformios.md)

Path to the custom export template. If left empty, default template is used.

----

[String](class_string.md) **custom_template/release** [🔗](class_editorexportplatformios.md)

Path to the custom export template. If left empty, default template is used.

----

[String](class_string.md) **entitlements/additional** [🔗](class_editorexportplatformios.md)

Additional data added to the root `<dict>` section of the [.entitlements](https://developer.apple.com/documentation/bundleresources/entitlements) file. The value should be an XML section with pairs of key-value elements, for example:

```text
<key>key_name</key>
<string>value</string>
```

----

[bool](class_bool.md) **entitlements/game_center** [🔗](class_editorexportplatformios.md)

If `true`, allows access to Game Center features. See [com.apple.developer.game-center](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_developer_game-center).

----

[bool](class_bool.md) **entitlements/increased_memory_limit** [🔗](class_editorexportplatformios.md)

If `true`, hints that the app might perform better with a higher memory limit. See [com.apple.developer.kernel.increased-memory-limit](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_developer_kernel_increased-memory-limit).

----

[String](class_string.md) **entitlements/push_notifications** [🔗](class_editorexportplatformios.md)

Environment for Apple Push Notification service. See [aps-environment](https://developer.apple.com/documentation/bundleresources/entitlements/aps-environment).

----

[String](class_string.md) **icons/app_store_1024x1024** [🔗](class_editorexportplatformios.md)

App Store application icon file. If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/app_store_1024x1024_dark** [🔗](class_editorexportplatformios.md)

App Store application icon file, dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/app_store_1024x1024_tinted** [🔗](class_editorexportplatformios.md)

App Store application icon file, tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/icon_1024x1024** [🔗](class_editorexportplatformios.md)

Base application icon used to generate other icons. If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/icon_1024x1024_dark** [🔗](class_editorexportplatformios.md)

Base application icon used to generate other icons, dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/icon_1024x1024_tinted** [🔗](class_editorexportplatformios.md)

Base application icon used to generate other icons, tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ios_128x128** [🔗](class_editorexportplatformios.md)

iOS application 64×64 icon file (2× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ios_128x128_dark** [🔗](class_editorexportplatformios.md)

iOS application 64×64 icon file (2× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ios_128x128_tinted** [🔗](class_editorexportplatformios.md)

iOS application 64×64 icon file (2× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ios_136x136** [🔗](class_editorexportplatformios.md)

iOS application 68×68 icon file (2× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ios_136x136_dark** [🔗](class_editorexportplatformios.md)

iOS application 68×68 icon file (2× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ios_136x136_tinted** [🔗](class_editorexportplatformios.md)

iOS application 68×68 icon file (2× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ios_192x192** [🔗](class_editorexportplatformios.md)

iOS application 64×64 icon file (3× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ios_192x192_dark** [🔗](class_editorexportplatformios.md)

iOS application 64×64 icon file (3× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ios_192x192_tinted** [🔗](class_editorexportplatformios.md)

iOS application 64×64 icon file (3× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ipad_152x152** [🔗](class_editorexportplatformios.md)

Home screen application icon file on iPad (2× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ipad_152x152_dark** [🔗](class_editorexportplatformios.md)

Home screen application icon file on iPad (2× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ipad_152x152_tinted** [🔗](class_editorexportplatformios.md)

Home screen application icon file on iPad (2× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ipad_167x167** [🔗](class_editorexportplatformios.md)

Home screen application icon file on iPad (3× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ipad_167x167_dark** [🔗](class_editorexportplatformios.md)

Home screen application icon file on iPad (3× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/ipad_167x167_tinted** [🔗](class_editorexportplatformios.md)

Home screen application icon file on iPad (3× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/iphone_120x120** [🔗](class_editorexportplatformios.md)

Home screen application icon file on iPhone (2× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/iphone_120x120_dark** [🔗](class_editorexportplatformios.md)

Home screen application icon file on iPhone (2× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/iphone_120x120_tinted** [🔗](class_editorexportplatformios.md)

Home screen application icon file on iPhone (2× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/iphone_180x180** [🔗](class_editorexportplatformios.md)

Home screen application icon file on iPhone (3× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/iphone_180x180_dark** [🔗](class_editorexportplatformios.md)

Home screen application icon file on iPhone (3× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/iphone_180x180_tinted** [🔗](class_editorexportplatformios.md)

Home screen application icon file on iPhone (3× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/notification_40x40** [🔗](class_editorexportplatformios.md)

Notification icon file on iPad and iPhone (2× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/notification_40x40_dark** [🔗](class_editorexportplatformios.md)

Notification icon file on iPad and iPhone (2× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/notification_40x40_tinted** [🔗](class_editorexportplatformios.md)

Notification icon file on iPad and iPhone (2× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/notification_60x60** [🔗](class_editorexportplatformios.md)

Notification icon file on iPhone (3× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/notification_60x60_dark** [🔗](class_editorexportplatformios.md)

Notification icon file on iPhone (3× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/notification_60x60_tinted** [🔗](class_editorexportplatformios.md)

Notification icon file on iPhone (3× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/notification_76x76** [🔗](class_editorexportplatformios.md)

Notification icon file on iPad and iPhone (2× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/notification_76x76_dark** [🔗](class_editorexportplatformios.md)

Notification icon file on iPad and iPhone (2× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/notification_76x76_tinted** [🔗](class_editorexportplatformios.md)

Notification icon file on iPad and iPhone (2× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/notification_114x114** [🔗](class_editorexportplatformios.md)

Notification icon file on iPad and iPhone (3× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/notification_114x114_dark** [🔗](class_editorexportplatformios.md)

Notification icon file on iPad and iPhone (3× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/notification_114x114_tinted** [🔗](class_editorexportplatformios.md)

Notification icon file on iPad and iPhone (3× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/settings_58x58** [🔗](class_editorexportplatformios.md)

Application settings icon file on iPad and iPhone (2× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/settings_58x58_dark** [🔗](class_editorexportplatformios.md)

Application settings icon file on iPad and iPhone (2× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/settings_58x58_tinted** [🔗](class_editorexportplatformios.md)

Application settings icon file on iPad and iPhone (2× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/settings_87x87** [🔗](class_editorexportplatformios.md)

Application settings icon file on iPhone (3× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/settings_87x87_dark** [🔗](class_editorexportplatformios.md)

Application settings icon file on iPhone (3× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/settings_87x87_tinted** [🔗](class_editorexportplatformios.md)

Application settings icon file on iPhone (3× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/spotlight_80x80** [🔗](class_editorexportplatformios.md)

Spotlight icon file on iPad and iPhone (2× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/spotlight_80x80_dark** [🔗](class_editorexportplatformios.md)

Spotlight icon file on iPad and iPhone (2× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/spotlight_80x80_tinted** [🔗](class_editorexportplatformios.md)

Spotlight icon file on iPad and iPhone (2× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/spotlight_120x120** [🔗](class_editorexportplatformios.md)

Spotlight icon file on iPad and iPhone (3× DPI). If left empty, it will fall back to [ProjectSettings.application/config/icon](class_projectsettings.md). See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/spotlight_120x120_dark** [🔗](class_editorexportplatformios.md)

Spotlight icon file on iPad and iPhone (3× DPI), dark version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[String](class_string.md) **icons/spotlight_120x120_tinted** [🔗](class_editorexportplatformios.md)

Spotlight icon file on iPad and iPhone (3× DPI), tinted version. See [App icons](https://developer.apple.com/design/human-interface-guidelines/foundations/app-icons).

----

[bool](class_bool.md) **modules/camera** [🔗](class_editorexportplatformios.md)

If `true`, [CameraServer](class_cameraserver.md) module is added to the exported project.

----

[int](class_int.md) **privacy/active_keyboard_access_reasons** [🔗](class_editorexportplatformios.md)

The reasons your app uses active keyboard API. See [Describing use of required reason API](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_use_of_required_reason_api).

----

[String](class_string.md) **privacy/camera_usage_description** [🔗](class_editorexportplatformios.md)

A message displayed when requesting access to the device's camera (in English).

----

[Dictionary](class_dictionary.md) **privacy/camera_usage_description_localized** [🔗](class_editorexportplatformios.md)

A message displayed when requesting access to the device's camera (localized).

----

[bool](class_bool.md) **privacy/collected_data/advertising_data/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects advertising data.

----

[int](class_int.md) **privacy/collected_data/advertising_data/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects advertising data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/advertising_data/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links advertising data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/advertising_data/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses advertising data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/audio_data/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects audio data.

----

[int](class_int.md) **privacy/collected_data/audio_data/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects audio data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/audio_data/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links audio data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/audio_data/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses audio data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/browsing_history/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects browsing history.

----

[int](class_int.md) **privacy/collected_data/browsing_history/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects browsing history. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/browsing_history/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links browsing history to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/browsing_history/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses browsing history for tracking.

----

[bool](class_bool.md) **privacy/collected_data/coarse_location/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects coarse location data.

----

[int](class_int.md) **privacy/collected_data/coarse_location/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects coarse location data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/coarse_location/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links coarse location data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/coarse_location/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses coarse location data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/contacts/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects contacts.

----

[int](class_int.md) **privacy/collected_data/contacts/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects contacts. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/contacts/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links contacts to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/contacts/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses contacts for tracking.

----

[bool](class_bool.md) **privacy/collected_data/crash_data/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects crash data.

----

[int](class_int.md) **privacy/collected_data/crash_data/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects crash data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/crash_data/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links crash data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/crash_data/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses crash data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/credit_info/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects credit information.

----

[int](class_int.md) **privacy/collected_data/credit_info/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects credit information. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/credit_info/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links credit information to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/credit_info/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses credit information for tracking.

----

[bool](class_bool.md) **privacy/collected_data/customer_support/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects customer support data.

----

[int](class_int.md) **privacy/collected_data/customer_support/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects customer support data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/customer_support/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links customer support data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/customer_support/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses customer support data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/device_id/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects device IDs.

----

[int](class_int.md) **privacy/collected_data/device_id/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects device IDs. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/device_id/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links device IDs to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/device_id/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses device IDs for tracking.

----

[bool](class_bool.md) **privacy/collected_data/email_address/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects email addresses.

----

[int](class_int.md) **privacy/collected_data/email_address/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects email addresses. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/email_address/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links email addresses to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/email_address/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses email addresses for tracking.

----

[bool](class_bool.md) **privacy/collected_data/emails_or_text_messages/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects emails or text messages.

----

[int](class_int.md) **privacy/collected_data/emails_or_text_messages/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects emails or text messages. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/emails_or_text_messages/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links emails or text messages to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/emails_or_text_messages/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses emails or text messages for tracking.

----

[bool](class_bool.md) **privacy/collected_data/environment_scanning/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects environment scanning data.

----

[int](class_int.md) **privacy/collected_data/environment_scanning/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects environment scanning data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/environment_scanning/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links environment scanning data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/environment_scanning/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses environment scanning data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/fitness/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects fitness and exercise data.

----

[int](class_int.md) **privacy/collected_data/fitness/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects fitness and exercise data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/fitness/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links fitness and exercise data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/fitness/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses fitness and exercise data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/gameplay_content/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects gameplay content.

----

[int](class_int.md) **privacy/collected_data/gameplay_content/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects gameplay content. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/gameplay_content/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links gameplay content to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/gameplay_content/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses gameplay content for tracking.

----

[bool](class_bool.md) **privacy/collected_data/hands/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects user's hand structure and hand movements.

----

[int](class_int.md) **privacy/collected_data/hands/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects user's hand structure and hand movements. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/hands/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links user's hand structure and hand movements to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/hands/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses user's hand structure and hand movements for tracking.

----

[bool](class_bool.md) **privacy/collected_data/head/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects user's head movement.

----

[int](class_int.md) **privacy/collected_data/head/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects user's head movement. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/head/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links user's head movement to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/head/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses user's head movement for tracking.

----

[bool](class_bool.md) **privacy/collected_data/health/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects health and medical data.

----

[int](class_int.md) **privacy/collected_data/health/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects health and medical data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/health/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links health and medical data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/health/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses health and medical data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/name/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects user's name.

----

[int](class_int.md) **privacy/collected_data/name/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects user's name. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/name/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links user's name to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/name/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses user's name for tracking.

----

[bool](class_bool.md) **privacy/collected_data/other_contact_info/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects any other contact information.

----

[int](class_int.md) **privacy/collected_data/other_contact_info/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects any other contact information. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/other_contact_info/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links any other contact information to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/other_contact_info/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses any other contact information for tracking.

----

[bool](class_bool.md) **privacy/collected_data/other_data_types/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects any other data.

----

[int](class_int.md) **privacy/collected_data/other_data_types/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects any other data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/other_data_types/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links any other data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/other_data_types/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses any other data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/other_diagnostic_data/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects any other diagnostic data.

----

[int](class_int.md) **privacy/collected_data/other_diagnostic_data/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects any other diagnostic data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/other_diagnostic_data/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links any other diagnostic data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/other_diagnostic_data/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses any other diagnostic data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/other_financial_info/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects any other financial information.

----

[int](class_int.md) **privacy/collected_data/other_financial_info/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects any other financial information. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/other_financial_info/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links any other financial information to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/other_financial_info/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses any other financial information for tracking.

----

[bool](class_bool.md) **privacy/collected_data/other_usage_data/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects any other usage data.

----

[int](class_int.md) **privacy/collected_data/other_usage_data/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects any other usage data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/other_usage_data/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links any other usage data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/other_usage_data/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses any other usage data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/other_user_content/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects any other user generated content.

----

[int](class_int.md) **privacy/collected_data/other_user_content/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects any other user generated content. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/other_user_content/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links any other user generated content to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/other_user_content/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses any other user generated content for tracking.

----

[bool](class_bool.md) **privacy/collected_data/payment_info/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects payment information.

----

[int](class_int.md) **privacy/collected_data/payment_info/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects payment information. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/payment_info/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links payment information to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/payment_info/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses payment information for tracking.

----

[bool](class_bool.md) **privacy/collected_data/performance_data/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects performance data.

----

[int](class_int.md) **privacy/collected_data/performance_data/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects performance data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/performance_data/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links performance data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/performance_data/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses performance data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/phone_number/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects phone numbers.

----

[int](class_int.md) **privacy/collected_data/phone_number/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects phone numbers. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/phone_number/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links phone numbers to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/phone_number/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses phone numbers for tracking.

----

[bool](class_bool.md) **privacy/collected_data/photos_or_videos/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects photos or videos.

----

[int](class_int.md) **privacy/collected_data/photos_or_videos/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects photos or videos. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/photos_or_videos/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links photos or videos to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/photos_or_videos/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses photos or videos for tracking.

----

[bool](class_bool.md) **privacy/collected_data/physical_address/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects physical addresses.

----

[int](class_int.md) **privacy/collected_data/physical_address/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects physical addresses. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/physical_address/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links physical addresses to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/physical_address/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses physical addresses for tracking.

----

[bool](class_bool.md) **privacy/collected_data/precise_location/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects precise location data.

----

[int](class_int.md) **privacy/collected_data/precise_location/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects precise location data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/precise_location/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links precise location data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/precise_location/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses precise location data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/product_interaction/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects product interaction data.

----

[int](class_int.md) **privacy/collected_data/product_interaction/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects product interaction data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/product_interaction/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links product interaction data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/product_interaction/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses product interaction data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/purchase_history/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects purchase history.

----

[int](class_int.md) **privacy/collected_data/purchase_history/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects purchase history. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/purchase_history/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links purchase history to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/purchase_history/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses purchase history for tracking.

----

[bool](class_bool.md) **privacy/collected_data/search_history/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects search history.

----

[int](class_int.md) **privacy/collected_data/search_history/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects search history. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/search_history/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links search history to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/search_history/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses search history for tracking.

----

[bool](class_bool.md) **privacy/collected_data/sensitive_info/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects sensitive user information.

----

[int](class_int.md) **privacy/collected_data/sensitive_info/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects sensitive user information. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/sensitive_info/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links sensitive user information to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/sensitive_info/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses sensitive user information for tracking.

----

[bool](class_bool.md) **privacy/collected_data/user_id/collected** [🔗](class_editorexportplatformios.md)

Indicates whether your app collects user IDs.

----

[int](class_int.md) **privacy/collected_data/user_id/collection_purposes** [🔗](class_editorexportplatformios.md)

The reasons your app collects user IDs. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/user_id/linked_to_user** [🔗](class_editorexportplatformios.md)

Indicates whether your app links user IDs to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/user_id/used_for_tracking** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses user IDs for tracking.

----

[int](class_int.md) **privacy/disk_space_access_reasons** [🔗](class_editorexportplatformios.md)

The reasons your app uses free disk space API. See [Describing use of required reason API](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_use_of_required_reason_api).

----

[int](class_int.md) **privacy/file_timestamp_access_reasons** [🔗](class_editorexportplatformios.md)

The reasons your app uses file timestamp/metadata API. See [Describing use of required reason API](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_use_of_required_reason_api).

----

[String](class_string.md) **privacy/microphone_usage_description** [🔗](class_editorexportplatformios.md)

A message displayed when requesting access to the device's microphone (in English).

----

[Dictionary](class_dictionary.md) **privacy/microphone_usage_description_localized** [🔗](class_editorexportplatformios.md)

A message displayed when requesting access to the device's microphone (localized).

----

[String](class_string.md) **privacy/photolibrary_usage_description** [🔗](class_editorexportplatformios.md)

A message displayed when requesting access to the user's photo library (in English).

----

[Dictionary](class_dictionary.md) **privacy/photolibrary_usage_description_localized** [🔗](class_editorexportplatformios.md)

A message displayed when requesting access to the user's photo library (localized).

----

[int](class_int.md) **privacy/system_boot_time_access_reasons** [🔗](class_editorexportplatformios.md)

The reasons your app uses system boot time / absolute time API. See [Describing use of required reason API](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_use_of_required_reason_api).

----

[PackedStringArray](class_packedstringarray.md) **privacy/tracking_domains** [🔗](class_editorexportplatformios.md)

The list of internet domains your app connects to that engage in tracking. See [Privacy manifest files](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files).

----

[bool](class_bool.md) **privacy/tracking_enabled** [🔗](class_editorexportplatformios.md)

Indicates whether your app uses data for tracking. See [Privacy manifest files](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files).

----

[int](class_int.md) **privacy/user_defaults_access_reasons** [🔗](class_editorexportplatformios.md)

The reasons your app uses user defaults API. See [Describing use of required reason API](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_use_of_required_reason_api).

----

[bool](class_bool.md) **shader_baker/enabled** [🔗](class_editorexportplatformios.md)

If `true`, shaders will be compiled and embedded in the application. This option is only supported when using the Forward+ or Mobile renderers.

**Note:** When exporting as a dedicated server, the shader baker is always disabled since no rendering is performed.

----

[Color](class_color.md) **storyboard/custom_bg_color** [🔗](class_editorexportplatformios.md)

A custom background color of the storyboard launch screen.

----

[String](class_string.md) **storyboard/custom_image@2x** [🔗](class_editorexportplatformios.md)

Application launch screen image file (2× DPI). If left empty, it will fall back to [ProjectSettings.application/boot_splash/image](class_projectsettings.md).

----

[String](class_string.md) **storyboard/custom_image@3x** [🔗](class_editorexportplatformios.md)

Application launch screen image file (3× DPI). If left empty, it will fall back to [ProjectSettings.application/boot_splash/image](class_projectsettings.md).

----

[int](class_int.md) **storyboard/image_scale_mode** [🔗](class_editorexportplatformios.md)

Launch screen image scaling mode.

----

[bool](class_bool.md) **storyboard/use_custom_bg_color** [🔗](class_editorexportplatformios.md)

If `true`, [storyboard/custom_bg_color](class_editorexportplatformios.md) is used as a launch screen background color, otherwise the `application/boot_splash/bg_color` project setting is used.

----

[bool](class_bool.md) **user_data/accessible_from_files_app** [🔗](class_editorexportplatformios.md)

If `true`, the app "Documents" folder can be accessed via "Files" app. See [LSSupportsOpeningDocumentsInPlace](https://developer.apple.com/documentation/bundleresources/information_property_list/lssupportsopeningdocumentsinplace).

----

[bool](class_bool.md) **user_data/accessible_from_itunes_sharing** [🔗](class_editorexportplatformios.md)

If `true`, the app "Documents" folder can be accessed via iTunes file sharing. See [UIFileSharingEnabled](https://developer.apple.com/documentation/bundleresources/information_property_list/uifilesharingenabled).
