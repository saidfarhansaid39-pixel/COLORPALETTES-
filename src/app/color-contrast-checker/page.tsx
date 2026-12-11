import type { Metadata } from "next";
import { toolContent } from "@/lib/seo-data";
import { toolMetadata } from "@/lib/seo";
import { ToolPage } from "@/components/tool-page";
import { ColorContrastCheckerTool } from "@/components/tools/color-contrast-checker";

const TOOL = { slug: "color-contrast-checker", title: "Color Contrast Checker", href: "/color-contrast-checker" };

export function generateMetadata(): Metadata {
  const content = toolContent(TOOL.slug);
  return toolMetadata({ ...TOOL, description: content?.description ?? "" });
}

export default function Page() {
  const content = toolContent(TOOL.slug);
  if (!content) return null;
  return (
    <ToolPage tool={TOOL} content={content}>
      <ColorContrastCheckerTool />
    </ToolPage>
  );
}
