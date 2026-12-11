import type { Metadata } from "next";
import { toolContent } from "@/lib/seo-data";
import { toolMetadata } from "@/lib/seo";
import { ToolPage } from "@/components/tool-page";
import { ColorPickerTool } from "@/components/tools/color-picker";
import { ExtensionPromoButton } from "@/components/extension-promo-button";

const TOOL = { slug: "color-picker", title: "Color Picker", href: "/color-picker" };

export function generateMetadata(): Metadata {
  const content = toolContent(TOOL.slug);
  return toolMetadata({ ...TOOL, description: content?.description ?? "" });
}

export default function Page() {
  const content = toolContent(TOOL.slug);
  if (!content) return null;
  return (
    <ToolPage tool={TOOL} content={content}>
      <div className="mb-6 flex flex-col items-start gap-3 rounded-2xl border border-zinc-200 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-900">
        <div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Pick colors from any website
          </p>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            Install the browser extension and grab exact hex codes anywhere on the web.
          </p>
        </div>
        <ExtensionPromoButton compact />
      </div>
      <ColorPickerTool />
    </ToolPage>
  );
}
