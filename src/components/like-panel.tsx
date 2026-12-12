import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { LiveLikePanel } from "@/components/live-like-panel";

export async function LikePanel({
  paletteId,
  count,
}: {
  paletteId: number;
  count: number;
}) {
  const session = await getSession();
  let liked = false;

  if (session) {
    const like = await prisma.like.findUnique({
      where: {
        paletteId_userId: { paletteId, userId: session.userId },
      },
    });
    liked = !!like;
  } else {
    const visitorId = (await cookies()).get("visitor_id")?.value;
    if (visitorId) {
      const like = await prisma.like.findUnique({
        where: { paletteId_sessionId: { paletteId, sessionId: visitorId } },
      });
      liked = !!like;
    }
  }

  return (
    <LiveLikePanel
      paletteId={paletteId}
      initialCount={count}
      initialLiked={liked}
      realtimeUrl={process.env.NEON_REALTIME_URL ?? ""}
    />
  );
}
