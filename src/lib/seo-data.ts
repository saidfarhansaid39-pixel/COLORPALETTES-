import type { ColorFamily } from "@/lib/named-colors";
import { EXTRA_INDUSTRY_CONTENT } from "@/lib/industry-content-extra";

/* ------------------------------------------------------------------ */
/* Color family content — keyed by ColorFamily                         */
/* ------------------------------------------------------------------ */

export type FamilyContent = {
  title: string;
  intro: string;
  body?: string[];
  useCases: { title: string; text: string }[];
  matching: string[];
  faqs: { q: string; a: string }[];
  cssExample: string;
};

export const COLOR_FAMILY_CONTENT: Record<ColorFamily, FamilyContent> = {
  blue: {
    title: "Blue",
    intro:
      "Blue is the most trusted color in web design. It appears in more brand logos than any other hue because it communicates reliability, clarity and calm. From sky blues that feel friendly to deep cobalt that signals authority, blue palettes adapt to everything from SaaS dashboards to healthcare portals.",
    body: [
      "Blue has dominated corporate and digital branding for decades, and for good reason. Psychologically, blue lowers heart rate and creates a sense of calm and dependability. Studies in color psychology consistently show that people associate blue with trust, intelligence and stability — the exact qualities most brands want to project. This is why blue anchors the identities of Facebook, IBM, PayPal, Ford and countless banks and healthcare providers worldwide.",
      "On the color wheel, blue is a cool primary color with an inherent receding quality that makes blue backgrounds feel spacious and open. Pure blue (#0000FF) is intense on screen, so most designers work with adjusted families: sky blue (#87CEEB) for friendly interfaces, royal blue (#4169E1) for authority, and slate blue (#6A5ACD) for creative sophistication. For web use, a workhorse blue primary like #2563EB balances vibrancy with readability, while its darker variant #1E40AF works for hover states and emphasis.",
      "Blue's complementary color is orange, which is why the blue-and-orange pairing appears everywhere from tech logos to sports branding. For a harmonious palette, pair blue with analogous colors like teal and violet. For high contrast, combine blue with warm accents like gold (#C9A227) or coral (#FF6B6B). When building accessible interfaces, ensure your blue text on white backgrounds meets a 4.5:1 contrast ratio — medium blue #2563EB passes easily, while lighter tints like powder blue do not.",
      "Major brands demonstrate blue's versatility: LinkedIn uses a professional blue for a career-focused audience, Airbnb shifted to a warm Bélo symbol but retains blue trust cues, and Spotify's dark interface uses blue undertones to feel premium. When selecting your blue palette, consider your audience's expectations — financial and medical audiences expect traditional blue, while creative brands can push toward electric or teal-tinged blues to stand out.",
    ],
    useCases: [
      { title: "SaaS & technology products", text: "Blue is the default primary for software products because users associate it with stability and competence. Pair a vivid blue primary button with a slate-grey background for clean, trustworthy conversion UI." },
      { title: "Corporate and finance", text: "Navy and royal blues anchor corporate identities. Combined with white space and one warm accent, they project professionalism without feeling cold." },
      { title: "Social media", text: "Social platforms lean on blue for a reason — it encourages a sense of community and safety. Use mid-blues for CTAs and softer blues for backgrounds." },
      { title: "Healthcare and calm UI", text: "Light and sky blues reduce visual stress. Baby blue and powder blue work as backgrounds in wellness apps where users should feel at ease." },
    ],
    matching: ["navy", "orange", "gold", "teal", "white", "grey"],
    faqs: [
      { q: "What colors go well with blue?", a: "Blue pairs naturally with orange and gold (its complementary family), which create energetic contrast for CTAs. Navy works with cream and white for classic corporate looks, while grey and white keep blue UI minimal and modern." },
      { q: "What is the HEX code for blue?", a: "Pure blue is #0000FF, but most design work uses friendlier blue families: royal blue #4169E1, dodger blue #1E90FF and sky blue #87CEEB." },
      { q: "What colors complement blue?", a: "The direct complement of blue is orange (#FFA500). Split-complementary options include orange-red and yellow-orange, which give a softer, more sophisticated contrast." },
      { q: "What is a good blue palette for a website?", a: "A reliable website blue palette combines a primary (#2563EB), a darker hover state (#1E40AF), a warm accent (#F59E0B), an off-white background (#F8FAFC) and dark text (#0F172A)." },
    ],
    cssExample:
      ":root {\n  --blue-primary: #2563EB;\n  --blue-dark: #1E40AF;\n  --blue-soft: #DBEAFE;\n  --blue-accent: #F59E0B;\n  --bg: #F8FAFC;\n  --text: #0F172A;\n}",
  },
  red: {
    title: "Red",
    intro:
      "Red is the color of action. It increases heart rate, draws the eye and triggers urgency — which is why sale banners, error states and primary CTAs all borrow its energy. A well-tuned red palette balances that intensity with neutral space so it energizes rather than overwhelms.",
    body: [
      "Red is the most physiologically stimulating color on the spectrum. It literally raises blood pressure and quickens the pulse, which is why it commands immediate attention in both physical and digital environments. This primal response makes red the go-to choice for clearance sales, limited-time offers and any design situation where urgency drives action. Brands like Netflix, YouTube and Coca-Cola have built global identities around red's unmissable energy.",
      "Working with red requires restraint and precision. A full-red page overwhelms viewers, but a strategically placed red button on a neutral background can boost conversion rates by 21% or more according to A/B testing studies. For web design, consider these red families: crimson (#DC143C) for bold authority, vermillion (#E34234) for warm urgency, and rose (#FF007F) for fashion-forward energy. The key hex code for a balanced primary red is #DC2626, which passes WCAG contrast checks on white backgrounds.",
      "Red's complementary color is green, though directly pairing pure red and pure green can feel jarring or festive. Instead, use teal or sage as your green-family contrast for a more sophisticated palette. Red pairs beautifully with cream and warm white for editorial elegance, with navy for corporate power, and with gold for luxury. Avoid combining red with pink or purple unless you're intentionally creating a monochromatic warm scheme.",
      "Cultural context matters enormously with red. In Western cultures, red signals danger, passion and urgency. In Chinese culture, red represents luck, prosperity and celebration. In Indian culture, red is the color of marriage and fertility. If your brand serves a global audience, research these associations. For accessibility, red is problematic as a sole indicator because roughly 8% of men have red-green color blindness. Always pair red with icons, text labels or patterns to ensure all users understand error states and warnings.",
    ],
    useCases: [
      { title: "Urgency and conversion", text: "Red buttons outperform neutral buttons in impulse-driven flows. Use a medium red for primary CTAs and reserve deep crimson for 'final step' moments like checkout." },
      { title: "Food and appetite", text: "Warm reds like tomato and coral are appetite triggers in food branding. Restaurant sites pair them with cream backgrounds and charcoal text." },
      { title: "Error and alert states", text: "In UI design red communicates errors and destructive actions. Always pair red text with an icon or message so color alone is not carrying the meaning." },
      { title: "Editorial and sport", text: "Crimson and scarlet give editorial layouts punch. Sports and entertainment brands use red for bold headlines and energetic accents." },
    ],
    matching: ["white", "black", "cream", "navy", "grey", "gold"],
    faqs: [
      { q: "What colors go well with red?", a: "Red works with white and black for maximum contrast, with cream to soften it, and with navy for a classic 'power' palette. Gold accents give deep reds a premium, editorial feel." },
      { q: "What is the HEX code for red?", a: "Pure red is #FF0000. For UI work, consider tomato #FF6347, coral #FF7F50 or crimson #DC143C which are friendlier on screen." },
      { q: "What color complements red?", a: "Green is red's complementary color — the strongest possible contrast. For a softer look use teal, which contrasts red without the harshness of pure green." },
      { q: "How do I use red in web design without it being aggressive?", a: "Use red sparingly — one CTA or accent — on a neutral base of white, cream or grey. Choose a slightly desaturated red for large surfaces and reserve pure red for tiny elements." },
    ],
    cssExample:
      ":root {\n  --red-primary: #DC2626;\n  --red-dark: #991B1B;\n  --red-soft: #FEE2E2;\n  --accent: #FBBF24;\n  --bg: #FEF2F2;\n  --text: #1F2937;\n}",
  },
  orange: {
    title: "Orange",
    intro:
      "Orange sits between the urgency of red and the optimism of yellow. It is the color of creativity, warmth and friendly energy. Orange palettes stand out against the sea of blue corporate sites — which is exactly why creative studios and playful brands choose them.",
    body: [
      "Orange is psychologically associated with enthusiasm, creativity and warmth. It stimulates activity and appetite, which is why fast-food chains like McDonald's, Burger King and Hooters all feature orange prominently. Unlike red, which can feel aggressive, orange communicates friendlier energy — approachable rather than alarming. This makes it perfect for brands targeting families, creative professionals and younger audiences who want personality without corporate stiffness.",
      "In terms of color theory, orange is a secondary color created by mixing red and yellow, inheriting warmth from both. Its complementary color is blue, which is why the orange-and-blue combination is so prevalent in branding and film poster design. For web palettes, burnt orange (#CC5500) feels grounded and autumnal, tangerine (#FF9966) is approachable and modern, while amber (#FFBF00) brings golden warmth. A reliable primary orange for UI is #EA580C, which balances visibility with sophistication.",
      "Orange excels as a CTA color, particularly on blue or white-dominant interfaces. Its warm wavelength makes it advance visually, so it naturally draws the eye without the alarm-bell effect of red. Many SaaS companies use orange for secondary CTAs, trial buttons and upgrade prompts. For accessibility, ensure orange text passes contrast requirements on your background — #EA580C on white achieves a 4.5:1 ratio, while lighter oranges like peach may fall short.",
      "The best orange palettes use it as a calculated accent rather than a dominant color. Pair orange with navy for classic contrast, with cream and brown for autumn warmth, or with teal for a fresh, contemporary feel. Grey tones neutralize orange's intensity for corporate contexts while keeping the warmth intact. Brands like Etsy, Fanta and Harley-Davidson demonstrate orange's range from playful to rugged when paired with the right companions.",
    ],
    useCases: [
      { title: "Creative studios & startups", text: "Bright orange signals creativity and approachability. It works on dark navy or charcoal backgrounds where it glows without competing." },
      { title: "Call-to-action accents", text: "Orange is a proven CTA color because it contrasts with blue-dominant UIs. It reads as 'notice me' but warmer and less alarming than red." },
      { title: "Autumn & food brands", text: "Burnt orange, amber and peach form earthy, appetizing palettes for seasonal food brands and cozy lifestyle products." },
      { title: "Warmth in wellness", text: "Soft peaches and apricots add gentle warmth to wellness and beauty interfaces without the intensity of full-saturation orange." },
    ],
    matching: ["navy", "blue", "cream", "grey", "brown", "yellow"],
    faqs: [
      { q: "What colors go well with orange?", a: "Orange pops against navy and dark blue, softens into cream and beige, and energizes with teal. Grey keeps bright orange sophisticated in UI design." },
      { q: "What is the HEX code for orange?", a: "Pure orange is #FFA500. Burnt orange #CC5500 and amber #FFBF00 are the most useful web variations." },
      { q: "What color complements orange?", a: "Blue is orange's complement. Cobalt, navy and sky blue all contrast orange beautifully, which is why so many orange-and-blue brand palettes exist." },
      { q: "Is orange a good color for a CTA button?", a: "Yes. Orange converts well because it is visible on white and on blue backgrounds without the alarm-bell quality of pure red." },
    ],
    cssExample:
      ":root {\n  --orange-primary: #EA580C;\n  --orange-dark: #C2410C;\n  --orange-soft: #FFEDD5;\n  --accent: #2563EB;\n  --bg: #FFF7ED;\n  --text: #1C1917;\n}",
  },
  yellow: {
    title: "Yellow",
    intro:
      "Yellow is the brightest and most optimistic hue on the wheel. It is high-visibility by nature — great for highlights and warnings — but hard to read on its own. The best yellow palettes use it as a spark of energy against dark or muted companions.",
    body: [
      "Yellow is the most visible color to the human eye, which is why it dominates warning signs, taxi cabs and highlight markers. Psychologically, yellow stimulates mental activity, generates cheerfulness and sparks creativity. However, it can also induce anxiety when overused — babies cry more in yellow rooms according to color psychology research. The key is using yellow's natural luminosity in measured doses where its energy lifts rather than fatigues.",
      "Working with yellow on screen requires careful attention to contrast. Pure yellow (#FFFF00) is nearly impossible to read as text on white and strains the eyes on dark backgrounds. Better choices include golden yellow (#FFD700) which has enough depth for accents, amber (#F59E0B) which works beautifully for buttons and highlights, and mustard (#DAA520) which reads as sophisticated rather than juvenile. The hex code #F59E0B is an excellent primary yellow that passes contrast checks on dark backgrounds.",
      "Yellow's complementary color is purple, creating one of the most vibrant pairings in color theory. The yellow-and-purple combination is popular in creative branding, sports teams and candy packaging. For more refined palettes, pair yellow with navy blue — the contrast is striking but controlled. Yellow also works beautifully with grey for a modern industrial feel, and with green for fresh spring palettes. Avoid pairing yellow with orange or red in equal proportions, as the warmth becomes overwhelming.",
      "Notable brands leveraging yellow effectively include National Geographic with its iconic yellow frame, IKEA's bold blue-and-yellow identity, and Snapchat's signature yellow interface. In UI design, yellow works best for star ratings, notification badges, highlights, warning states and accent elements. Reserve large yellow surfaces for playful or children-focused contexts, and use deeper golden tones for professional environments where optimism needs to feel measured rather than exuberant.",
    ],
    useCases: [
      { title: "Highlights and warnings", text: "Yellow is the classic caution color. In dashboards use it for warnings, ratings and 'almost there' states rather than large surfaces." },
      { title: "Youthful & playful brands", text: "Golden yellow reads as cheerful and kid-friendly. It pairs with bright blue or coral for children's products and education." },
      { title: "Energy on dark themes", text: "Yellow glows on dark backgrounds. Dark UI designers use it for star ratings, highlights and emoji-rich social features." },
      { title: "Accents in editorial", text: "A thin yellow underline, bullet or blockquote accent adds editorial warmth to otherwise monochrome layouts." },
    ],
    matching: ["grey", "navy", "blue", "black", "white", "green"],
    faqs: [
      { q: "What colors go well with yellow?", a: "Yellow pairs best with dark colors it can glow against — navy, charcoal and black — plus grey for subtle contrast. Light green and sky blue create fresh spring palettes." },
      { q: "What is the HEX code for yellow?", a: "Pure yellow is #FFFF00. Gold #FFD700 and goldenrod #DAA520 are more usable, softer yellows for branding." },
      { q: "What color complements yellow?", a: "Purple is yellow's complementary color. The yellow-and-purple pairing is bold and playful, beloved in creative branding." },
      { q: "Why is yellow hard to use in UI design?", a: "Bright yellow has low contrast on white and causes legibility issues. Use it on dark surfaces, at small doses, or choose goldenrod which passes contrast on light backgrounds." },
    ],
    cssExample:
      ":root {\n  --yellow-primary: #F59E0B;\n  --yellow-dark: #B45309;\n  --yellow-bright: #FDE047;\n  --accent: #111827;\n  --bg: #FFFBEB;\n  --text: #1F2937;\n}",
  },
  green: {
    title: "Green",
    intro:
      "Green means growth, health and nature. It is the most relaxing hue for the human eye, which makes it a natural fit for wellness, sustainability and financial brands. Green palettes range from fresh mint to deep forest — each with its own mood.",
    body: [
      "Green sits at the center of the visible spectrum, requiring no adjustment from the human eye to process — which is precisely why it feels the most restful and natural of all colors. This biological ease translates into psychological associations with balance, harmony and renewal. Green signals 'go' in traffic systems worldwide, makes people feel safe in digital interfaces, and has been shown to boost creative thinking. Brands like Whole Foods, TD Bank and Spotify use green to communicate growth, freshness and forward momentum.",
      "The green family is remarkably diverse in mood and application. Mint green (#98FB98) and seafoam (#2E8B57) feel fresh and youthful — ideal for wellness startups and eco-brands. Forest green (#228B22) and emerald (#50C878) communicate luxury and depth, as seen in luxury hotel branding and premium packaging. Sage (#9CAF88) has become the neutral green of choice for modern editorial and interior design, bridging organic warmth with contemporary sophistication. For a reliable web primary, #16A34A offers excellent contrast on white.",
      "Green's complementary color is red, but directly pairing them creates Christmas associations rather than sophisticated design. Instead, pair green with warm neutrals — cream, beige and brown — for organic palettes, or with navy and grey for professional contexts. Gold accents elevate green into luxury territory. For analogous harmony, combine green with teal and blue for a fresh, aquatic palette that feels cohesive and calming. Green text on dark backgrounds creates beautiful, readable interfaces for health and sustainability platforms.",
      "Accessibility with green requires awareness of red-green color blindness, which affects approximately 8% of males. Never use green alone to indicate success — pair it with a checkmark icon and descriptive text. The same principle applies to status indicators and data visualization. When using green in charts, combine it with distinct shapes or patterns. Brands that navigate this well include Apple, which uses green for phone call buttons but always with context, and GitHub, which combines green indicators with clear text labels.",
    ],
    useCases: [
      { title: "Sustainability & organic", text: "Forest and sage greens signal eco-consciousness. Pair them with cream and natural browns for grounded, earthy identities." },
      { title: "Finance & growth", text: "Financial products use green for 'money' associations — emerald and sea green suggest growth and success in fintech dashboards." },
      { title: "Wellness & calm", text: "Mint and sage bring calm to wellness apps. Their low saturation reduces visual stress better than most other hues." },
      { title: "Success states in UI", text: "Green is the universal 'success' color. Use it consistently for confirmations and completed states, always with a check icon." },
    ],
    matching: ["cream", "brown", "teal", "grey", "gold", "navy"],
    faqs: [
      { q: "What colors go well with green?", a: "Green pairs naturally with cream and warm neutrals for an organic feel, with gold for a premium eco look, and with navy or grey for modern professional UI." },
      { q: "What is the HEX code for green?", a: "Pure green is #00FF00, but design-friendly greens include emerald #50C878, forest green #228B22 and sage #9CAF88." },
      { q: "What color complements green?", a: "Red is green's complement. For web palettes, coral and terracotta offer the contrast with more sophistication than pure red." },
      { q: "What green palette is good for a health website?", a: "Combine a calm primary (#16A34A), a soft mint background (#F0FDF4), dark green text (#14532D) and a warm amber accent for energy." },
    ],
    cssExample:
      ":root {\n  --green-primary: #16A34A;\n  --green-dark: #166534;\n  --green-soft: #DCFCE7;\n  --accent: #F59E0B;\n  --bg: #F0FDF4;\n  --text: #14532D;\n}",
  },
  teal: {
    title: "Teal",
    intro:
      "Teal bridges the calm of blue and the freshness of green. It is a modern, sophisticated hue that feels both trustworthy and alive — the reason so many startups and wellness brands adopt it. Teal palettes age well and photograph beautifully.",
    body: [
      "Teal occupies a unique position in color psychology, combining blue's reliability with green's sense of renewal. This dual association makes teal feel simultaneously stable and fresh — a powerful combination for brands that need to project trust without appearing stale. Originally named after the Eurasian teal duck whose head features this distinctive blue-green shade, teal has become one of the most popular colors in modern digital design. Shopify, Tiffany & Co. and numerous health-tech startups have built recognizable identities around teal's balanced energy.",
      "In practical color terms, teal ranges from deep, saturated shades that evoke ocean depths to lighter, more playful tints that feel airy and coastal. The classic teal hex code is #008080, but modern web design favors slightly adjusted variants: #0D9488 for a warm, approachable primary; #14B8A6 for a brighter, more energetic option; and #0F766E for a deeper, more authoritative tone. Teal's position between blue and green on the color wheel means it harmonizes naturally with both cool and warm palettes, making it exceptionally versatile.",
      "Teal pairs beautifully with coral and orange-red tones, which sit near its complementary position on the wheel. This teal-and-coral combination has become a hallmark of modern branding, appearing in everything from wedding palettes to SaaS interfaces. For more subdued pairings, teal works with cream and white for coastal freshness, with charcoal for professional depth, and with gold for a luxury-resort aesthetic. In dark-mode design, teal accents glow vibrantly against navy and charcoal backgrounds, creating immersive, premium-feeling interfaces.",
      "Teal is also remarkably accessible as a primary color. Darker teal shades pass WCAG contrast requirements on both light and white backgrounds, making it a practical choice for text, links and interactive elements. In data visualization, teal reads clearly alongside both warm and cool accent colors without causing confusion for colorblind users. This combination of beauty, versatility and accessibility explains teal's rapid rise in popularity across industries from fintech to hospitality.",
    ],
    useCases: [
      { title: "Startups & modern SaaS", text: "Teal reads as fresh and current. Startups pair a teal primary with white and charcoal for crisp, contemporary products." },
      { title: "Healthcare & education", text: "Teal's blend of blue trust and green calm makes it ideal for health portals and learning platforms where users need reassurance." },
      { title: "Eco & hospitality", text: "Deep teals evoke oceans and lagoons — perfect for travel, hospitality and environmentally focused brands." },
      { title: "Interface accents", text: "Teal works as a secondary color or link color against white, adding life without shouting like saturated blue or green." },
    ],
    matching: ["navy", "orange", "cream", "grey", "gold", "pink"],
    faqs: [
      { q: "What colors go well with teal?", a: "Teal pairs beautifully with coral and orange for warm contrast, with navy for depth, and with cream for a coastal, airy feel." },
      { q: "What is the HEX code for teal?", a: "Classic teal is #008080. Modern UI teals include #0D9488 (Tailwind teal-600) and #14B8A6 (teal-500)." },
      { q: "What color complements teal?", a: "Coral and orange-red are teal's complements, creating the popular teal-and-coral combination seen across modern branding." },
      { q: "Is teal a good alternative to blue for SaaS?", a: "Yes. Teal delivers the same trust as blue but feels more distinctive and less 'default corporate', helping brands stand out." },
    ],
    cssExample:
      ":root {\n  --teal-primary: #0D9488;\n  --teal-dark: #115E59;\n  --teal-soft: #CCFBF1;\n  --accent: #F97316;\n  --bg: #F0FDFA;\n  --text: #134E4A;\n}",
  },
  navy: {
    title: "Navy",
    intro:
      "Navy blue is the power suit of color palettes. Darker than standard blue and calmer than black, it projects authority, reliability and tradition. Navy pages feel premium instantly, which is why finance, law and luxury brands build entire identities on it.",
    body: [
      "Navy blue carries centuries of cultural weight. It originates from the uniforms of the British Royal Navy in the 18th century, later adopted by navies worldwide as a symbol of disciplined authority. This deep institutional heritage translates directly into design — navy instantly communicates seriousness, expertise and established trust. It is no coincidence that navy dominates the branding of J.P. Morgan, Goldman Sachs, Boeing and the U.S. Navy itself. In web design, navy backgrounds create a premium foundation that makes content feel important and carefully curated.",
      "The practical advantages of navy in digital design are significant. Unlike pure black (#000000), navy has a subtle blue undertone that reduces harsh contrast and eye strain during extended reading. Its slight warmth makes it feel richer and more dimensional than neutral dark grays. For web use, #1E3A5F offers a deep, balanced navy, while #0F172A (Tailwind's slate-900) provides a slightly cooler alternative that pairs well with modern UI frameworks. Navy text on white backgrounds achieves contrast ratios above 15:1, far exceeding accessibility requirements.",
      "Navy's complementary color family is warm gold and amber, which is why the navy-and-gold combination appears in everything from university crests to luxury hotel branding. For a premium feel, pair navy with metallic gold (#C9A227) and cream. For modern professionalism, combine it with white and a single vivid accent like teal or coral. Navy also serves as an excellent dark-mode foundation — more forgiving than black and more interesting than dark gray. It works in virtually every industry, from law firms to lifestyle brands.",
      "The versatility of navy extends to its ability to feel both traditional and contemporary depending on its companions. Paired with serif typography and gold accents, it feels heritage-rich and institutional. Combined with sans-serif type and bright accents, it reads as modern and dynamic. Major tech companies like Stripe and IBM have demonstrated that navy can feel cutting-edge when paired with generous whitespace and strategic color pops. When building a navy palette, always include a clear hierarchy: navy for primary surfaces, lighter blue-grays for secondary elements, and one warm accent for interactive states.",
    ],
    useCases: [
      { title: "Finance & professional services", text: "Navy backgrounds with white text and one gold accent form the classic 'expensive and trustworthy' identity for banks and law firms." },
      { title: "Dark-mode foundations", text: "Navy is friendlier than pure black for dark mode. Its slight blue cast reduces eye strain and feels less harsh on OLED screens." },
      { title: "Elegant photography backdrops", text: "Deep navy lets product and portrait photography pop. Luxury ecommerce sites use it behind white product cards." },
      { title: "Premium tech", text: "Modern fintech and prosumer apps pair navy with electric blue accents for an authoritative yet current feel." },
    ],
    matching: ["gold", "white", "cream", "grey", "orange", "teal"],
    faqs: [
      { q: "What colors go well with navy blue?", a: "Navy pairs with white and cream for clarity, with gold for a luxury finish, and with orange or teal for a modern, energetic accent." },
      { q: "What is the HEX code for navy blue?", a: "CSS navy is #000080. Deep, UI-friendly navies include #0F172A (slate-900) and #1E3A5F." },
      { q: "What color complements navy blue?", a: "Because navy is a dark blue, its complement (orange) appears as warm gold and amber tones — the classic navy-and-gold pairing." },
      { q: "Can navy replace black in a dark theme?", a: "Yes, and often should. Navy gives dark UI a subtle color temperature that feels richer and less sterile than pure black." },
    ],
    cssExample:
      ":root {\n  --navy-primary: #1E3A5F;\n  --navy-dark: #16283F;\n  --navy-soft: #DBEAFE;\n  --gold-accent: #C9A227;\n  --bg: #FFFFFF;\n  --text: #1E3A5F;\n}",
  },
  purple: {
    title: "Purple",
    intro:
      "Purple has always meant royalty, and today it means creativity. It sits between the stability of blue and the energy of red, producing palettes that feel imaginative and premium. Purple is the signature hue of creative tools, mental-health apps and modern tech brands.",
    body: [
      "Purple's association with royalty dates back millennia. In ancient Rome, Tyrian purple dye was extracted from sea snails and was so expensive that only senators and emperors could afford it. This exclusivity created a lasting psychological link between purple and luxury, wisdom and power. Today, that heritage translates into digital design as a color that signals premium quality and creative ambition. Brands like Twitch, Yahoo, Cadbury and Hallmark leverage purple's unique position between authority and imagination.",
      "Purple spans an extraordinarily wide emotional range depending on its shade. Deep plum and aubergine tones (#4C1D95) feel luxurious and mysterious, perfect for beauty brands and high-end products. Vibrant violet (#7C3AED) reads as creative and innovative — the reason so many design tools and creative platforms use it. Soft lavender (#A78BFA) calms and soothes, making it ideal for wellness and meditation apps. For a versatile web primary, #7C3AED balances visibility, personality and accessibility across light and dark backgrounds.",
      "Purple's complementary color is yellow, creating one of the most dramatic pairings on the color wheel. The purple-and-yellow combination works brilliantly for creative branding, festival design and educational content. For more refined palettes, purple harmonizes naturally with analogous blue and pink tones, creating cohesive gradient effects. Pair deep purple with gold for opulent luxury, with grey and white for modern minimalism, or with teal for a fresh, innovative feel. Purple-on-dark backgrounds creates stunning glowing effects for gaming and entertainment interfaces.",
      "Accessibility considerations with purple are straightforward but important. Mid-range purples like #7C3AED pass contrast requirements on white backgrounds, but lighter lavenders often fall below the 4.5:1 threshold for body text. Reserve pale purples for backgrounds and decorative surfaces, using deeper violet tones for any text or interactive elements. Purple is also one of the least common forms of color blindness, making it a safe choice for data visualization accents. When building a purple palette, establish a clear gradient from dark plum (headers and emphasis) through mid-violet (primary actions) to soft lavender (backgrounds and borders).",
    ],
    useCases: [
      { title: "Creative & design tools", text: "Purple signals 'creativity delivered by technology'. Design software, music apps and innovation labs lean on violet and orchid." },
      { title: "Mindfulness & wellness", text: "Lavender and soft violets calm and inspire. Wellness apps use pale purples for breathing exercises and meditation UI." },
      { title: "Luxury & beauty", text: "Deep plums and indigo feel opulent. Beauty and fashion brands pair them with gold or rose for premium ranges." },
      { title: "Gaming & entertainment", text: "Vibrant purple is a favorite for gaming and streaming brands, especially on dark backgrounds where it glows." },
    ],
    matching: ["gold", "pink", "grey", "white", "navy", "yellow"],
    faqs: [
      { q: "What colors go well with purple?", a: "Purple pairs with gold for luxury, with pink for playful femininity, with grey and white for modern minimalism, and with yellow for a bold complementary pop." },
      { q: "What is the HEX code for purple?", a: "CSS purple is #800080. Design-friendlier purples include violet #7C3AED, indigo #4F46E5 and lavender #A78BFA." },
      { q: "What color complements purple?", a: "Yellow is purple's complement. The yellow-violet pairing is bold and creative, popular in festival and artistic branding." },
      { q: "How do I make a purple palette feel professional?", a: "Anchor purple with dark charcoal or navy, generous white space, and a single metallic or neutral accent. Avoid combining multiple bright purples." },
    ],
    cssExample:
      ":root {\n  --purple-primary: #7C3AED;\n  --purple-dark: #4C1D95;\n  --purple-soft: #EDE9FE;\n  --accent: #F59E0B;\n  --bg: #FAF5FF;\n  --text: #2E1065;\n}",
  },
  pink: {
    title: "Pink",
    intro:
      "Pink has transformed from a 'girl color' into one of the most expressive hues in modern design. It spans sweet baby pinks, bold hot pinks and sophisticated roses. Pink palettes feel warm, human and confident when balanced with strong neutrals.",
    body: [
      "Pink has undergone one of the most dramatic rebrandings in color history. Once relegated to gendered marketing, it now dominates fashion, tech and lifestyle branding as a color of confidence, creativity and modern femininity. The 'millennial pink' trend of the mid-2010s proved that pink could be gender-neutral, sophisticated and commercially powerful. Brands like Glossier, T-Mobile and Lyft have demonstrated that pink signals approachability and boldness without compromising professionalism.",
      "The pink spectrum ranges from barely-there blush tones to electric fuchsia, each carrying distinct design implications. Blush pink (#FBC4D4) and rose quartz (#F7CAC9) feel soft and inviting, ideal for beauty, wellness and hospitality. Hot pink (#FF69B4) and magenta-adjacent shades pulse with energy and youth, perfect for entertainment and social platforms. Dusty rose (#C08081) and mauve (#E0B0FF) bridge the gap between feminine and editorial, working beautifully in fashion and lifestyle contexts. For a balanced web primary, #EC4899 provides strong contrast and modern personality.",
      "Pink's complementary color is green, and the pink-and-green combination creates fresh, vibrant palettes that avoid feeling saccharine. Mint and sage greens are particularly effective partners, grounding pink's warmth with organic coolness. Pink also pairs exceptionally well with grey for modern minimalism, with navy for bold sophistication, and with gold for luxury femininity. The key to successful pink palettes is always maintaining sufficient contrast — pair soft pinks with dark charcoal or navy text to ensure readability and visual authority.",
      "In contemporary design, pink has become a universal accent color that signals forward-thinking brands. Google's Material Design includes pink as a primary accent, Instagram's gradient features pink prominently, and an entire generation of DTC brands has adopted pink as their signature. For accessibility, ensure pink text meets contrast ratios on your chosen background — medium pinks like #EC4899 pass on white, while lighter blush tones require darker backgrounds or larger text sizes. Pink backgrounds should always be paired with near-black or deep navy text for optimal readability.",
    ],
    useCases: [
      { title: "Beauty & fashion", text: "Pink is the default for beauty brands, ranging from soft blush packaging to bold hot-pink campaign sites." },
      { title: "Playful & feminine brands", text: "Rose and pink with cream and gold create feminine identities for jewelry, confectionery and lifestyle products." },
      { title: "Social & Gen-Z products", text: "Bright pink stands out in social apps aimed at younger audiences — think trending badges, notifications and profile accents." },
      { title: "Soft backgrounds", text: "Pale pinks are warm, welcoming backgrounds that make photography and product imagery look approachable." },
    ],
    matching: ["grey", "white", "gold", "navy", "purple", "cream"],
    faqs: [
      { q: "What colors go well with pink?", a: "Pink pairs with grey and white for modern minimalism, with gold for luxury femininity, and with navy for a bold, sophisticated contrast." },
      { q: "What is the HEX code for pink?", a: "CSS pink is #FFC0CB. Hot pink is #FF69B4, rose is #FF007F and blush pink is #FBC4D4." },
      { q: "What color complements pink?", a: "Green is pink's complement — mint and sage greens make pink feel fresh rather than saccharine." },
      { q: "How do I keep a pink palette from feeling childish?", a: "Pair pink with charcoal or navy text, grey surfaces and one neutral accent. Desaturated or dusty pinks read as sophisticated." },
    ],
    cssExample:
      ":root {\n  --pink-primary: #EC4899;\n  --pink-dark: #9D174D;\n  --pink-soft: #FCE7F3;\n  --accent: #111827;\n  --bg: #FDF2F8;\n  --text: #500724;\n}",
  },
  magenta: {
    title: "Magenta",
    intro:
      "Magenta is the loudest color on the spectrum — a saturated bridge between pink and purple that refuses to be ignored. It is the signature of maximalist design, music platforms and any brand that wants an unmistakable identity. Use it boldly and sparingly.",
    body: [
      "Magenta has a fascinating origin — it was named in 1859 after the Battle of Magenta in Italy, and was one of the first synthetic dyes created. This history of bold innovation carries through to its modern use in design. Magenta (#FF00FF) sits at the intersection of red and blue, inheriting passion from red and depth from blue, creating a color that feels simultaneously warm and cool, energetic and mysterious. Brands like T-Mobile, Vodafone and Target use magenta to create unmissable visual identities that dominate any environment they enter.",
      "Magenta's extreme saturation makes it one of the most powerful accent colors available, but also one of the most dangerous when overused. The key principle is restraint — use magenta at 5-15% of your visual real estate for maximum impact. It excels in gradients, where it can blend into purple, pink or blue for modern, dynamic effects. For glow effects on dark backgrounds, magenta creates stunning neon aesthetics that evoke cyberpunk and nightlife culture. Deep magenta (#D81159) offers a more controlled alternative for interfaces where pure magenta feels too intense.",
      "Magenta's complementary color is green, specifically lime green — a pairing that creates electric, high-energy combinations. On its own, magenta pairs well with black for dramatic contrast, with white for clean vibrancy, and with grey for controlled modernity. Yellow accents create pop-art energy, while deep purple companions create rich, luxurious gradients. In dark-mode design, magenta highlights and links glow against charcoal backgrounds with an almost three-dimensional quality that standard colors cannot achieve.",
      "Practical applications of magenta in web design include gradient backgrounds, hover states, active indicators, promotional badges and brand highlights. Music platforms like Spotify and SoundCloud use magenta-family accents for featured content and premium features. In data visualization, magenta stands out clearly against both light and dark chart backgrounds, making it useful for emphasis data points. For accessibility, use magenta as a decorative or interactive accent rather than a sole information carrier, and always ensure sufficient contrast when using it for text elements.",
    ],
    useCases: [
      { title: "Music & entertainment", text: "Magenta is everywhere in music and streaming branding, where energy and attitude are the product." },
      { title: "Glow effects on dark UI", text: "Magenta creates beautiful neon glows on dark themes — perfect for highlights, gradients and decorative effects." },
      { title: "Tech that wants to stand out", text: "A magenta accent on a monochrome site signals 'not another generic startup'. It pairs well with black and white." },
      { title: "Editorial maximalism", text: "Magenta headlines and borders give editorial and print-inspired web design a confident, memorable voice." },
    ],
    matching: ["black", "white", "purple", "yellow", "grey", "pink"],
    faqs: [
      { q: "What colors go well with magenta?", a: "Magenta pops on black and white, softens with grey, and creates electric energy alongside yellow or lime." },
      { q: "What is the HEX code for magenta?", a: "CSS magenta is #FF00FF, identical to fuchsia. Fuchsia #D81159 is a deeper, more UI-friendly magenta." },
      { q: "What color complements magenta?", a: "Green complements magenta on the color wheel; lime and mint create striking, energetic pairings." },
      { q: "How do I use magenta in a professional design?", a: "Use magenta as an accent — gradients, hover states, highlights — against a dark or neutral base. Avoid large magenta surfaces." },
    ],
    cssExample:
      ":root {\n  --magenta-primary: #D81159;\n  --magenta-dark: #8B0A3E;\n  --magenta-soft: #FCE7F3;\n  --accent: #22D3EE;\n  --bg: #0B0B0F;\n  --text: #F9FAFB;\n}",
  },
  brown: {
    title: "Brown",
    intro:
      "Brown is the most honest color in design. It grounds palettes in earth, wood and handmade tradition. While rarely a primary on its own, brown gives warm, organic depth — the backbone of artisanal, rustic and heritage branding.",
    body: [
      "Brown is the color of the earth itself — soil, wood, leather, stone and coffee. These natural associations make brown feel authentic, grounded and trustworthy in ways that synthetic colors cannot replicate. Psychologically, brown communicates warmth, stability and comfort. It is the color of hearth and home, which is why coffee brands, bakeries, craft breweries and artisan food companies gravitate toward brown palettes. Starbucks, UPS and Hershey's have built globally recognizable identities around brown's honest warmth.",
      "The brown family spans a remarkable range from light tan to deep espresso, each carrying different design implications. Tan (#D2B48C) and khaki feel casual and approachable, perfect for outdoor and lifestyle brands. Chocolate brown (#7B3F00) and sienna (#A0522D) evoke richness and craftsmanship. Deep espresso (#3C1414) approaches the sophistication of black while retaining warmth. For web design, #8B5A2B serves as a versatile primary brown, while warm brown text on cream backgrounds creates a softer, more human reading experience than harsh black on white.",
      "Brown's complementary color range includes sky blue and teal, creating the popular brown-and-blue pairing seen in everything from denim branding to luxury menswear. Brown also pairs naturally with cream and beige for warm organic foundations, with sage green for nature-inspired palettes, and with gold for premium artisanal aesthetics. Orange accents bring autumn energy to brown palettes, while mustard yellow creates vintage, retro-inspired combinations. Avoid pairing brown with bright pink or neon colors, as the contrast feels disjointed rather than intentional.",
      "In modern design, brown has experienced a renaissance as brands seek warmth and authenticity in an increasingly digital world. The 'quiet luxury' trend has elevated brown from rustic to refined, with fashion houses like Bottega Veneta and Loewe using rich brown tones to signal understated quality. For web interfaces, brown works exceptionally well for food and beverage ecommerce, craft and artisan marketplaces, real estate and interior design platforms, and any brand that wants to communicate handcrafted quality over mass production.",
    ],
    useCases: [
      { title: "Artisanal & organic brands", text: "Chocolate and sienna browns with cream backgrounds create the handmade, natural feel loved by coffee, bakery and craft brands." },
      { title: "Furniture & interiors", text: "Wood-tone browns pair with warm greys and sage for interior design, furniture and home-decor websites." },
      { title: "Retro & heritage", text: "Dusty browns anchor vintage and heritage identities, often with mustard yellow and muted green." },
      { title: "Text alternatives", text: "Warm brown text on cream is a softer, more human alternative to pure black in editorial design." },
    ],
    matching: ["cream", "green", "gold", "orange", "beige", "grey"],
    faqs: [
      { q: "What colors go well with brown?", a: "Brown pairs with cream and beige for a warm natural base, with sage green and gold for organic premium brands, and with orange for autumn energy." },
      { q: "What is the HEX code for brown?", a: "CSS brown is #A52A2A. Chocolate #7B3F00, sienna #A0522D and tan #D2B48C are the most useful web variations." },
      { q: "What color complements brown?", a: "Brown's complement shifts with its hue; sky blue and soft teal generally contrast browns beautifully, giving the popular brown-and-blue pairing." },
      { q: "Can brown work for a modern brand?", a: "Yes — modern brands use brown as a warm neutral against off-white, pairing it with one contemporary accent like burnt orange or sage." },
    ],
    cssExample:
      ":root {\n  --brown-primary: #8B5A2B;\n  --brown-dark: #5C3A1E;\n  --brown-soft: #F1E7DA;\n  --accent: #C9A227;\n  --bg: #FAF5ED;\n  --text: #2D1B0E;\n}",
  },
  beige: {
    title: "Beige",
    intro:
      "Beige is the quiet power behind minimal and luxury design. It is warm without being yellow, neutral without being grey, and it makes everything around it look expensive. Beige palettes dominate modern interiors, fashion and premium editorial sites.",
    body: [
      "Beige represents the ultimate neutral — a warm, muted tone that recedes gracefully while elevating everything around it. Unlike stark white, which can feel clinical, or grey, which can feel cold, beige carries an inherent warmth that makes spaces and interfaces feel inviting and considered. In fashion and interiors, beige is the foundation of 'quiet luxury' — the aesthetic of understated wealth that dominates brands like The Row, COS and Aesop. In web design, beige backgrounds immediately signal premium taste and intentional restraint.",
      "The beige spectrum includes several useful variations for different design contexts. Pure beige (#F5F5DC) offers a clean, warm neutral. Sand (#EED9B7) brings more warmth and texture, perfect for editorial layouts. Cream (#FFFDD0) approaches white while retaining warmth, ideal for long-form reading backgrounds. Taupe (#D2B48C) adds grey depth for more structured, architectural feels. For digital use, #F5F0E6 is an excellent general-purpose beige that works across both light interfaces and warm-toned dark themes.",
      "Beige's power lies in what it makes possible rather than what it does on its own. Against beige, black text achieves elegant contrast without harshness, gold accents radiate luxury, and deep jewel tones — emerald, navy, burgundy — appear richer and more dimensional. Beige pairs beautifully with brown and cream for monochromatic warmth, with sage green for natural sophistication, and with navy for classic contrast. It serves as the ideal canvas for photography-heavy sites, where neutral backgrounds let imagery speak without color competition.",
      "The current wave of beige in web design reflects a broader cultural shift toward warmth, simplicity and intentional living. Aesop's website exemplifies this approach — beige backgrounds, minimal interface elements and strong typography create an experience that feels premium and unhurried. For practical implementation, use beige as your primary background, complemented by dark brown or charcoal text, and introduce one accent color for interactive elements. Beige's warmth also reduces the blue-light harshness that white backgrounds can create, making it more comfortable for extended reading sessions.",
    ],
    useCases: [
      { title: "Minimal luxury brands", text: "Beige backgrounds with black text and gold accents create the understated 'quiet luxury' look favored by high-end fashion." },
      { title: "Interiors & architecture", text: "Beige, cream and sand tones are the language of interior and architectural portfolios, where materials do the talking." },
      { title: "Warm neutral backdrops", text: "Beige makes warm photography and product imagery feel approachable and premium, unlike stark white." },
      { title: "Editorial & print-inspired web", text: "Beige pages with generous whitespace evoke magazine spreads and gallery catalogues." },
    ],
    matching: ["brown", "black", "gold", "grey", "green", "navy"],
    faqs: [
      { q: "What colors go well with beige?", a: "Beige pairs with black and brown for warm neutrals, with gold for luxury, and with sage green or navy for a modern, tasteful contrast." },
      { q: "What is the HEX code for beige?", a: "CSS beige is #F5F5DC. Warmer options include cream #FFFDD0 and sand #EED9B7." },
      { q: "Is beige good for a website background?", a: "Yes. Beige backgrounds reduce the harsh glare of pure white and pair well with dark text, making them a favorite for editorial and luxury sites." },
      { q: "How do I add contrast to a beige palette?", a: "Anchor beige with dark charcoal or espresso-brown text and add one jewel accent — emerald, navy or burgundy — for depth." },
    ],
    cssExample:
      ":root {\n  --beige-bg: #F5F0E6;\n  --beige-dark: #3E2F23;\n  --beige-mid: #E4D5C0;\n  --accent: #1E3A5F;\n  --text: #292524;\n}",
  },
  gold: {
    title: "Gold",
    intro:
      "Gold is the shortcut to perceived value. It signals achievement, luxury and celebration the moment it appears. Gold palettes are rarely gold-heavy — a few metallic accents against deep, dark companions create the richest effect.",
    body: [
      "Gold has been humanity's universal symbol of value for over five thousand years. From ancient Egyptian jewelry to modern award ceremonies, gold communicates achievement, exclusivity and timeless worth. In color psychology, gold triggers associations with success, prosperity and quality. This deep cultural programming makes gold accents immediately elevate any design they touch. Brands like Rolex, Versace, American Express and Cadillac use gold to communicate premium positioning without needing to explain their quality.",
      "Designing with gold requires understanding its warmth and luminosity. Gold is technically a warm yellow-orange, but metallic gold is an effect rather than a single hue. In flat web design, approximate gold with #C9A227 for a balanced tone, #DAA520 (goldenrod) for deeper tradition, or #FFD700 for brighter celebration. The key principle is using gold sparingly, as an accent rather than a dominant color, because large gold surfaces quickly look tacky rather than premium. A few gold highlights against dark companions create maximum perceived value.",
      "Gold's natural partners are deep, dark colors that let it shine. Navy blue (#1E3A5F) and gold create the classic 'prestige' pairing found in university crests and luxury branding. Black and gold produce the most dramatic contrast, favored by fashion houses and premium product launches. Deep emerald green and gold evoke old-money elegance, while charcoal grey keeps gold modern and understated. For accessibility, ensure gold text on dark backgrounds maintains adequate contrast, and use it primarily for decorative elements rather than body text.",
      "In web design, gold accents work best for premium CTAs, loyalty badges, star ratings, achievement indicators and decorative borders. The Tiffany blue-and-gold, the gold-and-navy of luxury hotels, and the gold-on-black of fashion brands all demonstrate how effectively gold communicates 'premium' when used with restraint. When building a gold palette, always pair it with a strong dark neutral as the primary surface color, letting gold serve as the jewel that catches the eye rather than the fabric that fills the page.",
    ],
    useCases: [
      { title: "Luxury & premium pricing", text: "Gold accents on navy, black or deep green instantly communicate premium pricing and quality. Think jewelry, watches and high-end hotels." },
      { title: "Awards & achievements", text: "Gold stars, badges and progress indicators celebrate success in gamified products and loyalty programs." },
      { title: "Celebration & editorial", text: "Goldenrod and gold tones bring warmth to wedding, celebration and print-inspired editorial design." },
      { title: "Dark theme accents", text: "Gold is one of the best accents for dark mode, where its warmth breaks up cool black and navy surfaces." },
    ],
    matching: ["navy", "black", "white", "green", "cream", "grey"],
    faqs: [
      { q: "What colors go well with gold?", a: "Gold shines against navy, black and deep green. White and cream let it feel fresh, while charcoal grey keeps it modern." },
      { q: "What is the HEX code for gold?", a: "CSS gold is #FFD700. A deeper, more usable gold is goldenrod #DAA520; metallic gold is often approximated at #C9A227." },
      { q: "What color complements gold?", a: "Because gold is a yellow-orange, its complement is a deep blue-violet — the reason navy-and-gold works so well." },
      { q: "How do I use gold without looking tacky?", a: "Use gold in small doses — one accent color, thin borders or single highlights — against dark neutrals. Brushed, desaturated golds read as premium." },
    ],
    cssExample:
      ":root {\n  --gold-primary: #C9A227;\n  --gold-dark: #8A6D13;\n  --gold-soft: #F5E7B8;\n  --accent: #0F172A;\n  --bg: #0B1120;\n  --text: #F8FAFC;\n}",
  },
  grey: {
    title: "Grey",
    intro:
      "Grey is the workhorse of interface design — the color of structure, hierarchy and restraint. Grey palettes make content the hero. Whether cool slate or warm stone, greys define how professional a product feels before any accent color appears.",
    body: [
      "Grey is arguably the most important color in digital design, yet it rarely gets the attention it deserves. As the foundation of visual hierarchy, grey creates the structure that makes every other color meaningful. Borders, backgrounds, secondary text, disabled states, dividers and shadows — nearly all of these fundamental UI elements live in the grey family. The difference between a professional product and an amateur one often comes down to how thoughtfully its greys are chosen and applied across the interface.",
      "The grey spectrum divides into two important families with distinct personalities. Cool greys (slate family) carry blue undertones and feel technical, precise and modern — ideal for SaaS products, developer tools and financial applications. Warm greys (stone family) carry brown undertones and feel organic, editorial and refined — perfect for publishing, interior design and fashion. Key hex codes include slate-300 (#CBD5E1) for light cool surfaces, stone-300 (#D6D3D1) for warm light surfaces, neutral-700 (#404040) for body text, and slate-900 (#0F172A) for dark backgrounds.",
      "Grey's greatest strength is its neutrality — it pairs with literally any accent color. Blue accents on grey feel corporate and trustworthy. Green accents feel fresh and natural. Gold accents feel premium and luxurious. Magenta accents feel modern and bold. This versatility makes grey the safest and most flexible foundation for any design system. The trick is committing to warm or cool grey families within a single project, as mixing undertones creates subtle visual discord that users feel even if they cannot articulate it.",
      "The most premium products on the web rely heavily on grey. Apple's product pages use multiple grey values to create depth and hierarchy. Stripe's dashboard demonstrates how greys scaffold complex data interfaces. Linear, Notion and Vercel all use grey as their primary palette language. For implementation, establish a grey scale of 8-10 values from near-white (#F8FAFC) to near-black (#0F172A) and assign each a specific role: page background, surface, elevated surface, border, disabled text, secondary text, primary text and emphasis. This systematic approach ensures visual consistency across every screen.",
    ],
    useCases: [
      { title: "UI foundations", text: "Grey defines borders, secondary text, disabled states and backgrounds in almost every modern interface. It creates hierarchy without noise." },
      { title: "Minimal corporate sites", text: "A slate-grey and white palette with a single accent projects precision and professionalism for B2B and enterprise brands." },
      { title: "Data & dashboards", text: "Grey scaffolds dashboards so charts and data visualizations stand out. Colored elements become meaningful on grey bases." },
      { title: "Elegant product pages", text: "Warm greys (stone) soften product photography for premium retail, where pure white feels too sterile." },
    ],
    matching: ["blue", "any accent", "white", "black", "gold", "green"],
    faqs: [
      { q: "What colors go well with grey?", a: "Grey goes with everything, but it pairs best with one strong accent — blue, green or gold — to give a monochrome base purpose." },
      { q: "What is the HEX code for grey?", a: "CSS grey is #808080. UI greys are cooler: slate-500 #64748B, neutral-500 #737373 and warm stone-500 #78716C." },
      { q: "Is a grey and white palette boring?", a: "Not if you add texture, strong typography and one accent. The most premium products on the web are built on grey-and-white systems." },
      { q: "How do I choose between cool and warm grey?", a: "Cool greys (slate) suit tech and finance; warm greys (stone) suit editorial, interior and fashion brands." },
    ],
    cssExample:
      ":root {\n  --grey-primary: #6B7280;\n  --grey-dark: #1F2937;\n  --grey-soft: #F3F4F6;\n  --accent: #2563EB;\n  --bg: #FFFFFF;\n  --text: #111827;\n}",
  },
  black: {
    title: "Black",
    intro:
      "Black is the color of certainty. It communicates luxury, power and premium quality, and it makes every other color it touches look more expensive. Black palettes are the foundation of dark-mode design and high-end product launches.",
    body: [
      "Black is the ultimate design statement — the color of authority, elegance and uncompromising quality. From Chanel's iconic little black dress to Apple's product launches, black creates drama and focus like no other color. Psychologically, black communicates sophistication, exclusivity and power. It absorbs all light and attention, creating a void that makes everything placed against it — text, images, accent colors — appear more vivid and important. This is why black is the default choice for luxury brands, film studios and high-end technology products.",
      "In digital design, pure black (#000000) is rarely the best choice for large surfaces. True black creates extreme contrast that causes eye strain during extended viewing and produces an effect called 'halation' where white text appears to vibrate on black backgrounds. Softer alternatives like charcoal (#36454F), jet (#0B0B0F) or slate-black (#0F172A) maintain black's dramatic impact while being significantly more comfortable to read. Reserve true black for typography, fine lines and small accent elements where maximum contrast is needed.",
      "Black pairs with everything, which is both its power and its challenge. White on black creates the highest possible contrast. Gold on black creates luxury. Neon colors on black create cyberpunk energy. Black on white creates clean, editorial minimalism. The key is that black should never be used alone — it needs at least one accent to give a design personality and purpose. Without an accent, black backgrounds feel empty; with one, they feel intentional and premium. Even a single thin line of color against black transforms the entire composition.",
      "The rise of dark mode has made black the dominant background color in modern interfaces. iOS, Android and most major applications now offer dark themes where black or near-black surfaces replace white. For dark-mode implementation, use a layered approach: near-black for the base surface (#0B0B0F), slightly lighter charcoal for cards and elevated surfaces (#16161D), medium grey for secondary text (#71717A), and white or near-white for primary text (#F4F4F5). This creates depth and hierarchy within the dark palette that pure black-and-white cannot achieve.",
    ],
    useCases: [
      { title: "Luxury & product launches", text: "Black pages with large imagery and minimal copy create the drama expected of flagship product reveals and luxury goods." },
      { title: "Dark mode foundations", text: "True black is the default dark-mode surface, though charcoal and navy are friendlier alternatives for long-form reading." },
      { title: "Photography showcases", text: "Black lets photography and portfolios glow. Art, fashion and film sites use black to make imagery immersive." },
      { title: "Strong typography", text: "Black text on white is the highest-contrast, most readable pairing — the foundation of most editorial web design." },
    ],
    matching: ["white", "gold", "grey", "any accent", "green", "purple"],
    faqs: [
      { q: "What colors go well with black?", a: "Black pairs with white for maximum contrast, with gold for luxury, and with any single vivid accent — magenta, lime or violet — for modern energy." },
      { q: "What is the HEX code for black?", a: "Pure black is #000000. Softened blacks like charcoal #36454F and #0F172A (slate-900) are friendlier for large dark surfaces." },
      { q: "Is pure black bad for dark mode?", a: "Not bad, but many designers prefer charcoal or navy, which reduce eye strain and let colored elements glow more naturally." },
      { q: "How do I add color to a black website?", a: "Use one or two vivid accents sparingly — gradients, hovers and highlights — letting the black carry the sophistication." },
    ],
    cssExample:
      ":root {\n  --black-bg: #0B0B0F;\n  --black-surface: #16161D;\n  --black-text: #F4F4F5;\n  --accent: #C9A227;\n  --muted: #71717A;\n}",
  },
  white: {
    title: "White",
    intro:
      "White is the canvas of modern design. It creates breathing room, highlights content and gives every other color maximum clarity. Minimal, airy and endlessly versatile, white palettes are the starting point for most clean web design.",
    body: [
      "White is not actually a color but the absence of all wavelengths of visible light. This physical property translates into design as a powerful tool for creating space, clarity and focus. White is the color of possibility — a blank canvas waiting to be filled with meaning. In web design, white creates what designers call 'negative space,' the empty areas that give content room to breathe and help users process information without feeling overwhelmed. Google, Apple and Spotify have all built iconic interfaces where white space is as important as the content itself.",
      "Pure white (#FFFFFF) works beautifully for most digital applications, but slight variations can significantly change a page's feel. Off-white (#FAFAFA) reduces the harshness of bright screens while maintaining a clean appearance. Ivory (#FFFFF0) adds warmth for editorial and luxury contexts. The difference between pure white and these subtle variations becomes apparent at scale — on a full-page background, even a slight warmth or coolness in your white affects how users feel about the entire experience. For long-form reading, slightly warm whites reduce eye fatigue compared to pure white.",
      "White's greatest strength is contrast. Every color appears at its most vivid against white, which is why white backgrounds make accent colors, photography and typography look their best. Black text on white achieves the highest possible contrast ratio, making it the most readable combination for body text. Colored elements pop against white without the need for additional brightness or glow effects. This clarity is why white dominates product photography, ecommerce and editorial design — it lets the content speak without visual competition.",
      "The challenge with white is avoiding sterility. An all-white design can feel clinical, cold or empty if not handled with care. The solution is layering: use different shades of white and near-white for depth (#FFFFFF for primary surfaces, #F8FAFC for secondary, #F1F5F9 for tertiary), combine with strong typography, introduce texture through imagery, and add one deliberate accent color. This approach creates sophisticated, airy designs that feel intentional rather than unfinished. The best minimalist websites prove that white is not the absence of design but the most disciplined form of it.",
    ],
    useCases: [
      { title: "Minimal product UI", text: "White surfaces with generous spacing and one accent define modern minimal products — from note apps to design tools." },
      { title: "Ecommerce clarity", text: "White product pages put products first. Fashion and retail rely on white to keep photography clean and focused." },
      { title: "Editorial & print", text: "White with strong typography recreates the authority of printed editorial, keeping content scannable and premium." },
      { title: "Healthcare calm", text: "Clinical whites with soft blue or green accents communicate cleanliness and calm in health and wellness interfaces." },
    ],
    matching: ["grey", "black", "blue", "any accent", "beige", "gold"],
    faqs: [
      { q: "What colors go well with white?", a: "White pairs with any color — grey for softness, black for contrast, and single vivid accents for focused brand moments." },
      { q: "What is the HEX code for white?", a: "Pure white is #FFFFFF. Off-whites like ivory #FFFFF0 and #FAF9F6 reduce glare while staying effectively white." },
      { q: "Why is white good for conversions?", a: "White backgrounds create high contrast for CTAs and product imagery, keeping the eye on the action rather than the page chrome." },
      { q: "How do I avoid a white site feeling empty?", a: "Layer whites with subtle greys, strong typography and imagery. Contrast between white surfaces creates depth without color." },
    ],
    cssExample:
      ":root {\n  --white-bg: #FFFFFF;\n  --white-soft: #F4F4F5;\n  --white-muted: #A1A1AA;\n  --accent: #2563EB;\n  --text: #18181B;\n}",
  },
};

