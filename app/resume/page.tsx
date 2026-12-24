import type { Metadata } from "next";
import Link from "next/link";
import { stat } from "node:fs/promises";
import path from "node:path";
import { profile, resume } from "@/data/profile";

export const metadata: Metadata = {
  title: "Resume",
  description: "Read Nhan Tran’s software engineering and machine learning resume.",
};

export default async function ResumePage() {
  const file = await stat(path.join(process.cwd(), "public", resume.href))
    .catch(() => null);
  const available = file?.isFile() ?? false;

  return (
    <main id="main-content" tabIndex={-1} className="container resume-main">
      <Link href="/" className="back-link"><span aria-hidden="true">←</span> Back home</Link>
      <h1 className="resume-title">My <span>resume.</span></h1>
      {available ? (
        <>
          <object
            className="resume-viewer"
            data={`${resume.href}#view=FitH`}
            type="application/pdf"
            aria-label="Nhan Tran’s resume PDF"
          >
            <p className="pdf-fallback">Your browser cannot display this PDF here. <a href={resume.href}>Open the resume PDF</a>.</p>
          </object>
          <a className="pdf-open-link" href={resume.href} target="_blank" rel="noopener noreferrer">Open PDF in a new tab <span aria-hidden="true">↗</span></a>
        </>
      ) : (
        <p className="resume-unavailable">My resume is being updated. <a href={`mailto:${profile.email}?subject=Resume%20request`}>Email me for a copy</a>.</p>
      )}
    </main>
  );
}
