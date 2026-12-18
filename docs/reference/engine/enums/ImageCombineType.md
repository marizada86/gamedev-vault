---
title: "ImageCombineType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ImageCombineType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ImageCombineType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ImageCombineType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7f0d8d035321c1364bb6c532767866c36b992380a2c522974847890ec454a71d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ImageCombineType

Enum for determining how two images are combined together.

- **Kind:** enum

## Description

Enum for determining how two images are combined together.

In all combine operations, **source** refers to the new pixels being drawn and
**destination** refers to the existing pixels in the image being drawn onto.

The following graphic shows the resulting image of each combine operation on a
sample pair of source and destination images.

*[image not included: A checkerboard destination image and a rainbow gradient source image, followed by the result of drawing the source onto the destination with each ImageCombineType.]*

## Items

- **BlendSourceOver** (value 1) — Blends pixels from the source with pixels from the destination using source over alpha blending.
- **Overwrite** (value 2) — Overwrites all pixels in the destination image with pixels from the source image.
- **Add** (value 3) — Adds pixels from the source and pixels from the destination together. Source RGB values are scaled by the source alpha, while source alpha is added directly to destination alpha.
- **Multiply** (value 4) — Multiplies pixels from the source and pixels from the destination together. RGBA values are multiplied as values between `0` and `1`. Values lower than `1` have a darkening effect on the image.
- **AlphaBlend** (value 5) — Blends pixels from the source with pixels from the destination based on the alpha of the source pixels. Unlike `BlendSourceOver`, the destination color in `AlphaBlend` affects the resulting color of the image, regardless of the destination color's alpha.
- **NormalMapBlend** (value 6) — Blends pixels from the source with the destination using alpha blending, then renormalizes the resulting RGB values as a tangent-space normal vector.
- **Subtract** (value 7) — Subtracts pixels of the source from pixels of the destination. Source RGB values are scaled by the source alpha, while source alpha is subtracted directly from destination alpha.
- **Darken** (value 8) — Keeps the darker of the source and destination values for each channel, including alpha. The source alpha controls how strongly the result replaces the destination color.
- **Lighten** (value 9) — Keeps the lighter of the source and destination values for each channel, including alpha. The source alpha controls how strongly the result replaces the destination color.
- **Screen** (value 10) — Inverts the source and destination, multiplies them together, and inverts the result. This applies for each channel, including alpha. The source alpha controls how strongly the result replaces the destination color.
- **Overlay** (value 11) — Multiplies or screens each channel, including alpha, depending on the destination. Where the destination is darker than 50% gray, it is darkened as with `Multiply`. Where it is lighter, it is lightened as with `Screen`. The source alpha controls how strongly the result replaces the destination color.
- **SoftLight** (value 12) — Darkens or lightens each channel, including alpha, depending on the source. Where the source is darker than 50% gray, the destination is darkened. Where it is lighter, the destination is lightened. The source alpha controls how strongly the result replaces the destination color.
- **HardLight** (value 13) — Multiplies or screens each channel, including alpha, depending on the source. Where the source is darker than 50% gray, the destination is darkened as with `Multiply`. Where it is lighter, the destination is lightened as with `Screen`. The source alpha controls how strongly the result replaces the destination color.
- **Difference** (value 14) — Subtracts the darker of the source and destination values from the lighter one for each channel, including alpha. The source alpha controls how strongly the result replaces the destination color.