export function familyContent(family: string): FamilyContent | null {
  return COLOR_FAMILY_CONTENT[family as ColorFamily] ?? null;
}

/* ------------------------------------------------------------------ */
/* Style content — keyed by style slug                                 */
/* ------------------------------------------------------------------ */

export type StyleContent = {
  title: string;
  intro: string;
  body?: string[];
  seedHue: number;
  char: string[];
  faqs: { q: string; a: string }[];
};

export const STYLE_CONTENT: Record<string, StyleContent> = {
  pastel: {
    title: "Pastel",
    seedHue: 320,
    intro:
      "Pastel palettes use high-lightness, mid-saturation colors that feel soft, calming and gentle. They are the default for wellness brands, children's products, spring collections and anything that should feel friendly rather than forceful.",
    body: [
      "Pastel colors occupy the upper reaches of the lightness scale, typically between 80% and 95% lightness with moderate saturation. This combination creates colors that appear washed or diluted, as if mixed with white — which is literally how traditional pastel art pigments are made. The psychological effect is immediate: pastels reduce visual tension, lower energy levels and create a sense of gentle calm. This is why they dominate nursery design, wellness branding, spring fashion collections and any context where softness and approachability are priorities.",
      "The technical challenge with pastels is maintaining sufficient contrast for readability. Because pastels are inherently light, they cannot serve as text colors on white or light backgrounds. Instead, use them as background fills, decorative accents and card surfaces, paired with dark charcoal text for body content. A pastel mint background (#E0F7E9) with dark green text (#14532D) creates a fresh, readable palette. Avoid pure black text on pastels, as the extreme contrast feels jarring — dark grey or deep muted tones maintain the soft aesthetic while ensuring accessibility.",
      "Pastel palettes work best when they share a consistent lightness and saturation level. Mixing a bright, saturated pink with a pale, desaturated blue creates visual discord rather than harmony. Choose pastels that sit within the same tonal family — all equally soft, all equally luminous. The most successful pastel palettes typically include three to five harmonious shades plus one dark neutral for text and one medium tone for borders and secondary elements. This creates a complete design system from seemingly simple ingredients.",
      "Industries that have embraced pastel palettes include wellness and meditation apps (Headspace, Calm), children's education platforms, beauty and skincare brands, spring retail campaigns and creative portfolio sites. For implementation, pastels pair beautifully with rounded shapes, generous whitespace and flowing typography. They also work exceptionally well in gradients — soft pink fading into lavender, or mint blending into sky blue — creating the dreamy, Instagram-friendly aesthetic that defines contemporary lifestyle branding.",
    ],
    char: [
      "High lightness (80–90%) gives pastels their dreamy quality",
      "Mid saturation keeps them from washing out on white",
      "Best on white or cream backgrounds with dark charcoal text",
    ],
    faqs: [
      { q: "What are pastel colors?", a: "Pastels are colors with high lightness and reduced saturation — think baby pink, mint, lavender and sky blue. They read as soft and calming." },
      { q: "What is the HEX code for a pastel?", a: "Pastels fall in the 80–90% lightness range, for example mint #98FF98, lavender #E6E6FA and powder blue #B0E0E6." },
      { q: "Which industries use pastel palettes?", a: "Wellness, beauty, children's products, nurseries and spring fashion collections lean heavily on pastel color palettes." },
      { q: "How do I make pastels accessible?", a: "Pastel backgrounds need dark text (charcoal not black for softness) and larger font sizes, since pastels lack the contrast of saturated colors." },
    ],
  },
  neon: {
    title: "Neon",
    seedHue: 270,
    intro:
      "Neon palettes are electric, high-saturation colors that appear to glow — cyberpunk and nightlife territory. They are attention-grabbing and modern, perfect for gaming, music, events and brands that refuse to blend in.",
    body: [
      "Neon colors derive their name from neon gas, which produces a distinctive reddish-orange glow when electrified. In design, 'neon' refers to ultra-saturated, luminous colors that appear to emit light — hot pink, electric cyan, lime green and vivid violet. These colors exist at the extreme end of the saturation spectrum, typically above 90% saturation, which creates their signature intensity. Psychologically, neon triggers excitement, energy and a sense of futuristic innovation. This is why neon dominates gaming interfaces, music streaming platforms, nightlife branding and cyberpunk-inspired design.",
      "The fundamental rule of neon design is dark backgrounds. Neon colors achieve their glow effect through contrast with dark surfaces — they literally appear to发光 against charcoal, deep navy or true black. On white or light backgrounds, neon colors lose their luminous quality and simply appear as bright, garish hues. The magic of neon is the perceived self-illumination that happens when #39FF14 (neon green) sits on #0B0B0F (near-black). This contrast creates the illusion that the color is a light source rather than a pigment.",
      "Working with neon requires extreme discipline. Because these colors demand attention, using too many simultaneously creates visual chaos. The most effective neon palettes use one or two neon accents against predominantly dark backgrounds, with neutral greys providing hierarchy and breathing room. A classic approach is a dark base (#0B0B0F), medium grey for secondary elements (#71717A), white for text (#F9FAFB), and a single neon accent for highlights and interactive states. The neon accent becomes a visual beacon that guides users through the interface.",
      "Neon colors have specific accessibility considerations. Their extreme saturation can be difficult to read as body text, even on dark backgrounds. Use neon for headlines, highlights, icons and interactive states rather than extended reading text. For gradients, neon colors blend beautifully — cyan into magenta, lime into electric blue — creating the vaporwave and retrowave aesthetics popular in gaming and music communities. Major brands embracing neon include Discord, Twitch and numerous electronic music platforms, all of whom use neon accents to signal energy and digital-native identity.",
    ],
    char: [
      "Very high saturation (90%+) for maximum intensity",
      "Vivid hues: magenta, lime, cyan and electric violet",
      "Glow best on dark backgrounds",
    ],
    faqs: [
      { q: "What are neon colors?", a: "Neons are ultra-saturated, luminous colors like hot pink, lime green and electric blue. They appear to glow, especially on dark surfaces." },
      { q: "What HEX codes are neon?", a: "Common neon codes include neon green #39FF14, hot pink #FF1493 and electric cyan #00FFFF." },
      { q: "What is a good neon color palette?", a: "A classic neon palette is magenta (#FF00FF), lime (#39FF14), cyan (#00FFFF) and electric violet (#8F00FF) on a near-black base." },
      { q: "How do I make a neon site readable?", a: "Use neon only for accents and highlights on dark backgrounds; set body text in light grey or white and never in neon itself." },
    ],
  },
  luxury: {
    title: "Luxury",
    seedHue: 45,
    intro:
      "Luxury palettes are built on deep, opulent colors — jewel tones, espresso browns and navy — finished with metallic gold accents. They communicate exclusivity and premium pricing through restraint: fewer, richer colors used with confidence.",
    body: [
      "Luxury design follows a paradox: the more restrained the palette, the more expensive it feels. True luxury brands use fewer colors than almost any other category, relying on depth, richness and precise application to communicate value. A deep emerald background, a gold accent line and generous white space communicate more wealth than a rainbow of bright colors ever could. This restraint signals confidence — a brand that knows its quality does not need to shout.",
      "The jewel-tone foundation of luxury palettes draws from precious gemstones: emerald green (#046307), sapphire blue (#0F52BA), ruby red (#9B111E) and amethyst purple (#9966CC). These colors share high saturation with dark value, creating richness without garishness. Combined with metallic gold (#C9A227) or champagne (#F7E7CE) accents, they form the visual language of premium brands worldwide. The key is depth — luxury colors should feel like they have weight and substance, not like thin coatings applied to a surface.",
      "Typography and spacing are inseparable from luxury color palettes. Deep colors require elegant typefaces — serifs like Playfair Display or thin-tracked sans-serifs like Futura. Generous letter-spacing and line-height let the colors breathe and communicate intentionality. A luxury palette with cramped typography and tight spacing defeats its own purpose, making a premium color scheme feel cheap through poor application. The whitespace around luxury colors is as important as the colors themselves.",
      "Implementing a luxury palette requires confidence in minimalism. Choose two to three colors maximum: a deep primary (navy, emerald or burgundy), a dark neutral (charcoal or deep brown) and one metallic accent. Apply them consistently across every touchpoint — website, packaging, social media and email templates. Brands like Bottega Veneta, Aman Resorts and Rolls-Royce demonstrate that luxury is not about complexity but about the disciplined application of exceptional quality. Every color choice should feel deliberate and inevitable.",
    ],
    char: [
      "Deep jewel tones (emerald, navy, burgundy, plum)",
      "Metallic gold or champagne accents",
      "Dark, dramatic bases with generous whitespace",
    ],
    faqs: [
      { q: "What colors make a luxury palette?", a: "Luxury palettes pair deep jewel tones like emerald, navy and burgundy with metallic gold accents on dark, minimal bases." },
      { q: "What HEX codes say luxury?", a: "Classic luxury codes include deep emerald #046307, navy #1E3A5F, burgundy #6E1423 and gold #C9A227." },
      { q: "How do I design a luxury website?", a: "Use a dark base, one or two jewel tones, gold accents sparingly, elegant serif or wide-tracked typography and generous whitespace." },
      { q: "Is black and gold a luxury palette?", a: "Yes — black and gold is the archetypal luxury pairing. Adding one jewel tone like emerald or burgundy gives it depth and uniqueness." },
    ],
  },
  minimalist: {
    title: "Minimalist",
    seedHue: 40,
    intro:
      "Minimalist palettes strip color to its essentials: whites, greys, black and a single restrained accent. The result is clarity and calm, letting typography and content carry the design. Minimalism is the language of modern premium products.",
    body: [
      "Minimalism in design is not about removing color but about using it with extreme intentionality. Every color in a minimalist palette must justify its existence — it should serve a specific functional purpose, not merely decorate. The philosophy traces back to the Bauhaus movement and was refined by Japanese design principles that value empty space as a positive design element. In digital products, minimalism communicates that the brand values clarity, efficiency and the user's time above all else.",
      "The minimalist palette typically consists of three to four colors: a light neutral base (white or off-white), a dark neutral for text (charcoal or near-black), a medium neutral for secondary elements (grey), and one single accent color used sparingly. This accent becomes the brand's signature — the one spark of personality in an otherwise disciplined system. Apple's blue links, Stripe's indigo primary and Notion's single-color icons all demonstrate this principle. The accent appears at key moments: links, buttons, active states and brand marks.",
      "The power of minimalist palettes lies in contrast and hierarchy. With only three or four colors, every instance of the accent color carries enormous visual weight. A single blue button on a white page immediately becomes the focal point. This makes minimalist palettes exceptionally effective for conversion-focused design, where directing user attention to specific actions is the primary goal. The absence of competing colors means the eye naturally gravitates toward the accent, creating a clear visual path through the interface.",
      "Implementing minimalism well requires attention to detail that seems paradoxical. When fewer colors are present, imperfections in spacing, alignment and typography become glaringly obvious. The font choice matters more, the margin values matter more, the border radius matters more. Successful minimalist brands invest heavily in these details because they know the simplicity of the palette puts every element under a microscope. The result, when executed well, is design that feels effortless and inevitable — the hallmark of true minimalist sophistication.",
    ],
    char: [
      "A neutral base (white, grey, off-white)",
      "One accent color used sparingly",
      "High whitespace and strong typography",
    ],
    faqs: [
      { q: "What is a minimalist color palette?", a: "A minimalist palette uses mostly neutrals — white, grey, beige, black — with a single accent color applied sparingly for emphasis." },
      { q: "How many colors does minimalism use?", a: "Typically 2–3: a neutral base, a darker neutral for text and one accent. Restraint is the whole point." },
      { q: "What is the best accent for minimal design?", a: "Any single color works — black, navy or a muted green are classic. The key is using it consistently and rarely." },
      { q: "Does minimalist mean no color?", a: "No. Minimalism means few colors used with intention, not an absence of color. The accent color becomes a signature." },
    ],
  },
  modern: {
    title: "Modern",
    seedHue: 240,
    intro:
      "Modern palettes blend bold, saturated primaries with clean neutrals — the look of contemporary SaaS, fintech and product design. They feel current and energetic while remaining professional, pairing a confident primary with off-whites and charcoal.",
    body: [
      "Modern color palettes reflect the current era of digital-first design, where bold primaries meet clean geometric interfaces. Unlike minimalist palettes that suppress color, modern palettes embrace it — but with clear rules and consistent application. The defining characteristic is a single, confident primary color (often indigo, violet or emerald) that appears across buttons, links, highlights and brand elements. This primary does the heavy lifting while neutral backgrounds and text provide the scaffolding.",
      "The modern palette emerged from the evolution of flat design into material and neo-brutalist styles. As screens became sharper and interfaces more sophisticated, designers moved from the muted tones of early web design to vibrant, saturated primaries that pop on high-resolution displays. Current trends favor indigo (#4F46E5) and violet (#7C3AED) primaries, emerald green (#10B981) for success states and growth metrics, and warm off-whites (#FAFAFA or #FAF9F6) that reduce the clinical feel of pure white. These choices create interfaces that feel alive and contemporary.",
      "Modern palettes distinguish themselves from minimalism through their use of gradients, shadows and color depth. Where minimalism stays flat, modern design embraces subtle gradients, layered shadows and color-tinted surfaces. An indigo primary might fade from #4F46E5 to #7C3AED across a hero section. Cards might carry a barely perceptible colored tint. These details add dimension without clutter, creating interfaces that feel polished and three-dimensional rather than flat and austere.",
      "The modern palette works because it balances personality with professionalism. A SaaS product with an indigo primary feels more distinctive than one with generic blue, yet still communicates trust and competence. This sweet spot between boring and bold is exactly what contemporary brands need. For implementation, establish your primary with 5-7 lightness variants (from dark to light), pair it with neutral backgrounds in warm off-white, use dark charcoal for text, and add one secondary accent for complementary actions. Consistency across every component and page is what makes a modern palette feel cohesive rather than random.",
    ],
    char: [
      "One bold saturated primary color",
      "Off-white and charcoal neutrals",
      "A complementary or contrasting accent",
    ],
    faqs: [
      { q: "What is a modern color palette?", a: "Modern palettes combine a vivid primary (often blue, violet or emerald), clean neutrals like off-white and charcoal, and one accent for contrast." },
      { q: "What colors are trending for modern design?", a: "Indigo and violet primaries, emerald green, warm off-whites and charcoal neutrals define the current modern SaaS aesthetic." },
      { q: "How is modern different from minimalist?", a: "Modern uses bolder, more saturated colors and gradients; minimalist relies on neutrals with restrained accents." },
      { q: "What is a good modern website palette?", a: "Primary #4F46E5 (indigo), background #FAFAFA, text #18181B, accent #10B981 (emerald) — clean, confident and current." },
    ],
  },
  vintage: {
    title: "Vintage",
    seedHue: 25,
    intro:
      "Vintage palettes draw on the muted, faded colors of the past — dusty pinks, mustard yellows, olive greens and warm browns. They evoke nostalgia and authenticity, perfect for heritage brands, records, crafts and retro products.",
    body: [
      "Vintage color palettes tap into the emotional power of nostalgia — the warm, bittersweet longing for a past era. These muted, desaturated tones recall printed materials from the mid-20th century, when limited printing technology and aging paper created the faded quality that we now associate with authenticity and heritage. Psychologically, vintage colors make brands feel established, trustworthy and human. This is why craft breweries, artisan bakeries, record labels and heritage food brands gravitate toward vintage palettes — they communicate 'made with care over time.'",
      "The defining technical characteristic of vintage colors is reduced saturation combined with warm undertones. Where modern design favors vivid, clean hues, vintage design deliberately mutes its colors, adding yellow, brown or cream casts that simulate the aging of pigments and paper. Mustard yellow (#E1AD01) feels vintage because it carries the warmth and slight decay of aged pigment. Olive green (#808000) reads as retro because it lacks the crispness of contemporary green. Dusty pink (#DCAE96) evokes faded floral prints and worn fabric.",
      "Building a vintage palette requires consistent treatment across all colors. Every hue should share the same quality of aging — slightly warm, slightly muted, slightly faded. Mixing a crisp, saturated blue with a dusty pink creates visual discord rather than period authenticity. Successful vintage palettes typically include four to six colors that all feel like they belong in the same decade: a warm cream base, a muted primary, an earthy secondary, and one or two accent tones that complete the era-specific mood. Sepia-toned photography enhances the vintage effect dramatically.",
      "Vintage palettes are experiencing renewed popularity in response to the clean perfection of digital design. Brands are seeking warmth, texture and imperfection as counterpoints to sterile modern interfaces. Coffee roasters like Blue Bottle, craft breweries and vintage clothing platforms all use faded, warm palettes to communicate authenticity. For implementation, combine vintage colors with serif or slab-serif typography, textured backgrounds and slightly imperfect layouts to create an experience that feels human and handmade rather than factory-produced.",
    ],
    char: [
      "Desaturated, 'faded' tones",
      "Mustard, olive, rust and dusty pink",
      "Warm cream and brown bases",
    ],
    faqs: [
      { q: "What colors make a vintage palette?", a: "Vintage palettes use muted, faded tones: mustard yellow, olive green, rust orange, dusty pink and warm cream browns." },
      { q: "What HEX codes are vintage?", a: "Vintage codes include mustard #E1AD01, olive #808000, rust #B7410E and dusty pink #DCAE96." },
      { q: "How do I make colors look vintage?", a: "Lower saturation and add warmth. Faded, dusty tones instead of saturated ones instantly create a retro feel." },
      { q: "Which brands suit vintage palettes?", a: "Coffee roasters, craft breweries, record labels, vintage clothing stores and heritage food brands all suit vintage color schemes." },
    ],
  },
  retro: {
    title: "Retro",
    seedHue: 15,
    intro:
      "Retro palettes celebrate mid-century and 80s design — bold warm colors, playful shapes and a sense of fun. Think burnt orange, teal, mustard and avocado green. Retro palettes bring personality and nostalgia to modern products.",
    body: [
      "Retro color palettes capture the exuberant spirit of specific design eras, primarily the 1960s through 1980s. Unlike vintage palettes that emphasize fading and age, retro palettes embrace the bold, confident color combinations that defined their reference periods. The 1970s contributed harvest gold, avocado green and burnt orange. The 1980s added electric teal, hot pink and vivid purple. The result is a palette family that feels energetic, playful and unapologetically fun — a reaction against the restrained, corporate color palettes that preceded them.",
      "The psychology of retro colors is rooted in joy and freedom. These were the colors of counterculture, pop art and design rebellion — they represented breaking away from convention and embracing boldness. Today, retro palettes trigger similar feelings of creativity, nostalgia and playful rebellion. They work particularly well for brands targeting audiences who value authenticity and personality over corporate polish. Breweries, diners, vinyl record shops, arcade bars and creative agencies all use retro palettes to signal their unique character.",
      "The most distinctive retro color combinations follow specific period rules. A 1970s palette centers on warm earth tones: avocado green (#568203), harvest gold (#DA9100), burnt orange (#CC5500) and chocolate brown (#7B3F00). A 1980s palette explodes with brighter contrasts: teal (#008080), hot pink (#FF69B4), electric purple (#BF00FF) and chrome yellow (#FFD300). A mid-century modern palette combines muted versions of these with clean whites and warm greys. Understanding these period-specific rules helps create authentic retro palettes rather than random combinations of old-looking colors.",
      "Retro palettes benefit from period-appropriate typography and design elements. Rounded, bold sans-serifs like Cooper Black and Futura evoke the 70s. Geometric, angular typefaces suggest the 80s. Combining retro colors with contemporary design principles — clean grids, responsive layouts, accessible contrast — creates the best results, giving nostalgic warmth without sacrificing usability. The most successful modern retro brands, from Stranger Things' marketing to countless craft breweries, prove that vintage-inspired colors can feel fresh and contemporary when applied with modern design discipline.",
    ],
    char: [
      "Bold warm colors: orange, teal, mustard",
      "Avocado and olive greens",
      "Playful, high-contrast combinations",
    ],
    faqs: [
      { q: "What colors are retro?", a: "Retro palettes use burnt orange, teal, mustard yellow, avocado green and warm browns — the colors of the 60s–80s." },
      { q: "What is a 70s color palette?", a: "A classic 70s palette is harvest gold #DA9100, avocado #568203, burnt orange #CC5500 and chocolate brown #7B3F00." },
      { q: "How do I make a retro website?", a: "Combine retro colors with rounded typography, bold outlines and playful layouts. The colors do most of the work." },
      { q: "Is retro different from vintage?", a: "Roughly, retro is playful and bold (70s–80s pop) while vintage is faded and elegant (earlier eras). They overlap in nostalgia." },
    ],
  },
  natural: {
    title: "Natural",
    seedHue: 100,
    intro:
      "Natural palettes borrow from forests, fields and earth — greens, browns, cream and muted earth tones. They communicate sustainability, health and authenticity, grounding brands in the organic world rather than the digital one.",
    body: [
      "Natural palettes draw their power from the deep human connection to the outdoors. Biophilic design research shows that exposure to natural colors — greens, browns, earth tones — reduces stress, improves mood and increases feelings of well-being. This is not merely aesthetic preference but biological response: humans evolved surrounded by these colors and our brains process them as signals of safety, abundance and health. Brands that adopt natural palettes tap into this primal response, communicating sustainability and wellness at a subconscious level.",
      "The natural palette family spans a rich range of greens, browns and warm neutrals. Forest green (#228B22) and deep sage (#9CAF88) anchor the green spectrum, while bark brown (#6D4C41), driftwood (#C4B5A0) and warm cream (#FFFDD0) complete the earthy foundation. Unlike earth-tone palettes that emphasize warm browns and terracotta, natural palettes lean more heavily into greens and botanical hues. The key characteristic is organic irregularity — natural colors should feel slightly varied, like the inconsistent greens of a forest canopy rather than a uniform digital gradient.",
      "Natural palettes work by creating a sense of calm authenticity that cuts through digital noise. In a world of neon interfaces and aggressive marketing colors, natural tones feel honest and grounded. This makes them particularly effective for organic food brands, outdoor and adventure companies, wellness platforms, eco-friendly products and any brand that wants to communicate 'real' rather than 'synthetic.' Patagonia, Whole Foods and The North Face all use natural palettes to reinforce their connection to the outdoors and sustainable practices.",
      "Building an effective natural palette requires balance between organic warmth and digital usability. While natural colors feel beautiful in physical materials, they need careful calibration for screen display. Greens and browns that work on paper may appear muddy on backlit screens. Increase saturation slightly from your physical inspiration, ensure sufficient contrast for text readability, and always include a clean off-white or cream for primary backgrounds. Pair natural colors with organic typography — rounded sans-serifs or natural-feeling serifs — and generous whitespace to let the colors breathe.",
    ],
    char: [
      "Earthy greens and browns",
      "Cream and warm neutral bases",
      "Occasional botanical accent colors",
    ],
    faqs: [
      { q: "What colors are in a natural palette?", a: "Natural palettes contain forest and sage greens, warm browns, cream and soft earth tones inspired by the outdoors." },
      { q: "What HEX codes are natural?", a: "Natural codes include forest green #228B22, sage #9CAF88, bark brown #6D4C41 and cream #FFFDD0." },
      { q: "Which brands use natural colors?", a: "Organic food, skincare, outdoor gear and eco-friendly brands use natural palettes to signal health and sustainability." },
      { q: "How do I pair natural colors?", a: "Lead with a green or brown primary, use cream as the base and add one muted accent like terracotta or mustard." },
    ],
  },
  "earth-tone": {
    title: "Earth Tone",
    seedHue: 20,
    intro:
      "Earth-tone palettes center on terracotta, clay, sand and umber — colors literally from the ground. Warm, grounded and tactile, they suit interior design, architecture, ceramics and wellness brands that want an organic, human feel.",
    body: [
      "Earth-tone colors are among the oldest pigments used by humanity. From the red ochre of prehistoric cave paintings to the terracotta tiles of ancient Mediterranean architecture, earth tones represent the original palette of human civilization. These colors — derived from iron oxides, clay, sand and mineral deposits — carry an inherent sense of permanence and authenticity. In modern design, earth tones communicate warmth, craftsmanship and a connection to the physical world that digital-native brands often struggle to convey.",
      "The earth-tone palette centers on warm hues between orange and brown on the color wheel. Terracotta (#E2725B) brings the warmth of fired clay. Sand (#EED9B7) evokes desert landscapes and natural stone. Umber (#635147) provides deep, grounding richness. Clay (#B9693F) adds mid-range warmth that bridges lighter and darker tones. The key distinction between earth tones and broader warm palettes is their muted, slightly desaturated quality — earth tones feel dusty and natural rather than vivid and synthetic.",
      "Earth tones pair beautifully with warm neutrals and botanical accents. Cream and warm grey form the ideal foundation, letting terracotta and umber provide color without overwhelming the composition. Sage green adds a botanical counterpoint that connects the warm earth tones to the natural world. Navy blue creates sophisticated contrast for brands that want earth-tone warmth with professional depth. Avoid pairing earth tones with cool, synthetic colors like electric blue or neon pink, as the temperature clash feels dissonant.",
      "The current wave of earth-tone design reflects a broader cultural desire for physicality and craft in an increasingly digital world. Interior design platforms like Pinterest and ArchDaily are saturated with terracotta, clay and sand tones. Ceramics, pottery and handmade goods brands use earth tones to communicate artisanal quality. For digital implementation, earth tones work beautifully as background surfaces, card fills and border colors, creating interfaces that feel warm and human. Pair with clean, modern typography to prevent earth tones from feeling dated rather than timeless.",
    ],
    char: [
      "Terracotta, clay and umber browns",
      "Sand and warm grey bases",
      "Warm, grounded, tactile mood",
    ],
    faqs: [
      { q: "What are earth tones?", a: "Earth tones are warm browns, terracottas, sands and ochres derived from soil, clay and stone — naturally muted and warm." },
      { q: "What HEX codes are earth tones?", a: "Terracotta #E2725B, clay #B9693F, sand #EED9B7 and umber #635147 are classic earth-tone codes." },
      { q: "What do earth tones pair with?", a: "Earth tones pair with cream and warm greys, plus accents of sage green or muted blue for contrast." },
      { q: "Where are earth-tone palettes used?", a: "Interior design, architecture, pottery and ceramics, natural beauty and eco-conscious lifestyle brands." },
    ],
  },
  warm: {
    title: "Warm",
    seedHue: 15,
    intro:
      "Warm palettes live on the red-to-yellow side of the wheel — sunsets, firelight and autumn. They feel inviting, energetic and human. Warm colors advance visually, making them powerful for CTAs, headlines and cozy brand identities.",
    body: [
      "Warm colors occupy the red-to-yellow arc of the color wheel, encompassing reds, oranges, yellows and their various mixtures. These colors advance visually, meaning they appear to move toward the viewer rather than recede. This optical property makes warm colors naturally attention-grabbing and emotionally engaging. Psychologically, warm palettes trigger feelings of comfort, energy, excitement and optimism. They simulate the warmth of firelight, sunlight and autumn landscapes, creating environments that feel human and inviting.",
      "The warm palette family includes specific color ranges with distinct applications. Reds and corals bring urgency and passion, making them powerful for calls-to-action and focal points. Oranges and ambers communicate friendliness and creativity, ideal for approachable brands. Yellows and golds bring optimism and attention, perfect for highlights and warnings. The warm neutral family — cream, beige, terracotta and warm brown — provides the grounding foundation that prevents warm palettes from becoming overwhelming. The most successful warm palettes combine vibrant warm accents with warm neutral backgrounds.",
      "Warm palettes excel at creating emotional connection and physical comfort. Food brands, restaurants and hospitality companies use warm palettes because they trigger appetite and create welcoming atmospheres. Fitness and lifestyle brands use warm colors to communicate energy and vitality. editorial and fashion brands use warm neutrals for luxury warmth that feels more approachable than cold minimalism. The key to effective warm palettes is balance — even a small amount of cool contrast (a hint of teal or grey) prevents the warmth from becoming oppressive.",
      "When implementing warm palettes, pay special attention to screen appearance. Warm colors, particularly reds and oranges, can appear significantly different on calibrated versus uncalibrated displays. Test your warm palette across multiple devices and lighting conditions. For text, use warm browns or deep charcoal rather than pure black, which can feel harsh against warm backgrounds. For backgrounds, cream and warm off-whites (#FFF8F0, #FAF5ED) create more cohesive warm experiences than pure white. The goal is a unified warmth that envelops the entire interface rather than isolated warm spots in a cool environment.",
    ],
    char: [
      "Reds, oranges, yellows and warm neutrals",
      "Inviting and energetic mood",
      "Powerful for accents and CTAs",
    ],
    faqs: [
      { q: "What colors are considered warm?", a: "Warm colors are reds, oranges, yellows and the warm neutrals derived from them — peach, terracotta, amber and cream." },
      { q: "What is a warm color palette?", a: "A warm palette combines coral, amber, terracotta and cream, often anchored with a deep warm brown for balance." },
      { q: "How do warm colors feel in design?", a: "Warm colors feel inviting, energetic and optimistic. They draw the eye and add human warmth to interfaces." },
      { q: "How do I balance a warm palette?", a: "Add a cool counterpoint — even a hint of teal or grey — to prevent warm palettes from feeling overwhelming." },
    ],
  },
  cool: {
    title: "Cool",
    seedHue: 210,
    intro:
      "Cool palettes live on the blue-to-violet side of the wheel. They calm, focus and reassure — the colors of clear skies, deep water and trusted institutions. Cool palettes are the natural habitat of professional, corporate and productivity design.",
    body: [
      "Cool colors occupy the blue-to-violet arc of the color wheel, encompassing blues, teals, greens and violets. Unlike warm colors that advance visually, cool colors recede, creating a sense of space, depth and calm. This optical property makes cool palettes ideal for interfaces that should feel spacious, focused and non-threatening. Psychologically, cool colors lower heart rate, reduce anxiety and promote concentration — which is why hospitals, banks and airlines all favor cool palettes in their environments and branding.",
      "The cool palette family offers remarkable variety within its blue-green-violet range. Sky blue (#87CEEB) and powder blue (#B0E0E6) feel open and optimistic. Navy (#1E3A5F) and slate (#64748B) communicate authority and professionalism. Teal (#0D9488) bridges cool calm with fresh energy. Violet (#7C3AED) adds creative dimension to the cool spectrum. Cool greys (slate family) provide the essential neutral foundation. The most effective cool palettes combine two to three of these hues with a strict neutral base, creating environments that feel focused and purposeful.",
      "Cool palettes dominate professional digital design for compelling reasons. They reduce visual fatigue during extended use, they communicate trust without effort, and they provide excellent contrast for data visualization and text readability. Financial applications, healthcare platforms, productivity tools and enterprise software almost universally favor cool palettes because they support extended focus without emotional distraction. The challenge is preventing cool palettes from feeling cold or impersonal — a single warm accent (gold, coral or amber) solves this instantly.",
      "For implementation, cool palettes benefit from consistent temperature throughout. Mixing warm and cool greys, or combining blue-tinted and green-tinted elements, creates subtle discord that users sense even if they cannot identify it. Choose one cool family (blue-based, green-based or violet-based) and commit to it across all elements. Use the lightest tints for backgrounds, mid-tones for surfaces and borders, and the deepest shades for text and emphasis. This systematic approach creates the clean, professional consistency that makes cool palettes feel trustworthy and well-crafted.",
    ],
    char: [
      "Blues, teals, violets and cool greys",
      "Calm, focused, trustworthy mood",
      "Standard for professional and SaaS design",
    ],
    faqs: [
      { q: "What colors are considered cool?", a: "Cool colors are blues, teals, greens and violets, plus the greyish neutrals that carry their blue cast." },
      { q: "What is a cool color palette?", a: "A cool palette combines navy, sky blue, teal and slate grey — often with white for clarity." },
      { q: "Why do companies choose cool palettes?", a: "Cool colors signal stability, trust and professionalism, which is why finance, tech and healthcare favor them." },
      { q: "How do I warm up a cool palette?", a: "Add a single warm accent — gold, coral or amber — which stands out sharply against cool colors." },
    ],
  },
  neutral: {
    title: "Neutral",
    seedHue: 40,
    intro:
      "Neutral palettes are built from greys, beiges, whites and blacks — color's quiet foundation. They create sophisticated, timeless designs where content and typography rule. Neutral palettes are the most versatile base in design.",
    body: [
      "Neutral palettes represent design at its most disciplined — the art of creating visual interest and hierarchy without relying on hue. Greys, beiges, whites, creams and blacks form a system where contrast, lightness and texture replace color as the primary design tools. This approach demands precision in typography, spacing and proportion, but rewards that precision with timeless, versatile designs that never feel dated or trendy. The most enduring brands in the world — from The New York Times to Muji — have built their identities on neutral foundations.",
      "The strength of neutral palettes is their complete compatibility with any accent color. Because neutrals carry minimal chromatic information, they do not compete with or influence the colors placed against them. A neutral grey background makes a blue accent feel blue, a green accent feel green, and a gold accent feel gold, without any of the undertone shifts that colored backgrounds create. This makes neutral palettes ideal design systems that need to accommodate varied content types, seasonal campaigns or evolving brand colors without requiring a complete redesign.",
      "Not all neutrals are created equal, and the choice between cool and warm neutral families defines the personality of a neutral palette. Cool neutrals (slate-based: #CBD5E1, #94A3B8, #475569) feel technical, modern and precise — the natural choice for technology, finance and professional services. Warm neutrals (stone-based: #D6D3D1, #A8A29E, #57534E) feel organic, editorial and refined — ideal for publishing, fashion and lifestyle brands. Mixing cool and warm neutrals within a single design creates subtle visual tension that undermines the palette's calm authority.",
      "Implementing a neutral palette effectively requires building a complete lightness scale. Start with your base white and base black, then create six to eight intermediate values that map to specific UI roles: page background, surface, elevated surface, border, disabled text, secondary text, primary text and emphasis. This systematic approach ensures every element in the interface has a defined visual weight and position in the hierarchy. Without this structure, neutral palettes can feel flat and undifferentiated. With it, they create sophisticated depth that rivals any colorful design system.",
    ],
    char: [
      "Greys, beiges, whites and black",
      "Timeless and sophisticated",
      "Perfect base for one accent color",
    ],
    faqs: [
      { q: "What is a neutral color palette?", a: "A neutral palette uses greys, beiges, whites, creams and blacks — hues with little saturation that anchor any design." },
      { q: "What HEX codes are neutral?", a: "Neutral codes include slate #64748B, stone #78716C, cream #FFFDD0 and charcoal #36454F." },
      { q: "Why use a neutral palette?", a: "Neutrals are timeless, let content shine and make a single accent color dramatically more effective." },
      { q: "How do I avoid a dull neutral design?", a: "Vary the lightness of neutrals for depth, choose warm or cool grey families deliberately, and add texture and typography." },
    ],
  },
  dark: {
    title: "Dark",
    seedHue: 250,
    intro:
      "Dark palettes anchor design in blacks, charcoals and deep navy, letting colors glow against them. They feel premium, dramatic and modern — the default aesthetic of product launches, gaming, cinema and late-night productivity apps.",
    body: [
      "Dark palettes have evolved from a niche preference to the dominant design paradigm. The rise of dark mode across iOS, Android, Windows and major applications has made dark backgrounds the default for millions of users. This shift reflects both practical benefits — reduced eye strain in low light, battery savings on OLED screens, and reduced glare — and aesthetic preferences. Dark surfaces create a cinematic, immersive quality that makes content feel premium and important. Product launches, streaming platforms and gaming interfaces all use dark palettes to create dramatic, focused experiences.",
      "The foundation of an effective dark palette is layered depth. Pure black (#000000) should be reserved for typography and fine details; large surfaces benefit from slightly lifted dark tones. Near-black (#0B0B0F) serves as the base surface, slightly lighter charcoal (#16161D) creates card and elevated surfaces, and medium grey (#71717A) provides secondary text and subtle borders. This layering creates visual hierarchy within the dark palette, preventing the flat, depthless appearance that makes dark designs feel amateur. Every elevation change should have a corresponding lightness shift.",
      "Dark palettes make colored accents glow with extraordinary vibrancy. Neon cyan, electric violet, vivid green and hot pink all appear more luminous against dark backgrounds than they ever could on white. This is because dark surfaces absorb surrounding light, allowing accent colors to appear as if they are self-illuminated. This effect makes dark palettes ideal for gaming interfaces, music platforms, data visualization and any context where colorful elements need to command attention. The key is restraint — too many glowing accents create visual chaos rather than focused drama.",
      "The dark palette trend has created new design considerations around contrast and readability. Light grey text (#A1A1AA or #D4D4D8) on dark backgrounds reduces the harsh contrast of pure white on black, making extended reading more comfortable. Accent colors need to maintain sufficient contrast in both directions — visible on dark backgrounds while remaining accessible for colorblind users. Successful dark-mode brands like Linear, Arc Browser and Spotify demonstrate that dark palettes can feel both premium and highly functional when implemented with systematic attention to contrast, hierarchy and color temperature.",
    ],
    char: [
      "Charcoal, black and deep navy surfaces",
      "Bright accents that glow on dark",
      "Premium, immersive mood",
    ],
    faqs: [
      { q: "What is a dark color palette?", a: "A dark palette uses black, charcoal and deep navy surfaces with lighter text and vivid accents that stand out against them." },
      { q: "Is black or navy better for dark mode?", a: "Most designers prefer charcoal or navy (#0F172A) over pure black — they reduce eye strain and look richer on screen." },
      { q: "What colors work on dark backgrounds?", a: "Light greys for text and vivid accents — magenta, cyan, lime and gold — which glow beautifully on dark surfaces." },
      { q: "Why are dark themes so popular?", a: "Dark themes feel premium and cinematic, reduce eye strain in low light, and make colorful content visually pop." },
    ],
  },
  light: {
    title: "Light",
    seedHue: 210,
    intro:
      "Light palettes are airy, bright and open — whites, creams, soft greys and pale tints. They make interfaces feel clean and spacious, perfect for content-heavy sites, product photography and anything that should feel approachable.",
    body: [
      "Light palettes represent the foundation of most web design — bright, open backgrounds that prioritize readability and content clarity. The human visual system processes light backgrounds more efficiently than dark ones in well-lit environments, which is why light palettes remain the default for the majority of websites and applications. Psychologically, light colors create feelings of openness, cleanliness and optimism. They simulate the brightness of daylight, creating environments that feel fresh and energizing rather than enclosed or dramatic.",
      "The light palette spectrum extends well beyond pure white. Soft greys (#F3F4F6, #E5E7EB) create gentle surface differentiation without visual weight. Cream and ivory (#FFFFF0, #FFF8F0) add warmth that reduces the clinical feel of pure white. Pale tints of any color — barely-there blue, whisper-soft green, hint of lavender — can serve as backgrounds that carry subtle brand personality without interfering with content readability. The most sophisticated light palettes layer multiple near-white values to create depth through subtle contrast rather than color.",
      "Light palettes excel in content-heavy contexts where reading comfort and visual clarity are paramount. News sites, documentation platforms, ecommerce product pages and educational content all benefit from light backgrounds that keep the focus on information. The challenge is preventing light palettes from feeling sterile or empty. Strong typography, generous whitespace, high-quality imagery and one deliberate accent color transform a 'plain white page' into a sophisticated design. The difference between boring and elegant is entirely in the execution details.",
      "For implementation, establish a light palette with at least four values: page background (white or near-white), surface (very light grey), elevated surface (slightly lighter or darker grey) and border (medium-light grey). This creates enough hierarchy for complex interfaces without introducing color. Choose between warm and cool grey families to set the overall temperature, and select one accent color for interactive elements. Light palettes pair beautifully with dark text for maximum readability, subtle shadows for depth, and generous padding that lets the lightness breathe.",
    ],
    char: [
      "Whites, creams and pale tints",
      "Clean, spacious, approachable",
      "Great for photography-heavy sites",
    ],
    faqs: [
      { q: "What is a light color palette?", a: "A light palette is built from whites, creams, soft greys and pale tints, creating an open, clean and approachable feel." },
      { q: "What are good light palette HEX codes?", a: "Off-white #FAFAFA, ivory #FFFFF0, powder blue #B0E0E6 and soft grey #F3F4F6 form light, airy palettes." },
      { q: "When should I use a light palette?", a: "Use light palettes for content-heavy sites, product photography, ecommerce and brands that want to feel fresh and open." },
      { q: "How do I add depth to a light palette?", a: "Layer whites with soft greys for surfaces and shadows, and use one medium accent for interactive elements." },
    ],
  },
  aesthetic: {
    title: "Aesthetic",
    seedHue: 300,
    intro:
      "Aesthetic palettes are curated for beauty itself — soft gradients, dusty tones, pastel-violet blends and retro-futuristic touches. Popular on social-first brands, Pinterest-style mood boards and Gen-Z products, they prioritize vibe over convention.",
    body: [
      "The 'aesthetic' color palette represents a distinctly contemporary approach to color selection — one driven by mood, emotion and visual pleasure rather than traditional color theory rules. Aesthetic palettes prioritize how colors make you feel over how they technically relate to each other on the color wheel. They blend dusty pinks, muted lavenders, warm creams and soft peaches into compositions that feel intentionally curated, like a mood board or a carefully filtered photograph. This approach reflects the influence of social media platforms where visual beauty is the primary currency.",
      "Aesthetic palettes draw from several overlapping visual movements: the soft pastels of kawaii culture, the dusty tones of film photography, the lavender-and-peach blends of vaporwave art, and the warm, slightly desaturated look of vintage Instagram filters. The common thread is intentional softness — colors that feel slightly faded, dusty or diffused, as if viewed through a gentle lens. Popular aesthetic hex codes include dusty rose (#C4839A), lavender (#C4B5FD), peach (#FFDAB9), cream (#FFF8F0) and muted mauve (#D8BFD8). These colors create an atmosphere of gentle beauty and contemplative calm.",
      "Aesthetic palettes work through emotional resonance rather than logical harmony. They succeed when they create a specific feeling — dreamy, nostalgic, romantic, contemplative or ethereal. This emotional-first approach makes aesthetic palettes particularly effective for social-first brands, digital art platforms, lifestyle content and products targeting audiences who value visual beauty and personal expression. The palettes often incorporate soft gradients that blend multiple aesthetic tones seamlessly, creating the dreamy, otherworldly quality that defines the aesthetic movement.",
      "Building an aesthetic palette requires a curator's eye rather than a theorist's approach. Start with the feeling you want to evoke, then select colors that collectively create that atmosphere. Ensure all colors share a similar level of saturation and lightness — mixing bright, saturated colors with muted pastels breaks the cohesive mood. Add a cream or soft white for backgrounds, a deeper version of your primary tone for text and hierarchy, and blend the remaining colors through gradients. The result should feel like a complete visual world — a curated atmosphere that wraps the entire user experience in consistent beauty.",
    ],
    char: [
      "Dusty pinks, lavender, peach and cream",
      "Soft gradients and dreamy blends",
      "Social-first, mood-driven aesthetic",
    ],
    faqs: [
      { q: "What is an aesthetic color palette?", a: "An aesthetic palette prioritizes mood and beauty — dusty pinks, lavender, peach, cream and soft gradients that feel curated." },
      { q: "What HEX codes are aesthetic?", a: "Popular aesthetic codes include dusty rose #C4839A, lavender #C4B5FD, peach #FFDAB9 and cream #FFF8F0." },
      { q: "Where are aesthetic palettes used?", a: "Social media brands, digital art, mood boards, Gen-Z products and lifestyle creators use aesthetic color schemes." },
      { q: "How do I build an aesthetic palette?", a: "Choose muted, dusty tones rather than saturated ones, add a cream or soft base and blend them with gentle gradients." },
    ],
  },
};

