import { Exhibit } from "../../../components/Depth";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "../../data";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: projects.find((p) => p.slug === slug)?.name };
}
export default async function Project({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index],
    next = projects[(index + 1) % projects.length];
  return (
    <main id="top" className="detail">
      <section className="caseHead">
        <div>
          <Link href="/#work">← All work</Link>
          <div className="kicker">{project.category}</div>
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
        </div>
        <Exhibit kind={slug} />
      </section>
      <section className="paper">
        <Image
          src={project.image}
          alt={project.name + " project preview"}
          width={1600}
          height={900}
          priority
        />
        <div className="education">
          <div>
            <h3>What it does</h3>
            {project.features.map((f) => (
              <p key={f}>{f}</p>
            ))}
          </div>
          <div>
            <h3>Built with</h3>
            <ul>
              {project.technologies.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <Link className="next" href={next.url}>
          Next project · {next.name} ↗
        </Link>
      </section>
    </main>
  );
}
