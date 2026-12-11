"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toggleCollectionVisibility } from "@/lib/actions";

export function CollectionVisibilityToggle({
  collectionId,
  isPublic,
}: {
  collectionId: number;
  isPublic: boolean;
}) {
  const router = useRouter();
  const [value, setValue] = useState(isPublic);
  const [busy, setBusy] = useState(false);

  async function onToggle() {
    const next = !value;
    setBusy(true);
    const result = await toggleCollectionVisibility(collectionId, next);
    setBusy(false);
    if (result && "isPublic" in result) {
      setValue(result.isPublic);
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={busy}
      aria-pressed={value}
      className={
        value
          ? "rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-400 disabled:opacity-50 dark:border-zinc-800 dark:text-zinc-300"
          : "rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
      }
    >
      {value ? "Public" : "Private"}
    </button>
  );
}