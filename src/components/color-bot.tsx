"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  hexToHsl,
  hexToRgb,
  contrastRatio,
  wcagLevel,
  closestNamedColor,
  harmonize,
  familyOf,

} from "@/lib/color";
import { useCopy } from "@/lib/use-copy";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
  swatches?: string[];
}

const QUICK_ACTIONS = [
  "Suggest palette",
  "Check accessibility",
  "Color meanings",
  "Pair with...",
] as const;

const PALETTE_KEYWORDS: Record<string, string[]> = {
  sunset:     ["F97316","F59E0B","EF4444","FB923C","FCD34D"],
  ocean:      ["0EA5E9","06B6D4","3B82F6","0284C7","0891B2"],
  forest:     ["22C55E","15803D","10B981","365314","14532D"],
  corporate:  ["1E40AF","374151","111827","1D4ED8","3B82F6"],
  pastel:     ["FDA4AF","FDE047","A7F3D0","BAE6FD","DDD6FE"],
  neon:       ["F43F5E","F97316","EAB308","22C55E","06B6D4","6366F1","A855F7","EC4899"],
  earth:      ["92400E","78350F","713F12","365314","57534E"],
  luxury:     ["18181B","1E1B4B","4C1D95","701A75","831843","881337"],
  candy:      ["F472B6","C084FC","67E8F9","FDE047","A3E635"],
  monochrome: ["111827","374151","6B7280","9CA3AF","D1D5DB","F3F4F6"],
  vintage:    ["B45309","92400E","78350F","A16207","854D0E","713F12"],
  sky:        ["0EA5E9","7DD3FC","38BDF8","BAE6FD","0284C7","0369A1"],
  spring:     ["84CC16","22C55E","FDE047","F472B6","C084FC","38BDF8"],
  winter:     ["E2E8F0","94A3B8","64748B","CBD5E1","F1F5F9","334155"],
  fire:       ["EF4444","F97316","F59E0B","DC2626","B91C1C"],
  berry:      ["9333EA","C026D3","BE185D","A21CAF","831843"],
  tropical:   ["10B981","06B6D4","F59E0B","F43F5E","8B5CF6"],
  minimal:    ["171717","525252","A3A3A3","D4D4D4","F5F5F5"],
  coffee:     ["78350F","92400E","B4530A","D97706","451A03"],
  mint:       ["10B981","6EE7B7","A7F3D0","34D399","047857"],
  lavender:   ["8B5CF6","A78BFA","C4B5FD","DDD6FE","6D28D9"],
  warmgray:   ["1C1917","44403C","78716C","A8A29E","D6D3D1","F5F5F4"],
};

