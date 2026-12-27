import type { Metadata } from "next";
import { about } from "@/data/about";
import { profile } from "@/data/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "Get to know Nhan Tran: machine learning, learning new things, sports, hiking, and sneaker collecting.",
};

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className={`container ${styles.page}`}>
      <section className={styles.intro} aria-labelledby="about-heading">
        <div>
          <p className="eyebrow">A bit beyond the code</p>
          <h1 id="about-heading">A little more<br />about <span>me.</span></h1>
          <p className={styles.description}>{about.intro}</p>
          <a className={styles.contact} href={`mailto:${profile.email}`}>Let’s connect <span aria-hidden="true">↗</span></a>
        </div>
        <div className={styles.artwork} aria-hidden="true">
          <svg viewBox="0 0 500 430" fill="none">
            <circle cx="250" cy="215" r="183" fill="#17283b" stroke="#3d5064" />
            <circle cx="250" cy="215" r="144" stroke="#506476" strokeDasharray="3 10" />
            <path d="M102 270L173 160L216 221L259 127L353 269" stroke="#81b6a4" strokeWidth="3" strokeLinejoin="round" />
            <path d="M241 162L259 127L282 162L263 154L252 169Z" fill="#b3d0c4" />
            <path d="M111 287H391M151 305H358" stroke="#4c6378" />
            <g transform="rotate(-16 146 146)">
              <circle cx="146" cy="146" r="52" fill="#d59a6a" stroke="#f1c294" strokeWidth="2" />
              <circle cx="146" cy="146" r="50" stroke="#543e3a" strokeWidth="2" />
              <path d="M94 146H198M146 94V198M114 105C151 127 151 164 114 187M178 105C141 127 141 164 178 187" stroke="#664c43" strokeWidth="3" />
            </g>
            <g transform="rotate(22 365 174)">
              <ellipse cx="365" cy="174" rx="31" ry="48" fill="#a7786c" stroke="#ddb6a5" strokeWidth="2" />
              <path d="M365 139V209M357 157H373M357 167H373M357 177H373M357 187H373M342 148Q365 161 388 148M342 200Q365 187 388 200" stroke="#eed9c7" strokeWidth="3" strokeLinecap="round" />
            </g>
            <g transform="rotate(-9 261 300)">
              <path d="M159 300L173 253L196 263L216 250L244 280L277 294L331 302Q356 306 358 326L154 326Z" fill="#d9dbe7" stroke="#f0edf7" strokeWidth="2" strokeLinejoin="round" />
              <path d="M164 301L181 279L198 286L212 273L239 297L277 312H160Z" fill="#bca1d9" />
              <path d="M154 326H358V337H151Z" fill="#a4bbca" stroke="#deebf1" strokeWidth="2" strokeLinejoin="round" />
              <path d="M218 276L231 269M229 285L241 277M240 293L252 285M252 300L263 292" stroke="#f7f4fc" strokeWidth="4" strokeLinecap="round" />
              <path d="M174 259L171 278" stroke="#839aaa" strokeWidth="4" strokeLinecap="round" />
            </g>
            <circle cx="397" cy="281" r="22" fill="#d2d88e" stroke="#eff0bc" strokeWidth="2" />
            <g fill="#899664"><circle cx="390" cy="274" r="3" /><circle cx="405" cy="279" r="3" /><circle cx="393" cy="290" r="3" /></g>
            <path d="M248 15V39M248 392V416M40 215H64M436 215H460" stroke="#8297a8" />
          </svg>
          <p>Off the clock. Still curious.</p>
        </div>
      </section>
      <section aria-labelledby="interests-heading">
        <h2 id="interests-heading" className={styles.interestsHeading}>A few things I’m into</h2>
        <div className={styles.interests}>
          {about.interests.map((interest) => (
            <article className={styles.interest} key={interest.number}>
              <span className={styles.number} aria-hidden="true">{interest.number}</span>
              <h3>{interest.title}</h3>
              <p>{interest.description}</p>
              <ul className={styles.tags} aria-label={interest.title}>
                {interest.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
