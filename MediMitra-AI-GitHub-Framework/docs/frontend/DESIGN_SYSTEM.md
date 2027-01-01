# MediMitra landing page design system

This reference covers the landing page approved by Javali on 1 January 2027. All tokens are scoped to `.story-site` in [story.css](../../frontend/src/features/landing/story.css). The M01 primitives remain available.

## Semantic palette

| Role | CSS custom properties | Values |
| --- | --- | --- |
| Closing footer and device accents | --deep | #0B4F4A |
| Reading surface and cards | --ivory, --card | #FAFCFB, #FFFFFF |
| Section surfaces | --mint, --blue | #F1F8F5, #EEF6FB |
| Accents and illustrations | --green, --sage, --sky, --mist | #5FAE9B, #A8D5C2, #8FC3E8, #DCEFF8 |
| Headings, body, secondary text | --ink, --body, --muted | #1F2A37, #44566A, #5B6B7A |
| Dividers | --line | #DCE7E2 |
| Primary action, secondary on white, hover | --teal, --forest, --hover | #0F766E, #115C56, #0A5C55 |
| Keyboard focus | --focus | #175A96 with white separation |
| Information and verified status | --info, --success | #24557B, #14604B |
| Review text and surface | --warning, --amber | #824611, #FFF4DD |
| Reserved error text | --error | #A32B32 |
| Panel elevation | --shadow | 18px and 2px soft blue-gray shadows |
| Hover, panel entrance, clock | --fast, --reveal, --roll | 200ms, 450ms, 650ms |

Pair status color with visible words. A reference range belongs to its own document. Use the marker to reinforce the written comparison. The band is schematic and clips the marker at the ends. Keep test names, measurements and source rows in HTML.

## Typography and layout

Newsreader sets the narrative headings. DM Sans carries controls and measurements, with tabular figures for aligned results. The report uses local Noto Sans Telugu and system Indic fallbacks such as Nirmala UI and Noto Sans for the selected language. Allow long labels to wrap and keep measurements with their units where space permits. The layout alternates white, mint and pale blue. The closing footer uses deep teal with white type and a rising curved boundary. The report, comparison, channel and agent sections keep light backgrounds.

Use native buttons with visible selection and at least 44px height. Group mutually exclusive options by their purpose. The introduction and explanation dialogs return focus on Escape. The video uses a white rim and soft shadow on mint and blue radial lighting. A darkened, blurred backdrop separates it from the page. Compact layouts show the full prescription and place results after the controls. The comparison slider includes direct selection buttons. Its two images are cropped for a common eye line. See [motion preferences](MOTION_SYSTEM.md).

## Editorial direction

Follow the same fictional person from the loose papers to the phone and closing family scene. Use daylight and realistic texture. Keep copy away from eyes, hands and documents. The [asset record](COMPONENT_REGISTRY.md) identifies generated images. Never present the fictional subject as a patient testimonial.
