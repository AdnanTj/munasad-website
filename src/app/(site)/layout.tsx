import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { OrganizationJsonLd } from "@/components/site/OrganizationJsonLd";

/** Public site chrome. Admin routes live outside this group and get their own layout. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="focus:rounded-button focus:bg-navy sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <OrganizationJsonLd />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppButton />
    </MotionProvider>
  );
}
