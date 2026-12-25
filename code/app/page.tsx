import { Exhibit } from "../components/Depth";
import Link from "next/link";
import Image from "next/image";
import { Hero } from "../components/Hero";
import { projects, profile, experience } from "./data";
import Resume from "../components/Resume";
export default function Home() {
  return (
    <main id="top">
      <Hero />
      <section id="work">
        <div className="kicker">Portfolio</div>
        <h2>
          Selected work<span>.</span>
        </h2>
        <div className="collection">
          <Exhibit />
          <div className="gallery">
            {projects.map((project, i) => (
              <Link className="project" key={project.slug} href={project.url}>
                <div className="indexLabel">
                  0{i + 1} &nbsp; / &nbsp; {project.category}
                </div>
                <div className="preview">
                  <Image
                    src={project.image}
                    alt={project.name + " interface"}
                    width={1400}
                    height={850}
                  />
                </div>
                <div className="caption">
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>
                  </div>
                  <span>↗</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id="about">
        <Image
          src="/profile2.jpg"
          width={650}
          height={780}
          alt="Rahul Kumar at the beach"
        />
        <div>
          <div className="kicker">About me</div>
          <h2>
            Hi, I’m Rahul<span>.</span>
          </h2>
          <p>
            I’m a {profile.headline.toLowerCase()} based in {profile.location}.
            I build interfaces for people who need to make sense of complex
            data, from portfolio managers studying markets to teams managing
            player accounts.
          </p>
          <p>
            I started in full-stack development and worked on backend systems
            before moving into frontend engineering. I’m currently a{" "}
            {experience[0].role} at {experience[0].company}.
          </p>
          <a className="journeyLink" href="#journey">
            Follow my journey <span>Home → Noida → Home → Kolkata</span>
          </a>
          <ul>
            {profile.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </section>
      <Resume />
    </main>
  );
}