const COLOR_MEANINGS: Record<string, { meaning: string; pairs: string[] }> = {
  red:     { meaning: "Energy, passion, urgency. Great for CTAs and attention-grabbing elements.", pairs: ["E2E8F0","1E293B","F8FAFC","111827","F9FAFB"] },
  orange:  { meaning: "Warmth, creativity, enthusiasm. Works well for food, sports and youth brands.", pairs: ["1E293B","F8FAFC","111827","E2E8F0","F1F5F9"] },
  yellow:  { meaning: "Happiness, optimism, intellect. Use sparingly for highlights and warnings.", pairs: ["1E293B","111827","1F2937","0F172A","18181B"] },
  green:   { meaning: "Nature, growth, harmony. Perfect for health, finance and eco-friendly brands.", pairs: ["F8FAFC","111827","F1F5F9","1E293B","0F172A"] },
  blue:    { meaning: "Trust, calm, professionalism. The most popular color for corporate and tech.", pairs: ["F8FAFC","111827","F1F5F9","1E293B","0F172A"] },
  purple:  { meaning: "Royalty, luxury, mystery. Ideal for beauty, creative and premium brands.", pairs: ["F8FAFC","111827","F1F5F9","1E293B","0F172A"] },
  pink:    { meaning: "Femininity, romance, playfulness. Works for fashion, beauty and Valentine themes.", pairs: ["1E293B","111827","F8FAFC","0F172A","18181B"] },
  teal:    { meaning: "Balance, sophistication, calm. Great as a secondary accent or healthcare color.", pairs: ["F8FAFC","111827","F1F5F9","1E293B","0F172A"] },
  cyan:    { meaning: "Clarity, freshness, communication. Works well in tech and clean UI designs.", pairs: ["111827","1E293B","F8FAFC","0F172A","18181B"] },
  indigo:  { meaning: "Intuition, depth, wisdom. A strong primary for SaaS and productivity tools.", pairs: ["F8FAFC","111827","F1F5F9","1E293B","0F172A"] },
  rose:    { meaning: "Compassion, warmth, love. A softer alternative to pure red.", pairs: ["F8FAFC","111827","F1F5F9","1E293B","0F172A"] },
  amber:   { meaning: "Confidence, courage, vitality. Attention-grabbing without the urgency of red.", pairs: ["1E293B","111827","F8FAFC","0F172A","18181B"] },
  emerald: { meaning: "Prosperity, renewal, balance. Popular for fintech and wellness brands.", pairs: ["F8FAFC","111827","F1F5F9","1E293B","0F172A"] },
  fuchsia: { meaning: "Boldness, creativity, playfulness. An eye-catching accent for modern designs.", pairs: ["111827","1E293B","F8FAFC","0F172A","18181B"] },
  sky:     { meaning: "Openness, serenity, reliability. Lighter blue that feels approachable.", pairs: ["0F172A","1E293B","111827","18181B","F8FAFC"] },
  lime:    { meaning: "Freshness, energy, youth. Best used as a bold accent, not as a primary.", pairs: ["111827","1E293B","0F172A","18181B","F8FAFC"] },
  violet:  { meaning: "Imagination, spirituality, luxury. A creative choice for artistic brands.", pairs: ["F8FAFC","111827","F1F5F9","1E293B","0F172A"] },
  stone:   { meaning: "Earthiness, warmth, comfort. A warm neutral alternative to gray.", pairs: ["1C1917","F5F5F4","111827","F8FAFC","0F172A"] },
  slate:   { meaning: "Cool professionalism, stability. The default neutral for many modern UIs.", pairs: ["F8FAFC","111827","F1F5F9","1E293B","0F172A"] },
  zinc:    { meaning: "Modern minimalism, neutrality. Works well for clean, distraction-free designs.", pairs: ["F8FAFC","111827","F1F5F9","1E293B","0F172A"] },
  neutral: { meaning: "Balance, timelessness. The truest neutral with no undertone.", pairs: ["171717","FAFAFA","111827","F5F5F5","0A0A0A"] },
  gray:    { meaning: "Sophistication, formality, detachment. The universal neutral.", pairs: ["F9FAFB","111827","F3F4F6","1F2937","030712"] },
};

let msgId = 0;

function SwatchInline({ hex }: { hex: string }) {
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(`#${hex.toUpperCase()}`)}
      className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-1.5 py-0.5 text-[11px] font-mono transition-colors hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-zinc-500"
      title={`Copy #${hex.toUpperCase()}`}
    >
      <span
        className="inline-block h-3 w-3 rounded-sm"
        style={{ backgroundColor: `#${hex}` }}
      />
      <span className="text-zinc-600 dark:text-zinc-300">
        {copied ? "Copied!" : `#${hex.toUpperCase()}`}
      </span>
    </button>
  );
}

