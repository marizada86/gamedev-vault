---
title: "Recap: April 2022"
tags:
  - luau
  - luau/news
roles:
  - miyazaki
vault_kind: news
vault_date: 2022-05-02
vault_source: luau-lang/site
vault_source_path: src/content/news/2022-05-02-luau-recap-april-2022.md
vault_source_url: https://github.com/luau-lang/site/blob/6bf9416e51eb1ef53f8161ddb31265c4719a26ae/src/content/news/2022-05-02-luau-recap-april-2022.md
vault_page_url: https://luau.org/news/2022-05-02-luau-recap-april-2022
vault_commit: 6bf9416e51eb1ef53f8161ddb31265c4719a26ae
vault_license: "MIT"
vault_attribution: "Copyright (c) 2019-2026 Roblox Corporation; Copyright (c) 1994-2019 Lua.org, PUC-Rio"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ca85f8aa9843b05d4a4bff3ab5a8342e730c176ed00c78737e683da9466f6e05
vault_modified: "frontmatter replaced by provenance block; body kept verbatim except local image links, replaced by an image-omitted marker"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox Corporation or the Luau project."
---
# Recap: April 2022

It's been a bit of a quiet month.  We mostly have small optimizations and bugfixes for you.

It is now allowed to define functions on sealed tables that have string indexers.  These functions will be typechecked against the indexer type.  For example, the following is now valid:

```luau
local a : {[string]: () -> number} = {}

function a.y() return 4 end -- OK
```

Autocomplete will now provide string literal suggestions for singleton types.  eg

```luau
local function f(x: "a" | "b") end
f("_") -- suggest "a" and "b"
```

Improve error recovery in the case where we encounter a type pack variable in a place where one is not allowed.  eg `type Foo<A...> = { value: A... }`

When code does not pass enough arguments to a variadic function, the error feedback is now better.

For example, the following script now produces a much nicer error message:
```luau
type A = { [number]: number }
type B = { [number]: string }

local a: A = { 1, 2, 3 }

-- ERROR: Type 'A' could not be converted into 'B'
--     caused by:
--       Property '[indexer value]' is not compatible. Type 'number' could not be converted into 'string'
local b: B = a
```

If the following code were to error because `Hello` was undefined, we would erroneously include the comment in the span of the error.  This is now fixed.
```luau
type Foo = Hello -- some comment over here
```

Fix a crash that could occur when strict scripts have cyclic require() dependencies.

Add an option to autocomplete to cause it to abort processing after a certain amount of time has elapsed.
