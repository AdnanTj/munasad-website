import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="bg-surface flex min-h-svh items-center justify-center px-5 py-12">
      <div className="card w-full max-w-sm p-8">
        <Image src="/brand/logo-mark.png" alt="" width={292} height={175} className="h-10 w-auto" />
        <h1 className="mt-6 text-2xl">Admin sign in</h1>
        <p className="text-muted mt-1 text-[15px]">Munasad Crestpoint website</p>
        <LoginForm />
      </div>
    </main>
  );
}
