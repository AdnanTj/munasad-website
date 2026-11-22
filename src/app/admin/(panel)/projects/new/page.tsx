import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import { getEnabledDivisions } from "@/content/divisions";
import { ProjectForm } from "@/components/admin/ProjectForm";

export const metadata = { title: "New project" };

export default async function NewProjectPage() {
  await requireAdmin();
  return (
    <div className="max-w-3xl">
      <Link
        href="/admin/projects"
        className="text-muted hover:text-navy inline-flex min-h-10 items-center gap-2 text-sm font-medium"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> All projects
      </Link>
      <h1 className="mt-2 mb-6 text-2xl">New project</h1>
      <p className="text-muted -mt-4 mb-6 text-sm">
        You can add photos after creating the project.
      </p>
      <ProjectForm
        divisions={getEnabledDivisions().map((d) => ({ slug: d.slug, name: d.name }))}
        values={{
          title: "",
          slug: "",
          division: "",
          location: "",
          client: "",
          summary: "",
          description: "",
          completedAt: "",
          published: false,
        }}
      />
    </div>
  );
}
