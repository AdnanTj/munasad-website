import { coreValues } from "@/content/company";
import { Reveal } from "@/components/ui/Reveal";

/** Core values as a simple icon list. `detailed` shows the longer About-page paragraph. */
export function ValuesList({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {coreValues.map((v, i) => (
        <Reveal as="li" key={v.name} delay={(i % 3) * 60} className="flex gap-4">
          <span className="border-border text-navy relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-white">
            <v.icon className="h-6 w-6" strokeWidth={1.5} aria-hidden />
            <span className="bg-gold absolute top-2 right-2 h-1.5 w-1.5 rounded-full" aria-hidden />
          </span>
          <div>
            <h3 className="text-lg">{v.name}</h3>
            <p className="text-muted mt-1 text-[15px]">{detailed ? v.description : v.short}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
