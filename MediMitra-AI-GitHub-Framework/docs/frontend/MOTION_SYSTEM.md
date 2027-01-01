# Landing motion system

31 December 2026 · Scope limited to the landing page. [Storyboard](LANDING_PAGE_STORYBOARD.md) · [Implementation](../../frontend/src/features/landing/motion.ts)

## Playback

Native scrolling drives CSS sticky containers and GSAP ScrollTrigger. The cinematic layout requires at least 960 × 720 CSS pixels and a preference allowing motion. The header occupies 76px on desktop. Each track has a natural end. No wheel capture, scroll snapping, custom scrolling, autoplay or image sequences.

| Sequence | Trigger and progression | Direct access |
| --- | --- | --- |
| Prescription | Over a 230svh track, the upper third rotates up and the lower third opens down around the fixed middle. The sheet levels out and crease shadows soften. | Native scroll or a flat prescription on small and reduced-motion screens |
| Report | The same DOM sheet stays in its rail. Seven ranges across a 340svh track show the original, extraction, organization, comparison, context, a doctor question and language controls. | Original or Explained, individual step buttons and source disclosures |
| Comparison | A native range wipes between aligned 1672 × 941 images. The divider starts at 30% to leave the black phone visible. Endpoint transitions take 480 ms when motion is enabled. | Arrow keys, touch, mouse, Before and After buttons |
| Routine | A 305svh track shows the two slips, extraction, verification and the approved schedule. Both entries for Example E stay out of the clock. A transform moves the clock between four verified example times. The phone panel rises into place. | Step buttons, selectable times and local acknowledgment, replay and deferral history |
| Coordination | Six selections start at the hub, then highlight the five branches. The safety selection emphasizes the clinician gate. | Hover or focus previews. Click, Enter, Space or tap locks a choice until another selection or Return to story sequence |
| Connections | One record changes presentation across three channels. The permissions panel enters and the closing image settles. | Channel and consent controls, demo chooser and footer links |

Manual selection persists until a different scroll range is reached. Match media contexts revert on unmount and media changes. React updates on discrete stage boundaries. Decorative transforms use scrub or short CSS transitions. Images reserve space through their containers or intrinsic dimensions.

Selected agents override scroll progression. Hover gives a temporary preview. Desktop emphasis scales the card separately from the grid layout. Mobile cards stay in their cells. The CSS waveform runs only for the visible, active simulated call. It has a pause control and uses no audio stream.

A clipped curve expands from the footer as it enters the viewport. Branding, title, explanation, links and disclaimer appear in sequence. The static curve remains when motion is reduced. A soft pointer tint follows mouse movement only for fine, hover-capable desktops without touch input. GSAP media cleanup removes its listeners. The native introduction dialog presents a user-initiated 42-second silent film, optional English captions and a transcript. Escape and the close button pause playback. The intro fades over 180 ms with a small 220 ms scale and position transition where the browser supports discrete dialog transitions. Reduced motion skips these effects. The lighting stays behind the video.

## Alternatives and checks

On small or short screens and with reduced motion, the long tracks collapse. The report starts explained, all schedule times remain printed, and selectors remain interactive. The whole prescription remains visible without the 3D transform. Reduced motion disables the page transitions and the global rule disables smooth scrolling. Screen readers get the same report text and units. Decorative clocks, connector lines and waveform bars are hidden from the accessibility tree.

After changing content, check the shortest cinematic viewport, keyboard focus below the masthead, each selectable state, reverse scrolling, zoom and a live switch to reduced motion. Run the browser suite and inspect actual frames. Automated results do not cover every assistive device.
