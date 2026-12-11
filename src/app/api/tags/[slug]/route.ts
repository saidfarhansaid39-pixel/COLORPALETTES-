import { NextRequest, NextResponse } from "next/server";
import { getTag } from "@/lib/data";
import { getPalettes } from "@/lib/data";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(request: NextRequest, { params }: RouteContext) {
  const { slug } = await params;
  const searchParams = request.nextUrl.searchParams;
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const pageSize = Math.min(
    100,
    Math.max(1, Number(searchParams.get("pageSize")) || 24),
  );

  const tag = await getTag(slug);
  if (!tag) return NextResponse.json({ error: "Tag not found" }, { status: 404 });

  const result = await getPalettes({ tag: slug, page, pageSize });

  return NextResponse.json({ tag, ...result });
}
