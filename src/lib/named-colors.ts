export type ColorFamily =
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "teal"
  | "blue"
  | "navy"
  | "purple"
  | "pink"
  | "magenta"
  | "brown"
  | "beige"
  | "gold"
  | "grey"
  | "black"
  | "white";

export const COLOR_FAMILIES: { key: ColorFamily; label: string; representative: string }[] = [
  { key: "red", label: "Red", representative: "E63946" },
  { key: "orange", label: "Orange", representative: "F4A261" },
  { key: "yellow", label: "Yellow", representative: "FFD166" },
  { key: "green", label: "Green", representative: "2A9D8F" },
  { key: "teal", label: "Teal", representative: "008080" },
  { key: "blue", label: "Blue", representative: "2563EB" },
  { key: "navy", label: "Navy", representative: "1E3A5F" },
  { key: "purple", label: "Purple", representative: "7C3AED" },
  { key: "pink", label: "Pink", representative: "F72585" },
  { key: "magenta", label: "Magenta", representative: "D81159" },
  { key: "brown", label: "Brown", representative: "8B5A2B" },
  { key: "beige", label: "Beige", representative: "EAE0C8" },
  { key: "gold", label: "Gold", representative: "C9A227" },
  { key: "grey", label: "Grey", representative: "6B7280" },
  { key: "black", label: "Black", representative: "111827" },
  { key: "white", label: "White", representative: "F9FAFB" },
];

export type NamedColor = {
  name: string;
  hex: string;
  family: ColorFamily;
  blurb: string;
};