export function styleContent(slug: string): StyleContent | null {
  return STYLE_CONTENT[slug] ?? null;
}

/* ------------------------------------------------------------------ */
/* Industry content — keyed by industry slug                            */
/* ------------------------------------------------------------------ */

export type IndustryRole = {
  role: string;
  hex: string;
  purpose: string;
};

export type IndustryContent = {
  title: string;
  tagline: string;
  intro: string;
  body: string[];
  roles: IndustryRole[];
  rationale: string[];
  accessibility: string;
  faqs: { q: string; a: string }[];
};

const BASE_INDUSTRY_CONTENT: Record<string, IndustryContent> = {
  website: {
    title: "Website",
    tagline: "General web design color palettes that convert",
    intro:
      "A great website palette balances brand personality, readability and conversion. The recipe is consistent: a strong primary for actions, a darker shade for hover states, a neutral base for content, and one accent used sparingly.",
    body: [
      "Color psychology plays a foundational role in how visitors perceive a website within milliseconds of landing on a page. Blue, the most widely used primary color across the web, triggers feelings of trust, dependability and professionalism — which is why major tech companies, social platforms and financial institutions have built their entire identities around it. Red and orange, by contrast, create urgency and energy, making them ideal for call-to-action buttons and promotional banners. Understanding these psychological triggers is the difference between a site that converts and one that simply looks nice.",
      "Real-world website design demonstrates that the most effective palettes are deliberately restrained. Leading e-commerce platforms use clean whites and greys to let product imagery speak, reserving a single saturated hue for the Add to Cart button. Leading SaaS dashboards rely on indigo or blue primaries with emerald success states to communicate reliability and progress. Even the most colorful creative agency sites typically anchor on one bold accent against a neutral base — proving that restraint, not saturation, is the key to lasting visual impact.",
      "The technical side of color on the web demands careful attention to contrast ratios and rendering consistency. WCAG 2.1 guidelines require a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text, ensuring readability for users with visual impairments. Testing your palette against these standards is not optional — it is a legal requirement in many jurisdictions and a moral imperative for inclusive design. Tools like contrast checkers and color-blindness simulators help verify that your palette works for everyone, not just users with typical vision.",
      "Beyond aesthetics, color directly impacts conversion rates and user experience metrics. A/B tests across industries consistently show that high-contrast CTA buttons outperform low-contrast alternatives by 20-30%. The strategic use of color hierarchy guides the eye through a page — from headline to value proposition to action button — without requiring the user to think about navigation. Savvy designers use color not as decoration but as a silent conductor, orchestrating the user journey from first impression to final conversion.",
      "When building a website palette, start with accessibility and end with personality. Choose a primary that reflects your brand, a neutral system for content, and one accent reserved exclusively for interactive elements. Test every combination against WCAG standards, verify it renders well on both light and dark backgrounds, and ensure it communicates the right emotion for your audience. A well-crafted website palette is not just beautiful — it is functional, inclusive and conversion-optimized."
    ],
    roles: [
      { role: "Primary", hex: "2563EB", purpose: "Buttons, links and primary actions" },
      { role: "Primary hover", hex: "1D4ED8", purpose: "Feedback on interactive states" },
      { role: "Accent", hex: "F59E0B", purpose: "Highlights, badges and secondary emphasis" },
      { role: "Background", hex: "F8FAFC", purpose: "Main page surface" },
      { role: "Surface", hex: "FFFFFF", purpose: "Cards, modals and elevated panels" },
      { role: "Text", hex: "0F172A", purpose: "Body copy and headings" },
      { role: "Success", hex: "16A34A", purpose: "Confirmations and positive states" },
      { role: "Warning", hex: "D97706", purpose: "Cautionary notices" },
      { role: "Error", hex: "DC2626", purpose: "Errors and destructive actions" },
    ],
    rationale: [
      "Blue primaries convert because users associate them with trust; amber accents draw the eye to secondary offers without competing with the main CTA.",
      "The near-white background keeps contrast high for text while the white surface layer separates cards from the page.",
      "Dark slate text on light surfaces comfortably exceeds WCAG AA for both normal and large text.",
    ],
    accessibility:
      "Primary blue (#2563EB) on white passes WCAG AA for large text (4.9:1); for normal body text use the darker #1D4ED8 (6.7:1). Text on the background (#F8FAFC) at #0F172A exceeds AAA. Never use amber for body text.",
    faqs: [
      { q: "What is the best color palette for a website?", a: "A proven website palette is blue primary (#2563EB), amber accent (#F59E0B), near-white background (#F8FAFC) and dark slate text (#0F172A)." },
      { q: "How many colors should a website have?", a: "Four to six: a primary, a hover variant, a neutral background, dark text and one or two accents. More colors dilute the brand." },
      { q: "Why is blue the default website color?", a: "Blue reads as trustworthy and stable, and it offers reliable contrast for buttons — the reason most conversion-optimized sites use it." },
    ],
  },
  saas: {
    title: "SaaS",
    tagline: "Clean, credible palettes for software products",
    intro:
      "SaaS palettes need to feel credible and current while keeping the interface scannable. Indigo and violet primaries with clean neutrals define the modern SaaS look, giving products a confident, distinct identity in a crowded market.",
    body: [
      "The SaaS industry has undergone a dramatic color evolution over the past decade. Early software products leaned on corporate blue and grey — safe choices that signaled stability but created an ocean of indistinguishable brands. Today, leading SaaS companies differentiate with indigo, violet and even teal primaries that feel fresh while maintaining the trust association that software buyers demand. This shift reflects a broader trend: SaaS products are no longer just tools but experiences, and color is the fastest way to signal that your product feels modern.",
      "Color psychology in SaaS is uniquely tied to user confidence and retention. Users interact with software products for hours daily, meaning aggressive or oversaturated colors cause visual fatigue and frustration. The most successful SaaS palettes use calm, cool-toned primaries paired with generous whitespace and neutral surfaces. Green and emerald accents communicate success and progress — critical in dashboards where users need immediate visual confirmation that actions completed. Major enterprise platforms have mastered this formula: a trustworthy primary, one positive accent, and a neutral system that recedes into the background.",
      "Accessibility in SaaS design is non-negotiable. Software interfaces contain dense data, complex navigation and critical status indicators that must be readable at a glance. The Web Content Accessibility Guidelines require specific contrast ratios, and SaaS products that fail these standards risk alienating users and facing legal exposure. Dark text on light surfaces should exceed 7:1 contrast, status colors like red and green must never be the sole indicator of meaning, and interactive elements need clear focus states. Forward-thinking SaaS teams test with screen readers and color-blindness simulators as part of their standard QA process.",
      "The best SaaS color systems are built as design tokens — named, reusable values that scale across product surfaces. A primary token generates hover, active and disabled variants; neutral tokens create a consistent hierarchy from background to text; and semantic tokens map to success, warning and error states. This systematic approach ensures that as the product grows, color remains consistent across every screen, component and marketing touchpoint. It also makes dark mode implementation straightforward, since token values can be swapped without rewriting component styles.",
      "Building a SaaS palette that converts starts with defining your brand personality: are you the serious enterprise tool or the approachable startup? Choose a primary that answers that question, build a neutral system for daily use, and reserve one accent for the actions that matter most — signup, upgrade, success. Then test it relentlessly: verify contrast ratios, check rendering across devices, and validate that your palette communicates the right emotion during a 30-minute user session, not just the first 30 seconds."
    ],
    roles: [
      { role: "Primary", hex: "4F46E5", purpose: "Primary actions and brand moments" },
      { role: "Primary hover", hex: "4338CA", purpose: "Interactive feedback" },
      { role: "Accent", hex: "10B981", purpose: "Success signals and highlights" },
      { role: "Background", hex: "F9FAFB", purpose: "App surfaces" },
      { role: "Surface", hex: "FFFFFF", purpose: "Panels, tables and cards" },
      { role: "Text", hex: "111827", purpose: "Primary copy" },
      { role: "Muted text", hex: "6B7280", purpose: "Secondary and tertiary copy" },
      { role: "Border", hex: "E5E7EB", purpose: "Structure and dividers" },
      { role: "Error", hex: "DC2626", purpose: "Validation and destructive actions" },
    ],
    rationale: [
      "Indigo has replaced blue as the SaaS primary because it feels more modern and distinctive while keeping the trust association.",
      "Emerald accents signal success — the most important positive state in a software product — without fighting the primary.",
      "Grey borders and muted text create hierarchy so dashboards stay readable at a glance.",
    ],
    accessibility:
      "Indigo (#4F46E5) on white reaches 6.3:1, passing WCAG AA and AAA for large text. Muted grey (#6B7280) is 4.8:1 — AA for normal text but avoid it for small captions. Error red (#DC2626) on white is 4.5:1, exactly AA.",
    faqs: [
      { q: "What is a good SaaS color palette?", a: "A modern SaaS palette: indigo primary (#4F46E5), emerald accent (#10B981), white surfaces, grey borders (#E5E7EB) and dark text (#111827)." },
      { q: "Why do SaaS products use indigo?", a: "Indigo keeps the trust of blue but feels more current and distinctive — the signature of modern software branding." },
      { q: "How important are neutrals in SaaS design?", a: "Crucial. Borders, backgrounds and text greys define the interface structure; the primary color only needs to appear where action happens." },
    ],
  },
  startup: {
    title: "Startup",
    tagline: "Bold, energetic palettes for young brands",
    intro:
      "Startup palettes are bold and energetic — designed to be remembered. A vivid signature color, a dark base and one contrasting accent create identities that stand out in app stores, social feeds and pitch decks.",
    body: [
      "For startups, color is often the single most memorable element of a brand — and the most cost-effective. A distinctive primary color can become instantly recognizable in a crowded market, the way vibrant purple signals creative software or electric green communicates fintech innovation. Unlike established enterprises that can rely on name recognition, startups need their color to do the heavy lifting of brand recall. The psychology is clear: bold, saturated hues trigger stronger emotional memory than muted alternatives, making them ideal for brands that need to be remembered after a single encounter.",
      "The startup color landscape has shifted away from the safe blues that dominated tech for a generation. Today's most recognizable young brands embrace rose, coral, violet and amber primaries that feel energetic and distinctive. Major venture-backed companies have proven that unconventional colors do not undermine credibility — they enhance memorability. The key is balance: a vivid primary paired with disciplined neutrals and one strategic accent creates a palette that feels confident without appearing amateur. Restraint in the supporting colors makes the primary pop harder.",
      "Startup palettes must work across an expanding set of touchpoints from day one. The same color system needs to function on a landing page, in an app interface, on social media graphics, in pitch deck templates and on merchandise. This demands a palette with clear hierarchy: a primary for brand moments, a neutral system for content, an accent for growth loops like referrals and upgrades, and semantic colors for success and error states. Leading startups build their palettes with this versatility in mind, ensuring every color has a defined role and never appears arbitrarily.",
      "Accessibility often takes a backseat in startup design, which is a critical mistake. Early adopters include people with diverse abilities, and inaccessible color choices can generate negative word-of-mouth at precisely the stage when every user matters. Startup teams should verify that their vivid primaries meet WCAG contrast requirements for text, that status colors are never the sole indicator of meaning, and that dark mode variants maintain readability. These checks take minutes and prevent the reputational damage of launching with exclusionary design.",
      "The ideal startup palette tells a story in three colors: who you are (primary), what you do (accent for key actions) and where you stand (neutrals for everything else). Choose a primary that is ownable in your category, build your neutral system for daily use, and reserve your accent for the moments that drive growth. Then pressure-test it: does it look distinctive in a screenshot? Does it render well on mobile? Does it feel right after an hour of use? The answers to these questions determine whether your palette becomes an asset or a limitation."
    ],
    roles: [
      { role: "Primary", hex: "F43F5E", purpose: "Signature color and main CTAs" },
      { role: "Primary dark", hex: "BE123C", purpose: "Hover and depth" },
      { role: "Accent", hex: "F59E0B", purpose: "Badges, offers and energy" },
      { role: "Background", hex: "FFFFFF", purpose: "Clean app surfaces" },
      { role: "Surface", hex: "FFF1F2", purpose: "Tinted brand surfaces" },
      { role: "Text", hex: "1C1917", purpose: "Headings and body" },
      { role: "Muted", hex: "78716C", purpose: "Secondary text" },
      { role: "Success", hex: "10B981", purpose: "Growth and positive states" },
      { role: "Border", hex: "F5F5F4", purpose: "Structural lines" },
    ],
    rationale: [
      "Rose-red primaries are memorable and emotional, helping young brands cut through a blue-dominated tech landscape.",
      "Tinted surfaces (rose at 3% lightness lift) give the app a branded feel without sacrificing readability.",
      "An amber accent adds warmth and urgency for growth loops — referrals, streaks and offers.",
    ],
    accessibility:
      "Rose (#F43F5E) on white is 4.6:1 — WCAG AA for normal text. For small text on rose backgrounds, use white (4.6:1 passes AA). Amber (#F59E0B) must never carry text; pair it with dark text (#1C1917) at 8.9:1.",
    faqs: [
      { q: "What is a good startup color palette?", a: "Startups do well with a vivid signature primary (rose #F43F5E), a dark neutral text color, white surfaces and one warm accent." },
      { q: "Should startups avoid blue?", a: "Not necessarily, but avoiding the blue cliché helps young brands be remembered. Vivid purples, rose and orange stand out more." },
      { q: "How many brand colors does a startup need?", a: "Three: a primary, a secondary/neutral and an accent. Extra colors can be derived (shades, tints) from those three." },
    ],
  },
  ecommerce: {
    title: "Ecommerce",
    tagline: "Conversion-focused palettes for online stores",
    intro:
      "Ecommerce palettes put products first and CTAs second. Clean whites let product photography shine, while a single high-contrast accent — often orange, red or emerald — drives Add to Cart actions without distracting from the merchandise.",
    body: [
      "In ecommerce, color is a conversion tool first and a brand expression second. The science behind this is well-documented: warm-colored CTA buttons — orange, red and green — consistently outperform neutral alternatives in A/B testing across virtually every product category. The reason is rooted in color psychology: warm hues create urgency and draw the eye, while cool backgrounds recede, ensuring the action button is the visual destination. Major online retailers have refined this formula over decades, and the pattern holds: a clean, product-focused background with one high-contrast CTA is the most reliable conversion architecture in digital commerce.",
      "Product photography is the true hero of any ecommerce page, and color choice directly impacts how products are perceived. White and near-white backgrounds are the industry standard because they render product colors accurately and create a sense of cleanliness and professionalism. Leading fashion retailers use warm off-whites to add a premium quality to product imagery, while electronics platforms prefer cooler whites that emphasize precision and technology. The background color is not just aesthetic — it is functional, affecting how customers evaluate the products themselves.",
      "Color psychology in ecommerce extends beyond the CTA to the entire shopping experience. Green signals safety, savings and positive confirmation — the reason in-stock indicators, discount badges and price reductions all leverage green tones. Red creates urgency for limited-time offers and flash sales, triggering the fear-of-missing-out response that drives impulse purchases. Grey and muted tones are strategically used for secondary information like shipping details and product specifications, creating a clear visual hierarchy that guides the customer from discovery to purchase.",
      "Accessibility in ecommerce is both a legal requirement and a business advantage. Online stores are public accommodations under ADA guidelines, and inaccessible color choices can result in lawsuits — major retailers have faced significant legal action for failing to meet WCAG contrast standards. Beyond compliance, accessible design expands your customer base: approximately 8% of men and 0.5% of women have some form of color vision deficiency. Testing your palette with color-blindness simulators and verifying contrast ratios ensures every customer can navigate your store and complete purchases.",
      "The most effective ecommerce palettes follow a proven structure: clean white or off-white backgrounds, dark charcoal text for readability, one high-contrast CTA color (orange or green being the most reliable), green for positive states like in-stock and savings, and red reserved for urgency signals and sale indicators. This system works because it leverages universal color associations while maintaining the visual clarity that product-focused shopping demands. Every color earns its place by serving a conversion or communication function — decoration is the enemy of commerce."
    ],
    roles: [
      { role: "Primary CTA", hex: "EA580C", purpose: "Add to cart and checkout" },
      { role: "Secondary", hex: "0F172A", purpose: "Secondary actions and text" },
      { role: "Accent", hex: "16A34A", purpose: "In-stock, prices and savings" },
      { role: "Background", hex: "FFFFFF", purpose: "Product-first surfaces" },
      { role: "Surface", hex: "F8FAFC", purpose: "Cards and filters" },
      { role: "Text", hex: "111827", purpose: "Product names and copy" },
      { role: "Muted", hex: "6B7280", purpose: "Prices struck-through, meta" },
      { role: "Sale", hex: "DC2626", purpose: "Discounts and urgency" },
      { role: "Border", hex: "E5E7EB", purpose: "Product grid structure" },
    ],
    rationale: [
      "White backgrounds keep product photography pure and speed up perception of a clean store.",
      "Orange CTAs outperform neutral buttons in commerce because they contrast with white and draw the eye to the action.",
      "Green prices and stock indicators are read instantly as 'good', reinforcing purchase confidence.",
    ],
    accessibility:
      "Orange (#EA580C) on white is 3.6:1 — WCAG AA for large text only, so use white text at 16px+ or dark text on tinted buttons. Green sale text (#16A34A) is 3.7:1; use #15803D (4.8:1) for small text.",
    faqs: [
      { q: "What is the best ecommerce color palette?", a: "White backgrounds, dark charcoal text, an orange or emerald CTA and one sale red — the classic conversion-focused store palette." },
      { q: "What color should an Add to Cart button be?", a: "Orange, red or green — colors that contrast with the page background and have proven conversion psychology behind them." },
      { q: "Why do stores use white backgrounds?", a: "White keeps product photography accurate and distraction-free, which directly supports purchase decisions." },
    ],
  },
  hotel: {
    title: "Hotel",
    tagline: "Warm, premium palettes for hospitality",
    intro:
      "Hotel palettes sell an experience before a room. Deep woods, creams and gold accents create warmth and luxury, while photography-heavy layouts carry the emotional weight. Hospitality color should make visitors feel welcomed and cared for.",
    body: [
      "Hospitality color psychology is uniquely powerful because it triggers sensory expectations — guests literally judge a hotel by its cover before booking a room. Navy and deep blue communicate trust and tranquility, the emotional states most travelers seek when choosing accommodation. Cream and warm beige backgrounds evoke warmth and comfort, subconsciously promising a welcoming physical space. Gold accents signal luxury and premium quality, the visual shorthand for five-star service. Major luxury hotel chains have built their entire color identities around this navy-cream-gold formula, proving its enduring effectiveness in a competitive market.",
      "The hotel booking journey is a high-consideration decision — guests are investing significant money and trusting a brand with their comfort and safety. Color plays a critical role in reducing booking anxiety. Warm, inviting palettes with high-contrast text create a sense of reliability and professionalism. Deep green and teal accents are increasingly popular in boutique and eco-hotel branding, signaling sustainability and a connection to nature. Photography is the emotional driver in hospitality, and the surrounding color must support rather than compete with images of rooms, amenities and destinations.",
      "Accessibility in hospitality design has outsized importance because hotel guests span every demographic and ability level. Older travelers, who represent a significant portion of luxury hotel customers, often have reduced contrast sensitivity and benefit from higher-contrast text and larger font sizes. International guests may include users with color vision deficiencies who rely on clear visual hierarchy rather than color alone to navigate booking flows. Leading hospitality brands ensure their palettes meet WCAG AA standards at minimum, recognizing that an inaccessible booking experience directly impacts revenue.",
      "Color trends in the hotel industry reflect broader shifts in traveler expectations. Boutique hotels are moving toward earthy terracotta, sage green and warm stone palettes that feel organic and destination-specific. Business hotels maintain the classic navy-cream formula that communicates efficiency and reliability. Resort and spa properties lean into soft teals and sandy neutrals that evoke relaxation and nature. The most successful hotel palettes are those that feel authentic to the property's identity rather than following generic hospitality color conventions.",
      "Building a hotel palette starts with understanding your guest persona and property positioning. A luxury urban hotel demands navy, cream and gold — the language of premium hospitality. A beach resort benefits from soft teals, sandy neutrals and coral accents that evoke its physical environment. A boutique property might embrace earthy terracotta and sage for a distinctive, Instagram-worthy identity. Whatever the direction, the palette must support photography, maintain readability for booking forms and communicate the emotional promise of the stay."
    ],
    roles: [
      { role: "Primary", hex: "1E3A5F", purpose: "Brand navy for headers and depth" },
      { role: "Secondary", hex: "8A6D13", purpose: "Gold accents for premium touches" },
      { role: "Accent", hex: "C9A227", purpose: "Stars, highlights and luxury details" },
      { role: "Background", hex: "F8F4EC", purpose: "Warm, welcoming surfaces" },
      { role: "Surface", hex: "FFFFFF", purpose: "Cards and booking widgets" },
      { role: "Text", hex: "292524", purpose: "Primary copy" },
      { role: "Muted", hex: "78716C", purpose: "Meta and room details" },
      { role: "Success", hex: "15803D", purpose: "Availability and confirmations" },
      { role: "Error", hex: "B91C1C", purpose: "Booking errors" },
    ],
    rationale: [
      "Navy instills confidence for a high-consideration booking decision while remaining elegant.",
      "Warm cream backgrounds photograph beautifully and feel more welcoming than clinical white.",
      "Gold is used deliberately — stars, trust signals and luxury accents — so it reads as premium, not gaudy.",
    ],
    accessibility:
      "Navy (#1E3A5F) on cream (#F8F4EC) is 9.4:1 — WCAG AAA. Gold accents must be paired with dark text (gold on white is only 2.2:1). Use #8A6D13 (4.5:1) for gold-tinted text.",
    faqs: [
      { q: "What is a good hotel color palette?", a: "Navy (#1E3A5F), cream (#F8F4EC), gold (#C9A227) and charcoal text create a warm, premium hospitality palette." },
      { q: "Why do hotels use navy and gold?", a: "Navy projects trustworthiness and calm; gold adds perceived luxury. Together they create the classic premium hotel identity." },
      { q: "Should hotel sites use dark or light palettes?", a: "Mostly light with warm tones — photography is the star. Dark navy appears in headers and footers for depth." },
    ],
  },
  restaurant: {
    title: "Restaurant",
    tagline: "Appetite-friendly palettes for food brands",
    intro:
      "Restaurant palettes are built around appetite. Warm reds, oranges and browns stimulate hunger, while cream backgrounds keep menus and food photography fresh. The goal is food that looks delicious and branding that feels like the venue.",
    body: [
      "The relationship between color and appetite is one of the most studied phenomena in food psychology. Warm reds, oranges and yellows are proven appetite triggers — they stimulate the autonomic nervous system, increase heart rate slightly and create the physiological sensation of hunger. This is not coincidence: it is evolutionary biology. Fast food chains, fine dining establishments and food delivery platforms all leverage this science, clustering around warm hues that make viewers literally hungry. The most successful restaurant palettes harness this biological response while maintaining the sophistication that modern diners expect.",
      "Color in restaurant branding extends far beyond the appetite trigger. The surrounding palette communicates the dining experience itself: deep burgundy and charcoal signal fine dining and evening elegance, while bright orange and red suggest casual, fast-paced environments. Earthy browns and sage greens communicate farm-to-table freshness and artisanal quality — the visual language of the organic food movement. Leading restaurant brands understand that their palette must match the physical dining experience, creating a seamless transition from screen to table.",
      "Food photography is the most powerful marketing asset a restaurant owns, and the background color directly affects how appetizing food appears on screen. Warm cream and off-white backgrounds enhance the richness of food tones, making dishes look more inviting than stark white, which can wash out warm food colors. Dark backgrounds — deep navy, charcoal and espresso — create dramatic, editorial-quality food photography that signals premium dining. Major food publications and top restaurant websites have converged on these two approaches, proving that the background color is as important as the food itself.",
      "Accessibility in restaurant design has practical implications beyond compliance. Online ordering platforms must be usable by all customers, including those with visual impairments who rely on clear text contrast to read menus and complete orders. Color-blind users need additional visual cues beyond color to distinguish menu categories, spice levels and dietary information. Leading food delivery platforms have invested in accessible design because they recognize that every excluded user represents lost revenue — and in the competitive food delivery market, accessibility is a business advantage.",
      "The most effective restaurant palettes follow the appetite-science framework: warm primary colors (orange, red or amber) for brand identity and CTAs, cream or warm neutral backgrounds that enhance food photography, dark text for menu readability, and earthy accent tones that communicate ingredient quality. This system works across every restaurant category because it aligns with universal human responses to color and food. The specific shade and saturation communicate the restaurant's positioning — a bright coral says casual and fun, while a deep burgundy says refined and intimate."
    ],
    roles: [
      { role: "Primary", hex: "C2410C", purpose: "Brand orange for menus and CTAs" },
      { role: "Secondary", hex: "7F1D1D", purpose: "Deep red for warmth and depth" },
      { role: "Accent", hex: "D9A441", purpose: "Butter-gold highlights" },
      { role: "Background", hex: "FFFBEB", purpose: "Warm cream surfaces" },
      { role: "Surface", hex: "FFFFFF", purpose: "Menu cards and order widgets" },
      { role: "Text", hex: "1C1917", purpose: "Menu copy" },
      { role: "Muted", hex: "78716C", purpose: "Prices and descriptions" },
      { role: "Success", hex: "15803D", purpose: "Open/available states" },
      { role: "Error", hex: "B91C1C", purpose: "Unavailable dishes" },
    ],
    rationale: [
      "Warm oranges and reds are proven appetite triggers — the physiological reason food brands cluster around them.",
      "Cream backgrounds keep food photography warm and rich compared with cold white.",
      "Butter-gold accents elevate presentation, echoing fresh ingredients and craft.",
    ],
    accessibility:
      "Orange (#C2410C) on cream (#FFFBEB) is 5.3:1 — WCAG AA for normal text. Deep red (#7F1D1D) on cream is 8.6:1 (AAA). Avoid gold (#D9A441) for text; pair with dark brown at 7.5:1.",
    faqs: [
      { q: "What is the best restaurant color palette?", a: "Warm orange (#C2410C), deep red (#7F1D1D), butter-gold accents and cream backgrounds form an appetite-friendly palette." },
      { q: "Why do food brands use red and orange?", a: "Warm hues stimulate appetite and urgency — reds and oranges trigger hunger and the desire to act, ideal for ordering." },
      { q: "Should a restaurant site be dark or light?", a: "Light and warm. Cream backgrounds make food photography look fresh; dark mode is reserved for evening, cocktail-style brands." },
    ],
  },
  "real-estate": {
    title: "Real Estate",
    tagline: "Trustworthy palettes for property brands",
    intro:
      "Real-estate palettes balance premium aspiration with trustworthy clarity. Navy, deep greens and greys convey solidity for high-stakes decisions, while whites and warm greys keep listings scannable. The property is always the hero.",
    body: [
      "Real estate is one of the highest-consideration purchases most consumers will ever make, and color psychology plays a decisive role in building the trust required for such significant financial decisions. Navy blue is the dominant color in the industry for a reason: it triggers feelings of stability, security and professionalism — exactly the emotions buyers need when committing to a mortgage. Major real estate brokerages have built their identities around navy and deep green precisely because these colors project the institutional reliability that makes buyers feel safe. The palette is not decoration — it is a trust signal.",
      "Property listing pages present a unique design challenge: the color palette must support dozens or hundreds of photographs without competing with them. White and light grey backgrounds are the industry standard because they render property photography accurately and keep the focus on the listing details. Leading real estate platforms use clean grid structures with grey borders and muted text for metadata, ensuring that price, location and square footage are scannable without visual distraction. The color hierarchy is deliberate: property image first, price second, everything else recedes.",
      "Color accents in real estate serve specific functional purposes. Gold and amber tones signal premium or featured listings, creating a visual hierarchy of property value within search results. Green indicates available properties and successful transactions, while red marks price reductions and urgency signals. Deep slate and charcoal create depth in headers and navigation without the harshness of pure black. This functional approach to color ensures that every hue serves a communication purpose, which is critical in an industry where clarity and trust directly impact conversion rates.",
      "Accessibility in real estate design has direct revenue implications. Property search is a universal activity — buyers span every age, ability and demographic. Listing pages with insufficient text contrast exclude users with visual impairments from accessing property information, which is both a legal liability and a business loss. Color-blind users need additional indicators beyond color to distinguish listing status, price changes and property features. Leading real estate platforms invest in accessible design because they recognize that every excluded user represents potential commission revenue.",
      "The most effective real estate palettes follow a proven formula: navy or deep blue for brand trust, white and light grey for listing surfaces, charcoal or dark slate for text, gold accents for premium features and green for positive status indicators. This palette works because it aligns with buyer psychology — trust, clarity and aspiration — while supporting the photography-heavy nature of property listings. The specific implementation varies by market segment: luxury properties benefit from deeper tones and gold accents, while residential platforms lean toward cleaner, brighter palettes that feel approachable."
    ],
    roles: [
      { role: "Primary", hex: "0F4C81", purpose: "Trust navy for brand and headers" },
      { role: "Secondary", hex: "2F4858", purpose: "Deep slate for depth" },
      { role: "Accent", hex: "C9A227", purpose: "Gold for premium listings" },
      { role: "Background", hex: "FFFFFF", purpose: "Listing surfaces" },
      { role: "Surface", hex: "F4F5F7", purpose: "Cards and filters" },
      { role: "Text", hex: "1F2937", purpose: "Listing copy" },
      { role: "Muted", hex: "6B7280", purpose: "Prices, addresses, meta" },
      { role: "Success", hex: "15803D", purpose: "Available/sold states" },
      { role: "Error", hex: "B91C1C", purpose: "Reduced-price alerts" },
    ],
    rationale: [
      "Navy is the color of property trust — most premium real-estate brands build on it because buyers are making major decisions.",
      "White listing pages maximize photography impact; greys structure the grid without competing.",
      "Gold is reserved for premium or featured listings, creating a clear visual hierarchy of value.",
    ],
    accessibility:
      "Navy (#0F4C81) on white is 10.6:1 — WCAG AAA. Muted grey (#6B7280) is 4.8:1, fine for body text but not for small captions; use #4B5563 (7:1) for address text.",
    faqs: [
      { q: "What is a good real estate color palette?", a: "Navy (#0F4C81), slate (#2F4858), white listing surfaces and gold (#C9A227) accents for premium properties." },
      { q: "Why do real estate brands use navy?", a: "Navy communicates stability and professionalism — exactly what buyers need when making one of their largest financial decisions." },
      { q: "How should a property listing page be colored?", a: "Keep it mostly white with a navy header and grey cards, so photography and pricing (the decisions) stand out." },
    ],
  },
  fashion: {
    title: "Fashion",
    tagline: "Editorial palettes for style brands",
    intro:
      "Fashion palettes are editorial and expressive. Whether minimal beige luxury or bold seasonal color, they let apparel and campaigns feel cinematic. Fashion color tends toward restraint in the frame — palettes, not walls of color.",
    body: [
      "Fashion color operates on a fundamentally different principle than most industries: the palette exists to make the product the hero, not the brand. Black and beige — the foundational colors of high fashion — are deliberately neutral so that garments, campaigns and editorial imagery carry all the visual weight. This is why the most prestigious fashion houses have maintained monochrome identities for decades: the restraint of the brand palette makes every seasonal color story feel explosive by contrast. The psychology is aspirational: neutral palettes signal sophistication and timelessness, the qualities most associated with luxury fashion.",
      "The seasonal color cycle is unique to the fashion industry and profoundly influences consumer perception. Each season brings a curated palette of trending hues — from Pantone's Color of the Year to runway-specific color stories — that shape everything from product design to marketing campaigns. Leading fashion brands master the art of integrating seasonal color into a stable brand identity: the neutral foundation remains constant while accents and campaign colors shift with the calendar. This creates both brand consistency and the freshness that fashion consumers demand.",
      "Warm beige and off-white are the unsung heroes of fashion ecommerce. Unlike stark white, which can make clothing look clinical and unwelcoming, warm neutrals enhance the richness of fabric textures and skin tones. Major fashion retailers use cream and sand tones as their default backgrounds precisely because they create an editorial, premium quality that cold white cannot achieve. This warmth extends to typography choices: dark brown and espresso text on cream backgrounds feels more human and luxurious than black on white, reinforcing the tactile quality that fashion shoppers seek.",
      "Accessibility in fashion design presents unique challenges because the industry prioritizes aesthetic impact. Low-contrast editorial layouts, light grey text on white backgrounds and decorative typography can exclude users with visual impairments from accessing product information and completing purchases. Forward-thinking fashion brands are proving that accessibility and high design are not mutually exclusive: maintaining strong contrast for essential information (prices, sizes, navigation) while using lower contrast for purely decorative elements creates an inclusive experience without sacrificing editorial impact.",
      "The most effective fashion palettes are deliberately minimal: black or deep charcoal for brand authority, warm beige or cream for editorial backgrounds, white for clean product display, gold for luxury accents, and one high-impact color reserved for seasonal campaigns and sale messaging. This restrained system works because it leverages the psychology of luxury — scarcity and restraint — while providing enough flexibility for seasonal storytelling. Every color earns its place through function, not decoration, creating palettes that feel timeless rather than trendy."
    ],
    roles: [
      { role: "Primary", hex: "1A1A1A", purpose: "Editorial black for product shots" },
      { role: "Secondary", hex: "F5F0E6", purpose: "Warm beige backgrounds" },
      { role: "Accent", hex: "C9A227", purpose: "Gold for luxury detailing" },
      { role: "Background", hex: "FFFFFF", purpose: "Catalog surfaces" },
      { role: "Surface", hex: "F5F0E6", purpose: "Campaign panels" },
      { role: "Text", hex: "1A1A1A", purpose: "Copy and product names" },
      { role: "Muted", hex: "8B8B8B", purpose: "Prices and meta" },
      { role: "Sale", hex: "B91C1C", purpose: "Markdowns and urgency" },
      { role: "Border", hex: "E5E5E5", purpose: "Grid structure" },
    ],
    rationale: [
      "Black and beige are the neutral language of high fashion — they make garments the undisputed focus.",
      "Warm beige reads more premium than cold white, echoing showrooms and editorial print.",
      "Gold is reserved for logo, reviews and luxury signals, appearing rarely so it stays precious.",
    ],
    accessibility:
      "Black (#1A1A1A) on white is 16.5:1 — WCAG AAA. Muted grey (#8B8B8B) is 3.5:1; use #4D4D4D (7.6:1) for prices. Never place gold text on white (2.2:1).",
    faqs: [
      { q: "What is the best fashion brand color palette?", a: "Editorial black, warm beige and a gold accent on white — the restrained, premium language of high fashion." },
      { q: "Why do fashion brands use black and beige?", a: "These neutrals make apparel the hero, read as timeless rather than trend-dependent, and signal premium minimalism." },
      { q: "Can fashion brands be colorful?", a: "Yes — seasonal 'color stories' (candy pink, cobalt, emerald) are common. The base remains neutral so color feels intentional." },
    ],
  },
  beauty: {
    title: "Beauty",
    tagline: "Soft, radiant palettes for beauty brands",
    intro:
      "Beauty palettes lean soft and radiant — blush pinks, warm peaches, creams and rose gold. They signal care, luxury and natural glow. Beauty color should feel like a compliment: warm, flattering and reassuringly premium.",
    body: [
      "Beauty color psychology operates on an intimate, emotional level that few other industries can match. Blush pink, the dominant hue in beauty branding, triggers associations with softness, care and femininity — feelings that directly align with the self-care narrative driving the modern beauty market. Rose and peach tones extend this emotional connection, evoking warmth, health and natural radiance. Major beauty conglomerates have built empires on pink palettes because the color creates an immediate emotional response: it feels personal, flattering and aspirational. The psychology is simple — beauty consumers want to feel beautiful, and the palette sets that expectation before a single product is revealed.",
      "The beauty industry's relationship with color extends deeply into product itself, creating a unique design challenge: the palette must complement, not compete with, the actual cosmetics being sold. Warm cream and soft pink backgrounds enhance the richness of makeup swatches and skincare textures, while harsh white backgrounds can wash out subtle blush and nude tones. Leading beauty brands use rose-tinted surfaces and warm neutral backdrops that create a cohesive visual experience — the brand feels like an extension of the product rather than a separate container. This seamless integration of brand color and product color is the signature of sophisticated beauty design.",
      "Rose gold and champagne metallics have become the accent language of premium beauty, signaling luxury without the heaviness of traditional gold. These warm metallics complement the soft pink palette while adding a tactile, jewelry-like quality to packaging and digital interfaces. The trend reflects a broader shift in beauty branding: consumers want products that feel premium but not pretentious, luxurious but accessible. Rose gold bridges this gap perfectly, which is why leading beauty retailers and independent brands alike have adopted it as their primary accent. It photographs beautifully, especially on social media platforms where beauty content thrives.",
      "Accessibility in beauty design is increasingly important as the industry moves digital. Online shoppers cannot physically test products, making accurate color representation and clear product information essential. Low-contrast text on pink backgrounds — a common beauty design pitfall — excludes users with visual impairments from accessing ingredient lists, shade descriptions and reviews. Forward-thinking beauty brands maintain strong contrast for essential text while using softer tones for decorative elements, creating an inclusive experience that respects both aesthetics and usability.",
      "The most effective beauty palettes follow the soft-luxury formula: blush pink for brand identity, rose for CTAs and accents, warm cream for backgrounds, dark charcoal or deep plum for text, and rose gold or champagne for premium touches. This palette works because it creates the emotional environment beauty consumers seek — warmth, care and aspiration — while supporting product photography and maintaining readability. The specific shades within this framework communicate positioning: lighter pinks feel youthful and accessible, while deeper roses and plums signal sophistication and premium quality."
    ],
    roles: [
      { role: "Primary", hex: "F9A8D4", purpose: "Signature blush for brand moments" },
      { role: "Secondary", hex: "FB7185", purpose: "Rose for CTAs and accents" },
      { role: "Accent", hex: "C9A227", purpose: "Rose-gold luxury touches" },
      { role: "Background", hex: "FFF7F9", purpose: "Soft, warm surfaces" },
      { role: "Surface", hex: "FFFFFF", purpose: "Product cards" },
      { role: "Text", hex: "3F3D3E", purpose: "Copy" },
      { role: "Muted", hex: "8B8789", purpose: "Meta and reviews" },
      { role: "Success", hex: "15803D", purpose: "Cruelty-free/stock states" },
      { role: "Error", hex: "B91C1C", purpose: "Errors" },
    ],
    rationale: [
      "Blush and rose tones flatter skin, packaging and product photography simultaneously — a uniquely beauty-brand advantage.",
      "Soft pink backgrounds feel gentle and premium, echoing the textures of cosmetics themselves.",
      "Rose-gold accents reinforce the luxury tier without the weight of full metallic gold.",
    ],
    accessibility:
      "Rose (#FB7185) on white is 3.2:1 — not AA for text. Use dark rose (#BE123C) at 5.7:1 for text, or white text on rose surfaces at 3.2:1 for large text only. Blush (#F9A8D4) is background-only.",
    faqs: [
      { q: "What is the best beauty brand color palette?", a: "Blush (#F9A8D4), rose (#FB7185), warm cream surfaces and rose-gold accents create a soft, premium beauty identity." },
      { q: "Why do beauty brands use pink?", a: "Pink communicates gentleness, femininity and care — while flattering the warm tones in skin and packaging photography." },
      { q: "How can a beauty palette avoid being generic?", a: "Add one unexpected note — a deep plum, sage or terracotta — to differentiate from the sea of identical pinks." },
    ],
  },
  finance: {
    title: "Finance",
    tagline: "Authoritative palettes for financial brands",
    intro:
      "Finance palettes are built on authority and clarity. Navy, deep green and charcoal communicate stability for decisions involving money, while white surfaces and green success states keep dashboards precise. Trust is the product.",
    body: [
      "In finance, color is not merely aesthetic — it is a trust instrument. Navy blue dominates the financial industry because it triggers the deepest associations with stability, security and institutional authority. Major banks, investment platforms and insurance companies have converged on navy precisely because it communicates the one thing financial customers value above all else: that their money is safe. Deep green reinforces this trust with associations of growth, prosperity and fiscal health. The psychology is clear: when customers entrust their finances to a brand, the color palette must project the competence and reliability that justifies that trust.",
      "Financial data visualization demands a color system that prioritizes clarity above all else. Red and green — the universal signals for loss and gain — are the foundational semantic colors in finance, but their use requires careful consideration of color-blind accessibility. Approximately 8% of men have red-green color vision deficiency, meaning traditional stock-ticker coloring is invisible to a significant user base. Leading financial platforms address this by pairing color with directional arrows, numeric indicators and clear labels, ensuring that critical financial information is accessible to all users regardless of color perception.",
      "The financial industry's color evolution reflects the tension between tradition and innovation. Established banks maintain conservative navy and white palettes that project institutional stability. Fintech startups disrupt this convention with brighter primaries — electric blue, violet and even coral — that signal modernity and innovation while maintaining enough seriousness to handle money. The most successful financial brands find the middle ground: palettes that feel current without being frivolous, innovative without being reckless. This balance is the visual equivalent of the financial industry itself — managing risk while pursuing growth.",
      "White and light grey dashboard surfaces are the standard in financial UI design because they create the visual clarity required for complex data interpretation. Dense numerical information, charts and transaction lists need maximum contrast and minimum visual noise. Financial dashboards that use colored backgrounds or low-contrast text create cognitive load that slows decision-making — a critical problem when users are managing investments or reviewing account activity. The best financial UI palettes use white as the primary surface, with strategic color only for interactive elements and status indicators.",
      "Building a finance palette starts with defining your position on the trust-innovation spectrum. Traditional institutions benefit from navy, deep green and gold — the language of established financial authority. Modern fintech brands might embrace electric blue, violet or teal to signal innovation while maintaining enough seriousness to handle money. Whatever the direction, the palette must support dense data visualization, maintain high contrast for readability and never sacrifice accessibility for aesthetics. In finance, a beautiful but inaccessible interface is not just bad design — it is a liability."
    ],
    roles: [
      { role: "Primary", hex: "0B3D5F", purpose: "Trust navy for brand and headers" },
      { role: "Secondary", hex: "14532D", purpose: "Deep green for growth signals" },
      { role: "Accent", hex: "C9A227", purpose: "Gold for premium tiers" },
      { role: "Background", hex: "F8FAFC", purpose: "Dashboard surfaces" },
      { role: "Surface", hex: "FFFFFF", purpose: "Cards and tables" },
      { role: "Text", hex: "0F172A", purpose: "Numbers and copy" },
      { role: "Muted", hex: "64748B", purpose: "Labels and captions" },
      { role: "Success", hex: "16A34A", purpose: "Positive movement" },
      { role: "Error", hex: "DC2626", purpose: "Negative movement and alerts" },
    ],
    rationale: [
      "Navy and deep green communicate the stability customers demand when their money is involved.",
      "Red/green semantics for market movement are universal — always paired with arrows so color isn't the only signal.",
      "White cards on light grey structure dense data dashboards for rapid scanning.",
    ],
    accessibility:
      "Navy (#0B3D5F) on white is 11.8:1 — AAA. For green/red status, never rely on color alone: pair with ▲▼ arrows. Green #16A34A (3.7:1) should be large text; use #15803D (4.8:1) for small.",
    faqs: [
      { q: "What is the best color palette for a finance brand?", a: "Trust navy (#0B3D5F), deep green (#14532D), white dashboard surfaces and gold (#C9A227) for premium tiers." },
      { q: "Why do banks use navy and green?", a: "Both colors signal stability, growth and tradition — the reassurance financial customers need before they commit." },
      { q: "How should financial data be colored?", a: "Use red/green for movement with arrows (never color alone), grey for neutral data and high contrast for the numbers that matter." },
    ],
  },
  healthcare: {
    title: "Healthcare",
    tagline: "Calm, trustworthy palettes for health brands",
    intro:
      "Healthcare palettes calm and reassure. Teal, soft blue and green communicate cleanliness, competence and care — while generous whitespace reduces stress in interfaces users may visit when anxious. Accessible, calm, clear.",
    body: [
      "Healthcare color psychology is uniquely consequential because users are often in vulnerable emotional states — anxious about symptoms, overwhelmed by treatment options or managing chronic conditions. Teal and soft blue dominate healthcare branding because they trigger the deepest physiological calm responses. Studies in environmental psychology have shown that blue-green hues lower heart rate and reduce perceived stress, making them the ideal choice for interfaces that users may interact with during medical anxiety. Leading healthcare systems and telehealth platforms have adopted teal as their primary precisely because it bridges the trust of blue with the healing association of green.",
      "The healthcare industry faces stricter accessibility requirements than almost any other sector, and for good reason: users may include elderly patients with reduced vision, individuals with cognitive disabilities and people experiencing medical emergencies who need information immediately. WCAG compliance is not merely recommended in healthcare — it is often legally mandated under regulations like Section 508 and the Americans with Disabilities Act. Healthcare interfaces must maintain contrast ratios exceeding 7:1 for critical information, use clear visual hierarchy that does not rely on color alone and provide text alternatives for every visual indicator.",
      "White and soft mint backgrounds are the foundation of healthcare UI because they communicate clinical cleanliness without the harsh sterility that can increase patient anxiety. The subtle green tint in mint backgrounds creates a sense of natural healing and wellness that pure white lacks. Major healthcare platforms and electronic health record systems have converged on this soft-mint formula because it balances the clinical precision that medical professionals demand with the calming environment that patients need. Every color choice in healthcare carries emotional weight — a cold, sterile interface can increase anxiety, while a warm, calm one can support healing.",
      "The semantic color system in healthcare is more critical than in most industries. Red must be reserved exclusively for genuine medical alerts and errors — overusing red for non-critical warnings desensitizes users to real emergencies. Green universally signals positive health outcomes, confirmed appointments and successful actions. Amber replaces red for cautionary information, maintaining a clear distinction between warning and danger. This deliberate color semantics ensures that clinicians and patients can instantly assess the severity of information, which can have life-safety implications in emergency contexts.",
      "Building a healthcare palette requires prioritizing calm and clarity above all else. Teal or soft blue for primary identity, soft mint for backgrounds, white for cards and forms, dark teal or charcoal for text and a carefully controlled semantic system where red means genuine urgency. The palette must support long sessions — clinicians may use the interface for eight-hour shifts — making low-saturation colors and generous contrast essential for reducing eye strain. Healthcare is one of the few industries where color choice directly impacts user wellbeing, making thoughtful palette design both a professional obligation and a humanitarian one."
    ],
    roles: [
      { role: "Primary", hex: "0D9488", purpose: "Calm teal for brand and CTAs" },
      { role: "Secondary", hex: "2563EB", purpose: "Blue for trust and information" },
      { role: "Accent", hex: "F59E0B", purpose: "Warm amber for warnings" },
      { role: "Background", hex: "F0FDFA", purpose: "Soft mint surfaces" },
      { role: "Surface", hex: "FFFFFF", purpose: "Cards and forms" },
      { role: "Text", hex: "134E4A", purpose: "Copy" },
      { role: "Muted", hex: "5E6F6C", purpose: "Meta and labels" },
      { role: "Success", hex: "15803D", purpose: "Appointments confirmed" },
      { role: "Error", hex: "B91C1C", purpose: "Medical alerts and errors" },
    ],
    rationale: [
      "Teal's blend of blue (trust) and green (health) is the perfect healthcare primary — calming yet credible.",
      "Soft mint backgrounds reduce visual stress compared with stark white, important for anxious users.",
      "Warm amber is used instead of red for cautions, reserving red for genuine medical alerts.",
    ],
    accessibility:
      "Teal (#0D9488) on white is 3.8:1 — use white text on teal buttons (AA large) or darken to #0F766E (5.1:1). Body text in #134E4A on #F0FDFA is 9.8:1 — AAA.",
    faqs: [
      { q: "What is a good healthcare color palette?", a: "Calm teal (#0D9488), trust blue (#2563EB), soft mint backgrounds (#F0FDFA) and dark teal text (#134E4A)." },
      { q: "Why do healthcare brands use teal and blue?", a: "These colors signal cleanliness, competence and care — the emotional reassurance patients need from medical services." },
      { q: "What colors should healthcare avoid?", a: "Aggressive reds for large surfaces, and low-contrast pastels for text. Accessibility is critical when users may be stressed." },
    ],
  },
  technology: {
    title: "Technology",
    tagline: "Precise, future-forward palettes for tech",
    intro:
      "Technology palettes feel precise and forward-thinking — cool blues, violets and greys with electric accents. They signal innovation and competence, whether for B2B infrastructure, consumer hardware or developer tools.",
    body: [
      "Technology color psychology operates at the intersection of trust and innovation — two emotional states that can seem contradictory but are both essential for tech brands. Blue remains the dominant technology color because it communicates reliability, a critical quality for products that manage data, power infrastructure or handle sensitive operations. However, the technology palette has expanded significantly: violet signals creative innovation, cyan suggests precision and speed, and dark backgrounds evoke the advanced, hardware-grade sophistication that modern tech audiences expect. The most successful tech palettes find the balance between being trustworthy enough for enterprise buyers and innovative enough for early adopters.",
      "Dark themes have become the dominant aesthetic in technology design, driven by both practical and psychological factors. Developers and power users prefer dark interfaces because they reduce eye strain during extended sessions — a significant advantage for products used eight or more hours daily. Psychologically, dark backgrounds with neon accents evoke advanced technology, precision engineering and the sophisticated interfaces of science fiction. Major technology companies, from cloud infrastructure providers to developer tools, have adopted dark-as-default design because it aligns with how their core users actually work. The dark theme is not a trend — it is a functional response to user behavior.",
      "The technology industry's approach to color systems reflects the systematic thinking that defines the field. Design tokens — named, scalable color values — have become the standard for technology products because they ensure consistency across complex interfaces with hundreds of components. A primary token generates hover, active and disabled variants; neutral tokens create hierarchy from background to text; and semantic tokens map to status indicators. This systematic approach is not just good design practice — it is essential for products that scale across platforms, themes and accessibility modes. Leading tech companies publish their color systems as open-source design tokens, making their approach accessible to the broader community.",
      "Cyan and electric blue accents on dark backgrounds have become the signature of modern technology design, creating a futuristic glow that signals precision and innovation. This aesthetic, borrowed from science fiction interfaces and hardware status lights, communicates technical sophistication without requiring words. The glow effect — achieved through subtle gradients and semi-transparent overlays — adds depth and dynamism to otherwise flat interfaces. Major cloud platforms, AI products and developer tools have converged on this visual language because it instantly communicates that the product is advanced, precise and built for technical users.",
      "Building a technology palette requires understanding your audience's relationship with the product. Developer tools benefit from dark themes with neon accents that reduce eye strain and signal technical sophistication. Enterprise products need cooler, more conservative palettes that project reliability and institutional trust. Consumer technology products balance approachability with innovation, often using brighter primaries on light backgrounds. Whatever the direction, the palette must support extended use sessions, maintain accessibility across themes and communicate the precise level of innovation your audience expects."
    ],
    roles: [
      { role: "Primary", hex: "3B82F6", purpose: "Electric blue for brand and actions" },
      { role: "Secondary", hex: "8B5CF6", purpose: "Violet for depth and innovation" },
      { role: "Accent", hex: "22D3EE", purpose: "Cyan for highlights and gradients" },
      { role: "Background", hex: "0F172A", purpose: "Deep tech surfaces" },
      { role: "Surface", hex: "1E293B", purpose: "Cards and code panels" },
      { role: "Text", hex: "F1F5F9", purpose: "Primary copy on dark" },
      { role: "Muted", hex: "94A3B8", purpose: "Secondary copy" },
      { role: "Success", hex: "22C55E", purpose: "Green status lights" },
      { role: "Error", hex: "EF4444", purpose: "Errors and alerts" },
    ],
    rationale: [
      "Dark surfaces with electric blue and violet accents evoke advanced, hardware-grade technology.",
      "Cyan gradients add a signature futuristic glow on dark backgrounds — the modern developer-tool aesthetic.",
      "Cool greys and slate tones keep code panels and documentation readable and precise.",
    ],
    accessibility:
      "Blue (#3B82F6) on dark (#0F172A) is 5.1:1 — AA. Body text #F1F5F9 on #0F172A is 16.6:1 — AAA. Cyan (#22D3EE) is 8.2:1 on dark; use it for accents, not body text on white.",
    faqs: [
      { q: "What is a good technology color palette?", a: "Electric blue (#3B82F6), violet (#8B5CF6), cyan (#22D3EE) on deep slate (#0F172A) — the modern tech identity." },
      { q: "Why do tech companies use dark themes?", a: "Dark themes feel advanced and cinematic, reduce eye strain in code-heavy work, and make neon accents glow." },
      { q: "What colors signal innovation?", a: "Violet, cyan and electric blue with dark slate surfaces read as innovative and future-forward to most audiences." },
    ],
  },
  gaming: {
    title: "Gaming",
    tagline: "High-energy palettes for game brands",
    intro:
      "Gaming palettes are high-energy — saturated primaries, neon accents and dark bases that glow. They signal intensity, fun and immersion. Whether competitive esports or cozy indie, gaming color prioritizes vibe and energy.",
    body: [
      "Gaming color psychology is driven by the unique emotional state of play — a combination of excitement, focus and immersion that no other entertainment medium replicates. Violet and magenta, the dominant gaming hues, trigger associations with creativity, energy and otherworldly wonder — the exact emotional cocktail that games deliver. The near-universal adoption of dark backgrounds reflects the immersive nature of gaming: players enter a separate world, and the dark interface eliminates the visual noise of the real world. Leading gaming platforms, from streaming services to competitive esports brands, have converged on this violet-magenta-on-dark formula because it perfectly captures the emotional intensity of gaming culture.",
      "Neon accents on dark backgrounds are not just aesthetic choices in gaming — they serve critical functional purposes. In competitive gaming interfaces, every millisecond of visual processing matters: neon highlights draw the eye to critical information (health bars, cooldowns, match status) faster than muted alternatives. The glow effect created by neon-on-dark mimics the luminous quality of screen displays and LED lighting, reinforcing the digital nature of the experience. Major esports brands and game streaming platforms use this visual language because it instantly communicates energy, competition and the cutting-edge technology that hardcore gamers expect.",
      "The gaming industry's approach to color extends beyond interfaces into merchandise, streaming overlays, social media presence and physical spaces. A gaming brand's color must function across all these touchpoints — from a Twitch overlay to an esports jersey to a Discord server role. This versatility demands a palette with clear hierarchy: a primary for brand recognition, an accent for energy and callouts, and neutral systems for supporting content. Leading gaming brands build their palettes with this multi-surface thinking, ensuring that their color identity remains consistent whether it appears on a dark-mode app or a printed event banner.",
      "Accessibility in gaming design presents unique challenges because gaming interfaces are information-dense and fast-paced. Status indicators must be distinguishable by users with color vision deficiency, especially in competitive contexts where quick visual processing is essential. The gaming industry has increasingly adopted universal design principles: pairing color with icons, using shape and animation alongside hue, and maintaining sufficient contrast for critical information. These practices improve the experience for all players, not just those with visual impairments, because clearer visual hierarchy benefits everyone in fast-paced gaming environments.",
      "The most effective gaming palettes follow the energy-on-dark formula: violet or magenta for brand identity, cyan or electric blue for accents and highlights, near-black for immersive backgrounds, light grey for readable text and neon accents for status indicators. This palette works because it aligns with gaming culture's emphasis on energy, immersion and visual intensity. The specific neon colors chosen communicate the gaming subculture: cyan and violet for competitive esports, warm magenta for social gaming, and electric green for streaming and content creation. Every color choice reinforces the emotional experience that gaming delivers."
    ],
    roles: [
      { role: "Primary", hex: "8B5CF6", purpose: "Violet for brand identity" },
      { role: "Secondary", hex: "EC4899", purpose: "Magenta for energy and CTAs" },
      { role: "Accent", hex: "22D3EE", purpose: "Cyan for glows and highlights" },
      { role: "Background", hex: "0B0B12", purpose: "Immersive dark base" },
      { role: "Surface", hex: "16161E", purpose: "Cards and menus" },
      { role: "Text", hex: "F4F4F5", purpose: "Primary copy" },
      { role: "Muted", hex: "8E8E9A", purpose: "Secondary copy" },
      { role: "Success", hex: "22C55E", purpose: "Live/online states" },
      { role: "Error", hex: "EF4444", purpose: "Defeat and errors" },
    ],
    rationale: [
      "Violet and magenta read as energetic and playful — the visual language of modern gaming brands.",
      "A near-black base makes neon accents glow, creating the immersive feel players expect.",
      "Green 'live' and red 'defeat' states match universal gaming conventions, always paired with icons.",
    ],
    accessibility:
      "Magenta (#EC4899) on dark (#0B0B12) is 6.5:1 — AA; cyan (#22D3EE) on dark is 9.8:1 — AAA. Keep body text light grey (#F4F4F5) on dark at 16.9:1 and reserve neons for accents and headings.",
    faqs: [
      { q: "What is a good gaming color palette?", a: "Violet (#8B5CF6), magenta (#EC4899) and cyan (#22D3EE) glowing on a near-black base (#0B0B12)." },
      { q: "Why do gaming brands use neon on dark?", a: "Neon-on-dark maximizes perceived energy and creates the immersive, cinematic atmosphere players expect." },
      { q: "How do I make a gaming site readable?", a: "Use neons for accents and headings; set body copy in light grey on dark. Never set body text in neon." },
    ],
  },
};

