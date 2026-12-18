---
title: "OpenXR body tracking"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/xr/openxr_body_tracking.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/xr/openxr_body_tracking.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/xr/openxr_body_tracking.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1f4d5d339f5169c16328f07ce75d0f21db5cf73c9acda100289d60507b2a5158
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXR body tracking

Support for full body tracking in OpenXR is only just becoming available for a select few platforms.
As support solidifies information will be added to this page.

## HTC Tracker support

An option that has been available for some time is doing full body tracking using HTC trackers.
These are currently supported through SteamVR and on HTC Elite XR headsets.
They are exposed through the action map system.

These trackers are identified by their roles which are assigned to them when configured.
Simply add [XRController3D](../../classes/class_xrcontroller3d.md) nodes as children to
the [XROrigin3D](../../classes/class_xrorigin3d.md) node and assign one of the following trackers:

HTC trackers

* - /user/vive_tracker_htcx/role/handheld_object
* - /user/vive_tracker_htcx/role/left_foot
* - /user/vive_tracker_htcx/role/right_foot
* - /user/vive_tracker_htcx/role/left_shoulder
* - /user/vive_tracker_htcx/role/right_shoulder
* - /user/vive_tracker_htcx/role/left_elbow
* - /user/vive_tracker_htcx/role/right_elbow
* - /user/vive_tracker_htcx/role/left_knee
* - /user/vive_tracker_htcx/role/right_knee
* - /user/vive_tracker_htcx/role/waist
* - /user/vive_tracker_htcx/role/chest
* - /user/vive_tracker_htcx/role/camera
* - /user/vive_tracker_htcx/role/keyboard
You can now use these as targets for IK modifiers on a full body avatar.
