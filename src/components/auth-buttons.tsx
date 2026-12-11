import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "@/lib/actions";

export async function AuthButtons() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="flex items-center gap-1.5">
        <Link
          href="/login"
          className="rounded-lg px-3 py-2 text-[14px] font-medium text-[var(--muted)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]"
        >
          Sign in
        </Link>
        <Link href="/register" className="btn btn-primary btn-sm">
          Sign up
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5">
      <Link
        href="/profile"
        className="max-w-[10rem] truncate rounded-lg px-3 py-2 text-[14px] font-medium text-[var(--muted)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]"
      >
        {user.username}
      </Link>
      <form action={logout}>
        <button
          type="submit"
          className="rounded-lg px-3 py-2 text-[14px] font-medium text-[var(--faint)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]"
        >
          Log out
        </button>
      </form>
    </div>
  );
}
