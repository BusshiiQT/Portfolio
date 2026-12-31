import Image from "next/image";
import type { Metadata } from "next";
import { sharedOpenGraph, siteTitle, siteDescription } from "../lib/seo";
import Atmosphere from "@/components/Atmosphere";
import HeroPhotoStack from "@/components/HeroPhotoStack";
import { projects, type Project } from "@/data/projects";
import { sitePilot, sitePilotPath, sitePilotScreenshots } from "@/data/sitepilot";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...sharedOpenGraph, title: siteTitle, description: siteDescription, url: "/" },
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.repoUrl) return null;
  return (
    <div className="project-links">
      {project.liveUrl && <a className="text-link" href={project.liveUrl} aria-label={`Live product: ${project.title}`}>LIVE PRODUCT <Arrow /></a>}
      {project.repoUrl && <a className="text-link" href={project.repoUrl} aria-label={`GitHub: ${project.title}`}>GITHUB <Arrow /></a>}
    </div>
  );
}

export default function Page() {
  return (
    <div className="homepage">
      <Atmosphere />
      <section id="home" className="home-hero content-width" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">HECTOR VIRREY / AI ENGINEER + FULL-STACK DEVELOPER</p>
          <h1 id="hero-title"><span>I build AI tools</span><span>and web apps</span><span>people can use.</span></h1>
          <p className="hero-description">AI engineer and full-stack developer. I build AI tools and automations, and I help people finish, fix, and launch apps they started with AI builders like Lovable and v0.</p>
          <div className="hero-actions">
            <a className="editorial-button" href="#projects">VIEW MY WORK <Arrow /></a>
            <a className="text-link" href="/resume.pdf">RESUME <Arrow /></a>
          </div>
        </div>
        <HeroPhotoStack />
      </section>

      <section id="projects" className="home-section featured-product content-width" aria-labelledby="sitepilot-title">
        <span id="work" className="work-anchor" aria-hidden="true" />
        <p className="eyebrow">01 / FEATURED PRODUCT</p>
        <div className="featured-heading">
          <h2 id="sitepilot-title">{sitePilot.title}</h2>
          <div>
            <p className="project-description">{sitePilot.summary}</p>
            <p className="tech-stack"><span className="sr-only">Technology stack: </span>{sitePilot.tech.join(" · ")}</p>
            <div className="project-links">
              <a className="editorial-button" href={sitePilotPath}>READ THE CASE STUDY</a>
              <a className="text-link" href={sitePilot.repoUrl}>GITHUB SHOWCASE</a>
            </div>
          </div>
        </div>
        <figure className="sitepilot-feature">
          <Image {...sitePilotScreenshots.report} sizes="(max-width: 760px) 92vw, 720px" />
          <figcaption>Diagnostic report from the Cedar Lane Studio demo. Kaevro is the provisional brand shown in the app.</figcaption>
        </figure>
      </section>

      <section id="products" className="home-section content-width" aria-labelledby="products-title">
        <p className="eyebrow">02 / PRODUCTS</p>
        <h2 id="products-title">More Things I&apos;ve Built</h2>
        <div className="product-composition">
          {projects.map((project) => (
            <article key={project.slug} id={project.slug} className={`product-story product-story-${project.slug}`} aria-labelledby={`${project.slug}-title`}>
              <div className="product-image">
                <Image src={project.image!} alt={project.imageAlt ?? `${project.title} preview`} fill sizes="(max-width: 700px) 92vw, 44vw" />
              </div>
              <div className="product-copy">
                <h3 id={`${project.slug}-title`}>{project.title}</h3>
                {project.tagline && <p className="product-tagline">{project.tagline}</p>}
                <p>{project.summary}</p>
                <p className="tech-stack"><span className="sr-only">Technology stack: </span>{project.tech.join(" · ")}</p>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="home-section about-teaser content-width" aria-labelledby="about-title">
        <p className="eyebrow">03 / ABOUT</p>
        <div>
          <h2 id="about-title">I like building software that makes complicated things feel simple.</h2>
          <p>I&apos;m an AI engineer and full-stack developer. I work across the whole product: the AI features, the interface, the backend logic, and the deployment.</p>
          <a className="text-link" href="/about">MORE ABOUT ME <Arrow /></a>
        </div>
      </section>

      <section id="contact" className="home-section contact-section content-width" aria-labelledby="contact-title">
        <p className="eyebrow">04 / CONTACT</p>
        <h2 id="contact-title">Have an app to finish<br />or an idea in mind?</h2>
        <div className="contact-bottom">
          <p>Tell me what you’re building and where it’s stuck. I’m open to AI and full-stack projects, unfinished apps that need to get launched, and development roles.</p>
          <a className="editorial-button" href="mailto:hv.fin25@gmail.com">LET&apos;S TALK <Arrow /></a>
        </div>
      </section>
    </div>
  );
}
