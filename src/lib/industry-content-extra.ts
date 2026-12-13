import type { IndustryContent } from "@/lib/seo-data";

/**
 * Additional industry landing pages. They live in a separate module so the
 * original industry copy stays easy to audit, while the public content map
 * continues to behave as one record.
 */
export const EXTRA_INDUSTRY_CONTENT: Record<string, IndustryContent> = {
  "luxury-brands": {
    title: "Luxury Brands",
    tagline: "Restrained palettes for premium brand experiences",
    intro:
      "Luxury palettes are built on restraint. A deep neutral, a warm metallic accent and an ivory surface communicate quality before a single word is read. The palette should feel expensive in the hand and calm on screen - never loud, never crowded, and never reliant on a trend.",
    body: [
      "Luxury is communicated through editing. A premium brand removes the unnecessary until only the essential remains: a confident wordmark, generous negative space, a precise typeface and a disciplined color system. Black, charcoal, ivory, stone and muted gold are common because they behave like materials rather than decoration. They suggest weight, craft and permanence instead of urgency or entertainment.",
      "On a website, the luxury palette should carry the same material logic as a printed lookbook. Use a warm off-white or deep charcoal as the dominant surface, reserve the metallic tone for fine rules, monograms and small labels, and let photography or product imagery occupy most of the page. The accent is a signature, not a navigation system. If gold is used for every button and border, the premium signal disappears.",
      "Digital luxury also depends on proportion and motion. A large serif headline, a narrow measure of body copy and a slow, subtle reveal feel more expensive than fast animation and saturated gradients. Keep the palette to four or five colors, verify that the metallic tone is never used for long body text, and test the brand on dark and light surfaces. The identity should remain recognisable when the imagery is removed.",
    ],
    roles: [
      { role: "Primary", hex: "1C1917", purpose: "Wordmark, primary surfaces and editorial headings" },
      { role: "Metallic accent", hex: "C6A15B", purpose: "Fine rules, monograms and premium labels" },
      { role: "Secondary accent", hex: "7F1D1D", purpose: "Seasonal campaigns and limited editions" },
      { role: "Background", hex: "F7F3EC", purpose: "Warm ivory page and packaging surface" },
      { role: "Surface", hex: "FFFFFF", purpose: "Product cards, menus and quiet panels" },
      { role: "Text", hex: "1C1917", purpose: "Body copy and primary navigation" },
      { role: "Muted text", hex: "78716C", purpose: "Captions, legal copy and secondary labels" },
      { role: "Border", hex: "E7E1D8", purpose: "Hairline dividers and card outlines" },
      { role: "Highlight", hex: "D9C7A7", purpose: "Soft metallic fills and selected states" },
    ],
    rationale: [
      "A near-black primary gives the identity weight without the harshness of pure black, while ivory keeps the interface warm and tactile.",
      "The gold is deliberately muted so it reads as a material cue rather than a bright call to action.",
      "A single burgundy accent adds depth for campaigns without introducing a second competing luxury signal.",
      "Low-saturation neutrals let product photography and craftsmanship lead the experience.",
    ],
    accessibility:
      "Charcoal (#1C1917) on ivory (#F7F3EC) is 14.8:1, comfortably AAA for body text. Muted text (#78716C) on ivory is 4.6:1 and should stay at 16px or larger. Gold (#C6A15B) on ivory is 2.2:1, so reserve it for rules, icons and decorative labels - never body copy. Use charcoal on gold for small metallic buttons.",
    faqs: [
      {
        q: "What colors define a luxury brand?",
        a: "Charcoal or near-black, warm ivory, stone and a muted metallic such as gold or bronze. The exact hues matter less than the discipline: four or five colors, generous space and very few accents.",
      },
      {
        q: "Is gold necessary for a luxury palette?",
        a: "No. Deep green, oxblood, midnight navy and warm grey can all signal luxury. Gold is simply a familiar material cue. What matters is restraint, contrast and consistent use across print and digital.",
      },
      {
        q: "How do I keep a luxury site accessible?",
        a: "Use dark neutrals for body text, reserve metallic tones for decorative elements, and test every button against its background. Prefer charcoal on gold or ivory over light gold text.",
      },
      {
        q: "Can a luxury brand use bright color?",
        a: "Yes, but it works best as a controlled campaign accent rather than the permanent interface. Keep the core identity neutral so seasonal color can change without redesigning the brand.",
      },
    ],
  },
  "coffee-shops": {
    title: "Coffee Shops",
    tagline: "Warm, tactile palettes for cafes and coffee brands",
    intro:
      "Coffee shop palettes translate the sensory experience of a cafe into color: roasted brown, crema, oat, terracotta and a quiet green. The goal is warmth without muddiness, and character without making the menu hard to read.",
    body: [
      "Coffee is a material brand. Customers respond to the color of roasted beans, steamed milk, ceramic cups, timber counters and paper bags. A strong cafe palette borrows from those references rather than from generic restaurant reds. Espresso brown anchors the identity, crema and oat provide breathable surfaces, and terracotta or olive adds a human, hand-made accent.",
      "For a website or ordering experience, the palette needs a clear hierarchy. Use a warm off-white as the base so food photography remains appetising, set body copy in a dark coffee tone, and reserve the richest brown for headers, packaging bands and primary buttons. A secondary green can signal seasonal or plant-based options, but it should not compete with the core roast palette.",
      "Coffee brands also live across cups, bags, chalkboards and loyalty cards. Choose colors that survive uncoated paper and low-cost printing. Test the palette in a single-color stamp, on a kraft background and at small sizes. If the identity still reads clearly, the palette is doing real work rather than relying on a screen.",
    ],
    roles: [
      { role: "Primary", hex: "3B2418", purpose: "Wordmark, packaging bands and primary buttons" },
      { role: "Espresso", hex: "5C3A28", purpose: "Headings, coffee bags and dark surfaces" },
      { role: "Crema", hex: "D8B08C", purpose: "Warm highlights and loyalty cards" },
      { role: "Background", hex: "F6EFE6", purpose: "Page base and menu paper" },
      { role: "Surface", hex: "FFF9F2", purpose: "Cards, order panels and labels" },
      { role: "Text", hex: "2A1C14", purpose: "Body copy and prices" },
      { role: "Muted text", hex: "7A6558", purpose: "Descriptions and secondary labels" },
      { role: "Accent", hex: "B45F3C", purpose: "Seasonal drinks and promotional badges" },
      { role: "Botanical", hex: "5F6F52", purpose: "Plant-based and retail shelf cues" },
    ],
    rationale: [
      "Deep browns echo roasted beans and timber, giving the brand an immediate sensory link to coffee.",
      "A warm paper background keeps food imagery appetising and avoids the clinical feel of pure white.",
      "Terracotta adds energy for seasonal menus while remaining within the earthy family.",
      "A muted green introduces a natural accent without turning the palette into a generic health-food scheme.",
    ],
    accessibility:
      "Text (#2A1C14) on the warm background (#F6EFE6) is 13.4:1. Crema (#D8B08C) on the same background is only 1.8:1, so use it for fills and decorative labels, not text. For small text on crema, switch to the espresso tone (#5C3A28, 6.1:1).",
    faqs: [
      {
        q: "What colors work best for a coffee shop?",
        a: "Roasted brown, espresso, crema, oat, terracotta and a muted botanical green. The palette should feel warm and tactile while keeping menus and ordering screens highly readable.",
      },
      {
        q: "Should a coffee shop use green?",
        a: "A muted green works well as a secondary accent for plant-based options, seasonal drinks or retail shelves. Avoid a bright generic green that competes with the coffee browns.",
      },
      {
        q: "How do I make a coffee brand feel modern?",
        a: "Reduce the palette to three core colors, use a clean sans-serif for menus, and let one warm accent carry the personality. Pair it with generous photography rather than extra colors.",
      },
      {
        q: "What contrast should cafe menus meet?",
        a: "Aim for at least 4.5:1 for small menu text and 3:1 for large display text. Dark coffee text on an oat or off-white surface usually passes comfortably.",
      },
    ],
  },
  "fitness-brands": {
    title: "Fitness Brands",
    tagline: "High-energy palettes for gyms, trainers and activewear",
    intro:
      "Fitness palettes need energy with control. A dark base, a high-visibility accent and a cool neutral create the contrast that makes movement, progress and performance legible. The best systems feel fast without becoming chaotic.",
    body: [
      "Fitness brands operate in a crowded, high-energy category. Neon green, electric blue, safety orange and hot pink are common because they signal effort, movement and adrenaline. But a successful palette does not rely on saturation alone. It pairs one energetic accent with a disciplined dark base and a clean neutral so the brand can move from a gym wall to a mobile app without losing clarity.",
      "For a gym or trainer website, use the dark tone for hero sections and data panels, the accent for primary actions and performance highlights, and a light neutral for schedules, pricing and long-form content. High-contrast type is essential in a category where users are often reading on a phone between sets. Avoid placing body copy directly on a bright accent.",
      "Activewear and equipment add a material dimension. The same palette should work on fabric, rubber, powder-coated metal and a workout screen. Test the accent at small sizes, on a dark background and in a single-color mark. If the brand still feels recognisable when the accent is reduced to 10% of the surface, the system is strong enough to scale.",
    ],
    roles: [
      { role: "Primary", hex: "111827", purpose: "Hero surfaces, app chrome and bold typography" },
      { role: "Energy accent", hex: "B6F000", purpose: "Primary CTAs, progress and performance cues" },
      { role: "Secondary accent", hex: "FF5A1F", purpose: "Challenges, alerts and seasonal campaigns" },
      { role: "Cool neutral", hex: "64748B", purpose: "Secondary text, dividers and equipment graphics" },
      { role: "Background", hex: "F8FAFC", purpose: "Schedules, pricing and content pages" },
      { role: "Surface", hex: "FFFFFF", purpose: "Cards, program panels and mobile sheets" },
      { role: "Text", hex: "0F172A", purpose: "Body copy and data labels" },
      { role: "Muted text", hex: "64748B", purpose: "Supporting copy and timestamps" },
      { role: "Success", hex: "22C55E", purpose: "Completed sessions and positive progress" },
    ],
    rationale: [
      "A near-black base gives the accent maximum impact and keeps the interface readable during fast scanning.",
      "The lime accent feels energetic and technical without the generic danger signal of pure red.",
      "Orange is reserved for challenge and urgency states so it does not compete with the primary CTA.",
      "Cool slate neutrals balance the heat of the accents and keep data screens calm.",
    ],
    accessibility:
      "The lime accent (#B6F000) is extremely light: use dark text (#111827) on it, which reaches 13.5:1. White on lime fails. Body text (#0F172A) on the light background (#F8FAFC) is 17.1:1. Orange (#FF5A1F) on white is 3.1:1, so reserve it for large text or use it as a fill with dark text.",
    faqs: [
      {
        q: "What colors are best for a fitness brand?",
        a: "A dark neutral base, one high-visibility accent such as lime, electric blue or orange, and a clean light neutral for content. The contrast creates energy; the neutrals create control.",
      },
      {
        q: "Are neon colors good for gym branding?",
        a: "Yes, when used as an accent rather than a background for body text. Neon works best for buttons, progress bars and short labels against a dark or neutral surface.",
      },
      {
        q: "How do I make a fitness app accessible?",
        a: "Keep body text in a dark neutral, avoid white text on bright accents, and make sure active states use more than color alone. Pair color with labels, icons or shape changes.",
      },
      {
        q: "Should fitness brands use red?",
        a: "Red can work for intensity and challenge states, but it is also associated with errors and danger. Many fitness brands prefer orange, lime or electric blue for a more distinctive energy signal.",
      },
    ],
  },
  "portfolio-websites": {
    title: "Portfolio Websites",
    tagline: "Editorial palettes that let creative work lead",
    intro:
      "A portfolio palette should disappear behind the work. A strong neutral foundation, one considered accent and a clear type hierarchy let projects carry the personality. The palette is a frame, not the artwork.",
    body: [
      "Portfolio sites are judged on taste as much as output. A restrained palette signals confidence: the designer does not need six colors to hold attention. Black, warm white, stone and a single saturated accent are a reliable foundation because they create a gallery-like environment where project imagery can breathe.",
      "The accent should be used sparingly - a link, a selected project, a small label or a hover state. If every project card uses a different color, the portfolio starts to feel like a template rather than a point of view. Let the work supply the color and use the interface palette to create rhythm between projects.",
      "Editorial hierarchy matters as much as hue. A large name or statement, a short bio and a clear contact route often do more than elaborate navigation. Use a warm neutral rather than pure white for long reading, and verify that captions and project metadata still pass contrast at small sizes. The best portfolio palettes look inevitable, not decorated.",
    ],
    roles: [
      { role: "Primary", hex: "171717", purpose: "Display type, navigation and dark project panels" },
      { role: "Accent", hex: "4F46E5", purpose: "Links, selected work and contact actions" },
      { role: "Background", hex: "F7F5F2", purpose: "Warm editorial page surface" },
      { role: "Surface", hex: "FFFFFF", purpose: "Project cards and case study panels" },
      { role: "Text", hex: "1C1917", purpose: "Body copy and project descriptions" },
      { role: "Muted text", hex: "78716C", purpose: "Captions, roles and dates" },
      { role: "Border", hex: "E7E5E4", purpose: "Project dividers and image outlines" },
      { role: "Stone", hex: "D6D3D1", purpose: "Quiet blocks and placeholder imagery" },
      { role: "Highlight", hex: "C7D2FE", purpose: "Selected states and subtle callouts" },
    ],
    rationale: [
      "A warm off-white background reduces glare and feels more editorial than a pure white gallery.",
      "Near-black type creates a strong hierarchy without the hardness of pure black.",
      "The indigo accent provides a clear interactive signal while leaving project colors dominant.",
      "Muted stone and fine borders add structure without turning the page into a UI dashboard.",
    ],
    accessibility:
      "Text (#1C1917) on the warm background (#F7F5F2) is 15.2:1. Muted text (#78716C) is 4.7:1 and should be used at 16px or larger. Indigo (#4F46E5) on the background is 6.8:1 for links. Do not use stone (#D6D3D1) for body copy - it is a surface and divider tone.",
    faqs: [
      {
        q: "What is a good color palette for a portfolio?",
        a: "A neutral foundation with one accent: near-black, warm white, stone and a single indigo or cobalt for links and selected work. Let project imagery provide the rest of the color.",
      },
      {
        q: "Should a portfolio be dark or light?",
        a: "Either can work. Light backgrounds feel editorial and readable; dark backgrounds can make photography feel cinematic. Choose based on the work and keep the same accent and hierarchy across both.",
      },
      {
        q: "How many colors should a portfolio use?",
        a: "Three or four interface colors are usually enough. The projects themselves can introduce additional color, but the surrounding system should stay quiet.",
      },
      {
        q: "How do I make portfolio captions accessible?",
        a: "Use a muted text tone that still reaches 4.5:1 against the background, keep captions at a readable size, and avoid very light grey on white.",
      },
    ],
  },
  "modern-websites": {
    title: "Modern Websites",
    tagline: "Clean, current palettes for product and service sites",
    intro:
      "Modern website palettes are less about a single trendy hue and more about a clear system: a confident primary, a calm neutral base, a precise accent and enough restraint to survive a redesign. The result should feel current in five years, not just this season.",
    body: [
      "The most durable modern web palettes use a near-neutral foundation and one decisive brand color. A cool white or soft grey keeps content readable, a deep slate provides structure, and a saturated blue, green or violet carries the brand. This combination feels contemporary because it prioritises hierarchy and legibility over decoration.",
      "Accent color should map to meaning. Use the primary for navigation and main actions, a secondary tone for supporting links or data, and semantic green, amber and red only for state. When every element is colorful, users lose the signal. A modern interface feels fast because the eye knows where to go.",
      "Modern also means adaptable. The palette should work in light and dark contexts, on large hero sections and tiny mobile labels. Test the system with real content, not placeholder text. If the page still feels clear when the imagery is removed, the color system is doing its job.",
    ],
    roles: [
      { role: "Primary", hex: "2563EB", purpose: "Primary actions, links and brand moments" },
      { role: "Primary dark", hex: "1D4ED8", purpose: "Hover states and accessible text links" },
      { role: "Accent", hex: "14B8A6", purpose: "Supporting highlights and data accents" },
      { role: "Background", hex: "F8FAFC", purpose: "Page base and spacious content areas" },
      { role: "Surface", hex: "FFFFFF", purpose: "Cards, navigation and elevated panels" },
      { role: "Text", hex: "0F172A", purpose: "Headings and body copy" },
      { role: "Muted text", hex: "64748B", purpose: "Secondary copy and metadata" },
      { role: "Border", hex: "E2E8F0", purpose: "Card outlines and dividers" },
      { role: "Success", hex: "16A34A", purpose: "Confirmation and positive states" },
    ],
    rationale: [
      "Blue remains a reliable primary because it supports strong contrast and reads as dependable across cultures.",
      "Teal adds a contemporary counterpoint without introducing a second dominant brand color.",
      "Cool greys keep the interface calm and make product imagery or typography the focal point.",
      "A small semantic set keeps state communication separate from brand expression.",
    ],
    accessibility:
      "Text (#0F172A) on the background (#F8FAFC) is 16.9:1. Primary blue (#2563EB) on white is 5.2:1 for large text; use the darker #1D4ED8 (7.0:1) for small links. Muted text (#64748B) on white is 4.8:1. Teal (#14B8A6) is a fill color - use dark text on it rather than white.",
    faqs: [
      {
        q: "What makes a website palette look modern?",
        a: "A restrained neutral system, one confident brand color, generous spacing and a clear hierarchy. Trendy gradients are optional; consistency and contrast are not.",
      },
      {
        q: "Which colors are best for a modern business website?",
        a: "A cool neutral base with blue, teal or indigo as the primary. Add one supporting accent and keep semantic colors separate from brand color.",
      },
      {
        q: "How do I future-proof a website palette?",
        a: "Keep the neutral system separate from the brand accent so you can refresh the accent without rebuilding the interface. Test the palette in light and dark contexts before committing.",
      },
      {
        q: "Can a modern website use more than one accent?",
        a: "Yes, but each accent should have a job. Use one for brand emphasis and reserve others for data, status or seasonal campaigns.",
      },
    ],
  },
};
