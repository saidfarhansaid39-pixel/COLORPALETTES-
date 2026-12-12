"use client";

import {
  createRealtimeClient,
  type SealedLiveQuery,
} from "@neon/realtime/client";
import { RealtimeProvider, useLiveQuery } from "@neon/realtime-react";
import { useCallback, useEffect, useState } from "react";
import { LikeButton } from "@/components/like-button";

type PaletteLikeRow = {
  id: number;
  likesCount: number;
};

export function LiveLikePanel({
  paletteId,
  initialCount,
  initialLiked,
  realtimeUrl,
}: {
  paletteId: number;
  initialCount: number;
  initialLiked: boolean;
  realtimeUrl: string;
}) {
  const [sealed, setSealed] = useState<SealedLiveQuery<PaletteLikeRow> | null>(
    null,
  );
  const [client] = useState(() =>
    realtimeUrl ? createRealtimeClient({ url: realtimeUrl }) : null,
  );

  useEffect(() => {
    if (!client) return;
    let cancelled = false;

    fetch(`/api/palettes/${paletteId}/live`, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error(`Live query returned ${response.status}`);
        return response.json() as Promise<SealedLiveQuery<PaletteLikeRow>>;
      })
      .then((query) => {
        if (!cancelled) setSealed(query);
      })
      .catch(() => {
        // Keep the normal like button if live updates are unavailable.
      });

    return () => {
      cancelled = true;
    };
  }, [client, paletteId]);

  if (!client || !sealed) {
    return (
      <LikeButton
        paletteId={paletteId}
        initialCount={initialCount}
        initialLiked={initialLiked}
        variant="detail"
      />
    );
  }

  return (
    <RealtimeProvider client={client}>
      <LiveCount
        paletteId={paletteId}
        initialCount={initialCount}
        initialLiked={initialLiked}
        sealed={sealed}
      />
    </RealtimeProvider>
  );
}

function LiveCount({
  paletteId,
  initialCount,
  initialLiked,
  sealed,
}: {
  paletteId: number;
  initialCount: number;
  initialLiked: boolean;
  sealed: SealedLiveQuery<PaletteLikeRow>;
}) {
  const refreshQuery = useCallback(async () => {
    const response = await fetch(`/api/palettes/${paletteId}/live`, {
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error(`Could not renew live query (${response.status})`);
    }
    return (await response.json()) as SealedLiveQuery<PaletteLikeRow>;
  }, [paletteId]);

  const { data, status } = useLiveQuery<PaletteLikeRow>(sealed, {
    initialData: [{ id: paletteId, likesCount: initialCount }],
    refreshQuery,
  });

  const liveCount =
    status === "error" ? undefined : (data?.[0]?.likesCount ?? initialCount);

  return (
    <LikeButton
      paletteId={paletteId}
      initialCount={initialCount}
      initialLiked={initialLiked}
      liveCount={liveCount}
      variant="detail"
    />
  );
}
