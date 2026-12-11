export type ToolInfo = {
  slug: string;
  title: string;
  label: string;
  desc: string;
  cta: string;
  icon?: string;
  route?: string;
};

export const TOOLS: ToolInfo[] = [
  {
    slug: "color-palette-generator",
    title: "Color Palette Generator",
    label: "Palette Generator",
    desc: "Create beautiful color palettes in seconds with the fastest palette tool on the web. Just hit the spacebar!",
    cta: "Start the Generator",
    icon: "/icons/palette-generator.svg",
    route: "/color-palette-generator",
  },
  {
    slug: "color-picker",
    title: "Color Picker",
    label: "Color Picker",
    desc: "Pick any color and get its HEX, RGB, HSL and CMYK values instantly.",
    cta: "Launch the color picker",
    icon: "/icons/color-picker.svg",
    route: "/color-picker",
  },
  {
    slug: "color-converter",
    title: "Color Converter",
    label: "Color Converter",
    desc: "Convert HEX, RGB, HSL, HSV and CMYK instantly.",
    cta: "Convert color",
    icon: "/icons/color-converter.svg",
    route: "/color-converter",
  },
  {
    slug: "color-mixer",
    title: "Color Mixer",
    label: "Color Mixer",
    desc: "Mix two colors into 10–50 intermediate steps.",
    cta: "Mix colors",
    icon: "/icons/color-mixer.svg",
    route: "/color-mixer",
  },
  {
    slug: "color-name-finder",
    title: "Color Name Finder",
    label: "Color Name Finder",
    desc: "Find the name of any hex color.",
    cta: "Find color name",
    icon: "/icons/color-name-finder.svg",
    route: "/color-name-finder",
  },
  {
    slug: "color-contrast-checker",
    title: "Color Contrast Checker",
    label: "Contrast Checker",
    desc: "Calculate the contrast ratio of text and background colors to make your content more accessible.",
    cta: "Try the contrast checker",
    icon: "/icons/color-contrast-checker.svg",
    route: "/color-contrast-checker",
  },
  {
    slug: "gradient-generator",
    title: "Gradient Generator",
    label: "Gradient Generator",
    desc: "Create linear, radial and conic gradients.",
    cta: "Create gradient",
    icon: "/icons/gradient-generator.svg",
    route: "/gradient-generator",
  },
  {
    slug: "color-combination-generator",
    title: "Color Combination Generator",
    label: "Combination Generator",
    desc: "Build 2–5 color combinations by harmony.",
    cta: "Build combinations",
    icon: "/icons/color-combo-generator.svg",
    route: "/color-combination-generator",
  },
  {
    slug: "color-scheme-generator",
    title: "Color Scheme Generator",
    label: "Scheme Generator",
    desc: "Generate the 7 classic color schemes.",
    cta: "Generate schemes",
    icon: "/icons/color-scheme-generator.svg",
    route: "/color-scheme-generator",
  },
  {
    slug: "brand-color-palette",
    title: "Brand Color Palette",
    label: "Brand Palette",
    desc: "Build a complete brand system with a live UI preview.",
    cta: "Build brand system",
    icon: "/icons/brand-palette.svg",
    route: "/brand-color-palette",
  },
  // NEW: Additional palette tools
  {
    slug: "image-converter",
    title: "Image Converter",
    label: "Image Converter",
    desc: "Turn any image into a ready-to-use color palette.",
    cta: "Convert image",
    icon: "/icons/image-converter.svg",
    route: "/image-converter",
  },
  {
    slug: "image-picker",
    title: "Image Picker",
    label: "Image Picker",
    desc: "Extract colors from your photos and turn them into palettes.",
    cta: "Launch image picker",
    icon: "/icons/image-picker.svg",
    route: "/image-picker",
  },
  {
    slug: "image-recolor",
    title: "Image Recolor",
    label: "Image Recolor",
    desc: "Recolor your artwork and designs with a new palette.",
    cta: "Recolor artwork",
    icon: "/icons/image-recolor.svg",
    route: "/image-recolor",
  },
  {
    slug: "collage-maker",
    title: "Collage Maker",
    label: "Collage Maker",
    desc: "Create collages with your favorite color palettes and designs.",
    cta: "Create collage",
    icon: "/icons/collage-maker.svg",
    route: "/collage-maker",
  },
  {
    slug: "font-generator",
    title: "Font Generator",
    label: "Font Generator",
    desc: "Pair fonts with colors and generate typography combinations.",
    cta: "Generate fonts",
    icon: "/icons/font-generator.svg",
    route: "/font-generator",
  },
];

export function toolUrl(slug: string): string {
  return `/${slug}`;
}