export const INDUSTRY_CONTENT: Record<string, IndustryContent> = {
  ...BASE_INDUSTRY_CONTENT,
  ...EXTRA_INDUSTRY_CONTENT,
};

export function industryContent(slug: string): IndustryContent | null {
  return INDUSTRY_CONTENT[slug] ?? null;
}

export const INDUSTRY_SLUGS = Object.keys(INDUSTRY_CONTENT);

/* ------------------------------------------------------------------ */
/* Tool content — keyed by tool slug                                   */
/* ------------------------------------------------------------------ */

export type ToolContent = {
  title: string;
  description: string;
  intro: string;
  howTo: string[];
  useCases: { title: string; text: string }[];
  tips: string[];
  relatedReading: { title: string; href: string }[];
  faqs: { q: string; a: string }[];
};

export const TOOL_CONTENT: Record<string, ToolContent> = {
  "color-palette-generator": {
    title: "Color Palette Generator",
    description:
      "Generate beautiful color palettes instantly. Choose from monochromatic, complementary, analogous, triadic and 10 more palette styles, lock colors, and export CSS, SVG, PNG and Tailwind.",
    intro:
      "Our color palette generator creates harmonious color schemes in one click. Pick a style — pastel, luxury, neon, minimalist and more — choose how many colors you need, and lock the ones you love while regenerating the rest. Every color shows its HEX, RGB, HSL, HSV and CMYK values plus a name, and you can export any palette as CSS, CSS variables, Tailwind config, JSON, SVG or PNG.",
    howTo: [
      "Choose a palette style from the dropdown — Random, Monochromatic, Complementary, Analogous, Triadic, Split Complementary, Tetradic, Neutral, Pastel, Dark, Vibrant, Luxury, Minimalist or Modern.",
      "Select how many colors you want (3, 4, 5, 6 or 8) with the count buttons.",
      "Click Generate for a fresh palette, or lock individual colors with the lock icon so they stay while the rest regenerate.",
      "Hover any color to copy its HEX code with one click.",
      "Use Export to download the palette as PNG, SVG, CSS, CSS variables, Tailwind configuration or JSON.",
    ],
    useCases: [
      { title: "Website and app design", text: "Generate a complete UI color system in seconds — primary, secondary, accent and neutrals — instead of manually picking colors from a wheel." },
      { title: "Brand identity exploration", text: "Rapidly explore dozens of palette directions by switching between styles. Lock a brand color and regenerate supporting colors to find the perfect match." },
      { title: "Presentation and slide decks", text: "Export a palette as PNG or SVG for use in Keynote, PowerPoint or Google Slides. Consistent colors make presentations look polished and professional." },
    ],
    tips: [
      "Use the \"Similar variation\" button on any palette to generate palettes that keep the same color character with subtle shifts — great for A/B testing color options.",
      "Press Space to generate a new palette instantly, C to copy all hex codes and R to pick a random style. Keyboard shortcuts make iteration fast.",
      "Lock your favorite color before regenerating to explore different companions for a fixed brand color.",
    ],
    relatedReading: [
      { title: "Color Combination Generator", href: "/color-combination-generator" },
      { title: "Brand Color Palette", href: "/brand-color-palette" },
      { title: "Browse Color Palettes", href: "/palettes" },
    ],
    faqs: [
      { q: "How does a color palette generator work?", a: "It uses color theory — color wheel relationships like complementary, analogous and triadic harmonies — to pick colors that work together. Style presets adjust saturation and lightness for moods like pastel or luxury." },
      { q: "What is a good color palette for a website?", a: "Four to six colors: a primary, a hover variant, a neutral background, dark text and one accent. Our Modern style generates this structure automatically." },
      { q: "What are complementary colors?", a: "Complementary colors sit opposite each other on the color wheel (e.g., blue and orange). They create maximum contrast and are ideal for accents and CTAs." },
      { q: "How do I export a palette?", a: "Use the Export button to download PNG (for presentations), SVG (for design tools), CSS, CSS variables, Tailwind configuration or JSON for code." },
      { q: "What palette styles are available?", a: "18 styles: Random, Harmonious, Monochromatic, Complementary, Analogous, Triadic, Split Complementary, Tetradic, Pastel, Neon, Earth, Vintage, Minimalist, Luxury, Neutral, Dark, Vibrant and Modern." },
      { q: "Can I lock colors and regenerate the rest?", a: "Yes. Click the lock icon on any color to keep it fixed, then press Space or click Generate to regenerate the remaining unlocked colors." },
    ],
  },
  "color-picker": {
    title: "Color Picker",
    description:
      "Pick any color visually and get its HEX, RGB, HSL, HSV and CMYK values instantly, plus its name, shades, tints and matching colors.",
    intro:
      "The color picker lets you explore any color visually. Drag across the saturation-lightness box, slide the hue bar and adjust alpha for transparency. Live HEX, RGB, HSL, HSV and CMYK values update in real time, along with the closest named color, shades, tints, tones and complementary matching colors.",
    howTo: [
      "Click or drag anywhere on the color box to set saturation and lightness.",
      "Drag the hue slider to change the color family.",
      "Move the alpha slider to add transparency, or type values directly into any HEX, RGB, HSL, HSV or CMYK field.",
      "Copy any format with one click, and see shades, tints, tones and matching colors below.",
    ],
    useCases: [
      { title: "Finding the right shade", text: "Explore thousands of shades, tints and tones of any color to find the exact variant that works for your design." },
      { title: "Design system token creation", text: "Pick a primary color and use the shades and tints to build a complete 50–900 scale for your design system tokens." },
      { title: "Matching brand colors", text: "Enter a competitor's hex code to find similar named colors, complementary matches and analogous harmonies for your own brand." },
    ],
    tips: [
      "Type any hex code directly into the HEX input to jump to that exact color — no need to drag.",
      "The closest named color appears instantly, helping you communicate colors to non-designers by name.",
      "Shades, tints and tones below the picker give you a ready-made scale for buttons, hovers and disabled states.",
    ],
    relatedReading: [
      { title: "Color Converter", href: "/color-converter" },
      { title: "Color Name Finder", href: "/color-name-finder" },
      { title: "Color Mixer", href: "/color-mixer" },
    ],
    faqs: [
      { q: "What is a color picker?", a: "A color picker lets you select a color visually and read its values in every format — HEX, RGB, HSL, HSV and CMYK — without memorizing conversions." },
      { q: "How do I pick a color by hex code?", a: "Type a hex code like #4F46E5 into the HEX input and the picker, values and matching colors update instantly." },
      { q: "What is the difference between HSL and HSV?", a: "Both describe color by hue, saturation and a brightness axis, but HSL uses lightness (midpoint between black and white) while HSV uses value (maximum channel intensity)." },
      { q: "What are shades, tints and tones?", a: "Shades mix a color with black, tints mix it with white, and tones mix it with grey. Together they create the full range of a single hue." },
      { q: "What is the difference between HEX and RGB?", a: "HEX (#4F46E5) and RGB (79, 70, 229) represent the same color in different notations. HEX is a base-16 string; RGB uses decimal channel values." },
    ],
  },
  "color-mixer": {
    title: "Color Mixer",
    description:
      "Mix two colors to generate 10, 20 or 50 intermediate colors with HEX and RGB values, using RGB, HSL or LAB mixing.",
    intro:
      "The color mixer blends any two colors into a smooth gradient of intermediates. Choose a mixing model — RGB for straightforward blending, HSL for preserving brightness, or LAB for perceptually even steps — and generate 10, 20 or 50 colors between A and B.",
    howTo: [
      "Pick Color A and Color B with the color inputs.",
      "Choose the number of intermediate steps: 10, 20 or 50.",
      "Select a mixing model — RGB, HSL or LAB.",
      "Hover any swatch to copy its HEX value; each shows its RGB values and name.",
    ],
    useCases: [
      { title: "Gradient palette creation", text: "Generate smooth intermediate colors between two brand colors for gradients, transitions and multi-stop CSS backgrounds." },
      { title: "Design system scales", text: "Create a smooth scale of 10–50 shades between two reference colors for consistent design token hierarchies." },
      { title: "Color accessibility testing", text: "See how colors transition through intermediate values to find the exact point where contrast ratios meet WCAG thresholds." },
    ],
    tips: [
      "LAB mixing produces the most perceptually even steps — use it when you need smooth visual gradients without muddy midpoints.",
      "HSL mixing preserves the brightness of both endpoints, making it ideal for transitions between light and dark themes.",
      "Generate 50 steps for the smoothest possible gradient, or 10 for a quick preview.",
    ],
    relatedReading: [
      { title: "Gradient Generator", href: "/gradient-generator" },
      { title: "Color Picker", href: "/color-picker" },
      { title: "Color Contrast Checker", href: "/color-contrast-checker" },
    ],
    faqs: [
      { q: "What is color mixing?", a: "Color mixing blends two colors through intermediate values. In digital design it is done by interpolating in a color space such as RGB, HSL or LAB." },
      { q: "What is the difference between RGB, HSL and LAB mixing?", a: "RGB mixes channel values directly (simple, but can pass through muddy greys). HSL preserves hue and lightness. LAB mixes perceptually, giving the smoothest visual steps." },
      { q: "How do I mix two hex colors?", a: "Convert both hex codes to RGB, then interpolate each channel between 0% and 100%. Our mixer does this for 10, 20 or 50 steps automatically." },
      { q: "What are complementary colors?", a: "Colors opposite each other on the color wheel (like blue #0000FF and orange #FFA500) that create strong contrast when placed together." },
      { q: "Which mixing mode should I use?", a: "Use RGB for simple blends, HSL for brightness-preserving transitions and LAB for the smoothest perceptual gradient between two colors." },
    ],
  },
  "color-converter": {
    title: "Color Converter",
    description:
      "Convert any color between HEX, RGB, HSL, HSV and CMYK instantly, with CSS values, CSS variables, Tailwind compatibility and the closest color name.",
    intro:
      "Convert colors between every format you need — HEX, RGB, HSL, HSV and CMYK — in real time. Enter any value and see all conversions instantly, plus the CSS declaration, a CSS variable, the closest Tailwind-compatible value and the nearest named color.",
    howTo: [
      "Enter a HEX, RGB, HSL or HSV value in any input field.",
      "Every other format updates instantly — no button to press.",
      "Copy the CSS declaration, CSS variable or hex with one click.",
      "Check the closest named color and its color family below the preview.",
    ],
    useCases: [
      { title: "Cross-platform design handoff", text: "Convert colors between HEX (web), RGB (design tools) and CMYK (print) so every team works with the correct format." },
      { title: "CSS variable generation", text: "Enter any color and instantly get a ready-to-paste CSS custom property declaration for your stylesheet." },
      { title: "Tailwind integration", text: "See the closest Tailwind-compatible color value for any custom color, making it easy to map brand colors to utility classes." },
    ],
    tips: [
      "Type values in any format — HEX, RGB, HSL or HSV — and every other format updates instantly with no submit button needed.",
      "Copy CSS variables with one click for direct pasting into your stylesheet.",
      "The closest named color helps you communicate colors to team members who think in names, not codes.",
    ],
    relatedReading: [
      { title: "Color Picker", href: "/color-picker" },
      { title: "Color Name Finder", href: "/color-name-finder" },
      { title: "Color Contrast Checker", href: "/color-contrast-checker" },
    ],
    faqs: [
      { q: "How do I convert hex to RGB?", a: "Split the hex into red, green and blue pairs (e.g., #4F46E5 → 4F=79, 46=70, E5=229), giving rgb(79, 70, 229). Our converter does this instantly." },
      { q: "What is the difference between RGB and CMYK?", a: "RGB is additive light for screens; CMYK is subtractive ink for print. Our converter translates between them so you can design once and print accurately." },
      { q: "What is HSL?", a: "HSL describes color by Hue (0–360°), Saturation and Lightness percentages — the most intuitive model for adjusting colors by hand." },
      { q: "What is a Tailwind color?", a: "Tailwind CSS ships named color scales (e.g., indigo-600 = #4F46E5). The converter shows the closest Tailwind value for your custom color." },
      { q: "Can I convert RGB to hex?", a: "Yes. Enter rgb(79, 70, 229) in any input field and the HEX output (#4F46E5) appears instantly alongside all other formats." },
    ],
  },
  "color-name-finder": {
    title: "Color Name Finder",
    description:
      "Find the name of any color from its HEX value, with its color family, similar colors, shades and tints.",
    intro:
      "Paste any hex code and instantly discover its official name — and if the exact color isn't in our database, the closest named color, plus similar colors, its color family, shades and tints.",
    howTo: [
      "Type or paste a HEX code like #4F46E5.",
      "The closest named color, family, similar colors, shades and tints appear instantly.",
      "Click any shade or similar color to load it into the tool.",
      "Explore named colors like royal blue, coral and emerald via the links below.",
    ],
    useCases: [
      { title: "Communication with non-designers", text: "Translate hex codes into human-readable names so clients and stakeholders can discuss colors without technical jargon." },
      { title: "Color exploration", text: "Discover similar colors you might not have considered by browsing the nearest named alternatives and their shades." },
      { title: "Design system documentation", text: "Find official names for brand colors to include in design tokens, style guides and component documentation." },
    ],
    tips: [
      "Click any similar color to load it into the finder and explore its own shades and relatives.",
      "Use the color family links below to browse all named colors within a single hue range.",
      "The finder works with or without the # prefix — paste either 4F46E5 or #4F46E5.",
    ],
    relatedReading: [
      { title: "Color Converter", href: "/color-converter" },
      { title: "Color Picker", href: "/color-picker" },
      { title: "Browse Blue Palettes", href: "/palettes/blue" },
    ],
    faqs: [
      { q: "How do I find a color name from a hex code?", a: "Enter the hex value and the finder compares it against a database of named colors using color-distance matching, returning the closest name and its family." },
      { q: "What is the difference between a color's name and its hex?", a: "Hex is the exact machine-readable value (#4F46E5); the name ('Indigo') is a human label. Many hex codes share one name, and one name can have many hex shades." },
      { q: "What are similar colors?", a: "Similar colors are the nearest named colors by perceptual distance — useful when you like a hue but want a slightly different shade." },
      { q: "What is a color family?", a: "A color family groups hues by their dominant tone — red, orange, yellow, green, teal, blue, navy, purple, pink, magenta, brown, beige, gold, grey, black or white." },
      { q: "How many named colors are in the database?", a: "The database includes hundreds of named colors across 16 color families, from common names like red and blue to specific shades like coral, teal and goldenrod." },
    ],
  },
  "color-contrast-checker": {
    title: "Color Contrast Checker",
    description:
      "Check the WCAG contrast ratio between any two colors and see AA and AAA pass/fail ratings for normal and large text, with accessible alternatives.",
    intro:
      "Ensure your text is readable for everyone. Pick a foreground and background color and the contrast checker calculates the WCAG 2.1 contrast ratio instantly, showing pass/fail for AA and AAA at normal and large text sizes — plus recommended text colors that pass on your background.",
    howTo: [
      "Pick a foreground (text) color and a background color.",
      "The WCAG contrast ratio and AA/AAA badges for normal and large text appear instantly.",
      "Browse recommended text colors that pass on your background.",
      "Copy any color with one click.",
    ],
    useCases: [
      { title: "Accessibility compliance", text: "Verify every text-background combination meets WCAG 2.1 AA (4.5:1) or AAA (7:1) before shipping — essential for government, education and healthcare projects." },
      { title: "Design system validation", text: "Test your design token scales against each other to ensure every text-on-surface combination passes contrast requirements." },
      { title: "Client presentations", text: "Show stakeholders the exact contrast ratio and WCAG pass/fail status of your color choices to justify design decisions with data." },
    ],
    tips: [
      "Always test both normal text (16px) and large text (18px+ or 14px bold+) — the contrast requirements differ.",
      "The recommended text colors panel automatically finds accessible alternatives if your current combination fails.",
      "For dark mode, test text on your actual dark surface color, not pure black — navy and charcoal surfaces change contrast ratios.",
    ],
    relatedReading: [
      { title: "Color Converter", href: "/color-converter" },
      { title: "Color Picker", href: "/color-picker" },
      { title: "Brand Color Palette", href: "/brand-color-palette" },
    ],
    faqs: [
      { q: "What is WCAG contrast?", a: "WCAG defines minimum contrast ratios between text and background: 4.5:1 for normal text and 3:1 for large text (AA), and 7:1 / 4.5:1 for AAA." },
      { q: "What contrast ratio is accessible?", a: "For normal text, aim for at least 4.5:1 (AA) and ideally 7:1 (AAA). Large text (18px+ or 14px bold+) needs 3:1 (AA) and 4.5:1 (AAA)." },
      { q: "How is the contrast ratio calculated?", a: "It compares the relative luminance of the two colors using the formula (L1 + 0.05) / (L2 + 0.05), where L1 is the lighter color — the same formula browsers use." },
      { q: "What is a good accessible text color?", a: "On light backgrounds, dark charcoal (#111827) exceeds AAA. On dark backgrounds, near-white (#F9FAFB) exceeds AAA. Avoid mid-grey and light-on-light combos." },
      { q: "What is the difference between AA and AAA?", a: "AA is the minimum acceptable contrast (4.5:1 for normal text). AAA is the enhanced standard (7:1 for normal text) — recommended for body copy in long-form reading." },
    ],
  },
  "gradient-generator": {
    title: "Gradient Generator",
    description:
      "Create linear, radial and conic gradients with multiple color stops, angles and positions. Copy the CSS or download as PNG.",
    intro:
      "The gradient generator builds beautiful CSS gradients in three types — linear, radial and conic. Add or remove color stops, rotate the angle, move the focal point and copy production-ready CSS or download a PNG preview.",
    howTo: [
      "Choose a gradient type: linear, radial or conic.",
      "Set the angle (linear) or position (radial/conic) with the sliders.",
      "Add and remove color stops, or shuffle for a random gradient.",
      "Copy the CSS or download the preview as a PNG image.",
    ],
    useCases: [
      { title: "Hero section backgrounds", text: "Create eye-catching gradient backgrounds for hero sections, banners and landing page headers that grab attention immediately." },
      { title: "Button and card accents", text: "Design subtle gradient overlays for buttons, cards and hover states that add depth without overwhelming content." },
      { title: "Social media graphics", text: "Generate vibrant gradient backgrounds for Instagram stories, Twitter headers and YouTube thumbnails." },
    ],
    tips: [
      "Use 2–3 color stops for smooth gradients. More stops can create complex effects but may look muddy if colors are too different.",
      "Conic gradients are great for pie charts, loading spinners and color wheel visualizations.",
      "The Shuffle button is a fast way to discover unexpected gradient combinations.",
    ],
    relatedReading: [
      { title: "Color Mixer", href: "/color-mixer" },
      { title: "Color Palette Generator", href: "/color-palette-generator" },
      { title: "Color Scheme Generator", href: "/color-scheme-generator" },
    ],
    faqs: [
      { q: "What is a linear gradient?", a: "A linear gradient blends colors along a straight line at a given angle, e.g. linear-gradient(135deg, #667EEA, #764BA2)." },
      { q: "What is the difference between linear, radial and conic gradients?", a: "Linear blends along a line, radial blends outward from a center point, and conic blends around a center point like a pie — each gives a different visual effect." },
      { q: "How do I add multiple colors to a gradient?", a: "Add color stops — each stop is a color plus a position (0–100%). More stops create richer, more complex blends." },
      { q: "What is a good gradient for a website background?", a: "Two or three harmonious colors with similar lightness — like indigo to violet (#4F46E5 to #7C3AED) — create smooth, premium backgrounds." },
      { q: "Can I download the gradient as PNG?", a: "Yes. Click the Download button to save the gradient as a high-resolution PNG image for use in presentations, social media or design tools." },
    ],
  },
  "color-combination-generator": {
    title: "Color Combination Generator",
    description:
      "Generate 2, 3, 4 or 5-color combinations based on proven color harmony rules like complementary, analogous and triadic.",
    intro:
      "The color combination generator creates ready-to-use 2 to 5 color combinations using classic color harmony theory — complementary, analogous, triadic, split-complementary, tetradic and monochromatic — so every combination is guaranteed to work together.",
    howTo: [
      "Pick how many colors you want in the combination: 2, 3, 4 or 5.",
      "Choose a harmony rule, or leave it on Random.",
      "Generate a new combination, lock colors you like and copy any hex.",
      "Read the harmony theory below each combination to understand why it works.",
    ],
    useCases: [
      { title: "Logo and brand marks", text: "Generate 2–3 color combinations with proven harmony rules to create balanced, memorable brand identities." },
      { title: "Illustration and art direction", text: "Use triadic and split-complementary rules to build palettes that feel vibrant yet balanced for illustrations and digital art." },
      { title: "UI accent systems", text: "Find the perfect 2–3 accent colors that contrast with your primary without clashing, using complementary or analogous rules." },
    ],
    tips: [
      "Start with a 2-color complementary pair if you are unsure — it is the most reliably high-contrast combination.",
      "Use the Random button to discover unexpected combinations, then refine by locking your favorites.",
      "The harmony explanation below each result helps you understand the color theory behind why it works.",
    ],
    relatedReading: [
      { title: "Color Scheme Generator", href: "/color-scheme-generator" },
      { title: "Color Palette Generator", href: "/color-palette-generator" },
      { title: "Browse Color Palettes", href: "/palettes" },
    ],
    faqs: [
      { q: "What are the best 2-color combinations?", a: "Complementary pairs (opposites on the wheel) like blue-orange or purple-yellow create the strongest contrast for 2-color combinations." },
      { q: "What is a good 3-color combination?", a: "Triadic colors (spaced 120° apart, like red, yellow, blue) or split-complementary (one color plus the two beside its opposite) are balanced 3-color rules." },
      { q: "How do you choose a 4-color combination?", a: "Tetradic (square) schemes use four colors spaced 90° apart — they are bold and vibrant, best when one color dominates and the rest accent." },
      { q: "What is color harmony?", a: "Color harmony describes color combinations that are visually pleasing, based on geometric relationships on the color wheel — complementary, analogous, triadic and more." },
      { q: "How many colors should a brand use?", a: "Most brands use 2–4 colors: a primary, a secondary or accent, a neutral and optionally a highlight. More colors dilute brand recognition." },
    ],
  },
  "color-scheme-generator": {
    title: "Color Scheme Generator",
    description:
      "Generate complete color schemes — monochromatic, complementary, analogous, triadic, tetradic, split complementary and custom — with hex codes.",
    intro:
      "The color scheme generator creates complete, cohesive color schemes from any starting color. Choose from the seven classic scheme types or build a fully custom scheme, then copy the hex codes and export to CSS.",
    howTo: [
      "Pick a base color with the color input.",
      "Choose a scheme type: monochromatic, complementary, analogous, triadic, tetradic, split-complementary, neutral or custom.",
      "Generate variations and copy any hex code.",
      "Export the whole scheme as CSS variables.",
    ],
    useCases: [
      { title: "Design system foundation", text: "Generate a complete color scheme from a single brand color — primary, secondary, accent, neutral and semantic states — as the foundation of your design system." },
      { title: "Theme generation", text: "Create light and dark theme variants by choosing a monochromatic scheme and adjusting lightness for each surface level." },
      { title: "Marketing and campaign colors", text: "Quickly generate 4–5 campaign colors from a brand color using complementary or analogous rules for cohesive multi-channel marketing." },
    ],
    tips: [
      "Start with your brand primary and use the analogous or split-complementary rule to find supporting colors that feel cohesive.",
      "Monochromatic schemes are the safest choice for professional UI — one hue, varied by saturation and lightness.",
      "Export as CSS variables to get a ready-to-use design token system for your project.",
    ],
    relatedReading: [
      { title: "Brand Color Palette", href: "/brand-color-palette" },
      { title: "Color Combination Generator", href: "/color-combination-generator" },
      { title: "Color Palette Generator", href: "/color-palette-generator" },
    ],
    faqs: [
      { q: "What are the 7 color schemes?", a: "The classic schemes are monochromatic, complementary, analogous, triadic, tetradic, split-complementary and neutral — each defined by a geometric rule on the color wheel." },
      { q: "What is a monochromatic color scheme?", a: "One hue varied only by saturation and lightness — a single-color scheme that always looks cohesive and elegant." },
      { q: "What is an analogous color scheme?", a: "Three colors side-by-side on the wheel (like blue, blue-green and green) that create calm, harmonious designs." },
      { q: "What is a split-complementary scheme?", a: "A base color plus the two colors adjacent to its complement — high contrast with more nuance than pure complementary." },
      { q: "Which scheme is best for beginners?", a: "Monochromatic and analogous schemes are the most forgiving — they produce harmonious results with minimal effort and work well for professional UI." },
    ],
  },
  "brand-color-palette": {
    title: "Brand Color Palette Generator",
    description:
      "Build a complete brand palette with primary, secondary, accent, background, surface, text and semantic colors — with CSS variables, Tailwind config and a live UI preview.",
    intro:
      "The brand color palette generator builds the complete color system your product needs — primary and secondary brand colors, an accent, background and surface tones, text color, and success, warning and error states. See it live in a UI preview with buttons, cards, navigation and forms, then export CSS variables or Tailwind configuration.",
    howTo: [
      "Choose your primary brand color — everything else derives from it, or override any role individually.",
      "Review the live UI preview: buttons, navigation, cards and forms all use your palette.",
      "Export the palette as CSS variables or Tailwind configuration.",
      "Copy individual role colors with one click.",
    ],
    useCases: [
      { title: "New brand launch", text: "Build a complete brand color system from a single signature color — every role, surface and semantic state derived and ready for development." },
      { title: "Design system documentation", text: "Generate a documented palette with named roles (primary, secondary, accent, surface, text, error) for your design system's color tokens." },
      { title: "Client pitch and approval", text: "Show clients a live UI preview with their brand colors applied to real interface components — buttons, cards, navigation and forms." },
    ],
    tips: [
      "Start with your primary brand color and let the generator derive harmonious supporting colors, then override specific roles if needed.",
      "The live UI preview updates in real time — toggle between light and dark mode to verify your palette works in both themes.",
      "Export CSS variables for maximum flexibility — they work with any framework, not just Tailwind.",
    ],
    relatedReading: [
      { title: "Color Scheme Generator", href: "/color-scheme-generator" },
      { title: "Color Contrast Checker", href: "/color-contrast-checker" },
      { title: "Color Palette Generator", href: "/color-palette-generator" },
    ],
    faqs: [
      { q: "What colors does a brand palette need?", a: "Primary, secondary, accent, background, surface, text, and semantic colors — success, warning and error. These cover both branding and interface needs." },
      { q: "What is the primary brand color?", a: "The primary is your brand's signature color — used for the logo, main actions and the strongest brand moments across the site." },
      { q: "What are semantic colors in UI?", a: "Semantic colors carry meaning: success (green), warning (amber) and error (red). They must always be paired with icons or text so meaning never relies on color alone." },
      { q: "How do I turn a brand palette into CSS variables?", a: "Map each role to a variable like --color-primary: #4F46E5 and reference them throughout your stylesheet — the generator exports this for you." },
      { q: "How do I make a brand palette work in dark mode?", a: "Lighten your primary and surface colors for dark mode, keeping the hue the same. The brand palette generator includes a dark mode preview to test this." },
    ],
  },
};

