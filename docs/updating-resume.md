# Updating the public resume

The PDF viewer page is `/resume`. The hero and navigation link to that page.

## Replace one file

1. Choose the exact PDF you want visitors to see. Everything in this PDF will be public, so review its contents before replacing the public file.
2. Replace `public/resume/nhan-tran-resume.pdf`, keeping that exact filename. Everything in `public/` is public; only place a PDF there that you intend to share. Keep the source file in `references/private/` unchanged.
3. Open `/resume` and confirm the embedded PDF is the new version. In local development, refresh the page. For a deployed site, rebuild and redeploy after replacing the file.

No React code or links need to change. `data/profile.ts` holds the stable PDF URL if you ever intentionally rename the file. At the owner’s explicit request, the displayed PDF is now a byte-for-byte copy of the supplied original, without parsing, reformatting, or conversion. The private source remains unchanged and ignored.

If the public file is absent when the page renders or builds, the resume page offers an email request instead of an empty PDF viewer. Keep `references/private/` ignored. The owner-authorized copy in `public/resume/` is the file served by the website; the private source path is not served or tracked.

## Local checks

- `npm run lint`
- `npm run typecheck`
- `npm run build -- --webpack` (webpack avoids the local Turbopack worker permission issue).
- Verify Home → Resume → embedded PDF, the mobile Menu, Escape to close the menu, keyboard focus, and narrow layouts.
