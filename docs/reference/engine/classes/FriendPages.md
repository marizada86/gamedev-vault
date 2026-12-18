---
title: "FriendPages"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/FriendPages.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/FriendPages.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/FriendPages
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 94ad647c051b72a36769cccfafdb7a0a4107cb1a14f6f0deaa79db398a64d728
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FriendPages

A special version of [`Class.Pages`](Pages.md) that contains information about a player's
friends.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Pages
- **Tags:** NotCreatable, NotReplicated
- **Code samples:** print-roblox-friends

## Description

FriendPages is a special version of [`Class.Pages`](Pages.md) returned by
[`Class.Players:GetFriendsAsync()`](Players.md). The items contained within include
information about a player's friends and have the following structure:

<table>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
<tr>
<td><code>DisplayName</code></td>
<td>string</td>
<td>The current display name of the friend.</td>
</tr>
<tr>
<td><code>Id</code></td>
<td>int64</td>
<td>The user ID of the friend.</td>
</tr>
<tr>
<td><code>Username</code></td>
<td>string</td>
<td>The username of the friend.</td>
</tr>
</table>

See the code samples for how to iterate over a player's friends.
