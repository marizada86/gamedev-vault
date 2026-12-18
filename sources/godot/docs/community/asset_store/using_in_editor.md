---
title: "Using the Asset Store in the Engine"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: community/asset_store/using_in_editor.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/community/asset_store/using_in_editor.rst
vault_page_url: https://docs.godotengine.org/en/latest/community/asset_store/using_in_editor.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0cc6edca5cdafe73b98d7c69f416c6ebca4bec4e302f8f5609733d488989244c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Using the Asset Store in the Engine

## Accessing it

The Asset Store can be accessed from within Godot from the project manager.

*[image not included]*

As well as within the editor.

*[image not included]*

The Project Manager's `Asset Store` tab will only display assets that are
standalone projects. This is denoted on the Asset Store with the *Template* tag.

The editor's `Asset Store` tab will only display assets that are *not* standalone
projects. In other words, it will display assets from all categories except *Templates*.

If this is the first time you've ever needed the engine to access the internet,
you'll need to click the `Go Online` button.

*[image not included]*

## Downloading and installing assets

Click on an asset, and Godot will fetch info about it from the Asset Store. Once
it's finished, you will see a window similar to what the Asset Store website looks
like, with some differences:

*[image not included]*

Similarly to the web version of the Asset Store, here you can search for assets by
category or name, and sort them by things such as name or edit date. Unlike when
using the web frontend, the search results are updated in real-time (you do not have
to press `Search` after every change to your search query for the changes to
take effect).

When you click on an asset, you will see more information about it.

*[image not included]*

If you click on the `Download` button, Godot will fetch an archive of the asset,
and will track download progress of it at the bottom of the editor window. If
the download fails, you can retry it using the `Retry` button.

When it finishes downloading, the Configure Asset window will open automatically.

*[image not included]*

Here you can see a list of all the files that will be installed. If you click on the
arrow on the top left, it will open a window where you can tick off any of the files
that you do not wish to install. Any files that can't be installed will be shown in
red, and hovering over them will show you a message stating why it cannot be
installed.

*[image not included]*

Once you are done, you can press the `Install` button, which will unzip all the
files in the archive, and import any assets contained in it, such as images or
3D models. Once this is done, you should see a message stating that the package
installation is complete.

*[image not included]*

You may also use the `Import` button to import asset archives obtained
elsewhere (such as downloading them directly from the Asset Store web frontend),
which will take you through the same package installation procedure as with the
assets downloaded directly via Godot that we just covered.