export function toolContent(slug: string): ToolContent | null {
  return TOOL_CONTENT[slug] ?? null;
}

/* ------------------------------------------------------------------ */
/* Page-level SEO content — homepage, about, trending, etc.            */
/* ------------------------------------------------------------------ */

export type PageSeoContent = {
  body: string[];
  faqs: { q: string; a: string }[];
};

export const HOME_SEO: PageSeoContent = {
  body: [
    "Color Palettes is the ultimate color palettes generator and library for designers and developers. Discover, create, and export beautiful color palettes for UI design, branding, and web projects. Find perfect color schemes, hex codes, and CSS values instantly. The free resource for color palettes online, with over 530,000 hand-picked palettes and 18 generation styles.",
    "The color palettes generator creates harmonious color schemes in one click. Choose from random, harmonious, monochromatic, complementary, analogous, triadic, split-complementary, tetradic, pastel, neon, earth, vintage, minimalist, luxury, neutral, dark, vibrant and modern styles. Lock the colors you love, regenerate the rest, and export any palette as CSS variables, Tailwind configuration, JSON, SVG or PNG.",
    "Every color in every palette shows its full identity: HEX, RGB and HSL values, luminance, color name and WCAG AA and AAA contrast ratios. The color contrast checker, color picker, color converter, color mixer, gradient generator and brand palette builder all run entirely in your browser — no data uploaded, results instant.",
    "Browse palettes by 16 color families, 18 design styles, dozens of community themes and 13 industry categories. Whether you are designing a SaaS dashboard, building a brand identity, creating a restaurant website or looking for pastel inspiration, Color Palettes has a curated palette ready for you.",
  ],
  faqs: [
    {
      q: "What is Color Palettes?",
      a: "Color Palettes is a free color palette generator and curated library with over 530,000 hand-picked color palettes. Designers and developers use it to discover, create and export color schemes for websites, apps, branding and digital products.",
    },
    {
      q: "How do I generate a color palette?",
      a: "Click Open the Generator on the homepage, choose a palette style such as complementary, analogous or pastel, select 3 to 8 colors, and press Space or click Generate. Lock colors you love and regenerate the rest instantly.",
    },
    {
      q: "Can I export palettes to CSS, Tailwind or Figma?",
      a: "Yes. Every palette exports as CSS variables, Tailwind configuration, JSON, SVG or PNG. Copy individual hex codes with one click or download the entire palette in any format for your project.",
    },
    {
      q: "Are the color palettes accessible?",
      a: "Every palette page includes WCAG AA and AAA contrast ratio checks for each color pair. The built-in contrast checker tool lets you verify any foreground-background combination against WCAG 2.1 accessibility guidelines.",
    },
    {
      q: "Is Color Palettes free?",
      a: "Yes. All tools, palette generation and browsing are completely free. Registering a free account lets you like palettes, save favorites to collections and publish your own palettes to the community.",
    },
    {
      q: "What colors go with navy blue?",
      a: "Navy blue pairs best with white and cream for clarity, gold for luxury, coral or orange for energetic contrast, and teal for a fresh modern look. These combinations work across web design, branding and print projects.",
    },
    {
      q: "How do I choose a color palette?",
      a: "Start with one brand or primary color, then use color harmony rules like complementary, analogous or triadic to find supporting colors. Add neutral backgrounds and dark text for readability, then test contrast ratios for accessibility.",
    },
    {
      q: "What is the most popular color for 2026?",
      a: "Indigo and violet tones are trending strongly in 2026, along with warm earth tones like terracotta and sage green. Soft pastels and muted neons on dark backgrounds are also popular across web design and branding.",
    },
    {
      q: "How do I convert hex to RGB?",
      a: "Split the hex code into three pairs and convert each from base-16 to decimal. For example, #4F46E5 becomes 4F=79, 46=70, E5=229, giving rgb(79, 70, 229). Use the free color converter tool for instant results.",
    },
    {
      q: "What are complementary colors?",
      a: "Complementary colors sit opposite each other on the color wheel, like blue and orange or red and green. They create maximum contrast and visual energy, making them ideal for CTAs, accents and high-impact design elements.",
    },
    {
      q: "How many colors should a palette have?",
      a: "Most UI and web projects work best with 4 to 6 colors: a primary, a secondary accent, a neutral background and dark text. Our generator lets you choose 3, 4, 5, 6 or 8 colors for any project.",
    },
    {
      q: "What is the difference between RGB and HSL?",
      a: "RGB defines color by red, green and blue channel values from 0 to 255. HSL describes color by Hue (0 to 360 degrees), Saturation percentage and Lightness percentage, making it more intuitive for adjusting colors by hand.",
    },
    {
      q: "How do I make a color darker?",
      a: "Lower the Lightness value in HSL or decrease all RGB channel values proportionally. Mixing a color with black also darkens it. In the color picker, drag the lightness slider down to create shades of any hue.",
    },
    {
      q: "What colors are trending in web design?",
      a: "Current web design trends feature indigo and violet primaries, warm earth tones like terracotta and sage, soft pastel backgrounds, and high-contrast neon accents on dark mode surfaces for a modern, immersive feel.",
    },
    {
      q: "How do I check color accessibility?",
      a: "Use the WCAG contrast checker to test text and background color pairs. Aim for a ratio of at least 4.5:1 for normal text (AA) and 7:1 for enhanced contrast (AAA). Never rely on color alone to convey meaning.",
    },
    {
      q: "How many colors should a logo have?",
      a: "Most logos use 2-3 colors: a primary, a secondary and one accent. Too many colors dilute brand recognition, while single-color logos may lack versatility across different backgrounds and media.",
    },
    {
      q: "What is the best free color palette tool?",
      a: "The Color Palette Generator lets you create, explore and save palettes with 18 generation modes, contrast checking and color blindness simulation — completely free with no sign-up required.",
    },
    {
      q: "How do I make a color palette from a photo?",
      a: "Use an image color picker tool — upload your photo and the algorithm extracts the 5 most dominant colors using k-means clustering, giving you exact hex codes for each extracted shade.",
    },
    {
      q: "What colors are trending in 2026?",
      a: "Indigo and violet primaries, warm off-whites, terracotta earth tones, and muted sage greens dominate 2026 design trends. Digital lavender and peach fuzz remain popular from 2025.",
    },
    {
      q: "What is a color palette generator?",
      a: "A color palette generator creates harmonious color combinations using color theory algorithms. It can generate palettes based on complementary, analogous, triadic and other harmony rules from a single base color.",
    },
    {
      q: "How do I check if my colors are accessible?",
      a: "Use a contrast checker tool to verify your text and background colors meet WCAG AA (4.5:1) or AAA (7:1) ratios. Also test with color blindness simulators to ensure your design works for everyone.",
    },
    {
      q: "What is the difference between hex and RGB colors?",
      a: "Hex (#FF5733) and RGB (255, 87, 51) represent the same color in different notation. Hex uses base-16 with a # prefix, while RGB uses decimal values from 0-255 for red, green and blue channels.",
    },
    {
      q: "How do I choose colors for my website?",
      a: "Start with your brand personality — warm colors feel energetic, cool colors feel trustworthy. Pick one primary accent, one secondary, and use neutral grays for text and backgrounds. Keep it to 3-4 colors total.",
    },
    {
      q: "What are warm and cool colors?",
      a: "Warm colors (red, orange, yellow) evoke energy and excitement. Cool colors (blue, green, purple) create calm and trust. A balanced palette typically combines both for visual interest without overwhelm.",
    },
    {
      q: "How do I create a dark mode color palette?",
      a: "Dark mode uses dark gray backgrounds (#1a1a2e or #0f0f23), light text (#e0e0e0), and desaturated accent colors. Avoid pure black — dark grays reduce eye strain while maintaining contrast.",
    },
  ],
};

