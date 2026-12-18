---
title: "Lessons: measuring performance in Studio"
tags:
  - roblox
  - roblox/lessons
roles:
  - miyazaki
  - indiano
vault_kind: curated
vault_status: "DRAFT r1"
vault_author: "Atena (unofficial, not Roblox content)"
---
# Lessons: measuring performance in Studio — DRAFT r1

**Origin.** One local Roblox project, measured in 2026 on a single mid-range desktop with a Studio window of 812×675 and automatic
graphics quality. Private evidence; numbers below are copied from that record. They are **one scenario on one machine** and
must not be read as general results.

## The protocol that worked

1. **Isolate the measurement in its own project file** (a separate `performance.project.json` build) with a fixed random seed, a
   fixed enemy mix and fixed hazard schedule. Keep the normal game free of fixtures. Fixtures such as "infinite health" measure
   cost, not survival; say so.
2. **Warm up, then sample**: 15 s of simulated warm-up, then 60 s of samples. Reject a run whose real duration differs from the
   plan by more than 0.5 s, and keep the run on record instead of dropping bad ones silently.
3. **Time only non-yielding sections** with `os.clock()` differences. A section that yields measures waiting. Do not add nested
   sections as if they were independent costs. `os.clock()` does not measure the process's whole CPU or the GPU.
4. **Report percentiles**, not averages: p50, p95, p99, worst, with the same method each run. Do not turn an average FPS into a p95
   frame time.
5. **Record the environment** before each run: Studio version, hardware, viewport size, window focus, graphics quality, FPS cap. Write
   `unknown` when it cannot be observed.
6. **Fix the budget in advance**: at most three runs (baseline, candidate, confirmation) and one candidate change. A run that fails
   still counts. When the budget is spent, report "inconclusive" instead of searching for more tweaks.
7. **Do not print per frame or per enemy.** Collect into bounded buffers and print one summary after the window.

## What was found (one scenario, confidence: measured)

- **Window focus changed the frame time a lot.** The same load showed a p95 frame time near 69 ms with the Studio window in the
  background and about 19 ms in the foreground. The project recorded `UserInputService.WindowFocused` and `WindowFocusReleased` with
  timestamps to see this. The cause (throttling of a background window) was a *plausible association, not proven*. Always compare
  runs with the same focus state.
- **Caching presentation updates** (apply colors/transparency only when the value changed; rebuild hazard geometry only when its
  fields changed) cut the median time of applying a snapshot from about 0.214 ms to about 0.114 ms (−47% median, −9% p95). The
  project did **not** claim an FPS gain: other timings varied between runs with no source change, so the effect on FPS was not
  separated from noise.
- A second capture at an emulated Full HD viewport kept 60 s in focus with frame p95 near 18 ms. It was local and emulated, so the
  project did not certify 1080p60 on real hardware.

## Pitfalls the project wrote down

- Comparing a foreground run with a background run, or two viewport sizes, makes the comparison invalid.
- A run's log file can be mistaken for another's (see [build and test workflow](licoes-fluxo-de-build-e-testes.md), lesson 7).
- Measuring a fixture does not measure the full game, the network, or the worst case of a real match.

## Related pages

- [Performance optimization](../docs/performance-optimization/index.md), [Improve performance](../docs/performance-optimization/improve.md), [MicroProfiler](../docs/performance-optimization/microprofiler/index.md).
- [UserInputService](../docs/reference/engine/classes/UserInputService.md) (`WindowFocused`, `WindowFocusReleased`), [RunService](../docs/reference/engine/classes/RunService.md).
- Roblox's own documentation wins where it differs from this note.
