---
title: "EditorExportPlatformMacOS"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorexportplatformmacos.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorexportplatformmacos.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorexportplatformmacos.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f79468dd6ddd24c28d2c7d17c552b2c697256f2f924e515fcc22fd833e256910
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorExportPlatformMacOS

**Inherits:** [EditorExportPlatform](class_editorexportplatform.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Exporter for macOS.

## Tutorials

- [Exporting for macOS](../tutorials/export/exporting_for_macos.md)

- [Running Godot apps on macOS](../tutorials/export/running_on_macos.md)

## Properties

| [String](class_string.md) | [application/additional_plist_content](class_editorexportplatformmacos.md) |
| --- | --- |
| [String](class_string.md) | [application/app_category](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [application/bundle_identifier](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [application/copyright](class_editorexportplatformmacos.md) |
| [Dictionary](class_dictionary.md) | [application/copyright_localized](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [application/export_angle](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [application/icon](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [application/icon_interpolation](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [application/liquid_glass_icon](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [application/min_macos_version_arm64](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [application/min_macos_version_x86_64](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [application/short_version](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [application/signature](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [application/version](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [binary_format/architecture](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [codesign/apple_team_id](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [codesign/certificate_file](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [codesign/certificate_password](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [codesign/codesign](class_editorexportplatformmacos.md) |
| [PackedStringArray](class_packedstringarray.md) | [codesign/custom_options](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [codesign/entitlements/additional](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/address_book](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/allow_dyld_environment_variables](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/allow_jit_code_execution](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/allow_unsigned_executable_memory](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/app_sandbox/device_bluetooth](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/app_sandbox/device_usb](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/app_sandbox/enabled](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [codesign/entitlements/app_sandbox/files_downloads](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [codesign/entitlements/app_sandbox/files_movies](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [codesign/entitlements/app_sandbox/files_music](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [codesign/entitlements/app_sandbox/files_pictures](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [codesign/entitlements/app_sandbox/files_user_selected](class_editorexportplatformmacos.md) |
| [Array](class_array.md) | [codesign/entitlements/app_sandbox/helper_executables](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/app_sandbox/network_client](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/app_sandbox/network_server](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/apple_events](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/audio_input](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/calendars](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/camera](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [codesign/entitlements/custom_file](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/debugging](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/disable_library_validation](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/location](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [codesign/entitlements/photos_library](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [codesign/identity](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [codesign/installer_identity](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [codesign/provisioning_profile](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [custom_template/debug](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [custom_template/release](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [debug/export_console_wrapper](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [debug/export_debug_symbols](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [display/high_res](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [export/distribution_type](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [notarization/api_key](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [notarization/api_key_id](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [notarization/api_uuid](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [notarization/apple_id_name](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [notarization/apple_id_password](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [notarization/notarization](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [privacy/address_book_usage_description](class_editorexportplatformmacos.md) |
| [Dictionary](class_dictionary.md) | [privacy/address_book_usage_description_localized](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [privacy/calendar_usage_description](class_editorexportplatformmacos.md) |
| [Dictionary](class_dictionary.md) | [privacy/calendar_usage_description_localized](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [privacy/camera_usage_description](class_editorexportplatformmacos.md) |
| [Dictionary](class_dictionary.md) | [privacy/camera_usage_description_localized](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/advertising_data/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/advertising_data/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/advertising_data/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/advertising_data/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/audio_data/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/audio_data/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/audio_data/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/audio_data/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/browsing_history/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/browsing_history/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/browsing_history/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/browsing_history/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/coarse_location/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/coarse_location/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/coarse_location/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/coarse_location/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/contacts/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/contacts/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/contacts/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/contacts/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/crash_data/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/crash_data/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/crash_data/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/crash_data/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/credit_info/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/credit_info/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/credit_info/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/credit_info/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/customer_support/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/customer_support/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/customer_support/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/customer_support/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/device_id/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/device_id/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/device_id/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/device_id/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/email_address/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/email_address/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/email_address/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/email_address/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/emails_or_text_messages/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/emails_or_text_messages/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/emails_or_text_messages/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/emails_or_text_messages/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/environment_scanning/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/environment_scanning/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/environment_scanning/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/environment_scanning/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/fitness/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/fitness/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/fitness/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/fitness/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/gameplay_content/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/gameplay_content/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/gameplay_content/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/gameplay_content/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/hands/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/hands/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/hands/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/hands/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/head/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/head/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/head/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/head/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/health/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/health/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/health/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/health/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/name/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/name/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/name/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/name/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_contact_info/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/other_contact_info/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_contact_info/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_contact_info/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_data_types/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/other_data_types/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_data_types/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_data_types/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_diagnostic_data/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/other_diagnostic_data/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_diagnostic_data/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_diagnostic_data/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_financial_info/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/other_financial_info/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_financial_info/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_financial_info/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_usage_data/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/other_usage_data/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_usage_data/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_usage_data/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_user_content/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/other_user_content/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_user_content/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/other_user_content/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/payment_info/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/payment_info/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/payment_info/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/payment_info/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/performance_data/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/performance_data/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/performance_data/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/performance_data/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/phone_number/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/phone_number/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/phone_number/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/phone_number/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/photos_or_videos/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/photos_or_videos/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/photos_or_videos/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/photos_or_videos/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/physical_address/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/physical_address/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/physical_address/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/physical_address/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/precise_location/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/precise_location/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/precise_location/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/precise_location/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/product_interaction/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/product_interaction/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/product_interaction/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/product_interaction/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/purchase_history/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/purchase_history/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/purchase_history/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/purchase_history/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/search_history/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/search_history/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/search_history/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/search_history/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/sensitive_info/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/sensitive_info/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/sensitive_info/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/sensitive_info/used_for_tracking](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/user_id/collected](class_editorexportplatformmacos.md) |
| [int](class_int.md) | [privacy/collected_data/user_id/collection_purposes](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/user_id/linked_to_user](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/collected_data/user_id/used_for_tracking](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [privacy/desktop_folder_usage_description](class_editorexportplatformmacos.md) |
| [Dictionary](class_dictionary.md) | [privacy/desktop_folder_usage_description_localized](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [privacy/documents_folder_usage_description](class_editorexportplatformmacos.md) |
| [Dictionary](class_dictionary.md) | [privacy/documents_folder_usage_description_localized](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [privacy/downloads_folder_usage_description](class_editorexportplatformmacos.md) |
| [Dictionary](class_dictionary.md) | [privacy/downloads_folder_usage_description_localized](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [privacy/location_usage_description](class_editorexportplatformmacos.md) |
| [Dictionary](class_dictionary.md) | [privacy/location_usage_description_localized](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [privacy/microphone_usage_description](class_editorexportplatformmacos.md) |
| [Dictionary](class_dictionary.md) | [privacy/microphone_usage_description_localized](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [privacy/network_volumes_usage_description](class_editorexportplatformmacos.md) |
| [Dictionary](class_dictionary.md) | [privacy/network_volumes_usage_description_localized](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [privacy/photos_library_usage_description](class_editorexportplatformmacos.md) |
| [Dictionary](class_dictionary.md) | [privacy/photos_library_usage_description_localized](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [privacy/removable_volumes_usage_description](class_editorexportplatformmacos.md) |
| [Dictionary](class_dictionary.md) | [privacy/removable_volumes_usage_description_localized](class_editorexportplatformmacos.md) |
| [PackedStringArray](class_packedstringarray.md) | [privacy/tracking_domains](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [privacy/tracking_enabled](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [shader_baker/enabled](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [ssh_remote_deploy/cleanup_script](class_editorexportplatformmacos.md) |
| [bool](class_bool.md) | [ssh_remote_deploy/enabled](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [ssh_remote_deploy/extra_args_scp](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [ssh_remote_deploy/extra_args_ssh](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [ssh_remote_deploy/host](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [ssh_remote_deploy/port](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [ssh_remote_deploy/run_script](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [xcode/platform_build](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [xcode/sdk_build](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [xcode/sdk_name](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [xcode/sdk_version](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [xcode/xcode_build](class_editorexportplatformmacos.md) |
| [String](class_string.md) | [xcode/xcode_version](class_editorexportplatformmacos.md) |

----

## Property Descriptions

[String](class_string.md) **application/additional_plist_content** [🔗](class_editorexportplatformmacos.md)

Additional data added to the root `<dict>` section of the [Info.plist](https://developer.apple.com/documentation/bundleresources/information_property_list) file. The value should be an XML section with pairs of key-value elements, e.g.:

```text
<key>key_name</key>
<string>value</string>
```

----

[String](class_string.md) **application/app_category** [🔗](class_editorexportplatformmacos.md)

Application category for the App Store.

----

[String](class_string.md) **application/bundle_identifier** [🔗](class_editorexportplatformmacos.md)

Unique application identifier in a reverse-DNS format, can only contain alphanumeric characters (`A-Z`, `a-z`, and `0-9`), hyphens (`-`), and periods (`.`).

----

[String](class_string.md) **application/copyright** [🔗](class_editorexportplatformmacos.md)

Copyright notice for the bundle visible to the user (in English).

----

[Dictionary](class_dictionary.md) **application/copyright_localized** [🔗](class_editorexportplatformmacos.md)

Copyright notice for the bundle visible to the user (localized).

----

[int](class_int.md) **application/export_angle** [🔗](class_editorexportplatformmacos.md)

If set to `1`, ANGLE libraries are exported with the exported application. If set to `0`, ANGLE libraries are exported only if [ProjectSettings.rendering/gl_compatibility/driver](class_projectsettings.md) is set to `"opengl3_angle"`.

----

[String](class_string.md) **application/icon** [🔗](class_editorexportplatformmacos.md)

Application icon file. If left empty, it will fall back to [ProjectSettings.application/config/macos_native_icon](class_projectsettings.md), and then to [ProjectSettings.application/config/icon](class_projectsettings.md).

----

[int](class_int.md) **application/icon_interpolation** [🔗](class_editorexportplatformmacos.md)

Interpolation method used to resize application icon.

----

[String](class_string.md) **application/liquid_glass_icon** [🔗](class_editorexportplatformmacos.md)

macOS 26 Liquid Glass icon source file. Use [Icon Composer](https://developer.apple.com/icon-composer/) to create Liquid Glass icons.

**Note:** Supported when exporting from macOS only, Xcode 26+ required.

**Note:** Liquid Glass icons are supported on macOS 26 only, use [application/icon](class_editorexportplatformmacos.md) to set the icon for older macOS versions.

----

[String](class_string.md) **application/min_macos_version_arm64** [🔗](class_editorexportplatformmacos.md)

Minimum version of macOS required for this application to run on Apple Silicon Macs, in the `major.minor.patch` or `major.minor` format, can only contain numeric characters (`0-9`) and periods (`.`).

----

[String](class_string.md) **application/min_macos_version_x86_64** [🔗](class_editorexportplatformmacos.md)

Minimum version of macOS required for this application to run on Intel Macs, in the `major.minor.patch` or `major.minor` format, can only contain numeric characters (`0-9`) and periods (`.`).

----

[String](class_string.md) **application/short_version** [🔗](class_editorexportplatformmacos.md)

Application version visible to the user. Can only contain numeric characters (`0-9`) and periods (`.`). Falls back to [ProjectSettings.application/config/version](class_projectsettings.md) if left empty.

**Note:** This value is used for the *Identity > Version* value in the generated Xcode project.

----

[String](class_string.md) **application/signature** [🔗](class_editorexportplatformmacos.md)

A four-character creator code that is specific to the bundle. Optional.

----

[String](class_string.md) **application/version** [🔗](class_editorexportplatformmacos.md)

Machine-readable application version in the `major.minor.patch` format. Can only contain numeric characters (`0-9`) and periods (`.`). This must be incremented with every new release pushed to the App Store. Falls back to [ProjectSettings.application/config/version](class_projectsettings.md) if left empty.

**Note:** This value is used for the *Identity > Build* value in the generated Xcode project.

----

[String](class_string.md) **binary_format/architecture** [🔗](class_editorexportplatformmacos.md)

Application executable architecture.

Supported architectures: `x86_64`, `arm64`, and `universal` (`x86_64 + arm64`).

Official export templates include `universal` binaries only.

----

[String](class_string.md) **codesign/apple_team_id** [🔗](class_editorexportplatformmacos.md)

Apple Team ID, unique 10-character string. To locate your Team ID check the "Membership details" section in your Apple developer account dashboard, or "Organizational Unit" of your code signing certificate. See [Locate your Team ID](https://developer.apple.com/help/account/manage-your-team/locate-your-team-id).

----

[String](class_string.md) **codesign/certificate_file** [🔗](class_editorexportplatformmacos.md)

PKCS #12 certificate file used to sign `.app` bundle.

Can be overridden with the environment variable `GODOT_MACOS_CODESIGN_CERTIFICATE_FILE`.

----

[String](class_string.md) **codesign/certificate_password** [🔗](class_editorexportplatformmacos.md)

Password for the certificate file used to sign `.app` bundle.

Can be overridden with the environment variable `GODOT_MACOS_CODESIGN_CERTIFICATE_PASSWORD`.

----

[int](class_int.md) **codesign/codesign** [🔗](class_editorexportplatformmacos.md)

Tool to use for code signing.

----

[PackedStringArray](class_packedstringarray.md) **codesign/custom_options** [🔗](class_editorexportplatformmacos.md)

Array of the additional command line arguments passed to the code signing tool.

----

[String](class_string.md) **codesign/entitlements/additional** [🔗](class_editorexportplatformmacos.md)

Additional data added to the root `<dict>` section of the [.entitlements](https://developer.apple.com/documentation/bundleresources/entitlements) file. The value should be an XML section with pairs of key-value elements, for example:

```text
<key>key_name</key>
<string>value</string>
```

----

[bool](class_bool.md) **codesign/entitlements/address_book** [🔗](class_editorexportplatformmacos.md)

Enable to allow access to contacts in the user's address book, if it's enabled you should also provide a usage message in the [privacy/address_book_usage_description](class_editorexportplatformmacos.md) option. See [com.apple.security.personal-information.addressbook](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_personal-information_addressbook).

----

[bool](class_bool.md) **codesign/entitlements/allow_dyld_environment_variables** [🔗](class_editorexportplatformmacos.md)

Allows app to use dynamic linker environment variables to inject code. If you are using add-ons with dynamic or self-modifying native code, enable them according to the add-on documentation. See [com.apple.security.cs.allow-dyld-environment-variables](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_cs_allow-dyld-environment-variables).

----

[bool](class_bool.md) **codesign/entitlements/allow_jit_code_execution** [🔗](class_editorexportplatformmacos.md)

Allows creating writable and executable memory for JIT code. If you are using add-ons with dynamic or self-modifying native code, enable them according to the add-on documentation. See [com.apple.security.cs.allow-jit](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_cs_allow-jit).

----

[bool](class_bool.md) **codesign/entitlements/allow_unsigned_executable_memory** [🔗](class_editorexportplatformmacos.md)

Allows creating writable and executable memory without JIT restrictions. If you are using add-ons with dynamic or self-modifying native code, enable them according to the add-on documentation. See [com.apple.security.cs.allow-unsigned-executable-memory](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_cs_allow-unsigned-executable-memory).

----

[bool](class_bool.md) **codesign/entitlements/app_sandbox/device_bluetooth** [🔗](class_editorexportplatformmacos.md)

Enable to allow app to interact with Bluetooth devices. This entitlement is required to use wireless controllers. See [com.apple.security.device.bluetooth](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_device_bluetooth).

----

[bool](class_bool.md) **codesign/entitlements/app_sandbox/device_usb** [🔗](class_editorexportplatformmacos.md)

Enable to allow app to interact with USB devices. This entitlement is required to use wired controllers. See [com.apple.security.device.usb](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_device_usb).

----

[bool](class_bool.md) **codesign/entitlements/app_sandbox/enabled** [🔗](class_editorexportplatformmacos.md)

Enables App Sandbox. The App Sandbox restricts access to user data, networking, and devices. Sandboxed apps can't access most of the file system, can't use custom file dialogs and execute binaries outside the .app bundle. See [App Sandbox](https://developer.apple.com/documentation/security/app_sandbox).

**Note:** To distribute an app through the App Store, you must enable the App Sandbox.

----

[int](class_int.md) **codesign/entitlements/app_sandbox/files_downloads** [🔗](class_editorexportplatformmacos.md)

Allows read or write access to the user's "Downloads" folder. See [com.apple.security.files.downloads.read-write](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_files_downloads_read-write).

----

[int](class_int.md) **codesign/entitlements/app_sandbox/files_movies** [🔗](class_editorexportplatformmacos.md)

Allows read or write access to the user's "Movies" folder. See [com.apple.security.files.movies.read-write](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_assets_movies_read-write).

----

[int](class_int.md) **codesign/entitlements/app_sandbox/files_music** [🔗](class_editorexportplatformmacos.md)

Allows read or write access to the user's "Music" folder. See [com.apple.security.files.music.read-write](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_assets_music_read-write).

----

[int](class_int.md) **codesign/entitlements/app_sandbox/files_pictures** [🔗](class_editorexportplatformmacos.md)

Allows read or write access to the user's "Pictures" folder. See [com.apple.security.files.pictures.read-write](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_assets_pictures_read-write).

----

[int](class_int.md) **codesign/entitlements/app_sandbox/files_user_selected** [🔗](class_editorexportplatformmacos.md)

Allows read or write access to the locations the user has selected using a native file dialog. See [com.apple.security.files.user-selected.read-write](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_files_user-selected_read-write).

----

[Array](class_array.md) **codesign/entitlements/app_sandbox/helper_executables** [🔗](class_editorexportplatformmacos.md)

List of helper executables to be embedded in the app bundle. Sandboxed apps are limited to execute only these executables. See [Embedding a command-line tool in a sandboxed app](https://developer.apple.com/documentation/xcode/embedding-a-helper-tool-in-a-sandboxed-app).

----

[bool](class_bool.md) **codesign/entitlements/app_sandbox/network_client** [🔗](class_editorexportplatformmacos.md)

Enable to allow app to establish outgoing network connections. See [com.apple.security.network.client](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_network_client).

----

[bool](class_bool.md) **codesign/entitlements/app_sandbox/network_server** [🔗](class_editorexportplatformmacos.md)

Enable to allow app to listen for incoming network connections. See [com.apple.security.network.server](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_network_server).

----

[bool](class_bool.md) **codesign/entitlements/apple_events** [🔗](class_editorexportplatformmacos.md)

Enable to allow app to send Apple events to other apps. See [com.apple.security.automation.apple-events](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_automation_apple-events).

----

[bool](class_bool.md) **codesign/entitlements/audio_input** [🔗](class_editorexportplatformmacos.md)

Enable if you need to use the microphone or other audio input sources, if it's enabled you should also provide a usage message in the [privacy/microphone_usage_description](class_editorexportplatformmacos.md) option. See [com.apple.security.device.audio-input](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_device_audio-input).

----

[bool](class_bool.md) **codesign/entitlements/calendars** [🔗](class_editorexportplatformmacos.md)

Enable to allow access to the user's calendar, if it's enabled you should also provide a usage message in the [privacy/calendar_usage_description](class_editorexportplatformmacos.md) option. See [com.apple.security.personal-information.calendars](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_personal-information_calendars).

----

[bool](class_bool.md) **codesign/entitlements/camera** [🔗](class_editorexportplatformmacos.md)

Enable if you need to use the camera, if it's enabled you should also provide a usage message in the [privacy/camera_usage_description](class_editorexportplatformmacos.md) option. See [com.apple.security.device.camera](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_device_camera).

----

[String](class_string.md) **codesign/entitlements/custom_file** [🔗](class_editorexportplatformmacos.md)

Custom entitlements `.plist` file, if specified the rest of the entitlements in the export config are ignored.

----

[bool](class_bool.md) **codesign/entitlements/debugging** [🔗](class_editorexportplatformmacos.md)

You can temporarily enable this entitlement to use native debugger (GDB, LLDB) with the exported app. This entitlement should be disabled for production export. See [Embedding a command-line tool in a sandboxed app](https://developer.apple.com/documentation/xcode/embedding-a-helper-tool-in-a-sandboxed-app).

----

[bool](class_bool.md) **codesign/entitlements/disable_library_validation** [🔗](class_editorexportplatformmacos.md)

Allows app to load arbitrary libraries and frameworks (not signed with the same Team ID as the main executable or by Apple). Enable it if you are using GDExtension add-ons or ad-hoc signing, or want to support user-provided external add-ons. See [com.apple.security.cs.disable-library-validation](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_cs_disable-library-validation).

----

[bool](class_bool.md) **codesign/entitlements/location** [🔗](class_editorexportplatformmacos.md)

Enable if you need to use location information from Location Services, if it's enabled you should also provide a usage message in the [privacy/location_usage_description](class_editorexportplatformmacos.md) option. See [com.apple.security.personal-information.location](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_personal-information_location).

----

[bool](class_bool.md) **codesign/entitlements/photos_library** [🔗](class_editorexportplatformmacos.md)

Enable to allow access to the user's Photos library, if it's enabled you should also provide a usage message in the [privacy/photos_library_usage_description](class_editorexportplatformmacos.md) option. See [com.apple.security.personal-information.photos-library](https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_personal-information_photos-library).

----

[String](class_string.md) **codesign/identity** [🔗](class_editorexportplatformmacos.md)

The "Full Name", "Common Name", or SHA-1 hash of the signing identity used to sign `.app` bundle.

----

[String](class_string.md) **codesign/installer_identity** [🔗](class_editorexportplatformmacos.md)

The "Full Name", "Common Name", or SHA-1 hash of the signing identity used to sign `.pkg` installer package for App Store distribution, use `3rd Party Mac Developer Installer: Name.` identity.

----

[String](class_string.md) **codesign/provisioning_profile** [🔗](class_editorexportplatformmacos.md)

Provisioning profile file downloaded from Apple developer account dashboard. See [Edit, download, or delete provisioning profiles](https://developer.apple.com/help/account/manage-profiles/edit-download-or-delete-profiles).

Can be overridden with the environment variable `GODOT_MACOS_CODESIGN_PROVISIONING_PROFILE`.

----

[String](class_string.md) **custom_template/debug** [🔗](class_editorexportplatformmacos.md)

Path to the custom export template. If left empty, default template is used.

----

[String](class_string.md) **custom_template/release** [🔗](class_editorexportplatformmacos.md)

Path to the custom export template. If left empty, default template is used.

----

[int](class_int.md) **debug/export_console_wrapper** [🔗](class_editorexportplatformmacos.md)

If enabled, a wrapper that can be used to run the application with console output is created alongside the exported application.

----

[int](class_int.md) **debug/export_debug_symbols** [🔗](class_editorexportplatformmacos.md)

If `true`, a debug symbol bundle (`.dSYM`) is exported alongside the main executable.

**Note:** This requires a separate debug symbols bundle. This bundle must have the same name as the export template archive and an additional `.dSYM` extension, and must be present in the same directory as the export template binary, or in a ZIP archive with a `.dSYM.zip` extension.

**Note:** If debug symbols are embedded in the export template binary, they will remain embedded in the exported project binary regardless of this option, so it should be disabled in that case.

----

[bool](class_bool.md) **display/high_res** [🔗](class_editorexportplatformmacos.md)

If `true`, the application is rendered at native display resolution, otherwise it is always rendered at loDPI resolution and upscaled by OS when required.

----

[int](class_int.md) **export/distribution_type** [🔗](class_editorexportplatformmacos.md)

Application distribution target.

----

[String](class_string.md) **notarization/api_key** [🔗](class_editorexportplatformmacos.md)

Apple App Store Connect API issuer key file.

Can be overridden with the environment variable `GODOT_MACOS_NOTARIZATION_API_KEY`.

----

[String](class_string.md) **notarization/api_key_id** [🔗](class_editorexportplatformmacos.md)

Apple App Store Connect API issuer key ID.

Can be overridden with the environment variable `GODOT_MACOS_NOTARIZATION_API_KEY_ID`.

----

[String](class_string.md) **notarization/api_uuid** [🔗](class_editorexportplatformmacos.md)

Apple App Store Connect API issuer UUID.

Can be overridden with the environment variable `GODOT_MACOS_NOTARIZATION_API_UUID`.

----

[String](class_string.md) **notarization/apple_id_name** [🔗](class_editorexportplatformmacos.md)

Apple ID account name (email address).

Can be overridden with the environment variable `GODOT_MACOS_NOTARIZATION_APPLE_ID_NAME`.

----

[String](class_string.md) **notarization/apple_id_password** [🔗](class_editorexportplatformmacos.md)

Apple ID app-specific password.

Can be overridden with the environment variable `GODOT_MACOS_NOTARIZATION_APPLE_ID_PASSWORD`.

----

[int](class_int.md) **notarization/notarization** [🔗](class_editorexportplatformmacos.md)

Tool to use for notarization.

----

[String](class_string.md) **privacy/address_book_usage_description** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's contacts (in English).

----

[Dictionary](class_dictionary.md) **privacy/address_book_usage_description_localized** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's contacts (localized).

----

[String](class_string.md) **privacy/calendar_usage_description** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's calendar data (in English).

----

[Dictionary](class_dictionary.md) **privacy/calendar_usage_description_localized** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's calendar data (localized).

----

[String](class_string.md) **privacy/camera_usage_description** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the device's camera (in English).

----

[Dictionary](class_dictionary.md) **privacy/camera_usage_description_localized** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the device's camera (localized).

----

[bool](class_bool.md) **privacy/collected_data/advertising_data/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects advertising data.

----

[int](class_int.md) **privacy/collected_data/advertising_data/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects advertising data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/advertising_data/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links advertising data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/advertising_data/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses advertising data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/audio_data/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects audio data.

----

[int](class_int.md) **privacy/collected_data/audio_data/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects audio data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/audio_data/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links audio data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/audio_data/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses audio data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/browsing_history/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects browsing history.

----

[int](class_int.md) **privacy/collected_data/browsing_history/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects browsing history. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/browsing_history/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links browsing history to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/browsing_history/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses browsing history for tracking.

----

[bool](class_bool.md) **privacy/collected_data/coarse_location/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects coarse location data.

----

[int](class_int.md) **privacy/collected_data/coarse_location/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects coarse location data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/coarse_location/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links coarse location data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/coarse_location/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses coarse location data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/contacts/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects contacts.

----

[int](class_int.md) **privacy/collected_data/contacts/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects contacts. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/contacts/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links contacts to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/contacts/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses contacts for tracking.

----

[bool](class_bool.md) **privacy/collected_data/crash_data/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects crash data.

----

[int](class_int.md) **privacy/collected_data/crash_data/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects crash data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/crash_data/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links crash data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/crash_data/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses crash data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/credit_info/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects credit information.

----

[int](class_int.md) **privacy/collected_data/credit_info/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects credit information. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/credit_info/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links credit information to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/credit_info/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses credit information for tracking.

----

[bool](class_bool.md) **privacy/collected_data/customer_support/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects customer support data.

----

[int](class_int.md) **privacy/collected_data/customer_support/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects customer support data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/customer_support/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links customer support data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/customer_support/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses customer support data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/device_id/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects device IDs.

----

[int](class_int.md) **privacy/collected_data/device_id/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects device IDs. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/device_id/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links device IDs to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/device_id/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses device IDs for tracking.

----

[bool](class_bool.md) **privacy/collected_data/email_address/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects email addresses.

----

[int](class_int.md) **privacy/collected_data/email_address/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects email addresses. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/email_address/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links email addresses to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/email_address/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses email addresses for tracking.

----

[bool](class_bool.md) **privacy/collected_data/emails_or_text_messages/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects emails or text messages.

----

[int](class_int.md) **privacy/collected_data/emails_or_text_messages/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects emails or text messages. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/emails_or_text_messages/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links emails or text messages to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/emails_or_text_messages/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses emails or text messages for tracking.

----

[bool](class_bool.md) **privacy/collected_data/environment_scanning/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects environment scanning data.

----

[int](class_int.md) **privacy/collected_data/environment_scanning/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects environment scanning data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/environment_scanning/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links environment scanning data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/environment_scanning/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses environment scanning data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/fitness/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects fitness and exercise data.

----

[int](class_int.md) **privacy/collected_data/fitness/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects fitness and exercise data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/fitness/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links fitness and exercise data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/fitness/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses fitness and exercise data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/gameplay_content/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects gameplay content.

----

[int](class_int.md) **privacy/collected_data/gameplay_content/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects gameplay content. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/gameplay_content/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links gameplay content to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/gameplay_content/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses gameplay content for tracking.

----

[bool](class_bool.md) **privacy/collected_data/hands/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects user's hand structure and hand movements.

----

[int](class_int.md) **privacy/collected_data/hands/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects user's hand structure and hand movements. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/hands/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links user's hand structure and hand movements to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/hands/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses user's hand structure and hand movements for tracking.

----

[bool](class_bool.md) **privacy/collected_data/head/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects user's head movement.

----

[int](class_int.md) **privacy/collected_data/head/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects user's head movement. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/head/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links user's head movement to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/head/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses user's head movement for tracking.

----

[bool](class_bool.md) **privacy/collected_data/health/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects health and medical data.

----

[int](class_int.md) **privacy/collected_data/health/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects health and medical data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/health/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links health and medical data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/health/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses health and medical data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/name/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects user's name.

----

[int](class_int.md) **privacy/collected_data/name/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects user's name. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/name/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links user's name to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/name/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses user's name for tracking.

----

[bool](class_bool.md) **privacy/collected_data/other_contact_info/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects any other contact information.

----

[int](class_int.md) **privacy/collected_data/other_contact_info/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects any other contact information. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/other_contact_info/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links any other contact information to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/other_contact_info/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses any other contact information for tracking.

----

[bool](class_bool.md) **privacy/collected_data/other_data_types/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects any other data.

----

[int](class_int.md) **privacy/collected_data/other_data_types/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects any other data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/other_data_types/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links any other data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/other_data_types/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses any other data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/other_diagnostic_data/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects any other diagnostic data.

----

[int](class_int.md) **privacy/collected_data/other_diagnostic_data/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects any other diagnostic data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/other_diagnostic_data/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links any other diagnostic data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/other_diagnostic_data/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses any other diagnostic data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/other_financial_info/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects any other financial information.

----

[int](class_int.md) **privacy/collected_data/other_financial_info/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects any other financial information. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/other_financial_info/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links any other financial information to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/other_financial_info/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses any other financial information for tracking.

----

[bool](class_bool.md) **privacy/collected_data/other_usage_data/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects any other usage data.

----

[int](class_int.md) **privacy/collected_data/other_usage_data/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects any other usage data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/other_usage_data/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links any other usage data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/other_usage_data/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses any other usage data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/other_user_content/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects any other user generated content.

----

[int](class_int.md) **privacy/collected_data/other_user_content/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects any other user generated content. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/other_user_content/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links any other user generated content to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/other_user_content/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses any other user generated content for tracking.

----

[bool](class_bool.md) **privacy/collected_data/payment_info/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects payment information.

----

[int](class_int.md) **privacy/collected_data/payment_info/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects payment information. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/payment_info/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links payment information to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/payment_info/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses payment information for tracking.

----

[bool](class_bool.md) **privacy/collected_data/performance_data/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects performance data.

----

[int](class_int.md) **privacy/collected_data/performance_data/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects performance data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/performance_data/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links performance data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/performance_data/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses performance data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/phone_number/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects phone numbers.

----

[int](class_int.md) **privacy/collected_data/phone_number/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects phone numbers. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/phone_number/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links phone numbers to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/phone_number/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses phone numbers for tracking.

----

[bool](class_bool.md) **privacy/collected_data/photos_or_videos/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects photos or videos.

----

[int](class_int.md) **privacy/collected_data/photos_or_videos/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects photos or videos. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/photos_or_videos/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links photos or videos to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/photos_or_videos/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses photos or videos for tracking.

----

[bool](class_bool.md) **privacy/collected_data/physical_address/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects physical address.

----

[int](class_int.md) **privacy/collected_data/physical_address/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects physical addresses. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/physical_address/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links physical addresses to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/physical_address/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses physical addresses for tracking.

----

[bool](class_bool.md) **privacy/collected_data/precise_location/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects precise location data.

----

[int](class_int.md) **privacy/collected_data/precise_location/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects precise location data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/precise_location/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links precise location data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/precise_location/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses precise location data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/product_interaction/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects product interaction data.

----

[int](class_int.md) **privacy/collected_data/product_interaction/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects product interaction data. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/product_interaction/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links product interaction data to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/product_interaction/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses product interaction data for tracking.

----

[bool](class_bool.md) **privacy/collected_data/purchase_history/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects purchase history.

----

[int](class_int.md) **privacy/collected_data/purchase_history/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects purchase history. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/purchase_history/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links purchase history to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/purchase_history/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses purchase history for tracking.

----

[bool](class_bool.md) **privacy/collected_data/search_history/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects search history.

----

[int](class_int.md) **privacy/collected_data/search_history/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects search history. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/search_history/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links search history to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/search_history/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses search history for tracking.

----

[bool](class_bool.md) **privacy/collected_data/sensitive_info/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects sensitive user information.

----

[int](class_int.md) **privacy/collected_data/sensitive_info/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects sensitive user information. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/sensitive_info/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links sensitive user information to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/sensitive_info/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses sensitive user information for tracking.

----

[bool](class_bool.md) **privacy/collected_data/user_id/collected** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app collects user IDs.

----

[int](class_int.md) **privacy/collected_data/user_id/collection_purposes** [🔗](class_editorexportplatformmacos.md)

The reasons your app collects user IDs. See [Describing data use in privacy manifests](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).

----

[bool](class_bool.md) **privacy/collected_data/user_id/linked_to_user** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app links user IDs to the user's identity.

----

[bool](class_bool.md) **privacy/collected_data/user_id/used_for_tracking** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses user IDs for tracking.

----

[String](class_string.md) **privacy/desktop_folder_usage_description** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's "Desktop" folder (in English).

----

[Dictionary](class_dictionary.md) **privacy/desktop_folder_usage_description_localized** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's "Desktop" folder (localized).

----

[String](class_string.md) **privacy/documents_folder_usage_description** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's "Documents" folder (in English).

----

[Dictionary](class_dictionary.md) **privacy/documents_folder_usage_description_localized** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's "Documents" folder (localized).

----

[String](class_string.md) **privacy/downloads_folder_usage_description** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's "Downloads" folder (in English).

----

[Dictionary](class_dictionary.md) **privacy/downloads_folder_usage_description_localized** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's "Downloads" folder (localized).

----

[String](class_string.md) **privacy/location_usage_description** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's location information (in English).

----

[Dictionary](class_dictionary.md) **privacy/location_usage_description_localized** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's location information (localized).

----

[String](class_string.md) **privacy/microphone_usage_description** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the device's microphone (in English).

----

[Dictionary](class_dictionary.md) **privacy/microphone_usage_description_localized** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the device's microphone (localized).

----

[String](class_string.md) **privacy/network_volumes_usage_description** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's network drives (in English).

----

[Dictionary](class_dictionary.md) **privacy/network_volumes_usage_description_localized** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's network drives (localized).

----

[String](class_string.md) **privacy/photos_library_usage_description** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's photo library (in English).

----

[Dictionary](class_dictionary.md) **privacy/photos_library_usage_description_localized** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's photo library (localized).

----

[String](class_string.md) **privacy/removable_volumes_usage_description** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's removable drives (in English).

----

[Dictionary](class_dictionary.md) **privacy/removable_volumes_usage_description_localized** [🔗](class_editorexportplatformmacos.md)

A message displayed when requesting access to the user's removable drives (localized).

----

[PackedStringArray](class_packedstringarray.md) **privacy/tracking_domains** [🔗](class_editorexportplatformmacos.md)

The list of internet domains your app connects to that engage in tracking. See [Privacy manifest files](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files).

----

[bool](class_bool.md) **privacy/tracking_enabled** [🔗](class_editorexportplatformmacos.md)

Indicates whether your app uses data for tracking. See [Privacy manifest files](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files).

----

[bool](class_bool.md) **shader_baker/enabled** [🔗](class_editorexportplatformmacos.md)

If `true`, shaders will be compiled and embedded in the application. This option is only supported when using the Forward+ or Mobile renderers.

**Note:** When exporting as a dedicated server, the shader baker is always disabled since no rendering is performed.

----

[String](class_string.md) **ssh_remote_deploy/cleanup_script** [🔗](class_editorexportplatformmacos.md)

Script code to execute on the remote host when app is finished.

The following variables can be used in the script:

- `{temp_dir}` - Path of temporary folder on the remote, used to upload app and scripts to.

- `{archive_name}` - Name of the ZIP containing uploaded application.

- `{exe_name}` - Name of application executable.

- `{cmd_args}` - Array of the command line argument for the application.

----

[bool](class_bool.md) **ssh_remote_deploy/enabled** [🔗](class_editorexportplatformmacos.md)

Enables remote deploy using SSH/SCP.

----

[String](class_string.md) **ssh_remote_deploy/extra_args_scp** [🔗](class_editorexportplatformmacos.md)

Array of the additional command line arguments passed to the SCP.

----

[String](class_string.md) **ssh_remote_deploy/extra_args_ssh** [🔗](class_editorexportplatformmacos.md)

Array of the additional command line arguments passed to the SSH.

----

[String](class_string.md) **ssh_remote_deploy/host** [🔗](class_editorexportplatformmacos.md)

Remote host SSH user name and address, in `user@address` format.

----

[String](class_string.md) **ssh_remote_deploy/port** [🔗](class_editorexportplatformmacos.md)

Remote host SSH port number.

----

[String](class_string.md) **ssh_remote_deploy/run_script** [🔗](class_editorexportplatformmacos.md)

Script code to execute on the remote host when running the app.

The following variables can be used in the script:

- `{temp_dir}` - Path of temporary folder on the remote, used to upload app and scripts to.

- `{archive_name}` - Name of the ZIP containing uploaded application.

- `{exe_name}` - Name of application executable.

- `{cmd_args}` - Array of the command line argument for the application.

----

[String](class_string.md) **xcode/platform_build** [🔗](class_editorexportplatformmacos.md)

macOS build number used to build application executable.

----

[String](class_string.md) **xcode/sdk_build** [🔗](class_editorexportplatformmacos.md)

macOS SDK build number used to build application executable.

----

[String](class_string.md) **xcode/sdk_name** [🔗](class_editorexportplatformmacos.md)

macOS SDK name used to build application executable.

----

[String](class_string.md) **xcode/sdk_version** [🔗](class_editorexportplatformmacos.md)

macOS SDK version used to build application executable in the `major.minor` format.

----

[String](class_string.md) **xcode/xcode_build** [🔗](class_editorexportplatformmacos.md)

Xcode build number used to build application executable.

----

[String](class_string.md) **xcode/xcode_version** [🔗](class_editorexportplatformmacos.md)

Xcode version used to build application executable.
