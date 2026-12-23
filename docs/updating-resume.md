# Updating the public résumé

The download page is `/resume`. The hero and navigation link to that page.

## Replace one file

1. Export your latest public résumé as a PDF. Remove your phone number and any information you do not want publicly downloadable.
2. Replace `public/resume/nhan-tran-resume.pdf`, keeping that exact filename. Everything in `public/` is public; never put the private original there.
3. Open `/resume`, download the file, and confirm it is the new version. In local development, refresh the page. For a deployed site, rebuild and redeploy after replacing the file.

No React code or links need to change. `data/profile.ts` holds the stable URL and download filename if you ever intentionally rename them. The PDF supplied with this milestone is a newly typeset public version of the verified portfolio facts, without the phone number; it is separate from the private source résumé.

If the public file is absent when the page renders or builds, the résumé page offers an email request instead of a broken download link. Keep `references/private/` ignored and never copy or commit its contents.

## Local checks

- `npm run lint`
- `npm run typecheck`
- `npm run build -- --webpack` (webpack avoids the local Turbopack worker permission issue).
- Verify Home → Résumé → Download, the mobile Menu, Escape to close the menu, keyboard focus, and narrow layouts.