export const ABOUT_SEO: PageSeoContent = {
  body: [
    "Color Palettes is a curated color palette library and free generator built for designers, developers and creative teams who need beautiful, accessible color combinations — fast.",
    "The platform launched with a simple idea: finding the right color palette shouldn't take hours of trial and error. Every palette in the library is hand-picked and organized by color family, design style, theme and industry so you can find inspiration in seconds rather than scrolling endlessly through AI-generated noise.",
    "The palette generator creates harmonious color schemes in one click. Choose from 18 palette styles — random, harmonious, monochromatic, complementary, analogous, triadic, split-complementary, tetradic, pastel, neon, earth, vintage, minimalist, luxury, neutral, dark, vibrant and modern — and get a palette that works every time. Lock the colors you love, regenerate the rest, and export the result as CSS variables, Tailwind configuration, JSON, SVG or PNG.",
    "Every color in every palette shows its full identity: HEX, RGB and HSL values, luminance, color name, whether it is light or dark, and WCAG AA and AAA contrast ratios against white and black. This means you never have to open a separate contrast checker — the accessibility data is built right in.",
    "The community has contributed over 530,000 published palettes across every color family and design style. You can browse palettes by blue, red, orange, yellow, green, teal, navy, purple, pink, magenta, brown, beige, gold, grey, black and white — or filter by styles like pastel, neon, luxury, minimalist, modern, vintage, retro, natural, earth-tone, warm, cool, neutral, dark, light and aesthetic.",
    "Industry-specific palette pages provide complete color systems for websites, SaaS products, startups, ecommerce, hotels, restaurants, real estate, fashion, beauty, finance, healthcare, technology and gaming. Each page includes the exact hex codes, role assignments (primary, secondary, accent, background, surface, text, semantic states), accessibility notes and CSS-ready values.",
    "The tool suite includes a color picker, color converter, color mixer, color name finder, color contrast checker, gradient generator, color combination generator, color scheme generator and brand color palette builder. Every tool runs entirely in your browser — no data is uploaded and results are instant.",
    "Whether you are designing a startup landing page, building a design system, creating brand guidelines or just looking for color inspiration, Color Palettes gives you the tools and palettes to find the right colors quickly and confidently.",
    "Got a suggestion, found a bug, or want to report a palette? Contact us at hello@colorpalettes.site.",
  ],
  faqs: [
    {
      q: "What is Color Palettes?",
      a: "Color Palettes is a free color palette generator and curated library of over 530,000 hand-picked color palettes with hex, RGB and CSS codes for designers, developers and creative teams.",
    },
    {
      q: "Is Color Palettes free to use?",
      a: "Yes. All tools, palette generation, browsing and downloading are completely free. Registering lets you like palettes, save favorites, build collections and publish your own palettes.",
    },
    {
      q: "How many palettes are in the library?",
      a: "The library contains over 530,000 curated color palettes spanning 16 color families, 18 design styles and 13 industry categories.",
    },
    {
      q: "Can I use these palettes for commercial projects?",
      a: "Yes. All palettes and color codes on Color Palettes are free to use in any personal or commercial project without attribution.",
    },
    {
      q: "How do I contact Color Palettes?",
      a: "Email hello@colorpalettes.site for suggestions, bug reports, palette removal requests or partnership inquiries.",
    },
  ],
};

