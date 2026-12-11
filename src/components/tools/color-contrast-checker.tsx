"use client";

import { useMemo, useState } from "react";
import {
  normalizeHex,
  contrastRatio,
  wcagLevel,
  textContrast,
} from "@/lib/color";
import { track } from "@/lib/analytics";
import { useCopy } from "@/lib/use-copy";

type Rule = {
  key: string;
  label: string;
  pass: "AA" | "AAA" | "Fail";
};

export function ColorContrastCheckerTool() {
  const [fg, setFg] = useState("111827");
  const [bg, setBg] = useState("F9FAFB");
  const [text, setText] = useState("The quick brown fox jumps over the lazy dog.");
  const { copied, copy } = useCopy();

  const fgHex = normalizeHex(fg) ?? "111827";
  const bgHex = normalizeHex(bg) ?? "F9FAFB";

  const ratio = useMemo(() => contrastRatio(fgHex, bgHex), [fgHex, bgHex]);

  const levels = useMemo(() => {
    const norm = wcagLevel(ratio, false);
    const large = wcagLevel(ratio, true);
    return {
      "norm-aa": norm !== null,
      "norm-aaa": norm === "AAA",
      "large-aa": large !== null,
      "large-aaa": large === "AAA",
      ui: ratio >= 3,
    };
  }, [ratio]);

  const rules: Rule[] = useMemo(() => {
    const k = (v: boolean, lvl: "AA" | "AAA") => (v ? lvl : "Fail");
    return [
      { key: "norm-aa", label: "Normal text — AA", pass: k(levels["norm-aa"], "AA") },
      { key: "norm-aaa", label: "Normal text — AAA", pass: k(levels["norm-aaa"], "AAA") },
      { key: "large-aa", label: "Large text — AA", pass: k(levels["large-aa"], "AA") },
      { key: "large-aaa", label: "Large text — AAA", pass: k(levels["large-aaa"], "AAA") },
      { key: "ui", label: "UI components & graphics", pass: k(levels.ui, "AA") },
    ];
  }, [levels]);

  function swap() {
    setFg(bg);
    setBg(fg);
    track("tool_used", { tool: "color-contrast-checker", action: "swap" });
  }

  const bgDark = textContrast(bgHex) === "#FFFFFF";

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <div className="space-y-4">
            <ColorInput
              label="Foreground (text)"
              value={fg}
              onChange={setFg}
              bgHex={bgHex}
            />
            <ColorInput
              label="Background"
              value={bg}
              onChange={setBg}
              bgHex={fgHex}
            />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={swap}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-3 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 1l4 4-4 4M21 5H9M7 23l-4-4 4-4M3 19h12" /></svg>
              Swap colors
            </button>
            <button
              type="button"
              onClick={() => {
                setFg("FFFFFF");
                setBg("111827");
                track("tool_used", { tool: "color-contrast-checker", action: "preset" });
              }}
              className="rounded-lg border border-zinc-300 px-3 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              High contrast
            </button>
            <button
              type="button"
              onClick={() => {
                copy(`color: #${fgHex};\nbackground-color: #${bgHex};`, "CSS copied!");
                track("color_copied", { tool: "color-contrast-checker" });
              }}
              className="rounded-lg border border-zinc-300 px-3 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {copied === "CSS copied!" ? "Copied!" : "Copy CSS"}
            </button>
          </div>
        </div>

        <div>
          <div
            className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-700"
            style={{ background: `#${bgHex}` }}
          >
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full resize-none rounded-lg border border-transparent bg-transparent text-center text-base font-medium leading-relaxed focus:border-zinc-300 focus:outline-none"
              style={{ color: `#${fgHex}` }}
              rows={4}
              aria-label="Preview text"
            />
            <p
              className="mt-3 text-center text-sm font-semibold"
              style={{ color: `#${fgHex}` }}
            >
              Large text sample
            </p>
            <button
              type="button"
              className="mx-auto mt-4 block rounded-lg px-4 py-2 text-sm font-semibold"
              style={{ background: `#${fgHex}`, color: `#${bgHex}` }}
            >
              Button in these colors
            </button>
          </div>

          <div className="mt-4 grid gap-2">
            {rules.map((r) => (
              <div
                key={r.key}
                className="flex items-center justify-between rounded-lg border border-zinc-100 px-3 py-2 text-sm dark:border-zinc-800"
              >
                <span className="text-zinc-600 dark:text-zinc-300">{r.label}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    r.pass === "Fail"
                      ? "bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400"
                      : r.pass === "AAA"
                        ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
                  }`}
                >
                  {r.pass === "Fail" ? "Fail" : `Pass ${r.pass}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl p-4 ${
          bgDark ? "bg-zinc-950" : "bg-zinc-50"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className={`text-xs font-medium uppercase tracking-wide ${bgDark ? "text-zinc-500" : "text-zinc-500"}`}>
            Contrast ratio
          </span>
          <span
            className={`text-3xl font-bold tabular-nums ${bgDark ? "text-white" : "text-zinc-900"}`}
          >
            {ratio.toFixed(2)}:1
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Badge ok={levels["norm-aa"]}>AA normal</Badge>
          <Badge ok={levels["large-aa"]}>AA large</Badge>
          <Badge ok={levels["norm-aaa"]}>AAA normal</Badge>
          <Badge ok={levels["large-aaa"]}>AAA large</Badge>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-zinc-400 dark:text-zinc-500">
        Based on the WCAG 2.2 (Web Content Accessibility Guidelines) relative luminance formula. Normal text
        needs 4.5:1, large text 3:1, and AAA compliance raises those to 7:1 and 4.5:1 respectively. When in doubt,
        this checker is your signal to pick a darker text or a lighter background.
      </p>
    </div>
  );
}

function ColorInput({ label, value, onChange, bgHex }: { label: string; value: string; onChange: (v: string) => void; bgHex: string }) {
  const hex = normalizeHex(value) ?? "000000";
  return (
    <div className="flex items-center gap-3 rounded-xl border border-zinc-300 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
      <span className="w-28 shrink-0 text-xs font-medium text-zinc-500 dark:text-zinc-400">{label}</span>
      <input
        type="color"
        value={`#${hex}`}
        onChange={(e) => onChange(e.target.value.replace(/^#/, ""))}
        aria-label={label}
        className="h-8 w-10 cursor-pointer border-0 bg-transparent p-0"
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={6}
        className="w-20 rounded border border-transparent bg-transparent font-mono text-sm uppercase tabular-nums text-zinc-800 focus:border-zinc-300 focus:outline-none dark:text-zinc-200"
        aria-label={`${label} hex value`}
      />
      <span className="ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: `#${hex}`, color: textContrast(hex) }}>
        #{hex}
      </span>
      <span className="hidden text-[10px] text-zinc-400 sm:block">{textContrast(hex) === "#FFFFFF" ? "dark" : "light"}</span>
      <span
        className="h-3 w-3 rounded-full border border-zinc-200 dark:border-zinc-700"
        style={{ background: `#${bgHex}` }}
        title="Shows on this background"
      />
    </div>
  );
}

function Badge({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
        ok
          ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
          : "bg-red-50 text-red-500 dark:bg-red-950 dark:text-red-400"
      }`}
    >
      {children} {ok ? "✓" : "✕"}
    </span>
  );
}
