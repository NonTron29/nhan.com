import Link from "next/link";
import RoboticGrapeIntro from "@/components/intro/RoboticGrapeIntro";
import HeroArtwork from "@/components/sections/HeroArtwork";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <RoboticGrapeIntro />
      <main id="main-content" tabIndex={-1} className="container home-main">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Computer science · Johns Hopkins</p>
            <h1 id="hero-heading">Nhan <span>Tran.</span></h1>
            <p className="hero-statement">Building software.<br />Exploring technology for medicine.</p>
            <p className="hero-description">I’m a computer science student interested in software engineering, machine learning, biomedical imaging, genomics, and surgical robotics.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/resume">View my resume <span aria-hidden="true">↗</span></Link>
              <a className="button button-secondary" href={`mailto:${profile.email}`}>Get in touch <span aria-hidden="true">↗</span></a>
            </div>
            <div className="social-links" aria-label="Professional profiles">
              <a href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
              <a href={profile.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <HeroArtwork />
        </section>
        <div className="focus-strip" aria-label="Areas of interest">
          <span className="eyebrow">At the intersection of</span>
          <span>Software engineering</span><span>Machine learning</span><span>Biomedical computing</span>
        </div>
        <section id="projects" className="projects-section" aria-labelledby="projects-heading">
          <h2 id="projects-heading">Projects</h2>
        </section>
      </main>
    </>
  );
}