export const NAMED_COLORS: NamedColor[] = [
  // Blues
  { name: "Royal Blue", hex: "4169E1", family: "blue", blurb: "A rich, regal blue used for trust-driven brand identities, corporate sites and primary buttons that need to stand out without shouting." },
  { name: "Navy Blue", hex: "000080", family: "navy", blurb: "A deep, almost-black blue that reads as premium and stable; a favorite for finance, law and enterprise website headers." },
  { name: "Sky Blue", hex: "87CEEB", family: "blue", blurb: "A soft, bright blue associated with open skies and clear thinking; ideal for light, friendly UI and children's brands." },
  { name: "Midnight Blue", hex: "191970", family: "navy", blurb: "A dark blue close to black with a cool undertone; pairs beautifully with gold or soft white for elegant dark-mode designs." },
  { name: "Steel Blue", hex: "4682B4", family: "blue", blurb: "A muted, slate-leaning blue that feels industrial and reliable — a strong neutral for data dashboards and SaaS tools." },
  { name: "Cornflower Blue", hex: "6495ED", family: "blue", blurb: "A bright mid-blue with a friendly, approachable tone, popular for links, active states and fresh product branding." },
  { name: "Dodger Blue", hex: "1E90FF", family: "blue", blurb: "A vivid, saturated blue built for digital interfaces; high-energy CTAs and social media accents are its natural home." },
  { name: "Baby Blue", hex: "89CFF0", family: "blue", blurb: "A pale, airy blue with a gentle pastel feel; a calming choice for nursery brands, healthcare and spring palettes." },
  { name: "Powder Blue", hex: "B0E0E6", family: "blue", blurb: "A delicate grey-blue that acts as a soft, sophisticated background behind stronger blues and dark text." },
  { name: "Azure", hex: "007FFF", family: "blue", blurb: "A brilliant, clear blue between cyan and blue on the spectrum, used when a product wants to feel modern and digital-first." },
  { name: "Cobalt Blue", hex: "0047AB", family: "blue", blurb: "An intense, saturated blue that carries artistic energy; great for poster-style layouts and bold brand moments." },
  { name: "Teal", hex: "008080", family: "teal", blurb: "A blue-green that bridges calm and freshness; a versatile primary for healthcare, education and wellness brands." },
  { name: "Turquoise", hex: "40E0D0", family: "teal", blurb: "A bright blue-green that feels tropical and lively; an accent that energizes whites, greys and navy bases." },
  // Reds / corals
  { name: "Coral", hex: "FF7F50", family: "red", blurb: "A warm pink-orange red that feels friendly and human; a popular accent for feminine, food and lifestyle brands." },
  { name: "Crimson", hex: "DC143C", family: "red", blurb: "A deep, cool-leaning red that conveys urgency and drama; classic for sales CTAs, sports and editorial design." },
  { name: "Firebrick", hex: "B22222", family: "red", blurb: "A dark brick red grounded in earth tones; a sophisticated alternative to pure red for warm, heritage branding." },
  { name: "Indian Red", hex: "CD5C5C", family: "red", blurb: "A dusty, slightly softened red that is easier on the eye than pure red, pairing well with cream and sage." },
  { name: "Salmon", hex: "FA8072", family: "red", blurb: "A light pinkish red with a soft, friendly presence; a gentle accent for wellness, beauty and cozy brands." },
  { name: "Tomato", hex: "FF6347", family: "red", blurb: "A bright warm red-orange with appetite appeal; a strong CTA color for food delivery and retail." },
  { name: "Scarlet", hex: "FF2400", family: "red", blurb: "A loud, pure red-orange that demands attention; use sparingly for alerts, sales badges and bold accents." },
  { name: "Maroon", hex: "800000", family: "red", blurb: "A dark, muted red that feels traditional and refined; common in university, hospitality and premium print design." },
  // Oranges / ambers
  { name: "Orange", hex: "FFA500", family: "orange", blurb: "The classic energetic orange that signals enthusiasm and creativity; a strong secondary for creative studios." },
  { name: "Burnt Orange", hex: "CC5500", family: "orange", blurb: "A grounded, earthy orange with autumn warmth; pairs beautifully with navy, cream and deep green." },
  { name: "Amber", hex: "FFBF00", family: "orange", blurb: "A golden orange-yellow that glows with warmth; used for highlights, warnings and warm UI accents." },
  { name: "Peach", hex: "FFE5B4", family: "orange", blurb: "A pale, soft orange that works as a warm neutral background behind darker text and rich accents." },
  // Yellows / golds
  { name: "Gold", hex: "FFD700", family: "gold", blurb: "The classic metallic gold, used to signal luxury, awards and premium pricing in fashion and hospitality." },
  { name: "Goldenrod", hex: "DAA520", family: "gold", blurb: "A deeper, earthier gold that stays readable on light backgrounds; a more refined substitute for bright yellow." },
  { name: "Yellow", hex: "FFFF00", family: "yellow", blurb: "The brightest hue on the wheel — a high-visibility accent for highlights, warnings and playful brands." },
  { name: "Khaki", hex: "C3B091", family: "beige", blurb: "A muted yellow-brown neutral that grounds military, outdoor and heritage-inspired palettes." },
  { name: "Cream", hex: "FFFDD0", family: "beige", blurb: "A near-white warm neutral that softens layouts; an elegant alternative to pure white in luxury design." },
  // Greens
  { name: "Emerald", hex: "50C878", family: "green", blurb: "A vivid green named for the gemstone; signals growth, wealth and freshness in fintech and wellness brands." },
  { name: "Forest Green", hex: "228B22", family: "green", blurb: "A deep, grounded green that evokes nature and stability; a strong primary for organic and environmental brands." },
  { name: "Lime", hex: "00FF00", family: "green", blurb: "An electric, acid-leaning green that pops against dark backgrounds; a modern accent for tech and gaming." },
  { name: "Olive", hex: "808000", family: "green", blurb: "A muted yellow-green that feels utilitarian and outdoorsy; pairs well with khaki, cream and brown." },
  { name: "Mint", hex: "98FF98", family: "green", blurb: "A pale, refreshing green with a clean feel; a popular choice for wellness apps and fresh brand identities." },
  { name: "Sage", hex: "9CAF88", family: "green", blurb: "A soft grey-green that acts as a calm, sophisticated neutral for interiors, beauty and editorial design." },
  { name: "Sea Green", hex: "2E8B57", family: "green", blurb: "A mid-green with a marine coolness; a reliable, professional green for finance and healthcare." },
  { name: "Spring Green", hex: "00FF7F", family: "green", blurb: "A bright, youthful green associated with renewal and fresh growth; great for eco and education brands." },
  // Purples
  { name: "Violet", hex: "7F00FF", family: "purple", blurb: "A saturated spectral purple that reads as imaginative and premium; a signature for creative-tech brands." },
  { name: "Purple", hex: "800080", family: "purple", blurb: "The classic royal purple, historically linked to royalty and now to digital creativity and spirituality." },
  { name: "Lavender", hex: "E6E6FA", family: "purple", blurb: "A pale purple with a calming, romantic mood; a soft background for wellness, beauty and wedding brands." },
  { name: "Orchid", hex: "DA70D6", family: "purple", blurb: "A medium purple-pink that feels decorative and feminine; a refined accent for beauty and fashion." },
  { name: "Plum", hex: "8E4585", family: "purple", blurb: "A deep, dusky purple with warmth; an elegant alternative to navy for premium feminine brands." },
  { name: "Indigo", hex: "4B0082", family: "purple", blurb: "A dark blue-purple with depth and mystery; pairs with gold or white for a luxurious, spiritual feel." },
  // Pinks / magentas
  { name: "Pink", hex: "FFC0CB", family: "pink", blurb: "The soft classic pink associated with sweetness and play; a gentle accent for kids, beauty and lifestyle." },
  { name: "Hot Pink", hex: "FF69B4", family: "pink", blurb: "A bold, saturated pink that demands attention; a go-to for youth-focused fashion and pop branding." },
  { name: "Rose", hex: "FF007F", family: "pink", blurb: "A vivid, confident pink-red; used when a brand wants romance with energy rather than softness." },
  { name: "Fuchsia", hex: "FF00FF", family: "magenta", blurb: "The electric magenta-pink of the color wheel; maximalist accents, glows and creative portfolios love it." },
  { name: "Magenta", hex: "FF00FF", family: "magenta", blurb: "A saturated red-purple that bridges pink and violet; striking on dark surfaces for tech and music brands." },
  // Browns / beiges
  { name: "Brown", hex: "A52A2A", family: "brown", blurb: "The warm earth brown that grounds organic, artisanal and rustic brand identities with authenticity." },
  { name: "Chocolate", hex: "7B3F00", family: "brown", blurb: "A rich food-grade brown with appetite appeal; a staple for coffee, confectionery and dessert brands." },
  { name: "Sienna", hex: "A0522D", family: "brown", blurb: "An ochre-leaning earth red-brown from natural pigments; warm and artistic in illustration and interiors." },
  { name: "Tan", hex: "D2B48C", family: "beige", blurb: "A light warm brown that pairs with whites and greens for natural, coastal and outdoor aesthetics." },
  { name: "Beige", hex: "F5F5DC", family: "beige", blurb: "The minimal warm neutral — a near-white backdrop that lets bolder colors do the talking in modern design." },
  { name: "Bronze", hex: "CD7F32", family: "brown", blurb: "A muted metallic brown that signals durability and award-level achievement; elegant against dark greens." },
  // Neutrals
  { name: "Slate Grey", hex: "708090", family: "grey", blurb: "A cool, blue-leaning grey that feels architectural and precise; a dependable neutral for dashboards." },
  { name: "Silver", hex: "C0C0C0", family: "grey", blurb: "A light metallic grey that reads as sleek and modern; ideal for gradients and premium minimal interfaces." },
  { name: "Charcoal", hex: "36454F", family: "black", blurb: "A soft black with a cool blue-grey cast; a far friendlier text color than pure black on screens." },
  { name: "Ivory", hex: "FFFFF0", family: "white", blurb: "A warm off-white with a hint of cream; a soft, gallery-like background for photography and luxury goods." },
  { name: "Off White", hex: "FAF9F6", family: "white", blurb: "A barely-there warm white that reduces glare while keeping layouts clean; a modern minimal base." },
];

export function namedColorBySlug(slug: string): NamedColor | null {
  return NAMED_COLORS.find((c) => c.name.toLowerCase().replace(/\s+/g, "-") === slug) ?? null;
}

export function namedColorSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export function namedColorByHex(hex: string): NamedColor | null {
  const normalized = hex.replace(/^#/, "").toUpperCase();
  return NAMED_COLORS.find((c) => c.hex === normalized) ?? null;
}
