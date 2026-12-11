export interface ColorCombo {
  slug: string;
  colors: string[];
  colorNames: string[];
  description: string;
  tags: string[];
}

export const COLOR_COMBOS: ColorCombo[] = [
  {
    slug: "red-and-blue",
    colors: ["DC2626", "2563EB"],
    colorNames: ["Red", "Blue"],
    description:
      "Red and blue create a bold, high-contrast pairing rooted in patriotic tradition. Red brings urgency and warmth while blue offers trust and calm, making this duo ideal for dynamic brands that need both energy and reliability.",
    tags: ["patriotic", "bold", "contrast", "american"],
  },
  {
    slug: "red-and-white",
    colors: ["DC2626", "FFFFFF"],
    colorNames: ["Red", "White"],
    description:
      "Red and white deliver a clean, high-impact combination that feels crisp and confident. The white softens red's intensity while red gives white a focal point, creating palettes perfect for sports, editorial and bold branding.",
    tags: ["clean", "bold", "minimal", "editorial"],
  },
  {
    slug: "red-and-black",
    colors: ["DC2626", "111827"],
    colorNames: ["Red", "Black"],
    description:
      "Red and black is one of the most dramatic pairings in color design. Black grounds red's intensity into a sleek, powerful statement — a classic combination for fashion, automotive and luxury streetwear brands.",
    tags: ["dramatic", "luxury", "power", "fashion"],
  },
  {
    slug: "red-and-gold",
    colors: ["DC2626", "C9A227"],
    colorNames: ["Red", "Gold"],
    description:
      "Red and gold radiate luxury, celebration and opulence. This pairing has deep cultural significance in East Asian traditions and remains a staple for premium brands, festive designs and award ceremonies.",
    tags: ["luxury", "celebration", "premium", "festive"],
  },
  {
    slug: "red-and-green",
    colors: ["DC2626", "16A34A"],
    colorNames: ["Red", "Green"],
    description:
      "Red and green are complementary colors on the wheel, creating maximum visual contrast. Beyond holiday associations, this pairing works beautifully in nature-inspired and food-related palettes when using muted tones.",
    tags: ["complementary", "holiday", "natural", "food"],
  },
  {
    slug: "blue-and-white",
    colors: ["2563EB", "FFFFFF"],
    colorNames: ["Blue", "White"],
    description:
      "Blue and white is the universal language of trust and clarity. From Delft pottery to corporate websites, this timeless duo communicates professionalism, cleanliness and calm across every industry.",
    tags: ["classic", "clean", "trust", "minimal"],
  },
  {
    slug: "blue-and-black",
    colors: ["2563EB", "111827"],
    colorNames: ["Blue", "Black"],
    description:
      "Blue and black form a sleek, tech-forward combination that feels modern and authoritative. The deep black backdrop makes blue accents glow, creating palettes perfect for SaaS, fintech and dark-mode interfaces.",
    tags: ["tech", "modern", "dark-mode", "sleek"],
  },
  {
    slug: "blue-and-gold",
    colors: ["2563EB", "C9A227"],
    colorNames: ["Blue", "Gold"],
    description:
      "Blue and gold is the archetypal prestige pairing. Navy blue projects authority while gold accents signal premium quality — a combination seen in university crests, financial institutions and luxury hotels worldwide.",
    tags: ["prestige", "luxury", "institutional", "classic"],
  },
  {
    slug: "blue-and-green",
    colors: ["2563EB", "16A34A"],
    colorNames: ["Blue", "Green"],
    description:
      "Blue and green are analogous neighbors on the color wheel, creating naturally harmonious and calming palettes. This combination evokes nature — sky and foliage — making it perfect for wellness and eco brands.",
    tags: ["harmonious", "calm", "nature", "wellness"],
  },
  {
    slug: "blue-and-purple",
    colors: ["2563EB", "7C3AED"],
    colorNames: ["Blue", "Purple"],
    description:
      "Blue and purple blend seamlessly as adjacent hues, producing rich, contemplative palettes. This cool-toned combination feels creative and immersive, ideal for entertainment, gaming and digital art platforms.",
    tags: ["creative", "cool", "immersive", "digital"],
  },
  {
    slug: "green-and-white",
    colors: ["16A34A", "FFFFFF"],
    colorNames: ["Green", "White"],
    description:
      "Green and white radiate freshness, growth and clarity. The white base amplifies green's natural vitality, creating clean palettes perfect for health, sustainability and organic brands that want to feel honest.",
    tags: ["fresh", "clean", "eco", "health"],
  },
  {
    slug: "green-and-black",
    colors: ["16A34A", "111827"],
    colorNames: ["Green", "Black"],
    description:
      "Green and black create a striking, high-contrast pairing that feels bold and modern. The dark backdrop makes green accents luminous — a favorite for gaming, fintech and outdoor adventure brands.",
    tags: ["bold", "modern", "gaming", "outdoor"],
  },
  {
    slug: "green-and-gold",
    colors: ["16A34A", "C9A227"],
    colorNames: ["Green", "Gold"],
    description:
      "Green and gold evoke natural luxury — think emerald gemstones set in gold. This pairing feels organic yet premium, perfect for upscale wellness brands, eco-luxury products and garden-inspired design.",
    tags: ["organic", "luxury", "wellness", "gemstone"],
  },
  {
    slug: "green-and-yellow",
    colors: ["16A34A", "F59E0B"],
    colorNames: ["Green", "Yellow"],
    description:
      "Green and yellow bring spring-like energy and optimism to any palette. This analogous pairing feels youthful, natural and full of life — ideal for education brands, children's products and fresh food packaging.",
    tags: ["optimistic", "youthful", "spring", "fresh"],
  },
  {
    slug: "black-and-white",
    colors: ["111827", "FFFFFF"],
    colorNames: ["Black", "White"],
    description:
      "Black and white is the ultimate expression of contrast and sophistication. This monochromatic foundation works in every context from luxury fashion to editorial design, providing a timeless base that never dates.",
    tags: ["monochrome", "timeless", "sophisticated", "classic"],
  },
  {
    slug: "black-and-gold",
    colors: ["111827", "C9A227"],
    colorNames: ["Black", "Gold"],
    description:
      "Black and gold is the signature of luxury and exclusivity. The deep darkness of black makes gold accents radiate with maximum brilliance — a pairing that instantly signals premium quality and celebration.",
    tags: ["luxury", "exclusive", "premium", "celebration"],
  },
  {
    slug: "pink-and-white",
    colors: ["EC4899", "FFFFFF"],
    colorNames: ["Pink", "White"],
    description:
      "Pink and white create a soft, inviting palette that feels modern and approachable. The white keeps things fresh while pink adds warmth and personality — perfect for beauty, wellness and lifestyle brands.",
    tags: ["soft", "feminine", "beauty", "modern"],
  },
  {
    slug: "pink-and-black",
    colors: ["EC4899", "111827"],
    colorNames: ["Pink", "Black"],
    description:
      "Pink and black is a bold, fashion-forward combination that balances sweetness with edge. This pairing has become iconic in streetwear and nightlife branding, where it signals confident, unapologetic style.",
    tags: ["fashion", "edgy", "bold", "streetwear"],
  },
  {
    slug: "pink-and-gold",
    colors: ["EC4899", "C9A227"],
    colorNames: ["Pink", "Gold"],
    description:
      "Pink and gold combine feminine warmth with luxurious metallic shine. This pairing feels celebratory and premium, making it a favorite for wedding invitations, beauty branding and boutique retail experiences.",
    tags: ["feminine", "luxury", "celebration", "beauty"],
  },
  {
    slug: "pink-and-gray",
    colors: ["EC4899", "6B7280"],
    colorNames: ["Pink", "Gray"],
    description:
      "Pink and gray balance warmth with sophistication. The cool neutral of gray grounds pink's energy into a modern, editorial palette that works beautifully for interior design, fashion and beauty brands.",
    tags: ["modern", "editorial", "sophisticated", "interior"],
  },
  {
    slug: "orange-and-blue",
    colors: ["F97316", "2563EB"],
    colorNames: ["Orange", "Blue"],
    description:
      "Orange and blue are complementary opposites that create electric visual contrast. This dynamic duo dominates movie poster design, sports branding and tech startups that want energy and trust in one palette.",
    tags: ["complementary", "energetic", "dynamic", "sports"],
  },
  {
    slug: "orange-and-black",
    colors: ["F97316", "111827"],
    colorNames: ["Orange", "Black"],
    description:
      "Orange and black deliver seasonal energy and bold visibility. From Halloween branding to construction signage, this high-contrast pairing commands attention and communicates urgency with playful warmth.",
    tags: ["seasonal", "bold", "halloween", "attention"],
  },
  {
    slug: "orange-and-white",
    colors: ["F97316", "FFFFFF"],
    colorNames: ["Orange", "White"],
    description:
      "Orange and white create a friendly, energetic palette that feels open and inviting. The white backdrop lets orange's warmth shine without overwhelming — perfect for food brands, startups and creative studios.",
    tags: ["friendly", "warm", "startup", "creative"],
  },
  {
    slug: "purple-and-gold",
    colors: ["7C3AED", "C9A227"],
    colorNames: ["Purple", "Gold"],
    description:
      "Purple and gold is the color of royalty. This pairing has symbolized power and opulence for millennia, making it ideal for luxury brands, premium packaging and any design that wants to feel regal.",
    tags: ["royalty", "luxury", "premium", "regal"],
  },
  {
    slug: "purple-and-white",
    colors: ["7C3AED", "FFFFFF"],
    colorNames: ["Purple", "White"],
    description:
      "Purple and white balance creative energy with clean clarity. The white space gives purple room to express personality without visual clutter — a great palette for creative tools, wellness apps and education brands.",
    tags: ["creative", "clean", "modern", "education"],
  },
  {
    slug: "purple-and-black",
    colors: ["7C3AED", "111827"],
    colorNames: ["Purple", "Black"],
    description:
      "Purple and black create an immersive, mysterious palette with strong digital energy. The dark backdrop makes purple accents glow like neon, perfect for gaming, streaming platforms and entertainment brands.",
    tags: ["mysterious", "gaming", "digital", "neon"],
  },
  {
    slug: "yellow-and-black",
    colors: ["F59E0B", "111827"],
    colorNames: ["Yellow", "Black"],
    description:
      "Yellow and black is nature's warning palette — the highest-visibility combination possible. In design it signals caution, energy and boldness, perfect for construction brands, street fashion and striking editorial layouts.",
    tags: ["warning", "bold", "high-visibility", "edgy"],
  },
  {
    slug: "yellow-and-blue",
    colors: ["F59E0B", "2563EB"],
    colorNames: ["Yellow", "Blue"],
    description:
      "Yellow and blue bring cheerful contrast and Nordic charm. The warm optimism of yellow against cool blue creates balanced, approachable palettes ideal for education, children's brands and summer campaigns.",
    tags: ["cheerful", "nordic", "education", "summer"],
  },
  {
    slug: "yellow-and-green",
    colors: ["F59E0B", "16A34A"],
    colorNames: ["Yellow", "Green"],
    description:
      "Yellow and green evoke sun-drenched fields and fresh growth. This nature-inspired pairing radiates optimism and vitality, perfect for eco brands, organic food packaging and spring-themed campaigns.",
    tags: ["nature", "fresh", "eco", "spring"],
  },
  {
    slug: "teal-and-coral",
    colors: ["0D9488", "FF7F50"],
    colorNames: ["Teal", "Coral"],
    description:
      "Teal and coral is the modern designer's favorite warm-cool pairing. Teal's calm sophistication meets coral's friendly warmth to create palettes that feel coastal, contemporary and effortlessly stylish.",
    tags: ["modern", "coastal", "contemporary", "warm-cool"],
  },
  {
    slug: "mint-and-cream",
    colors: ["98FF98", "FFFDD0"],
    colorNames: ["Mint", "Cream"],
    description:
      "Mint and cream form a soft, soothing palette that feels like a breath of fresh air. This gentle combination is perfect for wellness brands, baby products and any design that wants to feel nurturing and calm.",
    tags: ["soft", "soothing", "wellness", "gentle"],
  },
  {
    slug: "navy-and-gold",
    colors: ["1E3A5F", "C9A227"],
    colorNames: ["Navy", "Gold"],
    description:
      "Navy and gold is the definitive prestige pairing. Deep navy provides a foundation of authority while gold accents communicate premium quality — the signature palette of luxury hotels, law firms and fine institutions.",
    tags: ["prestige", "luxury", "institutional", "classic"],
  },
  {
    slug: "coral-and-gray",
    colors: ["FF7F50", "6B7280"],
    colorNames: ["Coral", "Gray"],
    description:
      "Coral and gray balance warm vitality with cool restraint. Gray's neutrality lets coral's friendly warmth take center stage without feeling overwhelming — ideal for lifestyle brands and modern editorial design.",
    tags: ["balanced", "lifestyle", "editorial", "modern"],
  },
  {
    slug: "lavender-and-gold",
    colors: ["E6E6FA", "C9A227"],
    colorNames: ["Lavender", "Gold"],
    description:
      "Lavender and gold blend soft romance with luxurious shine. This ethereal pairing feels dreamy and premium, perfect for wedding brands, boutique hospitality and beauty products that want elegant femininity.",
    tags: ["romantic", "luxury", "ethereal", "beauty"],
  },
  {
    slug: "sage-and-white",
    colors: ["9CAF88", "FFFFFF"],
    colorNames: ["Sage", "White"],
    description:
      "Sage and white create a quiet, sophisticated palette rooted in nature. This understated combination feels organic and refined, making it a favorite for interior design, sustainable brands and editorial layouts.",
    tags: ["organic", "sophisticated", "interior", "sustainable"],
  },
  {
    slug: "terracotta-and-cream",
    colors: ["E2725B", "FFFDD0"],
    colorNames: ["Terracotta", "Cream"],
    description:
      "Terracotta and cream evoke sun-baked Mediterranean landscapes. This earthy, warm pairing feels artisanal and grounded — perfect for ceramics brands, rustic restaurants and natural product packaging.",
    tags: ["earthy", "mediterranean", "artisanal", "warm"],
  },
  {
    slug: "forest-and-gold",
    colors: ["228B22", "C9A227"],
    colorNames: ["Forest Green", "Gold"],
    description:
      "Forest green and gold channel old-money elegance and natural luxury. Deep woodland green provides a rich foundation while gold adds opulence — ideal for heritage brands, country clubs and premium outdoor labels.",
    tags: ["heritage", "natural", "luxury", "classic"],
  },
  {
    slug: "burgundy-and-gold",
    colors: ["6E1423", "C9A227"],
    colorNames: ["Burgundy", "Gold"],
    description:
      "Burgundy and gold create one of the most luxurious pairings in design. The deep wine tones of burgundy combined with gold's metallic warmth produce an unmistakable aura of sophistication and refinement.",
    tags: ["luxury", "sophisticated", "wine", "premium"],
  },
  {
    slug: "maroon-and-cream",
    colors: ["800000", "FFFDD0"],
    colorNames: ["Maroon", "Cream"],
    description:
      "Maroon and cream balance deep traditional warmth with soft elegance. This combination feels collegiate and heritage-rich, perfect for university branding, premium hospitality and classic editorial design.",
    tags: ["collegiate", "heritage", "traditional", "warm"],
  },
  {
    slug: "indigo-and-gold",
    colors: ["4B0082", "C9A227"],
    colorNames: ["Indigo", "Gold"],
    description:
      "Indigo and gold combine deep, spiritual depth with luminous warmth. This pairing carries a mystical, premium quality that works beautifully for spiritual brands, luxury packaging and artistic editorial layouts.",
    tags: ["spiritual", "luxury", "mystical", "artistic"],
  },
  {
    slug: "turquoise-and-coral",
    colors: ["40E0D0", "FF7F50"],
    colorNames: ["Turquoise", "Coral"],
    description:
      "Turquoise and coral bring tropical vibrancy and playful energy to any design. This warm-cool duo evokes ocean sunsets and resort lifestyle, making it perfect for travel brands and summer campaigns.",
    tags: ["tropical", "playful", "resort", "summer"],
  },
  {
    slug: "peach-and-teal",
    colors: ["FFE5B4", "0D9488"],
    colorNames: ["Peach", "Teal"],
    description:
      "Peach and teal create a fresh, contemporary pairing with warm-cool balance. The soft peach warmth against teal's cool depth produces a palette that feels modern, inviting and effortlessly balanced.",
    tags: ["fresh", "contemporary", "balanced", "modern"],
  },
  {
    slug: "mustard-and-gray",
    colors: ["DAA520", "6B7280"],
    colorNames: ["Mustard", "Gray"],
    description:
      "Mustard and gray combine retro warmth with modern restraint. The earthy golden tone of mustard grounded by cool gray produces a vintage-modern aesthetic beloved in interior design and editorial branding.",
    tags: ["vintage", "modern", "editorial", "interior"],
  },
  {
    slug: "plum-and-gold",
    colors: ["8E4585", "C9A227"],
    colorNames: ["Plum", "Gold"],
    description:
      "Plum and gold merge dusky purple warmth with luminous metallic luxury. This pairing feels rich and intimate, perfect for beauty brands, boutique hotels and premium packaging that wants depth and elegance.",
    tags: ["intimate", "luxury", "beauty", "premium"],
  },
  {
    slug: "olive-and-cream",
    colors: ["808000", "FFFDD0"],
    colorNames: ["Olive", "Cream"],
    description:
      "Olive and cream create an understated, natural palette with military-heritage undertones. This earthy duo feels grounded and authentic, ideal for outdoor brands, utilitarian design and organic food packaging.",
    tags: ["natural", "utilitarian", "organic", "outdoor"],
  },
  {
    slug: "rust-and-navy",
    colors: ["B7410E", "1E3A5F"],
    colorNames: ["Rust", "Navy"],
    description:
      "Rust and navy blend autumn warmth with deep sophistication. This rich, grounded pairing feels artisanal and premium — a favorite for heritage brands, craft breweries and autumn-inspired campaigns.",
    tags: ["autumn", "heritage", "artisanal", "warm"],
  },
  {
    slug: "blush-and-gold",
    colors: ["FBC4D4", "C9A227"],
    colorNames: ["Blush", "Gold"],
    description:
      "Blush and gold create a delicate, feminine luxury that feels celebratory and refined. This soft pairing is the go-to for wedding brands, beauty launches and boutique retail that wants gentle opulence.",
    tags: ["feminine", "luxury", "wedding", "celebration"],
  },
  {
    slug: "charcoal-and-gold",
    colors: ["36454F", "C9A227"],
    colorNames: ["Charcoal", "Gold"],
    description:
      "Charcoal and gold deliver understated luxury with modern sophistication. The soft black of charcoal provides a warmer, more refined foundation than pure black, making gold accents feel elegant rather than flashy.",
    tags: ["sophisticated", "luxury", "modern", "understated"],
  },
  {
    slug: "slate-and-orange",
    colors: ["64748B", "F97316"],
    colorNames: ["Slate", "Orange"],
    description:
      "Slate and orange balance cool professionalism with warm energy. The blue-grey undertone of slate makes orange accents pop with controlled vibrancy — perfect for SaaS products that need personality with credibility.",
    tags: ["professional", "energetic", "saas", "modern"],
  },
  {
    slug: "copper-and-teal",
    colors: ["CD7F32", "008080"],
    colorNames: ["Copper", "Teal"],
    description:
      "Copper and teal create a striking warm-cool contrast with artisanal charm. The metallic warmth of copper against teal's ocean depth produces palettes that feel handcrafted, premium and uniquely memorable.",
    tags: ["artisanal", "premium", "handcrafted", "unique"],
  },
];

export const COMBO_SLUGS = COLOR_COMBOS.map((c) => c.slug);

export function getComboBySlug(slug: string): ColorCombo | undefined {
  return COLOR_COMBOS.find((c) => c.slug === slug);
}

export function getTopCombos(count: number): ColorCombo[] {
  return COLOR_COMBOS.slice(0, count);
}

const COLOR_NAME_TO_COMBO_NAMES: Record<string, string> = {};

for (const combo of COLOR_COMBOS) {
  for (const name of combo.colorNames) {
    const key = name.toLowerCase();
    if (!COLOR_NAME_TO_COMBO_NAMES[key]) {
      COLOR_NAME_TO_COMBO_NAMES[key] = name;
    }
  }
}

export function colorNameForCombo(name: string): string {
  return COLOR_NAME_TO_COMBO_NAMES[name.toLowerCase()] ?? name;
}
