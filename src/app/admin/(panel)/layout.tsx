import type { Metadata } from "next";
import Image from "next/image";
import { requireAdmin } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { AdminNav } from "@/components/admin/AdminNav";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const email = await requireAdmin();
  const newCount = await db.enquiry.count({ where: { status: "NEW" } }).catch(() => 0);

  return (
    <div className="bg-surface min-h-svh lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="bg-navy sticky top-0 z-30 px-3 py-2 text-white lg:h-svh lg:px-4 lg:py-5">
        <div className="mb-2 flex items-center gap-2.5 px-2 lg:mb-6 lg:px-3">
          <span className="rounded-md bg-white px-1 py-0.5">
            <Image
              src="/brand/logo-mark.png"
              alt=""
              width={292}
              height={175}
              className="h-6 w-auto"
            />
          </span>
          <span className="text-sm font-bold">Admin</span>
        </div>
        <AdminNav email={email} newCount={newCount} />
      </aside>
      <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">{children}</main>
    </div>
  );
}