function parseHexFromInput(input: string): string | null {
  const match = input.match(/#?([0-9a-fA-F]{6})/);
  if (match) return match[1].toUpperCase();
  return null;
}

function generateBotReply(input: string, paletteContext?: string[]): Message {
  const lower = input.toLowerCase().trim();

  const hexInInput = parseHexFromInput(input);

  if (hexInInput && (lower.includes("goes with") || lower.includes("pair with") || lower.includes("complement") || lower.includes("match") || lower.includes("with #"))) {
    const hsl = hexToHsl(hexInInput);
    if (!hsl) {
      return { id: ++msgId, role: "bot", text: `I couldn't analyze #${hexInInput}. Could you double-check the hex code?` };
    }
    const analogous = harmonize(hexInInput, "analogous", 3);
    const complementary = harmonize(hexInInput, "complementary", 2);
    const triadic = harmonize(hexInInput, "triadic", 3);
    const named = closestNamedColor(hexInInput);

    const pairs = [...new Set([...analogous.slice(0, 3), complementary[1] ?? complementary[0], triadic[2] ?? triadic[0]])]
      .filter((c) => c.toUpperCase() !== hexInInput.toUpperCase())
      .slice(0, 5);

    return {
      id: ++msgId,
      role: "bot",
      text: `Great choice! **${named.name}** (#${hexInInput}) pairs beautifully with these colors:`,
      swatches: [hexInInput, ...pairs],
    };
  }

  if (hexInInput && (lower.includes("accessible") || lower.includes("contrast") || lower.includes("aa") || lower.includes("aaa"))) {
    const bg = paletteContext?.[0] || "FFFFFF";
    const ratio = contrastRatio(hexInInput, bg);
    const level = wcagLevel(ratio, false);
    const levelLarge = wcagLevel(ratio, true);
    const named = closestNamedColor(hexInInput);
    const rgb = hexToRgb(hexInInput);
    const hsl = hexToHsl(hexInInput);

    const ratioText = ratio.toFixed(2);
    const normal = level ?? "Fail";
    const large = levelLarge ?? "Fail";

    return {
      id: ++msgId,
      role: "bot",
      text: `**Accessibility check for ${named.name}** (#${hexInInput}):\n\nContrast ratio against ${bg}: **${ratioText}:1**\nNormal text: **${normal}** · Large text: **${large}**\n\nRGB: ${rgb ? `${rgb.r}, ${rgb.g}, ${rgb.b}` : "N/A"} · HSL: ${hsl ? `${hsl.h}°, ${hsl.s}%, ${hsl.l}%` : "N/A"}\n\n${ratio >= 7 ? "This meets AAA — excellent contrast!" : ratio >= 4.5 ? "Passes AA for normal text. Good to go." : ratio >= 3 ? "Only passes AA for large text (18pt+). Consider a darker/lighter shade." : "This combination doesn't meet WCAG standards. Try a higher contrast pairing."}`,
      swatches: [hexInInput, bg],
    };
  }

  if (hexInInput && (lower.includes("name") || lower.includes("what color") || lower.includes("closest") || lower.includes("what is this"))) {
    const named = closestNamedColor(hexInInput);
    const hsl = hexToHsl(hexInInput);
    const family = familyOf(hexInInput);

    return {
      id: ++msgId,
      role: "bot",
      text: `That's **${named.name}** — a ${family} family color.\n\nHSL: ${hsl ? `${hsl.h}°, ${hsl.s}%, ${hsl.l}%` : "N/A"}\nFamily: ${named.family}`,
      swatches: [hexInInput],
    };
  }

  const topicMatch = Object.keys(PALETTE_KEYWORDS).find((k) => lower.includes(k));
  if (topicMatch || lower.includes("suggest") || lower.includes("palette") || lower.includes("create") || lower.includes("generate")) {
    const topic = topicMatch || "minimal";
    const palette = PALETTE_KEYWORDS[topic] ?? PALETTE_KEYWORDS.minimal;
    const suggestions = palette.slice(0, 5);

    return {
      id: ++msgId,
      role: "bot",
      text: `Here's a **${topic}** palette for your project:`,
      swatches: suggestions,
    };
  }

  if (lower.includes("meaning") || lower.includes("psychology") || lower.includes("symbolism") || lower.includes("feel")) {
    const matchedFamily = Object.keys(COLOR_MEANINGS).find((f) => lower.includes(f));
    if (matchedFamily) {
      const info = COLOR_MEANINGS[matchedFamily];
      const sampleHexes = PALETTE_KEYWORDS[matchedFamily]?.slice(0, 4) ?? [];
      return {
        id: ++msgId,
        role: "bot",
        text: `**${matchedFamily.charAt(0).toUpperCase() + matchedFamily.slice(1)}** — ${info.meaning}\n\nGood pairs for ${matchedFamily}:`,
        swatches: sampleHexes,
      };
    }
    return {
      id: ++msgId,
      role: "bot",
      text: "Tell me a color name (e.g. blue, rose, teal) and I'll explain its meaning, emotions and best use cases. Or give me a hex code and I'll suggest a full palette.",
    };
  }

  if (lower.includes("wcag") || lower.includes("a11y") || lower.includes("accessibility") || lower.includes("accessible")) {
    const contextColors = paletteContext?.slice(0, 2);
    if (contextColors && contextColors.length >= 2) {
      const ratio = contrastRatio(contextColors[0], contextColors[1]);
      const level = wcagLevel(ratio, false);
      return {
        id: ++msgId,
        role: "bot",
        text: `Current palette contrast: **${ratio.toFixed(2)}:1** — ${level ?? "Fail"}`,
        swatches: contextColors,
      };
    }
    return {
      id: ++msgId,
      role: "bot",
      text: "Give me two hex codes and I'll check their contrast ratio and WCAG compliance. Try: `Is #3B82F6 and #FFFFFF accessible?`",
    };
  }

  if (lower.includes("hello") || lower.includes("hi ") || lower === "hi") {
    return {
      id: ++msgId,
      role: "bot",
      text: "Hey! I'm your color assistant. Ask me about color pairings, palette suggestions, accessibility checks, or color meanings.",
      swatches: paletteContext?.slice(0, 4),
    };
  }

  if (hexInInput) {
    const named = closestNamedColor(hexInInput);
    const analogous = harmonize(hexInInput, "analogous", 3);
    return {
      id: ++msgId,
      role: "bot",
      text: `That looks like **${named.name}**. Here are some analogous colors that complement it:`,
      swatches: [hexInInput, ...analogous.slice(0, 4)],
    };
  }

  return {
    id: ++msgId,
    role: "bot",
    text: "I can help with:\n\n**Color pairing** — \"What goes with #3B82F6?\"\n**Palette suggestions** — \"Suggest a palette for sunset\"\n**Accessibility** — \"Is #EF4444 accessible?\"\n**Color naming** — \"Name this color #6366F1\"\n**Color meanings** — \"What does blue mean?\"\n\nTry one of the quick actions below or just ask!",
  };
}

export function ColorBot({ colors }: { colors?: string[] }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: ++msgId,
      role: "bot",
      text: "Hi! I'm your color assistant powered by Color Palettes. Ask me about palettes, color pairing, accessibility, or meanings!",
      swatches: colors?.slice(0, 4),
    },
  ]);
  const [input, setInput] = useState("");
  const messagesRef = useRef<HTMLDivElement>(null);
  const prevMsgCountRef = useRef(messages.length);

  useEffect(() => {
    if (messages.length === prevMsgCountRef.current) return;
    prevMsgCountRef.current = messages.length;
    const el = messagesRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(
    (text: string) => {
      if (!text.trim()) return;
      const userMsg: Message = { id: ++msgId, role: "user", text: text.trim() };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");

      setTimeout(() => {
        const reply = generateBotReply(text, colors);
        setMessages((prev) => [...prev, reply]);
      }, 300 + Math.random() * 400);
    },
    [colors],
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      sendMessage(input);
    },
    [input, sendMessage],
  );

  return (
    <div className="flex h-[480px] flex-col rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 via-amber-400 to-sky-500">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a4 4 0 0 0-4 4v2a4 4 0 0 0 8 0V6a4 4 0 0 0-4-4Z" />
              <path d="M10 10v2a2 2 0 1 0 4 0v-2" />
              <path d="M12 14v4" />
              <path d="M8 18h8" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Color Bot</p>
            <p className="text-[10px] text-zinc-400 dark:text-zinc-500">Powered by Color Palettes</p>
          </div>
        </div>
      </div>

      <div ref={messagesRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
              }`}
            >
              <p className="whitespace-pre-line" dangerouslySetInnerHTML={{
                __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
              }} />
              {msg.swatches && msg.swatches.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {msg.swatches.map((hex) => (
                    <SwatchInline key={hex} hex={hex} />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-zinc-200 px-3 py-2 dark:border-zinc-800">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action}
              type="button"
              onClick={() => {
                if (action === "Suggest palette") sendMessage("Suggest a palette for minimal");
                else if (action === "Check accessibility") sendMessage("Is #3B82F6 and #FFFFFF accessible?");
                else if (action === "Color meanings") sendMessage("What does blue mean?");
                else if (action === "Pair with...") sendMessage("What goes with #6366F1?");
              }}
              className="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:text-zinc-100"
            >
              {action}
            </button>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about colors..."
            className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
