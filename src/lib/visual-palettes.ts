export type VisualPaletteCategory = {
  slug: string;
  name: string;
  intent: string;
  description: string;
};

export const VISUAL_PALETTE_CATEGORIES: VisualPaletteCategory[] = [
  { slug: 'wedding-color-palettes', name: 'Wedding', intent: 'Wedding color palettes', description: 'Wedding color palettes for ceremonies, receptions, florals, stationery, and bridal party styling.' },
  { slug: 'branding-color-combinations', name: 'Branding', intent: 'Branding color combinations', description: 'Branding color combinations for logos, identity systems, packaging, and marketing materials.' },
  { slug: 'website-color-schemes', name: 'Website', intent: 'Website color schemes', description: 'Website color schemes for landing pages, SaaS products, blogs, and e-commerce interfaces.' },
  { slug: 'interior-design-color-palettes', name: 'Interior design', intent: 'Interior design color palettes', description: 'Interior design color palettes for living rooms, bedrooms, kitchens, and calm home spaces.' },
  { slug: 'packaging-color-combinations', name: 'Packaging', intent: 'Packaging color combinations', description: 'Packaging color combinations for food, beauty, wellness, and retail product labels.' },
  { slug: 'seasonal-color-palettes', name: 'Seasonal', intent: 'Seasonal color palettes', description: 'Seasonal color palettes inspired by spring, summer, autumn, and winter moods.' },
  { slug: 'aesthetic-color-combinations', name: 'Aesthetic', intent: 'Aesthetic color combinations', description: 'Aesthetic color combinations for moodboards, social content, and visual storytelling.' },
];

export type VisualPaletteImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type VisualPalette = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  categorySlug: string;
  status: 'published' | 'draft';
  publishedAt: string;
  updatedAt: string;
  colors: string[];
  intro: string;
  whyItWorks: string;
  howToUse: string;
  designContexts: string[];
  practicalExamples: string[];
  complementaryRecommendations: string[];
  images: VisualPaletteImage[];
  relatedSlugs: string[];
};

