# OpenISAC-Edge website

A Jekyll showcase for OpenISAC-Edge and OpenISAC-CSI, part of [OpenISAC Labs](https://openisac.github.io/). It uses the GitHub Pages gem and serves its own fonts, images, CSS, and JavaScript.

## Preview

Run `bundle exec jekyll serve --livereload` in this folder and open [localhost:4000](http://localhost:4000/). Restart the server after editing `_config.yml`.

Use `bundle exec jekyll build --strict_front_matter` to check the site. Jekyll writes the generated files to `_site/`.

## Editing

| File or folder   | What it controls                                                                                                                    |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `_config.yml`    | Site identity, organization links, demo email, and product page URLs                                                                |
| `index.html`     | Homepage introduction and section order                                                                                             |
| `_products/`     | Product copy, capabilities, demos, and repository links. Each entry supplies a homepage card, a menu item, and a detail page.       |
| `_layouts/`      | Shared page shell and product template                                                                                              |
| `_includes/`     | Reusable navigation, sections, icons, dialogs, and footer                                                                           |
| `_data/team.yml` | Team names, roles, profile links, and portrait filenames                                                                            |
| `assets/`        | Local styles, scripts, Inter fonts and license, illustrations, screenshots, and animations                                          |

OpenISAC-RIS appears only in the Products menu. When its page is ready, remove the placeholder in `_includes/header.html` and add the product to `_products/`.

The Edge page covers the srsRAN_4G extensions for standalone NR bands, channel emulation, and uplink load control with `isacue`.

In `_products/csi.html`, `features` holds the capabilities shared by both receiver modes. The two entries in `modes` supply the live and offline columns. Edit either column’s `highlights` list independently. Each entry in `emulations` adds a row below the columns.

Both groups use `_includes/csi-demo.html`. The `file` field names a 1280 × 720 animated WebP in `assets/demos/` and a still with the same filename in `assets/demos/posters/`. The still appears when a demo stops, leaves the screen, or opens with reduced motion enabled.

The demo dialog and contribution links open an email draft. The site has no server-side contact form.

## Asset sources

- The five animated WebPs are local copies of the n78 and n257 recordings from OpenISAC-CSI. Each poster contains the first frame of its recording. The homepage spectrogram comes from the OpenISAC-CSI documentation.
- The portraits come from the WINGS Lab project page. The site uses WebP copies under `assets/images/team/`.
- The srsRAN_4G README documents standalone band support. The srsUE NR Doppler notes describe the motion profiles and channel conditions available for ISAC simulations.
- The `srsue/data-sim.md` notes in srsRAN_4G describe the `isacue` load target and traffic modes.
- The waveform mark and product illustrations are local SVGs. The landscape is a conceptual rendering of a 5G tower over Honolulu.

<details>
<summary>Landscape art direction</summary>

The built-in image generation tool produced the artwork for `assets/images/radio-landscape.webp` from this prompt.

> Wide landscape 3:2 artwork for a wireless research website. A breathtaking meticulously detailed 3D LiDAR point-cloud landscape, near-black midnight navy sky. The focal point at 58 percent from left: ONE beautifully modeled tall, slender open triangular lattice 5G telecom tower with several rectangular vertical cellular panel antennas and a warning light. The bright cyan-white tower rises from a foreground mountain ridge, top at 17 percent image height and base at 68 percent height. THREE luminous thin concentric turquoise horizontal elliptical radio wave rings floating in perspective around its upper antenna, like precisely drafted scientific contours with a few glowing signal points. Expansive aerial view out across a rugged Hawaiian island to a small dense waterfront city skyline of Honolulu in the middle distance at right, subtle high-rise wireframe buildings, curving coastline into dark ocean, with steep folded Ko'olau mountains receding into blue haze behind. The foreground is covered with exquisite flowing topographical mesh of thousands of individually visible regular dots and fine hairline contours draping the ridges. Every surface is made of digital points or fine wireframe. Electric azure and cobalt blue shadows into vivid aqua and luminous mint highlights on deep ink navy. A few fine luminous arcing trails connect tiny bright points in the city to the tower. Premium data visualization, sophisticated and precise, high contrast, luminous, polished, gorgeous sense of depth and scale. Sparse, almost black upper sky with just a few dim blue data specks. On left edge, landscape fades into a near-black void. Fill the frame edge to edge. No text, no numbers, no glyphs, no labels, no logo, no UI, no sun, no starscape, no people, no orange, no purple, no thick neon bands, no stock photos.

</details>
