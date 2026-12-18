---
title: "String Interpolation"
tags:
  - luau
  - luau/news
roles:
  - miyazaki
vault_kind: news
vault_date: 2023-02-02
vault_source: luau-lang/site
vault_source_path: src/content/news/2023-02-02-luau-string-interpolation.md
vault_source_url: https://github.com/luau-lang/site/blob/6bf9416e51eb1ef53f8161ddb31265c4719a26ae/src/content/news/2023-02-02-luau-string-interpolation.md
vault_page_url: https://luau.org/news/2023-02-02-luau-string-interpolation
vault_commit: 6bf9416e51eb1ef53f8161ddb31265c4719a26ae
vault_license: "MIT"
vault_attribution: "Copyright (c) 2019-2026 Roblox Corporation; Copyright (c) 1994-2019 Lua.org, PUC-Rio"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 576ca79dbe7dd57d0fd913244b77ca771d82a7741f56b43bfac44cdd65c6f334
vault_modified: "frontmatter replaced by provenance block; body kept verbatim except local image links, replaced by an image-omitted marker"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox Corporation or the Luau project."
---
# String Interpolation

String interpolation is the new syntax introduced to Luau that allows you to create a string literal with expressions inside of that string literal.

In short, it's a safer and more ergonomic alternative over `string.format`.

Here's a quick example of a string interpolation:

```luau
local combos = {2, 7, 1, 8, 5}
print(`The lock combination is {table.concat(combos)}. Again, {table.concat(combos, ", ")}.`)
--> The lock combination is 27185. Again, 2, 7, 1, 8, 5.
```

String interpolation also composes well with the `__tostring` metamethod.

```luau
local balance = setmetatable({ value = 500 }, {
    __tostring = function(self)
        return "$" .. tostring(self.value)
    end
})

print(`You have {balance}!`)
--> You have $500!
```

To find out more details about this feature, check out [Luau Syntax page](/syntax#string-interpolation).

This is also the first major language feature implemented in a [contribution](https://github.com/Roblox/luau/pull/614) from the open-source community. Thanks [Kampfkarren](https://github.com/Kampfkarren)!
