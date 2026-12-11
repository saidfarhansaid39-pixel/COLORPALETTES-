export interface ColorPsychology {
  name: string;
  meaning: string;
  emotions: string[];
  applications: string[];
  symbolism: Record<string, string>;
}

const PSYCHOLOGY: Record<string, ColorPsychology> = {
  red: {
    name: "Red",
    meaning: "Passion, energy, urgency",
    emotions: ["excitement", "passion", "love", "anger", "courage"],
    applications: ["CTA buttons", "sale banners", "food industry", "entertainment", "healthcare warnings"],
    symbolism: { western: "Love, danger, passion", eastern: "Luck, prosperity, celebration", universal: "Stop, warning, attention" },
  },
  orange: {
    name: "Orange",
    meaning: "Warmth, enthusiasm, creativity",
    emotions: ["joy", "warmth", "enthusiasm", "determination", "fascination"],
    applications: ["Sports brands", "Food & beverage", "Youth-oriented products", "Autumn themes", "Calls to action"],
    symbolism: { western: "Fun, energy, warmth", eastern: "Courage, love", universal: "Warning, construction" },
  },
  yellow: {
    name: "Yellow",
    meaning: "Happiness, optimism, intellect",
    emotions: ["happiness", "hope", "caution", "creativity", "warmth"],
    applications: ["Highlighting", "Warning signs", "Children's products", "Food brands", "Tech startups"],
    symbolism: { western: "Happiness, caution", eastern: "Royalty, sacred", universal: "Caution, taxis" },
  },
  green: {
    name: "Green",
    meaning: "Nature, growth, harmony",
    emotions: ["freshness", "peace", "growth", "safety", "renewal"],
    applications: ["Environmental brands", "Health & wellness", "Finance", "Agriculture", "Organic products"],
    symbolism: { western: "Nature, money, luck", islamic: "Sacred, paradise", universal: "Go, safe, nature" },
  },
  blue: {
    name: "Blue",
    meaning: "Trust, calm, professionalism",
    emotions: ["trust", "calm", "loyalty", "wisdom", "confidence"],
    applications: ["Corporate branding", "Social media", "Technology", "Healthcare", "Financial institutions"],
    symbolism: { western: "Trust, sadness, calm", eastern: "Immortality, healing", universal: "Water, sky, peace" },
  },
  purple: {
    name: "Purple",
    meaning: "Royalty, luxury, mystery",
    emotions: ["luxury", "creativity", "wisdom", "mystery", "dignity"],
    applications: ["Beauty products", "Luxury brands", "Spiritual content", "Creative agencies", "Anti-aging products"],
    symbolism: { western: "Royalty, luxury, wisdom", eastern: "Spirituality, mourning", universal: "Magic, mystery" },
  },
  pink: {
    name: "Pink",
    meaning: "Femininity, romance, playfulness",
    emotions: ["love", "nurture", "playfulness", "tenderness", "youth"],
    applications: ["Fashion & beauty", "Cosmetics", "Valentine's Day", "Healthcare (breast cancer)", "Children's products"],
    symbolism: { western: "Femininity, romance, youth", universal: "Love, sweetness" },
  },
  brown: {
    name: "Brown",
    meaning: "Stability, earthiness, reliability",
    emotions: ["comfort", "reliability", "stability", "warmth", "honesty"],
    applications: ["Coffee & chocolate brands", "Outdoor & rustic brands", "Packaging", "Natural products", "Craft beer"],
    symbolism: { western: "Earth, reliability, warmth", universal: "Nature, wood, stone" },
  },
  black: {
    name: "Black",
    meaning: "Elegance, power, sophistication",
    emotions: ["sophistication", "power", "mystery", "formality", "strength"],
    applications: ["Luxury brands", "Fashion", "Corporate design", "Photography", "Automotive"],
    symbolism: { western: "Elegance, death, formality", eastern: "Mystery, evil, rebellion", universal: "Authority, sophistication" },
  },
  white: {
    name: "White",
    meaning: "Purity, cleanliness, simplicity",
    emotions: ["purity", "simplicity", "peace", "cleanliness", "freshness"],
    applications: ["Minimalist design", "Healthcare", "Technology", "Bridal & weddings", "Clean beauty"],
    symbolism: { western: "Purity, innocence, peace", eastern: "Death, mourning (some)", universal: "Clean, sterile, peace" },
  },
  grey: {
    name: "Grey",
    meaning: "Neutrality, balance, sophistication",
    emotions: ["calm", "neutrality", "sophistication", "detachment", "balance"],
    applications: ["Corporate backgrounds", "Text content", "UI backgrounds", "Professional photography", "Modern design"],
    symbolism: { western: "Neutrality, formality, boredom", universal: "Neutral, balanced, industrial" },
  },
};

export function getColorPsychology(hex: string): ColorPsychology | null {
  const family = getFamilyForPsychology(hex);
  return PSYCHOLOGY[family] ?? null;
}

function getFamilyForPsychology(hex: string): string {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / (2 * 255);
  const s = max === min ? 0 : (max - min) / (255 - Math.abs(2 * l * 255 - 255));
  
  if (l > 0.9) return "white";
  if (l < 0.1) return "black";
  if (s < 0.1) return "grey";
  if (max === r && l < 0.35) return "brown";

  const h = getHue(r, g, b);
  if (h < 15) return "red";
  if (h < 45) return "orange";
  if (h < 70) return "yellow";
  if (h < 160) return "green";
  if (h < 260) return "blue";
  if (h < 300) return "purple";
  return "pink";
}

function getHue(r: number, g: number, b: number): number {
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
  const d = max - min;
  if (d === 0) return 0;
  let h = 0;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
  else if (max === gn) h = ((bn - rn) / d + 2) / 6;
  else h = ((rn - gn) / d + 4) / 6;
  return Math.round(h * 360);
}

export const ALL_COLOR_FAMILIES = Object.keys(PSYCHOLOGY);
