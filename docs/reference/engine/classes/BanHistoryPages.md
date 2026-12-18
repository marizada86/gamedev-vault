---
title: "BanHistoryPages"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BanHistoryPages.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BanHistoryPages.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BanHistoryPages
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3492365919b65e12ffb34ccdd84257b811e3e699b671265876625c9771753b7e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BanHistoryPages

Returned by [`Class.Players:GetBanHistoryAsync`](Players.md) to view the entire ban and
unban history of any UserId.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Pages
- **Tags:** NotCreatable, NotReplicated

## Description

[`Class.BanHistoryPages`](BanHistoryPages.md) is returned by [`Class.Players:GetBanHistoryAsync()`](Players.md).
This instance allows an experience to view the entire ban and unban history of
any player within the experience's universe.

The items within [`Class.BanHistoryPages`](BanHistoryPages.md) are tables with the following fields:

<table><thead>
<tr>
  <th>Name</th>
  <th>Type</th>
  <th>Description</th>
</tr></thead>
<tbody>
  <tr>
    <td><code>DisplayReason</code></td>
    <td>string</td>
    <td>The <code>DisplayReason</code> that was shown to the user</td>
  </tr>
  <tr>
    <td><code>PrivateReason</code></td>
    <td>string</td>
    <td>The <code>PrivateReason</code> that was sent with this ban.</td>
  </tr>
  <tr>
    <td><code>StartTime</code></td>
    <td>string</td>
    <td>The time that this ban was applied in ISO 8601 format.</td>
  </tr>
  <tr>
    <td><code>Duration</code></td>
    <td>number</td>
    <td>The length of the ban in seconds. If it is a permanent ban, it will be <code>-1</code>.</td>
  </tr>
  <tr>
    <td><code>Ban</code></td>
    <td>boolean</td>
    <td>If the action was a ban, it will be <code>true</code>. If the action was an unban, it will be <code>false</code>.</td>
  </tr>
  <tr>
    <td><code>PlaceId</code></td>
    <td>number</td>
    <td>The place in which a ban or unban was explicitly updated. This field is <code>-1</code> if the action was applied on the universe level.</td>
  </tr>
</tbody>
</table>
