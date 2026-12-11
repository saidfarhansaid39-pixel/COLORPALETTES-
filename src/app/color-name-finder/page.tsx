import type { Metadata } from "next";
import { toolContent } from "@/lib/seo-data";
import { toolMetadata } from "@/lib/seo";
import { ToolPage } from "@/components/tool-page";
import { ColorNameFinderTool } from "@/components/tools/color-name-finder";

const TOOL = { slug: "color-name-finder", title: "Color Name Finder", href: "/color-name-finder" };

export function generateMetadata(): Metadata {
  const content = toolContent(TOOL.slug);
  return toolMetadata({ ...TOOL, description: content?.description ?? "" });
}

export default function Page() {
  const content = toolContent(TOOL.slug);
  if (!content) return null;
  return (
    <ToolPage tool={TOOL} content={content}>
      <ColorNameFinderTool />
    </ToolPage>
  );
}
