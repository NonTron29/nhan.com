import type { Metadata } from "next";
import Link from "next/link";
import { stat } from "node:fs/promises";
import path from "node:path";
import { profile, resume } from "@/data/profile";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Download Nhan Tran’s software engineering and machine learning résumé.",
};

export default async function ResumePage() {
  // An absent file produces a useful contact state, never a broken download.
  const file = await stat(path.join(process.cwd(), "public", resume.href))
    .catch(() => null);
  const available = file?.isFile() ?? false;

  return (
    <main id="main-content" tabIndex={-1} className="container resume-main">
      <Link href="/" className="back-link"><span aria-hidden="true">←</span> Back home</Link>
      <div className="resume-layout">
        <section className="resume-copy" aria-labelledby="resume-heading">
          <p className="eyebrow">The résumé</p>
          <h1 id="resume-heading">A closer look<br />at <span>my work.</span></h1>
          <p className="page-description">My background in software engineering, machine learning, and technology for medicine, together in one document.</p>
          <p className="resume-note">Looking for something specific? I’m happy to talk about my work and research interests.</p>
          <a className="text-link" href={`mailto:${profile.email}`}>{profile.email} <span aria-hidden="true">↗</span></a>
        </section>
        <section className="resume-card" aria-labelledby="download-heading">
          <div className="document-icon" aria-hidden="true">
            <svg viewBox="0 0 48 56" fill="none"><path d="M8 2H30L42 14V52H8Z" stroke="currentColor" strokeWidth="2" /><path d="M30 2V14H42M17 26H33M17 34H33M17 42H27" stroke="currentColor" strokeWidth="2" /></svg>
          </div>
          <span className="file-label">PDF DOCUMENT</span>
          <h2 id="download-heading">Nhan Tran</h2>
          <p>Software engineering &amp;<br />machine learning research</p>
          <div className="document-details"><span>Johns Hopkins University</span><span>B.S. Computer Science · 2025–2028</span></div>
          {available ? (
            <a className="button button-primary" href={resume.href} download={resume.downloadName}>Download résumé <span aria-hidden="true">↓</span></a>
          ) : (
            <>
              <p className="resume-unavailable">The download is being updated. Please email me for a copy.</p>
              <a className="button button-primary" href={`mailto:${profile.email}?subject=Resume%20request`}>Request résumé <span aria-hidden="true">↗</span></a>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