export const TRENDING_SEO: PageSeoContent = {
  body: [
    "The Trending page shows the most liked hex colors and popular palettes on Color Palettes right now. Trending colors are calculated from real user engagement — likes, saves and palette usage across the platform — so they reflect what designers are actually choosing for their projects.",
    "Each trending color shows its hex code, RGB values, total likes and the number of palettes it appears in. Click any color to see all palettes that use it, explore similar shades and copy the hex code instantly.",
    "The popular palettes section below the trending colors displays the most-liked complete palettes on the platform. These palettes are curated by the community's engagement signals — the more designers save, share and like a palette, the higher it ranks.",
    "Use trending colors as a starting point for your own palette, or as a signal about what is resonating in the design community right now. Pair a trending color with complementary or analogous hues using the palette generator to create something uniquely yours.",
    "Trending colors shift seasonally. Pastel tones dominate in spring, warm earth tones peak in autumn and high-saturation neons trend during summer and holiday campaigns. Bookmark this page to stay current.",
  ],
  faqs: [
    {
      q: "How are trending colors determined?",
      a: "Trending colors are ranked by real user engagement — likes, saves and palette usage across Color Palettes. The more designers interact with a color, the higher it ranks.",
    },
    {
      q: "How often do trending colors change?",
      a: "Trending rankings update in real time as users like and save palettes. Seasonal patterns are common: pastels in spring, warm tones in autumn and neons during summer and holidays.",
    },
    {
      q: "Can I create a palette from a trending color?",
      a: "Yes. Click any trending color to see palettes that use it, or open the palette generator and use the color as a starting point to build a custom palette around it.",
    },
    {
      q: "What are the most popular palette styles right now?",
      a: "Visit the Browse Palettes page to see palettes sorted by popularity. Current favorites include modern indigo palettes, warm earth-tone schemes and soft pastel combinations.",
    },
  ],
};

export const CREATE_SEO: PageSeoContent = {
  body: [
    "The Create page lets you build and publish your own color palette to Color Palettes community. Pick your colors, give it a name and share it with designers and developers worldwide.",
    "Start by entering hex codes directly, using the built-in color picker, or importing an existing palette from a URL. The palette editor supports 2 to 8 colors per palette and validates every hex code in real time.",
    "Give your palette a descriptive name that helps other designers find it. Add tags for color families (blue, red, green) and styles (pastel, neon, luxury, minimalist) so it appears in browse and search results.",
    "Preview your palette as a live card — the same format used across the library — before publishing. Once published, your palette gets its own permanent URL, open graph image and full SEO metadata so it can be discovered through search engines.",
    "To publish palettes you need a free account. Registering also lets you like your favorite palettes, save them to personal collections and track how many people use your published palettes.",
  ],
  faqs: [
    {
      q: "Do I need an account to create a palette?",
      a: "Yes. You need a free account to publish palettes to the library. Registering also lets you like palettes, save favorites and build personal collections.",
    },
    {
      q: "How many colors can a palette have?",
      a: "Each palette supports 2 to 8 colors. Most designers find 4–6 colors ideal for web and UI projects.",
    },
    {
      q: "Can I edit a palette after publishing?",
      a: "Currently published palettes cannot be edited after submission. Make sure your palette is correct before publishing.",
    },
    {
      q: "How do I share my palette?",
      a: "Every published palette gets a permanent URL like colorpalettes.site/palette/123-slug. Share the link on social media, in design tools or embed it in your portfolio.",
    },
  ],
};

export const PALETTES_INDEX_SEO: PageSeoContent = {
  body: [
    "The Browse Color Palettes page is the complete library index — every published palette on Color Palettes in one place. Browse by color family, design style or theme to find the exact palette you need.",
    "Color families include blue, red, orange, yellow, green, teal, navy, purple, pink, magenta, brown, beige, gold, grey, black and white. Each family page shows curated palettes dominated by that color, with hex codes, RGB values and one-click copy.",
    "Design styles include pastel, neon, luxury, minimalist, modern, vintage, retro, natural, earth-tone, warm, cool, neutral, dark, light and aesthetic. Style pages filter palettes by their overall mood and color characteristics.",
    "The theme section shows community tags — specific combinations like \"sunset\", \"ocean\", \"forest\" and \"cyberpunk\" that describe palette moods and visual themes.",
    "Use the palette feed to sort by recency, popularity or trending activity. Every palette can be liked, saved to a collection and exported as CSS, Tailwind, JSON, SVG or PNG.",
  ],
  faqs: [
    {
      q: "How many palettes are in the library?",
      a: "The library contains over 530,000 curated color palettes spanning 16 color families, 18 design styles and dozens of community themes.",
    },
    {
      q: "How do I sort palettes?",
      a: "Use the sort controls at the top of the palette feed to sort by most recent, most popular (most likes) or trending (gaining engagement fastest).",
    },
    {
      q: "Can I filter palettes by number of colors?",
      a: "Yes. Filter by 3, 4, 5, 6, 7, 8, 9 or 10 color palettes using the color count filter in the palette feed.",
    },
    {
      q: "What is the difference between color families and styles?",
      a: "Color families group palettes by their dominant hue (blue, red, green). Styles group palettes by mood and aesthetic (pastel, neon, luxury, minimalist). You can combine both filters.",
    },
  ],
};

export const HEX_PAGE_SEO: PageSeoContent = {
  body: [
    "Every hex color on Color Palettes has its own dedicated page showing the color name, RGB values and all published palettes that use that exact color. This makes it easy to find inspiration for any specific hex code.",
    "Click any hex code to copy it to your clipboard, or open the color in the palette generator to build a new palette around it. Browse similar colors and related color families to expand your options.",
    "Use the color family and style links below to explore more palettes that share similar hues and moods.",
  ],
  faqs: [
    {
      q: "What information does a hex color page show?",
      a: "Each hex color page shows the color name, RGB values, all palettes that use this color and links to browse similar colors and related color families.",
    },
    {
      q: "How do I find palettes with a specific color?",
      a: "Navigate to /color/hex/ followed by any 6-digit hex code to see every published palette on Color Palettes that contains that exact color.",
    },
    {
      q: "Can I copy the hex code from this page?",
      a: "Yes. Click any hex code on the page to copy it to your clipboard instantly. You can also open the color in the palette generator to build a new palette around it.",
    },
  ],
};

