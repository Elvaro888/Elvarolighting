# LED backlighting solution page

- URL: `/customization/led-backlighting-solutions`
- Page generator: `build-backlighting-solution.cjs`
- Styles and interactions: `dist/assets/backlighting-solutions.css` and `.js`
- Images: `dist/assets/backlighting-solutions/` (nine optimized JPEGs)
- Product photography: existing `dist/assets/sm-1w-24v/module.jpg`, linked to the confirmed module specifications.
- Customization header menu retains OEM/ODM and adds LED Backlighting Solutions across existing public pages.
- Inquiry links use the existing Contact page and its `product` query parameter to populate the message. Do not submit test inquiries to the live endpoint.

## Image generation

Generated with the built-in imagegen tool. These are architectural application concepts, labelled accordingly, rather than photographs of completed ELVARO projects. Retain real module photography.

Hero prompt: Create a photorealistic luxury architectural interior photograph for ELVARO custom LED backlighting website hero. Extra wide landscape 3:1 composition. A monumental contemporary hotel lobby at blue hour, sculptural fluid white stretch luminous ceiling shaped like a sweeping organic oval cloud, completely uniform soft luminous warm white surface with brighter perimeter, honey onyx reception desk, travertine columns, champagne bronze details, cream sofa on right, tall floor to ceiling windows on right with dusk trees, polished stone floor reflecting warm light. Main ceiling and room on right two thirds; left third dark walnut wall and shadowed uncluttered space for website headline overlay. Match sophisticated warm gold architecture of user's reference. Photoreal architectural visualization with realistic materials and physically plausible illumination. No text, logos, people or watermark. This is a background photograph only, not a webpage.

Application prompt prefix: Use case: photorealistic-natural. Asset type: landscape 4:3 architectural application photo for premium LED backlighting website.

Scene prompts:

- hotel: Luxury hotel reception lobby with a large oval uniformly glowing warm white stretch ceiling, polished cream marble floor, bronze details, flower arrangement, symmetrical inviting interior.
- villa: Private contemporary seaside villa living room at sunset, wide luminous rectangular stretch ceiling with warm perimeter lighting, low cream sofas, indoor olive tree, ocean visible through floor to ceiling glass.
- retail: Premium fashion retail showroom with white illuminated stretch ceiling panels and slim black track accents, neatly spaced clothing rails, warm neutral stone and elegant display tables, architectural interior photograph.
- onyx: Architectural close-up of a full height backlit golden onyx feature wall in a dark luxury interior, richly detailed amber translucent stone veins uniformly illuminated from behind, bronze frames.
- spa: Serene luxury indoor spa swimming pool with turquoise water, sculptural organically curved warm luminous stretch ceiling, stone lounge chairs, candle niches, golden beige stone surfaces, no people.
- entertainment: Premium private entertainment lounge with sweeping curved RGB luminous ceiling ribbons glowing purple magenta and electric blue, plush plum seating, refined dark architecture, immersive lighting.
- island: Luxury hospitality bar with luminous amber onyx island counter, uniformly backlit stone counter facade, bronze bar stools, glass pendant lights, rich wood shelves, warmly illuminated interior.
- ceiling: Modern architectural hall with multiple flowing parallel curved uniformly luminous white stretch ceiling ribbons, warm ivory tones, sweeping sculptural ceiling shapes, full height glass and trees outside.

Application prompt suffix: Match user's reference: sophisticated warm gold architectural visualization, photorealistic fine materials, believable lighting and geometry, high quality editorial interior photography. Full bleed single scene. No text, no lettering, no watermark, no people. This is an illustrative lighting concept, not an existing completed project.

## Verification

- `node verify-seo.cjs`: public page metadata, canonical uniqueness, sitemap coverage, structured data, inline JavaScript syntax, local links and assets.
- `node --check dist/assets/backlighting-solutions.js`.
- Chrome desktop and 390px mobile: visual layout, eight application cards, application dialog, contextual Contact message, mobile navigation and Customization submenu.
- Existing `verify-details.cjs` does not resolve the site's existing clean URLs and fails on the unchanged About page. Existing `verify-analytics.cjs` fails on the pre-existing smart-camera page; the new page has the correct single async Google tag and config. These pre-existing limitations are outside this change.
