import type { Metadata } from "next";
import { toolContent } from "@/lib/seo-data";
import { toolMetadata } from "@/lib/seo";
import { ToolPage } from "@/components/tool-page";
import { ColorCombinationGeneratorTool } from "@/components/tools/color-combination-generator";

const TOOL = { slug: "color-combination-generator", title: "Color Combination Generator", href: "/color-combination-generator" };

export function generateMetadata(): Metadata {
  const content = toolContent(TOOL.slug);
  return toolMetadata({ ...TOOL, description: content?.description ?? "" });
}

export default function Page() {
  const content = toolContent(TOOL.slug);
  if (!content) return null;
  return (
    <ToolPage tool={TOOL} content={content}>
      <ColorCombinationGeneratorTool />
    </ToolPage>
  );
}
