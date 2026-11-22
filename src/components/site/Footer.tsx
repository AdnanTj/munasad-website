import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/content/company";
import { getEnabledDivisions } from "@/content/divisions";
import { Logo } from "./Logo";
import { pageLinks } from "./nav-data";

const heading = "mb-4 text-sm font-semibold text-white";
const link = "inline-flex min-h-9 items-center text-white/70 transition-colors hover:text-gold";

/** Navy footer: about · divisions · contact · offices. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-site mx-auto grid gap-10 px-5 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-[15px] text-white/70">{company.description}</p>
          <ul className="mt-5 flex flex-wrap gap-x-4">
            {pageLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Divisions">
          <p className={heading}>Divisions</p>
          <ul>
            {getEnabledDivisions().map((d) => (
              <li key={d.slug}>
                <Link href={`/divisions/${d.slug}`} className={link}>
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={heading}>Contact</p>
          <ul className="space-y-1">
            {company.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className={`${link} gap-2`}>
                  <Phone className="text-gold h-4 w-4" aria-hidden /> {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${company.email}`} className={`${link} gap-2 break-all`}>
                <Mail className="text-gold h-4 w-4 shrink-0" aria-hidden /> {company.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className={heading}>Offices</p>
          <ul className="space-y-4">
            {company.offices.map((o) => (
              <li key={o.city}>
                <a
                  href={o.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-2 text-[15px] text-white/70"
                >
                  <MapPin className="text-gold mt-1 h-4 w-4 shrink-0" aria-hidden />
                  <span>
                    <span className="group-hover:text-gold block font-semibold text-white">
                      {o.city}
                    </span>
                    {o.address}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-site mx-auto flex flex-col gap-2 px-5 py-6 text-sm text-white/55 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p>CAC {company.rcNumber}</p>
        </div>
      </div>
    </footer>
  );
}
