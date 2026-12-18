---
title: "AvatarChatServiceFeature"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AvatarChatServiceFeature.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AvatarChatServiceFeature.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AvatarChatServiceFeature
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ee1166cee5a05f6ad3a5f0e7c8b00eb62df89d75590c2c871a8f36c4fa412ea1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarChatServiceFeature

A bitmask enum whose items represent individual avatar chat capabilities for
voice and video communication within an experience.

- **Kind:** enum

## Description

A bitmask enum whose items represent individual avatar chat capabilities for
voice and video communication within an experience. Each item is a single bit
flag; multiple flags are combined with bitwise-OR to form a feature mask that
`IsEnabled()` can test. Flags fall into three categories: universe/place
settings (set by the server based on creator configuration), user eligibility
and opt-in state (resolved per-player from backend permissions), and
moderation status.

## Items

- **None** (value 0) — No avatar chat features are enabled. This is the default value of the bitmask before any capabilities are resolved.
- **UniverseAudio** (value 1) — Voice chat audio is enabled at the universe level. This is a server-side setting configured by the experience creator; it must be combined with [`Enum.AvatarChatServiceFeature.PlaceAudio`](AvatarChatServiceFeature.md) for audio to be active in a given place.
- **UniverseVideo** (value 2) — Avatar video (camera-based facial animation) is enabled at the universe level. This is a server-side setting configured by the experience creator; it must be combined with [`Enum.AvatarChatServiceFeature.PlaceVideo`](AvatarChatServiceFeature.md) for video to be active in a given place.
- **PlaceAudio** (value 4) — Voice chat audio is enabled for the current place. Both this flag and [`Enum.AvatarChatServiceFeature.UniverseAudio`](AvatarChatServiceFeature.md) must be set for audio to be active in the place.
- **PlaceVideo** (value 8) — Avatar video (camera-based facial animation) is enabled for the current place. Both this flag and [`Enum.AvatarChatServiceFeature.UniverseVideo`](AvatarChatServiceFeature.md) must be set for video to be active in the place.
- **UserAudioEligible** (value 16) — The user meets the requirements to use voice chat audio (age-verified, not banned, etc.). Eligibility is resolved per-player from backend permissions; it does not imply the user has opted in (see [`Enum.AvatarChatServiceFeature.UserAudio`](AvatarChatServiceFeature.md)).
- **UserAudio** (value 32) — The user has opted in to voice chat audio. This flag is only meaningful when [`Enum.AvatarChatServiceFeature.UserAudioEligible`](AvatarChatServiceFeature.md) is also set; together they indicate the user both can and has chosen to use voice.
- **UserVideoEligible** (value 64) — The user meets the requirements to use avatar video (camera-based facial animation). Eligibility is resolved per-player from backend permissions; it does not imply the user has opted in (see [`Enum.AvatarChatServiceFeature.UserVideo`](AvatarChatServiceFeature.md)).
- **UserVideo** (value 128) — The user has opted in to avatar video (camera-based facial animation). This flag is only meaningful when [`Enum.AvatarChatServiceFeature.UserVideoEligible`](AvatarChatServiceFeature.md) is also set; together they indicate the user both can and has chosen to use video.
- **UserBanned** (value 256) — The user is currently banned from avatar chat features. When this flag is present in the client features mask, voice and video capabilities are unavailable to the player regardless of other eligibility flags.
- **UserVerifiedForVoice** (value 512) — The user has completed voice verification.