export const VISUAL_PALETTES: VisualPalette[] = [
  {
    slug: 'sage-blush-gold-wedding-palette',
    title: 'Sage, Blush & Gold Wedding Palette',
    metaTitle: 'Sage, Blush & Gold Wedding Palette — Soft Romantic Hex Codes',
    metaDescription: 'A sage, blush and gold wedding color palette with real hex codes, styling guidance, and ideas for florals, stationery, and reception decor.',
    categorySlug: 'wedding-color-palettes',
    status: 'published',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    colors: ['8A9A5B', 'E8CFC8', 'D4AF37', 'F7F4EF', '5C5A4A'],
    intro: 'This wedding palette pairs dusty sage with blush and warm gold for a look that feels romantic without becoming overly sweet. The soft neutrals keep the combination grounded, making it easy to use across invitations, flowers, table settings, and bridesmaid dresses.',
    whyItWorks: 'Sage and blush balance warm and cool tones naturally. Sage brings an organic, calming base while blush adds warmth to florals and decorative details. Gold works as a small accent that lifts printed pieces and table settings. The off-white and olive-gray neutrals prevent the colors from competing.',
    howToUse: 'Use off-white (#F7F4EF) as the main background for invitations, menus, and table linens. Let sage (#8A9A5B) lead in greenery, suits, or larger decor areas. Use blush (#E8CFC8) for flowers, ribbons, and secondary details. Reserve gold (#D4AF37) for foil, cutlery, or typography accents. Use olive-gray (#5C5A4A) for body text and contrast.',
    designContexts: ['Garden weddings', 'Spring ceremonies', 'Outdoor receptions', 'Romantic stationery suites'],
    practicalExamples: ['Sage table runners with blush napkins and gold place cards', 'Blush bouquet with eucalyptus greenery and ivory ribbon', 'Ivory invitation with sage envelope and gold foil names'],
    complementaryRecommendations: ['Pair with natural linen textures and matte paper stock', 'Use warm white lighting instead of cool LED lighting', 'Keep metallics consistent by choosing gold over mixed metals'],
    images: [
      { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Wedding table setting with flowers and warm neutral decor', caption: 'Reception table styling: use sage greenery and blush florals over an ivory base, then add gold in small details like cutlery or place cards.', width: 1200, height: 800 },
      { src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Floral arrangement with soft romantic tones', caption: 'Floral application: blush can carry bouquets and centerpieces while sage keeps the arrangement natural and balanced.', width: 1200, height: 800 }
    ],
    relatedSlugs: ['dusty-rose-cream-brand-palette', 'terracotta-sand-interior-palette']
  },
  {
    slug: 'dusty-rose-cream-brand-palette',
    title: 'Dusty Rose & Cream Brand Palette',
    metaTitle: 'Dusty Rose & Cream Brand Color Combination — Elegant Hex Codes',
    metaDescription: 'A dusty rose and cream branding color combination with hex codes, logo usage tips, and practical identity examples for modern brands.',
    categorySlug: 'branding-color-combinations',
    status: 'published',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    colors: ['D8A7A1', 'F3EDE7', '6B5B5A', 'C97C74', '2F2A2A'],
    intro: 'This branding palette uses dusty rose, cream, and cocoa tones to create a warm, premium identity. It suits beauty, lifestyle, and boutique brands that want softness without losing clarity.',
    whyItWorks: 'Cream provides a calm canvas that makes the rose tones feel refined. The deeper cocoa and charcoal colors supply the contrast needed for logos, type, and packaging text. Because the hues share warm undertones, the palette feels cohesive across print and digital touchpoints.',
    howToUse: 'Use cream (#F3EDE7) for backgrounds and packaging space. Apply dusty rose (#D8A7A1) as the primary brand color for highlights, labels, or social templates. Use rose clay (#C97C74) for calls to action and key accents. Keep charcoal (#2F2A2A) for logos and primary text, and cocoa (#6B5B5A) for secondary text or icons.',
    designContexts: ['Beauty brands', 'Boutique packaging', 'Lifestyle social media', 'Personal brand identities'],
    practicalExamples: ['Cream box with charcoal logo and dusty rose label', 'Instagram quote template with rose accent blocks and dark text', 'Business card using cream stock and cocoa typography'],
    complementaryRecommendations: ['Use serif headings with clean sans-serif body text', 'Choose uncoated paper or matte finishes for a premium feel', 'Limit rose to 20-30% of the layout to preserve contrast'],
    images: [
      { src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Warm neutral interior scene used as branding mood inspiration', caption: 'Brand mood application: warm neutrals and muted rose accents create a calm, premium visual identity for lifestyle brands.', width: 1200, height: 800 },
      { src: 'https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Minimal stationery and paper goods in soft neutral colors', caption: 'Identity application: use cream as the base, charcoal for legible text, and dusty rose for small branded highlights.', width: 1200, height: 800 }
    ],
    relatedSlugs: ['ocean-ink-website-color-scheme', 'sage-blush-gold-wedding-palette']
  },
  {
    slug: 'ocean-ink-website-color-scheme',
    title: 'Ocean & Ink Website Color Scheme',
    metaTitle: 'Ocean & Ink Website Color Scheme — Modern UI Hex Codes',
    metaDescription: 'A modern website color scheme with ocean blue, ink, and soft gray hex codes. Includes UI usage tips for buttons, backgrounds, and text.',
    categorySlug: 'website-color-schemes',
    status: 'published',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    colors: ['0F4C81', '1F2937', 'E5EEF5', 'F8FAFC', '22A699'],
    intro: 'This website color scheme combines ocean blue, ink, and airy grays for a clean interface that feels trustworthy and modern. It works well for SaaS, portfolios, and service businesses that need clarity first.',
    whyItWorks: 'The deep blue provides a dependable primary action color, while ink gives strong readable text. Pale blue-gray backgrounds reduce glare compared with pure white. The teal accent adds a fresh highlight for success states or secondary actions without fighting the primary blue.',
    howToUse: 'Use near-white (#F8FAFC) for the page background and pale blue (#E5EEF5) for cards or sections. Set body text in ink (#1F2937). Use ocean blue (#0F4C81) for primary buttons and links. Reserve teal (#22A699) for success states, badges, or secondary highlights. Check contrast before using teal for small text.',
    designContexts: ['SaaS landing pages', 'Agency websites', 'Product dashboards', 'Professional portfolios'],
    practicalExamples: ['Ink headline on pale blue hero section with ocean blue CTA button', 'White cards with blue links and teal success badges', 'Dashboard sidebar in ink with blue active state'],
    complementaryRecommendations: ['Use plenty of whitespace and 16px+ body text', 'Keep CTA color consistent across the site', 'Use teal sparingly so primary actions remain obvious'],
    images: [
      { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Bright modern workspace with clean lines and neutral tones', caption: 'Website mood application: clean neutrals and deep blue accents support a clear, professional interface style.', width: 1200, height: 800 },
      { src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Team working around laptops in a modern office', caption: 'UI application: use ink for readable text, pale blue for surfaces, and ocean blue for primary actions.', width: 1200, height: 800 }
    ],
    relatedSlugs: ['dusty-rose-cream-brand-palette', 'citrus-slate-aesthetic-palette']
  },
  {
    slug: 'terracotta-sand-interior-palette',
    title: 'Terracotta & Sand Interior Palette',
    metaTitle: 'Terracotta & Sand Interior Design Palette — Warm Home Hex Codes',
    metaDescription: 'A terracotta and sand interior design color palette with hex codes, room styling guidance, and practical tips for walls, textiles, and accents.',
    categorySlug: 'interior-design-color-palettes',
    status: 'published',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    colors: ['C96B4B', 'E7D8C9', '8A6A52', 'F5F1EC', '3E3A36'],
    intro: 'This interior palette brings together terracotta, sand, and warm browns for a room that feels grounded and welcoming. It is suited to living rooms, bedrooms, and dining spaces where natural light and tactile materials matter.',
    whyItWorks: 'Terracotta adds warmth and character, while sand and off-white keep the room open. The brown and charcoal tones give the palette enough depth for furniture, frames, and contrast. Because all the colors share earthy undertones, they work naturally with wood, clay, linen, and stone.',
    howToUse: 'Use off-white (#F5F1EC) for walls or large surfaces. Bring sand (#E7D8C9) into sofas, rugs, or curtains. Use terracotta (#C96B4B) as an accent through cushions, ceramics, or a feature chair. Apply brown (#8A6A52) in wood or leather elements and charcoal (#3E3A36) for metal details, frames, or thin outlines.',
    designContexts: ['Living rooms', 'Bedrooms', 'Dining areas', 'Bohemian or Mediterranean interiors'],
    practicalExamples: ['Off-white walls, sand sofa, terracotta cushions, dark metal lamp', 'Terracotta ceramic planters against a light linen curtain', 'Wood table with sand runner and charcoal picture frames'],
    complementaryRecommendations: ['Use matte finishes to keep the earthy colors soft', 'Add plants to reinforce the natural palette', 'Avoid cool blue lighting, which can make terracotta look muddy'],
    images: [
      { src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Warm neutral living room interior with natural textures', caption: 'Living room application: use sand and off-white for large surfaces, then layer terracotta in textiles and decor accents.', width: 1200, height: 800 },
      { src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Interior decor with earthy tones and soft furnishings', caption: 'Bedroom or lounge application: keep the base light and use brown and charcoal for depth in furniture and frames.', width: 1200, height: 800 }
    ],
    relatedSlugs: ['sage-blush-gold-wedding-palette', 'matcha-cream-packaging-palette']
  },
  {
    slug: 'matcha-cream-packaging-palette',
    title: 'Matcha & Cream Packaging Palette',
    metaTitle: 'Matcha & Cream Packaging Color Combination — Natural Hex Codes',
    metaDescription: 'A matcha and cream packaging color combination with hex codes and practical guidance for labels, boxes, and natural product branding.',
    categorySlug: 'packaging-color-combinations',
    status: 'published',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    colors: ['7A8F6A', 'F2EBDD', 'D9C7A7', '3F4A3C', 'B86B4B'],
    intro: 'This packaging palette mixes matcha green, cream, and warm clay for a natural, shelf-friendly look. It fits food, tea, wellness, and eco-conscious products that need to feel calm and trustworthy.',
    whyItWorks: 'Green signals freshness and natural ingredients, while cream and sand tones suggest simplicity. The dark green provides strong label contrast, and the clay accent adds warmth so the palette does not feel clinical. Together they read as organic and considered.',
    howToUse: 'Use cream (#F2EBDD) as the main package background. Make matcha (#7A8F6A) the primary brand block or lid color. Use dark green (#3F4A3C) for logo and ingredient text. Sand (#D9C7A7) works for secondary panels, and clay (#B86B4B) should be used for small flavor tags or callouts.',
    designContexts: ['Tea packaging', 'Organic skincare', 'Snack labels', 'Wellness product boxes'],
    practicalExamples: ['Cream box with dark green logo and matcha side panel', 'Label with sand background, dark green text, clay flavor badge', 'Reusable pouch using matcha base and cream typography'],
    complementaryRecommendations: ['Use recycled or matte paper textures', 'Keep typography simple and high-contrast', 'Use clay only for small highlights to preserve the natural feel'],
    images: [
      { src: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Natural product and packaging style scene with earthy tones', caption: 'Packaging application: cream backgrounds and dark green type create a natural, readable label system.', width: 1200, height: 800 },
      { src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Calm interior scene with green and neutral tones', caption: 'Brand context: matcha and cream tones can extend from packaging into product photography and retail displays.', width: 1200, height: 800 }
    ],
    relatedSlugs: ['terracotta-sand-interior-palette', 'dusty-rose-cream-brand-palette']
  },
  {
    slug: 'autumn-harvest-seasonal-palette',
    title: 'Autumn Harvest Seasonal Palette',
    metaTitle: 'Autumn Harvest Seasonal Color Palette — Warm Fall Hex Codes',
    metaDescription: 'An autumn harvest seasonal color palette with hex codes, mood guidance, and practical uses for campaigns, decor, and social graphics.',
    categorySlug: 'seasonal-color-palettes',
    status: 'published',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    colors: ['B45F4D', 'D9A441', '7A5C3E', 'F3E7D3', '2F3A2E'],
    intro: 'This seasonal palette captures the warmth of autumn harvest with rust, golden ochre, brown, and deep green. It is useful for fall campaigns, event decor, and cozy brand visuals.',
    whyItWorks: 'Rust and ochre bring the familiar warmth of changing leaves, while cream keeps the palette usable in layouts. Brown adds depth and a natural feel; deep green anchors the palette and prevents it from becoming too orange-heavy. The mix feels seasonal but still practical for design systems.',
    howToUse: 'Use cream (#F3E7D3) as the base. Let rust (#B45F4D) be the main seasonal accent. Use ochre (#D9A441) for highlights, buttons, or decorative details. Brown (#7A5C3E) supports typography or texture, and deep green (#2F3A2E) works for strong contrast, headlines, or icons.',
    designContexts: ['Autumn campaigns', 'Seasonal social posts', 'Thanksgiving events', 'Cozy product photography'],
    practicalExamples: ['Cream poster with rust headline and ochre accent shapes', 'Fall event table with rust napkins, brown wood, and green foliage', 'Social graphic using deep green text over cream background'],
    complementaryRecommendations: ['Pair with natural textures like wood, paper, and dried foliage', 'Use deep green for text when rust is too light', 'Keep ochre as a highlight rather than a large background'],
    images: [
      { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Outdoor portrait scene with warm autumn tones', caption: 'Seasonal mood application: rust and ochre accents evoke fall warmth while cream keeps layouts readable.', width: 1200, height: 800 },
      { src: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Decorative interior scene suitable for seasonal styling inspiration', caption: 'Decor application: use deep green and brown for grounding elements, then add rust and ochre as seasonal highlights.', width: 1200, height: 800 }
    ],
    relatedSlugs: ['terracotta-sand-interior-palette', 'citrus-slate-aesthetic-palette']
  },
  {
    slug: 'citrus-slate-aesthetic-palette',
    title: 'Citrus & Slate Aesthetic Palette',
    metaTitle: 'Citrus & Slate Aesthetic Color Combination — Fresh Hex Codes',
    metaDescription: 'A citrus and slate aesthetic color combination with hex codes, contrast tips, and ideas for moodboards, social posts, and modern visuals.',
    categorySlug: 'aesthetic-color-combinations',
    status: 'published',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    colors: ['F4B400', 'F7F7F2', '5F6F7A', '1F2933', 'A7D8C9'],
    intro: 'This aesthetic palette pairs citrus yellow with slate and mint for a fresh, modern mood. It is designed for visual content that needs energy but still feels clean and intentional.',
    whyItWorks: 'Citrus yellow grabs attention quickly, while slate and charcoal provide structure and legibility. Mint softens the contrast and gives the palette a contemporary edge. The near-white background keeps the brighter colors from becoming noisy.',
    howToUse: 'Use off-white (#F7F7F2) as the base. Use charcoal (#1F2933) for text and strong UI elements. Apply slate (#5F6F7A) for secondary text and borders. Use citrus (#F4B400) as the main accent for buttons or highlights, and mint (#A7D8C9) as a supporting accent in cards or illustrations.',
    designContexts: ['Moodboards', 'Social media templates', 'Creative portfolios', 'Modern poster design'],
    practicalExamples: ['Off-white poster with charcoal title and citrus highlight bar', 'Social carousel with slate text blocks and mint accent cards', 'Portfolio cover using charcoal background and citrus call-to-action'],
    complementaryRecommendations: ['Use citrus in small blocks, not large text areas', 'Pair with bold sans-serif typography', 'Keep plenty of white space so the accent colors stand out'],
    images: [
      { src: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Modern creative workspace with bright accents', caption: 'Aesthetic application: bright citrus accents stand out best against neutral surfaces and dark typography.', width: 1200, height: 800 },
      { src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Minimal workspace with clean modern styling', caption: 'Moodboard application: combine slate neutrals with one energetic accent color to keep visuals clean but memorable.', width: 1200, height: 800 }
    ],
    relatedSlugs: ['ocean-ink-website-color-scheme', 'autumn-harvest-seasonal-palette']
  },
  {
    slug: 'lavender-mist-draft-palette',
    title: 'Lavender Mist Draft Palette',
    metaTitle: 'Lavender Mist Draft Palette',
    metaDescription: 'Draft palette not ready for publication.',
    categorySlug: 'aesthetic-color-combinations',
    status: 'draft',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    colors: ['CDB4DB', 'FFC8DD', 'FFAFCC', 'BDE0FE', 'A2D2FF'],
    intro: 'Draft palette (not published).',
    whyItWorks: 'Draft content.',
    howToUse: 'Draft content.',
    designContexts: ['Draft'],
    practicalExamples: ['Draft'],
    complementaryRecommendations: ['Draft'],
    images: [
      { src: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&h=800&q=80', alt: 'Draft image', caption: 'Draft.', width: 1200, height: 800 }
    ],
    relatedSlugs: []
  }
];

export function getPublishedVisualPalettes(): VisualPalette[] {
  return VISUAL_PALETTES.filter((p) => p.status === 'published');
}

export function getVisualPaletteBySlug(slug: string): VisualPalette | undefined {
  return VISUAL_PALETTES.find((p) => p.slug === slug);
}

export function getPublishedVisualPalettesByCategory(categorySlug: string): VisualPalette[] {
  return getPublishedVisualPalettes().filter((p) => p.categorySlug === categorySlug);
}

export function getVisualCategoryBySlug(slug: string): VisualPaletteCategory | undefined {
  return VISUAL_PALETTE_CATEGORIES.find((c) => c.slug === slug);
}
