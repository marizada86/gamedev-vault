---
title: MicroProfiler walkthrough
description: Explains how using the MicroProfiler can help you optimize portions of your game.
tags:
  - roblox
  - roblox/guide
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/performance-optimization/microprofiler/use-microprofiler.md
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/performance-optimization/microprofiler/use-microprofiler.md
vault_page_url: https://create.roblox.com/docs/en-us/performance-optimization/microprofiler/use-microprofiler
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 44d34ad10942f324b6604f5471bbf954d50217f02b6d994776b1c400b37fcb3c
vault_modified: "frontmatter keys added (vault_*, roles); H1 title heading inserted"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MicroProfiler walkthrough

This walkthrough shows how to use the MicroProfiler to find a problematic aspect of a game and identify the root cause. Download the game, **Open from File** in Studio, and follow along.

<a href="../../assets/optimization/microprofiler/RaycastSpam.rbxl">
  <Button variant="contained">Download the game</Button>
</a>

<br />

## Identify the issue

1. After you open the game in Studio, start testing it with <kbd>F5</kbd> or the **Play** button.

1. The frame rate feels decent, but not as smooth as it should be for a game of this size and scope. Press <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>F5</kbd> (<kbd>⌘</kbd><kbd>Shift</kbd><kbd>F5</kbd>) to show the **Performance Summary** overlay.

   *[image not included: Performance summary showing 45 FPS.]*

   Note that the frame rate is below 60 frames per second (FPS).

1. Open the MicroProfiler by pressing <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>F6</kbd> (<kbd>⌘</kbd><kbd>⌥</kbd><kbd>F6</kbd>).

   *[image not included: The MicroProfiler after opening it.]*

   Note that the frame times are **consistent**—the bars are roughly the same height—so whatever is causing the low frame rate is running every single frame as opposed to running occasionally and causing frame time spikes.

1. Pause the MicroProfiler by pressing <kbd>Ctrl</kbd><kbd>P</kbd> (<kbd>⌘</kbd><kbd>P</kbd>). Pausing with the keyboard shortcut opens [detailed mode](./modes.md).

1. Click and drag to pan the graph. Note how one particular task in the worker threads seems to be using a lot of processing time compared to the main thread. Hover over [`Class.RunService.Stepped`](../../reference/engine/classes/RunService.md) and note how long it's taking to render.

   *[image not included: Detailed mode with long labels for processes.]*

1. Stacked bars in the timeline indicate a hierarchy of code, so keep hovering on lower and lower layers to try and identify the issue.

   *[image not included: On-hover details for various processes, with LocalScript highlighted.]*

   *[image not included: On-hover details for various processes, with Raycast highlighted.]*

   Note the `LocalScript` label, which indicates the name of the script, and the `Raycast` label, which indicates that the problem might be related to raycasting.

## Create troubleshooting labels

Now that the MicroProfiler has provided a starting point, you can troubleshoot the problematic code.

1. Stop the play test and filter the Explorer window for `localscript` to find the file.

   *[image not included: A view of filtering in the Explorer window.]*

   A search for `raycast` indicates that this portion of code is probably the culprit for the game's poor performance:

   ```lua
   local RAYS_PER_SECOND = 1500

   local function onStepped()

   	for _ = 1, RAYS_PER_SECOND do
   		local startPosition = getRandomPosition()
   		local endPosition = getRandomPosition()
   		local direction = endPosition - startPosition

   		Workspace:Raycast(
            startPosition,
            endPosition
         )
   	end

   end

   RunService.Stepped:Connect(onStepped)
   ```

   Specifically, you can see that the code is casting 1,500 rays per second in random directions.

1. To verify that this portion of code is causing the rendering delay, wrap the contents of the function with [`Library.debug.profilebegin()`](../../reference/engine/libraries/debug.md) and [`Library.debug.profileend()`](../../reference/engine/libraries/debug.md):

   ```lua
   local function onStepped()

      debug.profilebegin("Raycast Spam")

      for _ = 1, RAYS_PER_SECOND do
         local startPosition = getRandomPosition()
         local endPosition = getRandomPosition()
         local direction = endPosition - startPosition

         Workspace:Raycast(
            startPosition,
            endPosition
         )
      end

      debug.profileend()

   end
   ```

## Confirm and fix the issue

1. Start testing the game, and open the MicroProfiler again.

1. Note how the MicroProfiler now shows the custom label, indicating that this function was indeed the root cause.

   *[image not included: MicroProfiler detailed view with 'Raycast Spam' visible.]*

1. Stop the play test.

1. Delete or comment out the `onStepped()` function and the `RunService.Stepped:Connect(onStepped)` connection.

1. Start testing the game again, and check the **Performance Summary** again.

   *[image not included: Performance summary showing 60 FPS.]*

   Note the huge improvement to frame rate and corresponding drop in frame times on the MicroProfiler graph.
