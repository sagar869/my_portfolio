import Link from 'next/link';
import { notFound } from 'next/navigation';
import { selectedWorks, projectDetails } from '../../../data';
import ProjectDeviceGallery from '../../../components/portfolio/ProjectDeviceGallery';

export function generateStaticParams() {
  return selectedWorks.map((_, index) => ({ id: String(index) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = selectedWorks[Number(id)];
  if (!project) return {};

  return {
    title: `${project.title} — ${project.role}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Sagar Singh`,
      description: project.summary,
      images: [project.coverImage || '/mdm_doc/screen_1.webp'],
    },
  };
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const project = selectedWorks[Number(id)];
  if (!project) notFound();

  const links = [
    [projectDetails.appStore, project.appStore],
    [projectDetails.googlePlay, project.playStore]
  ];
  if (project.link && !links.some(([, href]) => href === project.link)) {
    links.push([projectDetails.visitProject, project.link]);
  }

  return (
    <main className="min-h-screen px-5 sm:px-10 pb-20">
      <header className="flex justify-between items-center py-6 border-b border-hairline">
        <Link href="/#chapter-04" className="meta-label text-offwhite hover:text-signal transition">
          ← BACK TO WORK
        </Link>
        <span className="meta-label text-signal">ARTEFACT · {project.idx}</span>
      </header>

      <article className="max-w-7xl mx-auto pt-12 sm:pt-20">
        <div className="meta-label text-signal mb-4">{project.role} / {project.status}</div>
        <h1 className="font-display font-black uppercase tracking-tighter leading-[0.9] text-5xl sm:text-7xl lg:text-8xl max-w-5xl">
          {project.title}
        </h1>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mt-12 sm:mt-16 items-start">
          {/* Left Column: Interactive Mobile Mockup + Gallery + Specs */}
          <ProjectDeviceGallery
            project={project}
            links={links}
            projectDetails={projectDetails}
          />

          {/* Right Column: Case Study Narratives & Challenges */}
          <div className="space-y-10 lg:pt-4">
            {[
              [projectDetails.overview, project.summary],
              [projectDetails.challenge, project.challenges],
              [projectDetails.solution, project.solutions],
            ].map(
              ([label, text]) =>
                text && (
                  <section key={label} className="border-t border-hairline pt-6">
                    <h2 className="meta-label text-signal mb-4">{label}</h2>
                    <p className="text-sm sm:text-base text-offwhite/80 leading-relaxed font-sans">
                      {text}
                    </p>
                  </section>
                )
            )}

            {project.bullets?.length > 0 && (
              <section className="border-t border-hairline pt-6">
                <h2 className="meta-label text-signal mb-4">{projectDetails.notes}</h2>
                <ul className="space-y-3 text-sm text-offwhite/80 leading-relaxed list-disc list-inside">
                  {project.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
