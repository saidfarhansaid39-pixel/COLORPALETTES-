import type { ReactNode } from "react";
import { MobileFilterDrawer } from "@/components/mobile-filter-drawer";

interface PaletteLayoutProps {
  children: ReactNode;
  leftFilter?: ReactNode;
}

export function PaletteLayout({ children, leftFilter }: PaletteLayoutProps) {
  if (!leftFilter) {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6">
        {children}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6">
      <div className="mb-4 flex justify-end lg:hidden">
        <MobileFilterDrawer>{leftFilter}</MobileFilterDrawer>
      </div>
      <div className="grid grid-cols-12 gap-6 lg:gap-8">
        <aside className="col-span-12 hidden lg:col-span-3 lg:block xl:col-span-2">
          <div className="sticky top-24">
            <div className="card p-4">
              {leftFilter}
            </div>
          </div>
        </aside>

        <main className="col-span-12 lg:col-span-9 xl:col-span-10">
          {children}
        </main>
      </div>
    </div>
  );
}