export const INDUSTRY_INDEX_SEO: PageSeoContent = {
  body: [
    "Every industry communicates through color. The right palette signals trust in finance, appetite in restaurants, calm in healthcare and luxury in fashion. These curated industry palettes give you the exact hex codes and role assignments that professional designers use for each sector.",
    "Each industry page includes a complete color system with primary, secondary, accent, background, surface, text and semantic state colors — plus the rationale for each choice and WCAG accessibility notes so you know exactly how to use each color.",
    "Whether you are building a SaaS dashboard, a restaurant menu, a healthcare portal or a gaming brand, start with the industry palette and customize from there. The colors are already tested for contrast, hierarchy and real-world use.",
  ],
  faqs: [
    {
      q: "Why do different industries use different colors?",
      a: "Color psychology and convention shape industry palettes. Blue signals trust (finance, tech), red stimulates appetite (restaurants), teal communicates care (healthcare) and dark tones suggest luxury (fashion, hotels).",
    },
    {
      q: "Can I use industry palettes for any project?",
      a: "Yes. Industry palettes are starting points — use them as-is or customize any color. The role assignments (primary, accent, background, text) make it easy to adapt a palette to your brand.",
    },
    {
      q: "Are industry palettes accessible?",
      a: "Every industry page includes WCAG accessibility notes with contrast ratios for key color pairs. All recommended text colors exceed WCAG AA for normal body text.",
    },
    {
      q: "How do I download an industry palette?",
      a: "Copy individual hex codes with one click on the industry page, or use the palette generator to input the hex values and export the complete palette as CSS, Tailwind, JSON, SVG or PNG.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Combo body content — keyed by combo slug                            */
/* ------------------------------------------------------------------ */

export function getComboBody(slug: string): string[] {
  const bodies: Record<string, string[]> = {
    "red-and-blue": [
      "Red and blue sit on nearly opposite sides of the color wheel, creating a dynamic tension that the eye finds both stimulating and balanced. Red advances visually — it feels urgent and close — while blue recedes, creating depth. When used together in a palette, this push-pull dynamic generates visual energy that neither color achieves alone. The pairing carries deep cultural associations: patriotism in the United States and United Kingdom, the contrasting elements of fire and water, and the classic sports rivalries that define team colors across the globe.",
      "In web design, red-and-blue palettes demand careful proportion control. A common mistake is giving each color equal weight, which creates visual competition and fatigue. Instead, choose one as the dominant — typically blue for headers, navigation and primary surfaces — and reserve red for high-impact accents like CTAs, badges and alert states. This 70-30 split lets blue establish trust while red injects urgency at the moments that matter most. White or near-white backgrounds amplify the clarity of both colors, while dark charcoal text ensures readability across all elements.",
      "The practical applications of red and blue span sports branding, political campaigns, entertainment, automotive and fast-food chains. Think Pepsi's iconic red-and-blue globe, the Marvel and DC comic universes or the French tricolor flag. For accessible design, ensure your red text meets contrast requirements on white — use a deeper crimson like #B91C1C rather than pure red for body copy. Pair red and blue with a warm neutral like cream or a cool neutral like slate to add breathing room and prevent the combination from feeling overwhelming."
    ],
    "red-and-white": [
      "Red and white is one of the most visually immediate pairings in design. The crispness of white amplifies red's intensity, creating a combination that feels bold, clean and unapologetically confident. This is the palette of sports teams, editorial mastheads and national flags because it communicates energy and clarity in equal measure. The white acts as a canvas that lets red shout without visual clutter, which is why it dominates retail signage, sale banners and attention-grabbing campaigns.",
      "When building a red-and-white palette for web design, the ratio is everything. Use white as your primary background — it maximizes readability and lets red accents pop without fatigue. Red should appear sparingly but decisively: navigation highlights, CTA buttons, sale badges and key brand moments. A common pattern is red header bar on white body, or white navigation on red hero section. Avoid red body text on white backgrounds; save it for short headlines and interactive elements where its urgency serves a purpose.",
      "This pairing excels in sports branding, news media, food delivery and promotional campaigns. Think Coca-Cola, Target or any major newspaper masthead. The combination also works beautifully in minimalist contexts — a single red accent on an otherwise white page creates maximum focal impact. For accessibility, use crimson (#DC2626) or deeper for large text and avoid using red alone to communicate status — always pair it with icons or descriptive labels."
    ],
    "red-and-black": [
      "Red and black is the most dramatic pairing in the designer's toolkit. Black absorbs all light and creates a void of ultimate sophistication, while red pierces through it with visceral intensity. Together they create a sense of power, danger and luxury that no other two-color combination can match. This is the palette of high fashion (Yves Saint Laurent), automotive brands (Ferrari) and nightlife culture — contexts where drama and premium positioning are the primary objectives.",
      "In digital design, red-and-black palettes require extreme restraint. Black should dominate as the background, creating a stage for red accents to glow. This dark-mode-first approach makes red buttons, links and highlights appear luminous, almost as if they are self-illuminated. The psychological impact is immediate: users feel they are in a premium, exclusive environment. Reserve red for CTAs, active states and critical alerts, and use mid-gray text for body content on black to prevent the harsh vibration of pure white on black.",
      "This combination is ideal for luxury fashion, automotive, entertainment, music platforms and nightlife brands. The key to avoiding an aggressive or overwhelming feel is introducing warm grays and soft whites for body text and secondary elements. A touch of gold can elevate the palette further into luxury territory. For accessibility, ensure red elements on black meet contrast requirements — medium red (#EF4444) on pure black achieves 4.6:1, passing WCAG AA for large text."
    ],
    "red-and-gold": [
      "Red and gold is a pairing saturated with cultural meaning and luxury associations. In East Asian traditions, particularly Chinese culture, red and gold symbolize prosperity, luck and celebration — which is why this combination dominates Lunar New Year designs, wedding invitations and premium product packaging. The warmth of red combined with the metallic luminosity of gold creates a palette that feels simultaneously festive and refined, energetic and prestigious.",
      "In web design, red-and-gold works best when gold serves as the accent rather than the dominant. A deep red or burgundy primary surface with gold highlights for star ratings, premium badges and key decorative elements creates a luxury hierarchy that communicates quality without gaudiness. The risk with this combination is overusing gold — when too much metallic appears, the design shifts from premium to tacky. Restrict gold to 5-10% of the visual space for maximum impact.",
      "This palette shines in hospitality, luxury retail, award ceremonies, cultural events and premium food branding. Pair it with cream or ivory backgrounds instead of pure white to maintain the warm, rich atmosphere. Deep burgundy (#800000) works better than bright red for body-level applications, while gold (#C9A227) or goldenrod (#DAA520) provides the right balance of warmth and sophistication for accents."
    ],
    "red-and-green": [
      "Red and green are complementary colors — directly opposite each other on the color wheel — which means they create the strongest possible hue contrast when paired. While most people associate this combination with Christmas, the pairing has deep roots in nature (berries on foliage, flowers in gardens) and carries powerful associations with appetite, vitality and organic freshness when used with muted or natural tones.",
      "The key to making red and green sophisticated is avoiding pure saturated versions of both. Instead, pair a muted red like terracotta (#E2725B) or brick (#B22222) with a natural green like sage (#9CAF88) or forest (#228B22). This desaturated approach removes the holiday association while retaining the complementary energy. In food and restaurant branding, this earthy red-green combination triggers appetite and signals fresh ingredients, which is why farm-to-table restaurants and organic food brands frequently use it.",
      "For accessibility, red and green together requires extreme care — approximately 8% of men have red-green color blindness. Never use these colors as the sole differentiator between states (success vs. error). Always pair them with icons, text labels and patterns. When the tones are sufficiently different in lightness (a dark green with a light red, for example), users with color vision deficiency can often distinguish them by luminance alone."
    ],
    "blue-and-white": [
      "Blue and white is the most universally trusted color combination in design. From Delft pottery to corporate websites, this pairing communicates cleanliness, clarity and professionalism with effortless authority. Blue carries deep associations with trust, stability and calm, while white provides a canvas of purity and openness. Together they create a visual language that transcends culture and industry — which is why blue-and-white dominates the identities of social media platforms, banks, airlines and healthcare providers worldwide.",
      "In web design, blue-and-white is the gold standard for conversion-focused interfaces. Use white as your primary background for maximum readability and a sense of spaciousness, then deploy blue strategically for buttons, links, navigation and key brand moments. The shade of blue determines the mood: sky blue (#87CEEB) feels friendly and approachable, royal blue (#4169E1) projects authority and trust, while deep navy (#1E3A5F) creates a premium, institutional feel. Pair with dark navy or charcoal text (#0F172A) for body copy.",
      "This palette works in virtually every context: SaaS dashboards, healthcare portals, financial services, education platforms and ecommerce sites. It is so reliable that designers sometimes avoid it for fear of being generic — but the reason it is ubiquitous is because it consistently performs. Add a single warm accent (amber, coral or gold) to differentiate your brand within the blue-and-white framework."
    ],
    "blue-and-black": [
      "Blue and black create a sleek, tech-forward palette that feels modern, authoritative and immersive. The near-black backdrop makes blue accents appear to glow with electric energy, producing a dark-mode aesthetic that has become the signature of SaaS products, developer tools and fintech platforms. This combination signals that the product is serious, precise and built for technical users who spend long hours staring at screens.",
      "The practical advantage of blue-on-black is reduced eye strain and enhanced visual hierarchy. Blue elements on dark surfaces carry more perceived luminosity than they would on white, meaning fewer pixels of blue are needed to create focal points. Use a vibrant blue (#3B82F6) or electric blue (#2563EB) for interactive elements, links and highlights, while keeping body text in light gray (#E2E8F0) rather than pure white to reduce harsh contrast during extended reading sessions.",
      "This palette is the natural choice for technology brands, gaming platforms, dark-mode-first applications and premium digital products. The dark background creates a cinematic, immersive quality that makes content feel important. For accessibility, ensure blue text on dark backgrounds maintains a 4.5:1 contrast ratio — most medium blues pass easily. Avoid pure black (#000000) for large surfaces; use a near-black like #0F172A or #111827 for softer, more comfortable viewing."
    ],
    "blue-and-gold": [
      "Blue and gold is the archetypal prestige pairing, found in everything from university crests to luxury hotel branding. Navy blue projects institutional authority, stability and deep trust, while gold accents signal premium quality, achievement and exclusivity. This combination has centuries of cultural weight behind it — royal standards, academic regalia and military honors have used blue and gold to denote excellence and honor across civilizations.",
      "In design, the ratio of blue to gold determines the mood. A navy-dominant palette with restrained gold accents (5-10%) reads as professional and trustworthy with a premium edge — ideal for finance, law and higher education. When gold appears more generously (15-20%), the combination shifts toward celebration and hospitality. The most effective implementations use gold sparingly: star ratings, award badges, premium tier indicators and key decorative elements against deep navy surfaces.",
      "This pairing excels in financial services, luxury hospitality, academic institutions and premium consumer brands. For web design, pair deep navy (#1E3A5F) with metallic gold (#C9A227) and cream (#FFFDD0) backgrounds. Avoid pure white backgrounds with gold, as the contrast can feel harsh rather than elegant. For dark-mode applications, navy backgrounds with gold highlights create a particularly opulent effect."
    ],
    "blue-and-green": [
      "Blue and green are analogous neighbors on the color wheel, creating naturally harmonious palettes that feel calm, organic and inherently balanced. This pairing evokes the natural world — sky meeting forest, ocean touching shoreline — and carries deep associations with wellness, sustainability and renewal. The combination works because the shared cool undertones create visual cohesion while the distinct hues provide enough contrast for clear hierarchy.",
      "In web design, blue-and-green palettes thrive in healthcare, environmental, education and wellness contexts. Use teal (#0D9488) as a bridge between pure blue and pure green to create a more sophisticated, unified palette. A blue primary with green success states and accents creates a visual system where blue establishes trust and green confirms positive outcomes — a natural semantic mapping that users intuitively understand.",
      "This combination is particularly effective for brands that want to communicate both reliability (blue) and growth or health (green). Think biotech companies, eco-friendly products, meditation apps and organic food brands. For accessibility, ensure sufficient lightness contrast between the two colors — a light blue with a dark green, or vice versa — so they remain distinguishable for users with color vision deficiency."
    ],
    "blue-and-purple": [
      "Blue and purple blend seamlessly as adjacent hues on the color wheel, producing rich, contemplative palettes with strong creative energy. The transition from blue's calm reliability to purple's imaginative depth creates a visual spectrum that feels immersive and emotionally complex. This combination has become the signature of entertainment platforms, creative tools and gaming brands that want to signal both trustworthiness and creative ambition.",
      "In digital design, the blue-to-purple gradient has become an iconic visual treatment — the Instagram logo, Twitch branding and countless SaaS products use this blend to create a sense of infinite depth and creative possibility. For solid-color palettes, pair a deep blue primary with purple accents to create a system that feels professional yet distinctive. The key is maintaining enough lightness contrast between the two colors so they don't merge into a muddy indigo at smaller sizes.",
      "This palette works exceptionally well for entertainment, music, gaming, creative software and digital art platforms. Purple's association with imagination combined with blue's trust creates a brand personality that is both reliable and innovative. For dark-mode design, blue and purple accents glow vibrantly against charcoal backgrounds, creating immersive, cinematic interfaces."
    ],
    "green-and-white": [
      "Green and white radiate freshness, growth and transparency — a combination that feels honest and healthful. Green carries deep associations with nature, vitality and positive action, while white provides a clean, uncluttered canvas that amplifies green's natural energy. This pairing communicates environmental consciousness and clean living with effortless clarity, which is why it dominates organic food brands, sustainability initiatives and health-focused platforms.",
      "In web design, green-and-white is the natural choice for eco-brands, wellness apps, organic products and any interface that wants to feel fresh and trustworthy. Use white as the primary background with green for CTAs, navigation highlights and success states. A medium green like #16A34A provides sufficient contrast on white for both text and buttons, while lighter greens like mint (#98FF98) work as tinted backgrounds for cards and sections.",
      "This palette excels in sustainability messaging, health and fitness, organic food, agriculture and environmental education. The combination's simplicity makes it highly versatile — add a warm accent like gold or terracotta to create a premium eco aesthetic, or pair with charcoal for a more modern, sophisticated interpretation."
    ],
    "green-and-black": [
      "Green and black create a bold, high-contrast pairing that feels simultaneously natural and futuristic. The dark backdrop makes green accents appear luminous and alive — as if glowing with bioluminescent energy. This combination bridges the organic associations of green (nature, growth, sustainability) with the modern sophistication of black (technology, luxury, mystery), creating a versatile palette that works across outdoor brands, fintech platforms and gaming interfaces.",
      "In design, green-on-black has become the visual language of technology and finance. Stock market dashboards, coding terminals and cybersecurity brands all leverage this combination because green signals positive outcomes (profit, success, security) while black creates an environment of focus and seriousness. For web design, use near-black (#0F172A) rather than pure black for large surfaces, and vibrant green (#22C55E) or emerald (#10B981) for interactive elements.",
      "This palette is ideal for fintech dashboards, gaming platforms, outdoor adventure brands, cybersecurity products and any dark-mode-first interface. The green glow on dark surfaces creates an immersive, tech-forward atmosphere that feels premium and focused. Ensure green accents maintain sufficient contrast for accessibility — most medium greens pass WCAG AA on dark backgrounds."
    ],
    "green-and-gold": [
      "Green and gold evoke the opulence of natural gemstones — emerald set in gold, jade adorned with golden filigree. This pairing bridges organic warmth with luxurious metallic shine, creating palettes that feel both grounded and precious. The combination carries associations of wealth rooted in nature: think old-money country clubs, fine wine labels and premium organic skincare. It communicates quality that is authentic rather than manufactured.",
      "In web design, green-and-gold works best with deep, muted greens rather than bright lime tones. Forest green (#228B22), emerald (#50C878) or sage (#9CAF88) paired with gold (#C9A227) accents create a premium organic aesthetic. Use green for primary surfaces and brand identity, with gold appearing only on luxury indicators: premium badges, star ratings and decorative accents. Cream or warm white backgrounds enhance the natural warmth of the combination.",
      "This pairing shines in premium organic brands, upscale wellness, hospitality, wine and spirits, and eco-luxury products. The key to sophistication is restraint with gold — it should feel like jewelry on a green dress, not the dress itself. A 70-25-5 split of green, cream and gold creates a palette that feels premium without appearing gaudy."
    ],
    "green-and-yellow": [
      "Green and yellow bring spring-like energy and natural optimism to any palette. As analogous hues sitting next to each other on the color wheel, they create a harmonious, unified feel that evokes sunlight filtering through new leaves. This combination carries universal associations with freshness, renewal and youthful vitality — making it particularly effective for brands targeting families, education and natural products.",
      "In web design, the key to green-and-yellow is managing warmth and contrast. Use yellow as a warm accent for highlights, badges and attention-grabbing elements, while green serves as the primary brand color and success indicator. Golden yellow (#F59E0B) reads as more sophisticated than pure yellow (#FFFF00) and maintains better contrast against white backgrounds. Pair with cream rather than pure white to maintain the warm, organic atmosphere.",
      "This palette is ideal for education brands, children's products, organic food, spring campaigns and environmental initiatives. It communicates freshness and approachability without the clinical feel of cooler palettes. For accessibility, yellow should never serve as body text — use it exclusively for decorative accents and highlights where its energy adds value without compromising readability."
    ],
    "black-and-white": [
      "Black and white is the ultimate expression of contrast, sophistication and timelessness. As the foundation of all visual design, this monochromatic pairing works in every context from luxury fashion to newspaper typography, providing a base that never dates and never competes with content. The power of black and white lies in its purity — every other color, image and piece of content placed against this foundation appears more vivid and intentional.",
      "In web design, black and white form the scaffolding of visual hierarchy. White backgrounds create spacious, clean environments where content is the hero. Black text on white achieves the highest possible contrast ratio, making it the most readable combination for body text. When using black-and-white as a complete palette, add depth through gray tones: light gray for borders and subtle backgrounds, medium gray for secondary text, and near-black for primary text and headings.",
      "This palette is universal — it works for editorial design, luxury fashion, minimal product interfaces, photography portfolios and corporate branding. The challenge is preventing sterility: strong typography, generous whitespace and high-quality imagery transform black-and-white from boring to sophisticated. Consider adding one deliberate accent color to create focal points and brand personality within the monochrome framework."
    ],
    "black-and-gold": [
      "Black and gold is the archetypal luxury pairing — the combination that instantly signals exclusivity, premium quality and celebration. Black absorbs all light, creating a void of ultimate sophistication, while gold reflects light and radiates warmth and value. Together they produce maximum perceived luxury, which is why this combination dominates fashion houses, luxury hotels, award ceremonies and premium product launches across every industry.",
      "In design, black-and-gold requires extreme restraint to maintain its premium feel. Black should dominate as the background or primary surface, occupying 70-80% of the visual space. Gold appears only as the jewel — small, luminous accents that catch the eye and signal quality. Use gold (#C9A227) for star ratings, premium badges, decorative borders and key brand moments. Too much gold transforms luxury into gaudiness; too little makes the combination feel like generic black with a color accent.",
      "This palette excels in luxury fashion, premium hospitality, award platforms and high-end product launches. Pair with cream or warm white text rather than pure white to maintain the warm, rich atmosphere. For dark-mode design, black-and-gold creates a particularly opulent effect where gold accents appear to glow against the dark void. Avoid using gold for body text — it fails contrast requirements on both black and white backgrounds."
    ],
    "pink-and-white": [
      "Pink and white create a soft, inviting palette that feels modern, approachable and gently feminine. The white backdrop amplifies pink's warmth while preventing it from feeling overwhelming, creating a combination that is both energetic and calming. This pairing has become the signature of contemporary beauty brands, wellness apps and lifestyle platforms that want to feel warm, human and premium without the heaviness of darker palettes.",
      "In web design, pink-and-white works best with blush or rose pinks rather than hot pink or fuchsia. Soft pink (#FBC4D4) or rose (#EC4899) as accent colors against white backgrounds create a palette that feels fresh and modern. Use pink for CTAs, highlights and brand moments, keeping body text in dark charcoal (#374151) for optimal readability. The lightness of the palette makes it particularly effective for mobile interfaces and social-first brands.",
      "This combination dominates beauty, wellness, fashion, wedding and lifestyle branding. It communicates warmth and approachability while maintaining a clean, professional aesthetic. For a more sophisticated interpretation, pair pink-and-white with touches of gold or gray to add depth and prevent the palette from feeling too youthful."
    ],
    "pink-and-black": [
      "Pink and black is a bold, fashion-forward combination that balances sweetness with edge. The stark contrast between pink's warmth and black's depth creates a pairing that feels confident, unapologetic and modern. This combination has become iconic in streetwear, nightlife branding and fashion editorial, where it signals both femininity and power — softness with an attitude.",
      "In design, pink-and-black works best with black as the dominant and pink as the accent. A black background with hot pink (#FF69B4) or blush pink (#FBC4D4) highlights creates a dramatic, high-energy interface that feels premium and bold. The pink should appear at moments of interaction: CTAs, active states, hover effects and brand accents. For body text on black, use light gray (#E5E7EB) rather than white to reduce harsh contrast during extended reading.",
      "This palette excels in fashion, nightlife, music, entertainment and youth-focused brands. The combination's inherent drama makes it particularly effective for hero sections, product launches and campaign pages. For a more refined interpretation, use dusty rose (#C08081) with charcoal (#36454F) instead of pure black to soften the contrast while maintaining the edgy aesthetic."
    ],
    "pink-and-gold": [
      "Pink and gold combine feminine warmth with luxurious metallic shine, creating a palette that feels celebratory, refined and aspirational. The soft blush tones of pink paired with gold's luminous warmth produce an atmosphere of gentle opulence — luxury without heaviness, celebration without excess. This combination has become the standard for wedding branding, boutique beauty and premium feminine lifestyle products.",
      "In web design, pink-and-gold works best with soft blush pink as the dominant and gold as the accent. A blush (#F9A8D4) or rose (#FB7185) primary with gold (#C9A227) highlights for star ratings, premium badges and decorative elements creates an elegant hierarchy. Cream or warm white backgrounds enhance the warm, inviting atmosphere. Avoid using gold for text or interactive elements — it doesn't meet contrast requirements and loses its metallic character when used at text scale.",
      "This pairing dominates wedding invitations, beauty branding, boutique hospitality and luxury feminine products. The combination communicates quality and care, making it ideal for brands that want to feel premium yet approachable. Add a touch of deep plum or charcoal for text to ensure readability and add sophistication to the overall palette."
    ],
    "pink-and-gray": [
      "Pink and gray balance warmth with cool sophistication. Gray's neutral, industrial quality grounds pink's emotional energy into a modern, editorial palette that feels balanced and considered. This combination bridges the gap between playful and professional, making it ideal for brands that want personality without sacrificing credibility. The gray acts as a stabilizer, preventing pink from feeling too youthful or frivolous.",
      "In web design, pink-and-gray creates a modern editorial aesthetic. Use medium gray (#6B7280) or slate (#64748B) for body text, borders and secondary elements, with pink appearing in CTAs, highlights and brand moments. A light gray background (#F3F4F6) with blush pink accents creates a soft, professional palette that works across fashion, interior design and lifestyle platforms. The combination is particularly effective for brands targeting design-conscious audiences.",
      "This palette excels in interior design, fashion editorial, modern beauty brands and lifestyle publications. The gray foundation provides the editorial credibility that allows pink to express personality without undermining professionalism. For dark-mode variations, charcoal backgrounds with blush pink accents create a sophisticated, moody alternative."
    ],
    "orange-and-blue": [
      "Orange and blue are complementary opposites on the color wheel, creating the most dynamic warm-cool contrast possible. Blue establishes trust and calm while orange injects energy and friendliness, producing a combination that feels simultaneously reliable and exciting. This is the most common pairing in movie poster design, sports branding and tech startup logos because it achieves maximum visual impact with natural harmony.",
      "In web design, the orange-and-blue formula is proven to drive conversions. Blue backgrounds or blue primary elements establish the trustworthy environment, while orange CTAs, buttons and highlights draw the eye to action points. The warmth of orange advances visually against blue's receding quality, naturally creating a focal hierarchy that guides users toward conversion moments. Use deep navy (#1E3A5F) with vibrant orange (#F97316) for the strongest contrast.",
      "This palette dominates sports branding, entertainment, technology startups and any context where both trust and energy are essential. The combination works across both light and dark modes, though dark-mode implementations where orange glows against deep blue-black create particularly striking, immersive interfaces."
    ],
    "orange-and-black": [
      "Orange and black create a bold, high-visibility combination that commands attention. The warm energy of orange against black's depth produces a palette associated with both seasonal festivity (Halloween, autumn) and industrial strength (construction, caution). This pairing's inherent drama makes it effective for any brand that needs to be noticed quickly and remembered.",
      "In design, orange-on-black has strong functional associations — construction signage, safety equipment and warning labels all use this combination for maximum visibility. In branding and web design, this translates to bold, confident interfaces where orange CTAs and highlights pop against dark backgrounds. Use near-black (#111827) rather than pure black for softer viewing, and vibrant orange (#F97316) or amber (#F59E0B) for interactive elements.",
      "This palette works well for automotive, construction, sports, seasonal campaigns and any brand that wants to project boldness and energy. The dark backdrop makes orange appear luminous, creating a premium feel when paired with clean typography and generous whitespace. Avoid overusing orange — keep it reserved for the 15-20% of the interface that needs to draw immediate attention."
    ],
    "orange-and-white": [
      "Orange and white create a friendly, energetic palette that feels open, inviting and approachable. The white backdrop lets orange's warmth shine without visual competition, producing a combination that signals creativity, enthusiasm and accessibility. This pairing is the natural choice for startups, food brands and creative studios that want to feel energetic without being aggressive.",
      "In web design, orange-and-white works best with orange as the accent and white as the primary surface. The friendly warmth of orange makes it an excellent CTA color — studies consistently show orange buttons outperform neutral alternatives in conversion testing. Use orange for primary actions, navigation highlights and brand moments, with dark charcoal text (#1C1917) on white backgrounds for optimal body text readability.",
      "This combination excels in food brands, creative agencies, startup landing pages and educational platforms. It communicates optimism and energy while the white foundation keeps things professional and readable. For a more sophisticated look, introduce warm gray or cream alongside white to reduce the clinical feel and add warmth to secondary surfaces."
    ],
    "purple-and-gold": [
      "Purple and gold is the color of royalty — literally. For millennia, Tyrian purple dye was so expensive that only emperors could afford it, and gold has been humanity's universal symbol of value for five thousand years. This pairing carries an unmistakable aura of power, luxury and exclusive prestige. In modern design, it communicates premium quality and creative sophistication in equal measure.",
      "In web design, purple-and-gold works best with deep purple as the dominant and gold as the accent. A plum (#8E4585) or indigo (#4B0082) primary surface with gold (#C9A227) highlights creates a regal atmosphere that feels both creative and prestigious. The gold should appear only on premium indicators: star ratings, award badges and luxury tier markers. Overusing gold dilutes its premium association — reserve it for 5-10% of the visual space.",
      "This palette dominates luxury beauty, premium entertainment, award platforms and high-end hospitality. The combination's regal associations make it particularly effective for brands that want to communicate both creativity (purple) and quality (gold). Pair with cream backgrounds rather than pure white to maintain the warm, rich atmosphere that this palette demands."
    ],
    "purple-and-white": [
      "Purple and white balance creative energy with clean clarity. The white space gives purple room to express personality without visual clutter, creating a combination that feels simultaneously imaginative and professional. This pairing has become the signature of creative tools, design software and innovation platforms that need to signal both trustworthiness and creative ambition.",
      "In web design, purple-and-white works with purple as the primary brand color and white as the foundation. Violet (#7C3AED) or indigo (#4F46E5) for CTAs, navigation and brand moments against white backgrounds creates a clean, modern aesthetic. The contrast between saturated purple and crisp white produces a visual clarity that makes interfaces feel fresh and purposeful. Pair with light gray (#F3F4F6) for secondary surfaces and dark text (#1E1B4B) for body copy.",
      "This palette excels in creative software, education platforms, wellness apps and modern SaaS products. It communicates innovation and approachability — the combination that says 'we are creative but also reliable.' For a more dramatic interpretation, use deep purple headlines with white body text to create a strong typographic hierarchy."
    ],
    "purple-and-black": [
      "Purple and black create an immersive, mysterious palette with strong digital and nightlife energy. The dark backdrop makes purple accents appear to glow with neon intensity, producing an atmosphere that feels futuristic, creative and slightly otherworldly. This combination has become the visual language of gaming platforms, streaming services and entertainment brands that want to signal immersion and creative ambition.",
      "In design, purple-on-black functions like neon on midnight — the dark surface absorbs surrounding light, allowing purple to appear as if it is self-illuminated. Use deep black (#0B0B0F) for backgrounds and vibrant violet (#7C3AED) or magenta-purple for accents, highlights and interactive elements. Body text should use light gray (#E2E8F0) rather than pure white to reduce harsh contrast during extended sessions.",
      "This palette is ideal for gaming interfaces, music platforms, streaming services and any brand targeting creative, digitally-native audiences. The combination's inherent drama makes it particularly effective for hero sections, product showcases and immersive landing pages. For accessibility, most medium purples maintain sufficient contrast against dark backgrounds for interactive elements."
    ],
    "yellow-and-black": [
      "Yellow and black is nature's warning palette — the coloring of bees, wasps and poison dart frogs signals danger with maximum visibility. In human design, this combination dominates caution signage, taxi cabs and construction equipment precisely because it is the highest-visibility pairing possible. The extreme contrast between yellow's brightness and black's depth creates a visual impact that is impossible to ignore.",
      "In design, yellow-and-black works best when yellow serves as the accent and black as the dominant. Use black backgrounds with yellow highlights for attention-grabbing elements: warning states, featured content, key metrics and bold brand moments. Pure yellow (#FFFF00) can be harsh on screens — golden yellow (#F59E0B) or amber (#FFBF00) provide the same energy with better readability and a more refined aesthetic.",
      "This palette excels in construction brands, streetwear, industrial design, cautionary UI and any brand that wants to project boldness and high visibility. The combination's inherent intensity makes it powerful for hero sections and key callouts, but overwhelming for full-page layouts. Reserve yellow for the 10-15% of the interface that demands immediate attention."
    ],
    "yellow-and-blue": [
      "Yellow and blue bring cheerful contrast and Nordic charm. The warm optimism of yellow against cool, trustworthy blue creates a balanced, approachable palette that feels sunny and dependable at the same time. This combination carries associations with Scandinavian design, childhood education and summer — contexts where happiness and reliability coexist naturally.",
      "In web design, yellow-and-blue works best with blue as the primary and yellow as the accent. A deep blue (#2563EB) primary with yellow (#F59E0B) highlights for star ratings, badges and attention-grabbing elements creates a friendly, accessible palette. Use yellow sparingly — it is a high-visibility color that demands attention, so reserve it for the elements that matter most. White backgrounds keep the combination feeling fresh and open.",
      "This palette is ideal for education platforms, children's brands, summer campaigns and any brand that wants to feel approachable and optimistic. The combination's natural balance between warm and cool makes it versatile across both light and dark modes, though light implementations tend to feel more consistent with the palette's sunny disposition."
    ],
    "yellow-and-green": [
      "Yellow and green evoke sun-drenched fields and fresh spring growth. This nature-inspired pairing radiates optimism, vitality and youthful energy. The analogous relationship between these hues creates a harmonious, unified feel that the eye processes as naturally cohesive — as if both colors belong together because they are drawn from the same natural landscape.",
      "In web design, yellow-and-green works best with green as the primary and yellow as the accent. A natural green (#16A34A) primary with golden yellow (#F59E0B) highlights creates a palette that feels organic and approachable. This combination is particularly effective for eco-brands, organic food packaging and education platforms. Cream backgrounds enhance the natural warmth while maintaining readability for body text.",
      "This palette shines in sustainability brands, organic food, spring campaigns and educational content. The combination's natural harmony makes it feel authentic rather than designed, which is valuable for brands that want to communicate genuine connection to nature and fresh ingredients. For accessibility, ensure sufficient lightness contrast between the green and yellow when used together in data visualization."
    ],
    "teal-and-coral": [
      "Teal and coral is the modern designer's favorite warm-cool pairing — a combination that has surged in popularity across wedding design, coastal branding and contemporary SaaS interfaces. Teal's calm sophistication bridges blue's trustworthiness with green's freshness, while coral's warm pink-orange energy adds friendliness and human warmth. Together they create a balanced, contemporary palette that feels coastal, fresh and effortlessly stylish.",
      "In web design, teal-and-coral creates a distinctive identity that stands out from the sea of blue-and-orange tech brands. Use teal as the primary for headers, navigation and main brand elements, with coral for CTAs, highlights and moments of warmth. The combination works beautifully on white backgrounds, where both colors maintain their vibrancy without competing. Coral (#FF7F50) on white achieves approximately 3.2:1 contrast — suitable for large text and buttons but not small body copy.",
      "This palette dominates modern branding, coastal hospitality, wellness platforms and contemporary product design. The combination's distinctive personality makes it immediately recognizable, which is valuable for brands seeking differentiation. Pair with cream or light gray for a softer, more organic feel, or with dark charcoal for a more dramatic, high-contrast interpretation."
    ],
    "mint-and-cream": [
      "Mint and cream form a soft, soothing palette that feels like a breath of fresh air. The gentle green of mint combined with the warm off-white of cream creates an atmosphere of nurturing calm — as if the interface itself is taking care of you. This combination carries strong associations with wellness, healing and gentle care, making it particularly effective for brands in health, beauty and family-oriented spaces.",
      "In web design, mint-and-cream works best as a light, background-focused palette. Mint (#98FF98) or lighter variants serve as tinted backgrounds for cards and sections, while cream (#FFFDD0) provides the primary page surface. Dark text in deep green (#14532D) or charcoal ensures readability. The softness of the palette makes it ideal for wellness apps, meditation platforms, baby products and healthcare interfaces where reducing visual stress is a priority.",
      "This combination excels in wellness, healthcare, baby products, spa and hospitality branding. The palette's inherent gentleness communicates care and attention, which builds trust with audiences seeking nurturing experiences. For a more modern interpretation, pair with crisp white and one deeper teal accent to add sophistication without sacrificing the calming quality."
    ],
    "navy-and-gold": [
      "Navy and gold is the definitive prestige pairing — the combination that instantly communicates authority, tradition and premium quality. Deep navy blue carries centuries of institutional trust, from naval uniforms to corporate boardrooms, while gold signals achievement, exclusivity and luxury. Together they create a visual language of established excellence that is recognized across cultures and industries.",
      "In web design, navy-and-gold requires disciplined restraint to maintain its premium character. Navy (#1E3A5F) should dominate as the primary surface, creating a foundation of authority. Gold (#C9A227) appears sparingly on star ratings, premium indicators and key decorative elements — never as body text, which fails contrast requirements on both light and dark backgrounds. Cream (#FFFDD0) or warm white backgrounds add warmth without competing with the primary pairing.",
      "This palette excels in luxury hotels, law firms, financial institutions, universities and any brand that communicates established authority. The combination's regal associations make it powerful but potentially stuffy — modernize it with clean sans-serif typography, generous whitespace and one unexpected accent color to signal that the institution is current, not archaic."
    ],
    "coral-and-gray": [
      "Coral and gray balance warm vitality with cool restraint. Gray's neutral, industrial quality provides a sophisticated foundation that lets coral's friendly warmth take center stage without feeling overwhelming. This combination bridges the gap between playful and professional, creating a modern editorial aesthetic that works across lifestyle, fashion and interior design contexts.",
      "In web design, coral-and-gray creates a refined, contemporary palette. Medium gray (#6B7280) for body text, borders and secondary elements provides the structured foundation, while coral (#FF7F50) appears in CTAs, highlights and brand moments. Light gray backgrounds (#F3F4F6) keep the interface clean and professional, while coral accents add the warmth and personality that prevents the gray from feeling cold or clinical.",
      "This palette dominates lifestyle brands, modern editorial design, interior design platforms and fashion-forward products. The combination's balanced temperature makes it versatile across both light and dark modes, with dark charcoal and coral creating a particularly dramatic, moody alternative. The gray foundation provides the credibility that allows coral to express personality without undermining professionalism."
    ],
    "lavender-and-gold": [
      "Lavender and gold blend soft romance with luxurious metallic warmth, creating a palette that feels dreamy, ethereal and premium. Lavender's gentle purple tones evoke calm, femininity and spiritual calm, while gold adds a layer of celebration and premium quality. Together they produce an atmosphere of gentle opulence — luxury that feels approachable rather than intimidating.",
      "In web design, lavender-and-gold works best with lavender as the dominant and gold as the accent. Soft lavender (#E6E6FA) backgrounds create a calming canvas, with gold (#C9A227) appearing only on premium indicators and decorative elements. Dark plum or deep purple text ensures readability against the light lavender backdrop. The palette's softness makes it particularly effective for brands in beauty, weddings and boutique hospitality.",
      "This combination excels in wedding brands, beauty products, boutique hospitality and luxury feminine branding. The combination's dreamy quality makes it immediately distinctive, though it requires careful typography to maintain professional credibility. Pair with deep plum text and generous whitespace for a sophisticated, editorial interpretation."
    ],
    "sage-and-white": [
      "Sage and white create a quiet, sophisticated palette rooted in the natural world. Sage green's muted, gray-green quality feels organic and refined — as if drawn from dried botanicals and stone surfaces. This understated combination communicates natural sophistication without the literalness of brighter greens, making it a favorite for modern interior design, sustainable luxury brands and editorial layouts that want to feel grounded and considered.",
      "In web design, sage-and-white works as a light, editorial palette. Sage (#9CAF88) for subtle backgrounds, borders and decorative elements creates a natural atmosphere without competing with content. White (#FFFFFF) provides the clean canvas for photography and typography, while deep forest or charcoal text ensures optimal readability. The combination's understated quality makes it particularly effective for brands that want to communicate quality through restraint.",
      "This palette dominates interior design, sustainable fashion, organic luxury and modern editorial platforms. The combination's calm sophistication communicates 'less is more' without feeling austere. For a warmer interpretation, introduce cream or linen tones alongside white to enhance the organic, handmade quality of the sage."
    ],
    "terracotta-and-cream": [
      "Terracotta and cream evoke sun-baked Mediterranean landscapes — the warm glow of fired clay against smooth plaster walls. This earthy, warm pairing feels artisanal and grounded, connecting to centuries of ceramic and architectural tradition. The combination communicates handcrafted quality and natural warmth, making it particularly effective for brands that want to feel authentic and connected to physical craft.",
      "In web design, terracotta-and-cream creates a warm, inviting palette that feels premium yet approachable. Terracotta (#E2725B) for primary accents and brand elements against cream (#FFFDD0) backgrounds produces an atmosphere of Mediterranean warmth. Deep brown or charcoal text ensures readability, while the warm undertones of both colors create a cohesive, enveloping experience. The palette is particularly effective for food, ceramics and lifestyle brands.",
      "This combination excels in restaurant branding, ceramics and pottery, Mediterranean-inspired design and artisanal food products. The earthy warmth of the palette communicates authenticity and craftsmanship — values that resonate with audiences seeking genuine, handcrafted products. For a more modern interpretation, introduce cooler sage or teal accents to balance the warmth."
    ],
    "forest-and-gold": [
      "Forest green and gold channel old-money elegance and natural luxury. The deep, grounded quality of forest green evokes ancient woodlands, established estates and natural permanence, while gold adds the luminous warmth of treasure and achievement. This pairing has centuries of heritage behind it — from hunting lodge interiors to premium whiskey labels, it communicates quality that is rooted in nature and tradition.",
      "In web design, forest-and-gold creates a premium, heritage-rich palette. Deep forest green (#228B22) as the primary surface with gold (#C9A227) accents for premium indicators and decorative elements produces an atmosphere of established quality. Cream or warm white backgrounds enhance the traditional warmth, while deep brown or charcoal text ensures modern readability. The palette's richness makes it particularly effective for brands with heritage narratives.",
      "This palette excels in luxury outdoor brands, country clubs, heritage hospitality and premium food and spirits. The combination's traditional associations can feel conservative — modernize with clean typography and generous whitespace, or embrace the heritage aesthetic with serif fonts and classic layouts."
    ],
    "burgundy-and-gold": [
      "Burgundy and gold create one of the most opulent pairings in design. The deep wine tones of burgundy carry associations of richness, maturity and refined taste, while gold adds luminous warmth and celebration. Together they produce an atmosphere of sophisticated indulgence — as if the interface itself has been aged like a fine wine. This combination communicates quality that deepens with time.",
      "In web design, burgundy-and-gold requires careful proportion control to maintain sophistication. Deep burgundy (#6E1423) as the primary surface creates a rich foundation, with gold (#C9A227) reserved exclusively for premium accents and decorative elements. Cream or ivory backgrounds provide warmth without competing, while gold body text must be avoided due to contrast limitations. The palette works best in hero sections and brand moments rather than full-page layouts.",
      "This combination excels in premium wine and spirits, luxury hospitality, fine dining and high-end fashion. The palette's inherent richness makes it powerful for headers, hero sections and campaign pages. For accessibility, use deep burgundy for text on cream backgrounds (achieves 8.5:1 contrast) rather than gold, which fails WCAG requirements on both light and dark surfaces."
    ],
    "maroon-and-cream": [
      "Maroon and cream balance deep traditional warmth with soft elegance. Maroon's dark red-brown quality carries associations of heritage, academia and established institutions, while cream adds a softness that prevents the combination from feeling heavy. This palette evokes the atmosphere of old libraries, university lecture halls and premium leather goods — contexts where tradition and quality are paramount.",
      "In web design, maroon-and-cream creates a warm, editorial palette with institutional credibility. Maroon (#800000) for primary elements against cream (#FFFDD0) backgrounds produces an atmosphere of established quality. Deep brown or charcoal text ensures modern readability, while the warm undertones of both colors create a cohesive, inviting experience. The palette is particularly effective for universities, law firms and heritage brands.",
      "This combination excels in academic institutions, heritage brands, premium hospitality and traditional publishing. The palette's warm, established quality communicates trustworthiness and permanence. For modern applications, introduce white alongside cream to add freshness, and consider a warm gold accent to elevate the institutional feel into luxury territory."
    ],
    "indigo-and-gold": [
      "Indigo and gold combine deep, spiritual depth with luminous warmth, creating a pairing that feels both mystical and precious. Indigo carries associations of deep contemplation, cosmic mystery and creative imagination, while gold adds the material warmth of achievement and celebration. This combination bridges the spiritual and material, making it effective for brands that want to communicate both depth and premium quality.",
      "In web design, indigo-and-gold creates a rich, immersive palette. Deep indigo (#4B0082) as the primary surface with gold (#C9A227) accents produces an atmosphere of contemplative luxury. The darkness of indigo makes gold accents appear particularly luminous, creating a palette that feels both ancient and contemporary. Cream or warm white backgrounds can soften the intensity for more accessible applications.",
      "This palette excels in spiritual brands, premium packaging, artistic editorial and luxury products that want to communicate depth rather than just wealth. The combination's mystical quality makes it distinctive, though it requires careful typography and whitespace to prevent feeling heavy. Pair with serif fonts and generous margins for a refined, editorial interpretation."
    ],
    "turquoise-and-coral": [
      "Turquoise and coral bring tropical vibrancy and playful energy to any design. This warm-cool pairing evokes ocean sunsets, coral reefs and resort lifestyle — an immediate emotional transport to vacation mode. The bright blue-green of turquoise contrasts beautifully with coral's warm pink-orange, creating a combination that feels simultaneously refreshing and inviting.",
      "In web design, turquoise-and-coral creates a distinctive, energetic palette. Turquoise (#40E0D0) for primary elements with coral (#FF7F50) as the accent color produces an atmosphere of tropical freshness. White backgrounds keep the combination feeling light and airy, while the vividness of both colors creates strong visual hierarchy. This palette is particularly effective for travel brands, summer campaigns and lifestyle products.",
      "This combination dominates travel and hospitality branding, summer retail campaigns and lifestyle platforms. The palette's vacation-like quality creates an immediate positive emotional response, making it effective for brands that want to trigger feelings of relaxation and enjoyment. For more restrained applications, use deeper teal and muted coral tones to retain the color relationship while reducing visual intensity."
    ],
    "peach-and-teal": [
      "Peach and teal create a fresh, contemporary pairing with natural warm-cool balance. The soft, warm glow of peach contrasts beautifully with teal's cool depth, producing a palette that feels modern, inviting and effortlessly balanced. This combination bridges the organic warmth of peach with teal's sophisticated coolness, creating a versatile pairing that works across both casual and premium contexts.",
      "In web design, peach-and-teal creates a distinctive, contemporary palette. Use teal (#0D9488) for primary elements and navigation, with peach (#FFE5B4) for highlights, backgrounds and moments of warmth. The combination works particularly well with white or cream backgrounds, where both colors maintain their character without competing. The warm-cool dynamic creates natural visual hierarchy without aggressive contrast.",
      "This palette excels in wellness brands, contemporary hospitality, modern beauty and lifestyle products. The combination's balanced temperature makes it versatile across both light and dark modes. For a more sophisticated interpretation, use deeper teal and more muted peach tones to create a palette that feels refined rather than playful."
    ],
    "mustard-and-gray": [
      "Mustard and gray combine retro warmth with modern restraint. The earthy golden tone of mustard carries associations with vintage design, autumn warmth and artisanal quality, while gray's cool neutrality provides a contemporary framework. This combination produces a vintage-modern aesthetic that feels both nostalgic and current — as if a mid-century design has been updated for contemporary sensibilities.",
      "In web design, mustard-and-gray creates a warm, editorial palette. Gray (#6B7280) for body text, borders and structural elements provides the modern foundation, while mustard (#DAA520) adds warmth to headlines, accents and brand moments. Light gray backgrounds with cream undertones enhance the vintage-modern atmosphere. The combination is particularly effective for editorial content, interior design platforms and craft brands.",
      "This palette dominates interior design, editorial publishing, craft brands and vintage-inspired products. The combination's balanced character makes it versatile across both casual and premium applications. For a more modern interpretation, use cooler slate grays with warmer mustard tones to create greater temperature contrast."
    ],
    "plum-and-gold": [
      "Plum and gold merge dusky purple warmth with luminous metallic luxury, creating a palette that feels rich, intimate and deeply sophisticated. Plum's dark, warm purple carries associations of indulgence, depth and mature femininity, while gold adds celebration and premium quality. Together they produce an atmosphere of intimate luxury — as if in a candlelit wine cellar or a boutique hotel suite.",
      "In web design, plum-and-gold creates a rich, immersive palette. Deep plum (#8E4585) as the primary surface with gold (#C9A227) accents creates an atmosphere of intimate luxury. The combination's darkness makes it particularly effective for hero sections and brand moments rather than full-page layouts. Cream or warm white text on plum surfaces maintains readability while preserving the warm, luxurious atmosphere.",
      "This palette excels in beauty brands, boutique hospitality, premium nightlife and luxury feminine products. The combination's intimate quality makes it particularly effective for brands that want to communicate personal attention and exclusive experience. Pair with soft lighting effects and generous whitespace for a refined, editorial interpretation."
    ],
    "olive-and-cream": [
      "Olive and cream create an understated, natural palette with military-heritage undertones and organic warmth. Olive's muted yellow-green quality feels utilitarian and grounded — as if drawn from army surplus and Mediterranean landscapes alike. Cream adds warmth and softness, creating a combination that feels authentic, unpretentious and naturally sophisticated.",
      "In web design, olive-and-cream works as a light, organic palette. Olive (#808000) for subtle accents, borders and decorative elements against cream (#FFFDD0) backgrounds creates a natural atmosphere. Deep brown or charcoal text ensures readability while maintaining the earthy warmth of the palette. The combination's understated quality makes it particularly effective for outdoor brands and organic products.",
      "This palette excels in outdoor brands, military-inspired fashion, organic food and utilitarian design. The combination's authentic, unpretentious quality communicates genuine functionality and natural quality. For a more modern interpretation, pair with crisp white and one brighter green accent to add energy while maintaining the organic foundation."
    ],
    "rust-and-navy": [
      "Rust and navy blend autumn warmth with deep sophistication, creating a rich, grounded palette that feels artisanal and premium. Rust's warm orange-brown tones evoke handmade craft, autumn leaves and fired clay, while navy provides the deep, institutional stability that elevates the combination from casual to premium. This pairing has become a favorite for heritage brands, craft breweries and autumn-inspired campaigns.",
      "In web design, rust-and-navy creates a warm, heritage-rich palette. Navy (#1E3A5F) as the primary foundation with rust (#B7410E) accents produces an atmosphere of artisanal sophistication. Cream or warm white backgrounds enhance the autumn warmth, while the depth of navy ensures the palette maintains professional credibility. The combination is particularly effective for brands with heritage narratives or craft positioning.",
      "This palette excels in craft breweries, heritage brands, autumn campaigns and artisanal food products. The combination's rich warmth creates an immediate sense of quality and craftsmanship. For modern applications, use cleaner navy tones and brighter rust to maintain the color relationship while refreshing the aesthetic for contemporary audiences."
    ],
    "blush-and-gold": [
      "Blush and gold create a delicate, feminine luxury that feels both celebratory and refined. Blush pink's soft warmth carries associations of romance, care and gentle femininity, while gold adds a layer of premium celebration. Together they produce an atmosphere of gentle opulence — luxury that feels personal and heartfelt rather than imposing and exclusive.",
      "In web design, blush-and-gold requires careful restraint to maintain its delicate quality. Blush pink (#FBC4D4) as the primary accent with gold (#C9A227) appearing only on premium indicators creates a palette that feels premium yet approachable. Cream or warm white backgrounds enhance the soft, inviting atmosphere, while deep plum or charcoal text ensures readability. The combination is particularly effective for wedding brands and boutique beauty products.",
      "This palette dominates wedding design, boutique beauty, luxury feminine products and celebration contexts. The combination's gentle quality communicates care and attention, making it ideal for brands that want to feel personal and premium. For a more modern interpretation, introduce crisp white and one deeper rose accent to add sophistication while maintaining the soft, celebratory quality."
    ],
    "charcoal-and-gold": [
      "Charcoal and gold deliver understated luxury with modern sophistication. Charcoal's soft black quality — warmer and more refined than pure black — provides a foundation that feels premium without being harsh, while gold accents add luminous warmth and premium signaling. This combination communicates luxury through restraint — quality that doesn't need to shout to be recognized.",
      "In web design, charcoal-and-gold creates a sophisticated, premium palette. Charcoal (#36454F) as the primary surface with gold (#C9A227) accents produces an atmosphere of modern luxury. The softer quality of charcoal compared to pure black reduces eye strain while maintaining the dramatic impact that makes gold accents glow. Light gray or cream text ensures readability against the dark surface.",
      "This palette excels in luxury brands, premium hospitality, high-end fashion and financial services. The combination's restrained quality communicates confidence and established quality. For maximum sophistication, limit gold to star ratings, premium badges and key decorative elements — less gold means more impact."
    ],
    "slate-and-orange": [
      "Slate and orange balance cool professionalism with warm energy, creating a contemporary palette that feels both credible and dynamic. Slate's blue-gray quality provides a modern, technical foundation, while orange injects friendliness and creative energy. This combination has become a favorite for SaaS products and tech brands that want to project both competence and approachability.",
      "In web design, slate-and-orange creates a distinctive, contemporary palette. Slate (#64748B) for structural elements, borders and secondary text provides the professional foundation, while orange (#F97316) serves as the accent for CTAs, highlights and brand moments. White or light gray backgrounds keep the interface clean and readable, while the warm-cool dynamic creates natural visual hierarchy.",
      "This palette excels in SaaS products, technology startups, creative agencies and modern editorial platforms. The combination's balanced character communicates both reliability and innovation — exactly the personality that modern tech brands need. For dark-mode implementations, deep slate backgrounds with orange accents create a particularly striking, immersive interface."
    ],
    "copper-and-teal": [
      "Copper and teal create a striking warm-cool contrast with artisanal charm and premium character. Copper's warm metallic quality bridges gold's luxury with brown's earthiness, while teal provides the cool, sophisticated depth that makes the combination feel both handcrafted and refined. This pairing has become distinctive in modern branding, particularly for brands that want to communicate both craft and quality.",
      "In web design, copper-and-teal creates an artisanal, premium palette. Teal (#008080) as the primary with copper (#CD7F32) accents produces an atmosphere of handcrafted sophistication. The combination's distinctive character makes it immediately recognizable, which is valuable for brands seeking differentiation. Cream or warm white backgrounds enhance the artisanal warmth while maintaining readability for body text.",
      "This palette excels in artisanal brands, craft breweries, handmade goods and premium workshops. The combination's unique character communicates genuine craftsmanship and attention to quality. For a more contemporary interpretation, use brighter teal with polished copper tones to maintain the artisanal relationship while refreshing the aesthetic."
    ],
  };

  return (
    bodies[slug] ?? [
      "This color combination brings together two complementary or contrasting hues to create a palette that is visually striking and versatile. The interplay between the two colors generates natural visual hierarchy, making it easy to establish primary and secondary elements in any design.",
      "When implementing this combination in web design, assign one color as the dominant — typically for headers, primary surfaces and brand moments — and the other as the accent for CTAs, highlights and interactive elements. A 70-30 ratio ensures the palette feels balanced rather than competitive. Neutral backgrounds (white, cream or dark charcoal) provide the breathing room that lets both colors express their full character.",
      "This pairing works across multiple contexts, from brand identity to UI design to data visualization. For accessibility, always verify that text using either color meets WCAG contrast requirements against your backgrounds, and never rely on color alone to convey meaning — pair with icons, labels and patterns for universal comprehension."
    ]
  );
}
