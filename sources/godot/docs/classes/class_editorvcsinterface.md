---
title: "EditorVCSInterface"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorvcsinterface.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorvcsinterface.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorvcsinterface.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b69967b3e7a3ea8f57c0507f28d66007a1e829584683980194b112485b803f9c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorVCSInterface

**Inherits:** [Object](class_object.md)

Version Control System (VCS) interface, which reads and writes to the local VCS in use.

## Description

Defines the API that the editor uses to extract information from the underlying VCS. The implementation of this API is included in VCS plugins, which are GDExtension plugins that inherit **EditorVCSInterface** and are attached (on demand) to the singleton instance of **EditorVCSInterface**. Instead of performing the task themselves, all the virtual functions listed below are calling the internally overridden functions in the VCS plugins to provide a plug-n-play experience. A custom VCS plugin is supposed to inherit from **EditorVCSInterface** and override each of these virtual functions.

## Tutorials

- [Version control systems](../tutorials/best_practices/version_control_systems.md)

## Methods

| [bool](class_bool.md) | [_allow_amends](class_editorvcsinterface.md)() \|virtual\| |
| --- | --- |
| [bool](class_bool.md) | [_checkout_branch](class_editorvcsinterface.md)(branch_name\: [String](class_string.md)) \|virtual\| \|required\| |
| \|void\| | [_commit](class_editorvcsinterface.md)(msg\: [String](class_string.md), amend\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_create_branch](class_editorvcsinterface.md)(branch_name\: [String](class_string.md)) \|virtual\| \|required\| |
| \|void\| | [_create_remote](class_editorvcsinterface.md)(remote_name\: [String](class_string.md), remote_url\: [String](class_string.md)) \|virtual\| \|required\| |
| \|void\| | [_discard_file](class_editorvcsinterface.md)(file_path\: [String](class_string.md)) \|virtual\| \|required\| |
| \|void\| | [_fetch](class_editorvcsinterface.md)(remote\: [String](class_string.md)) \|virtual\| \|required\| |
| [Array](class_array.md)\[[String](class_string.md)\] | [_get_branch_list](class_editorvcsinterface.md)() \|virtual\| \|required\| |
| [String](class_string.md) | [_get_current_branch_name](class_editorvcsinterface.md)() \|virtual\| \|required\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_diff](class_editorvcsinterface.md)(identifier\: [String](class_string.md), area\: [int](class_int.md)) \|virtual\| \|required\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_line_diff](class_editorvcsinterface.md)(file_path\: [String](class_string.md), text\: [String](class_string.md)) \|virtual\| \|required\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_modified_files_data](class_editorvcsinterface.md)() \|virtual\| \|required\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_previous_commits](class_editorvcsinterface.md)(max_commits\: [int](class_int.md)) \|virtual\| \|required\| |
| [Array](class_array.md)\[[String](class_string.md)\] | [_get_remotes](class_editorvcsinterface.md)() \|virtual\| \|required\| |
| [String](class_string.md) | [_get_vcs_name](class_editorvcsinterface.md)() \|virtual\| \|required\| |
| [bool](class_bool.md) | [_initialize](class_editorvcsinterface.md)(project_path\: [String](class_string.md)) \|virtual\| \|required\| |
| \|void\| | [_pull](class_editorvcsinterface.md)(remote\: [String](class_string.md)) \|virtual\| \|required\| |
| \|void\| | [_push](class_editorvcsinterface.md)(remote\: [String](class_string.md), force\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_remove_branch](class_editorvcsinterface.md)(branch_name\: [String](class_string.md)) \|virtual\| \|required\| |
| \|void\| | [_remove_remote](class_editorvcsinterface.md)(remote_name\: [String](class_string.md)) \|virtual\| \|required\| |
| \|void\| | [_set_credentials](class_editorvcsinterface.md)(username\: [String](class_string.md), password\: [String](class_string.md), ssh_public_key_path\: [String](class_string.md), ssh_private_key_path\: [String](class_string.md), ssh_passphrase\: [String](class_string.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_shut_down](class_editorvcsinterface.md)() \|virtual\| \|required\| |
| \|void\| | [_stage_file](class_editorvcsinterface.md)(file_path\: [String](class_string.md)) \|virtual\| \|required\| |
| \|void\| | [_unstage_file](class_editorvcsinterface.md)(file_path\: [String](class_string.md)) \|virtual\| \|required\| |
| [Dictionary](class_dictionary.md) | [add_diff_hunks_into_diff_file](class_editorvcsinterface.md)(diff_file\: [Dictionary](class_dictionary.md), diff_hunks\: [Array](class_array.md)\[[Dictionary](class_dictionary.md)\]) |
| [Dictionary](class_dictionary.md) | [add_line_diffs_into_diff_hunk](class_editorvcsinterface.md)(diff_hunk\: [Dictionary](class_dictionary.md), line_diffs\: [Array](class_array.md)\[[Dictionary](class_dictionary.md)\]) |
| [Dictionary](class_dictionary.md) | [create_commit](class_editorvcsinterface.md)(msg\: [String](class_string.md), author\: [String](class_string.md), id\: [String](class_string.md), unix_timestamp\: [int](class_int.md), offset_minutes\: [int](class_int.md)) |
| [Dictionary](class_dictionary.md) | [create_diff_file](class_editorvcsinterface.md)(new_file\: [String](class_string.md), old_file\: [String](class_string.md)) |
| [Dictionary](class_dictionary.md) | [create_diff_hunk](class_editorvcsinterface.md)(old_start\: [int](class_int.md), new_start\: [int](class_int.md), old_lines\: [int](class_int.md), new_lines\: [int](class_int.md)) |
| [Dictionary](class_dictionary.md) | [create_diff_line](class_editorvcsinterface.md)(new_line_no\: [int](class_int.md), old_line_no\: [int](class_int.md), content\: [String](class_string.md), status\: [String](class_string.md)) |
| [Dictionary](class_dictionary.md) | [create_status_file](class_editorvcsinterface.md)(file_path\: [String](class_string.md), change_type\: [ChangeType](class_editorvcsinterface.md), area\: [TreeArea](class_editorvcsinterface.md)) |
| \|void\| | [popup_error](class_editorvcsinterface.md)(msg\: [String](class_string.md)) |

----

## Enumerations

enum **ChangeType**: [🔗](class_editorvcsinterface.md)

[ChangeType](class_editorvcsinterface.md) **CHANGE_TYPE_NEW** = `0`

A new file has been added.

[ChangeType](class_editorvcsinterface.md) **CHANGE_TYPE_MODIFIED** = `1`

An earlier added file has been modified.

[ChangeType](class_editorvcsinterface.md) **CHANGE_TYPE_RENAMED** = `2`

An earlier added file has been renamed.

[ChangeType](class_editorvcsinterface.md) **CHANGE_TYPE_DELETED** = `3`

An earlier added file has been deleted.

[ChangeType](class_editorvcsinterface.md) **CHANGE_TYPE_TYPECHANGE** = `4`

An earlier added file has been typechanged.

[ChangeType](class_editorvcsinterface.md) **CHANGE_TYPE_UNMERGED** = `5`

A file is left unmerged.

----

enum **TreeArea**: [🔗](class_editorvcsinterface.md)

[TreeArea](class_editorvcsinterface.md) **TREE_AREA_COMMIT** = `0`

A commit is encountered from the commit area.

[TreeArea](class_editorvcsinterface.md) **TREE_AREA_STAGED** = `1`

A file is encountered from the staged area.

[TreeArea](class_editorvcsinterface.md) **TREE_AREA_UNSTAGED** = `2`

A file is encountered from the unstaged area.

----

## Method Descriptions

[bool](class_bool.md) **_allow_amends**() |virtual| [🔗](class_editorvcsinterface.md)

Returns whether or not the plugin allows commit amends.

----

[bool](class_bool.md) **_checkout_branch**(branch_name\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Checks out a `branch_name` in the VCS.

----

|void| **_commit**(msg\: [String](class_string.md), amend\: [bool](class_bool.md)) |virtual| [🔗](class_editorvcsinterface.md)

Commits the currently staged changes and applies the commit `msg` to the resulting commit. If `amend` is `true` the commit will modify the most recent commit instead.

----

|void| **_create_branch**(branch_name\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Creates a new branch named `branch_name` in the VCS.

----

|void| **_create_remote**(remote_name\: [String](class_string.md), remote_url\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Creates a new remote destination with name `remote_name` and points it to `remote_url`. This can be an HTTPS remote or an SSH remote.

----

|void| **_discard_file**(file_path\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Discards the changes made in a file present at `file_path`.

----

|void| **_fetch**(remote\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Fetches new changes from the `remote`, but doesn't write changes to the current working directory. Equivalent to `git fetch`.

----

[Array](class_array.md)\[[String](class_string.md)\] **_get_branch_list**() |virtual| |required| [🔗](class_editorvcsinterface.md)

Gets an instance of an [Array](class_array.md) of [String](class_string.md)s containing available branch names in the VCS.

----

[String](class_string.md) **_get_current_branch_name**() |virtual| |required| [🔗](class_editorvcsinterface.md)

Gets the current branch name defined in the VCS.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_diff**(identifier\: [String](class_string.md), area\: [int](class_int.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Returns an array of [Dictionary](class_dictionary.md) items (see [create_diff_file()](class_editorvcsinterface.md), [create_diff_hunk()](class_editorvcsinterface.md), [create_diff_line()](class_editorvcsinterface.md), [add_line_diffs_into_diff_hunk()](class_editorvcsinterface.md) and [add_diff_hunks_into_diff_file()](class_editorvcsinterface.md)), each containing information about a diff. If `identifier` is a file path, returns a file diff, and if it is a commit identifier, then returns a commit diff.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_line_diff**(file_path\: [String](class_string.md), text\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Returns an [Array](class_array.md) of [Dictionary](class_dictionary.md) items (see [create_diff_hunk()](class_editorvcsinterface.md)), each containing a line diff between a file at `file_path` and the `text` which is passed in.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_modified_files_data**() |virtual| |required| [🔗](class_editorvcsinterface.md)

Returns an [Array](class_array.md) of [Dictionary](class_dictionary.md) items (see [create_status_file()](class_editorvcsinterface.md)), each containing the status data of every modified file in the project folder.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_previous_commits**(max_commits\: [int](class_int.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Returns an [Array](class_array.md) of [Dictionary](class_dictionary.md) items (see [create_commit()](class_editorvcsinterface.md)), each containing the data for a past commit.

----

[Array](class_array.md)\[[String](class_string.md)\] **_get_remotes**() |virtual| |required| [🔗](class_editorvcsinterface.md)

Returns an [Array](class_array.md) of [String](class_string.md)s, each containing the name of a remote configured in the VCS.

----

[String](class_string.md) **_get_vcs_name**() |virtual| |required| [🔗](class_editorvcsinterface.md)

Returns the name of the underlying VCS provider.

----

[bool](class_bool.md) **_initialize**(project_path\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Initializes the VCS plugin when called from the editor. Returns whether or not the plugin was successfully initialized. A VCS project is initialized at `project_path`.

----

|void| **_pull**(remote\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Pulls changes from the remote. This can give rise to merge conflicts.

----

|void| **_push**(remote\: [String](class_string.md), force\: [bool](class_bool.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Pushes changes to the `remote`. If `force` is `true`, a force push will override the change history already present on the remote.

----

|void| **_remove_branch**(branch_name\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Remove a branch from the local VCS.

----

|void| **_remove_remote**(remote_name\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Remove a remote from the local VCS.

----

|void| **_set_credentials**(username\: [String](class_string.md), password\: [String](class_string.md), ssh_public_key_path\: [String](class_string.md), ssh_private_key_path\: [String](class_string.md), ssh_passphrase\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Set user credentials in the underlying VCS. `username` and `password` are used only during HTTPS authentication unless not already mentioned in the remote URL. `ssh_public_key_path`, `ssh_private_key_path`, and `ssh_passphrase` are only used during SSH authentication.

----

[bool](class_bool.md) **_shut_down**() |virtual| |required| [🔗](class_editorvcsinterface.md)

Shuts down VCS plugin instance. Called when the user either closes the editor or shuts down the VCS plugin through the editor UI.

----

|void| **_stage_file**(file_path\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Stages the file present at `file_path` to the staged area.

----

|void| **_unstage_file**(file_path\: [String](class_string.md)) |virtual| |required| [🔗](class_editorvcsinterface.md)

Unstages the file present at `file_path` from the staged area to the unstaged area.

----

[Dictionary](class_dictionary.md) **add_diff_hunks_into_diff_file**(diff_file\: [Dictionary](class_dictionary.md), diff_hunks\: [Array](class_array.md)\[[Dictionary](class_dictionary.md)\]) [🔗](class_editorvcsinterface.md)

Helper function to add an array of `diff_hunks` into a `diff_file`.

----

[Dictionary](class_dictionary.md) **add_line_diffs_into_diff_hunk**(diff_hunk\: [Dictionary](class_dictionary.md), line_diffs\: [Array](class_array.md)\[[Dictionary](class_dictionary.md)\]) [🔗](class_editorvcsinterface.md)

Helper function to add an array of `line_diffs` into a `diff_hunk`.

----

[Dictionary](class_dictionary.md) **create_commit**(msg\: [String](class_string.md), author\: [String](class_string.md), id\: [String](class_string.md), unix_timestamp\: [int](class_int.md), offset_minutes\: [int](class_int.md)) [🔗](class_editorvcsinterface.md)

Helper function to create a commit [Dictionary](class_dictionary.md) item. `msg` is the commit message of the commit. `author` is a single human-readable string containing all the author's details, e.g. the email and name configured in the VCS. `id` is the identifier of the commit, in whichever format your VCS may provide an identifier to commits. `unix_timestamp` is the UTC Unix timestamp of when the commit was created. `offset_minutes` is the timezone offset in minutes, recorded from the system timezone where the commit was created.

----

[Dictionary](class_dictionary.md) **create_diff_file**(new_file\: [String](class_string.md), old_file\: [String](class_string.md)) [🔗](class_editorvcsinterface.md)

Helper function to create a [Dictionary](class_dictionary.md) for storing old and new diff file paths.

----

[Dictionary](class_dictionary.md) **create_diff_hunk**(old_start\: [int](class_int.md), new_start\: [int](class_int.md), old_lines\: [int](class_int.md), new_lines\: [int](class_int.md)) [🔗](class_editorvcsinterface.md)

Helper function to create a [Dictionary](class_dictionary.md) for storing diff hunk data. `old_start` is the starting line number in old file. `new_start` is the starting line number in new file. `old_lines` is the number of lines in the old file. `new_lines` is the number of lines in the new file.

----

[Dictionary](class_dictionary.md) **create_diff_line**(new_line_no\: [int](class_int.md), old_line_no\: [int](class_int.md), content\: [String](class_string.md), status\: [String](class_string.md)) [🔗](class_editorvcsinterface.md)

Helper function to create a [Dictionary](class_dictionary.md) for storing a line diff. `new_line_no` is the line number in the new file (can be `-1` if the line is deleted). `old_line_no` is the line number in the old file (can be `-1` if the line is added). `content` is the diff text. `status` is a single character string which stores the line origin.

----

[Dictionary](class_dictionary.md) **create_status_file**(file_path\: [String](class_string.md), change_type\: [ChangeType](class_editorvcsinterface.md), area\: [TreeArea](class_editorvcsinterface.md)) [🔗](class_editorvcsinterface.md)

Helper function to create a [Dictionary](class_dictionary.md) used by editor to read the status of a file.

----

|void| **popup_error**(msg\: [String](class_string.md)) [🔗](class_editorvcsinterface.md)

Pops up an error message in the editor which is shown as coming from the underlying VCS. Use this to show VCS specific error messages.
