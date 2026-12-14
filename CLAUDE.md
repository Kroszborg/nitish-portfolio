@AGENTS.md

# Nitish Kumar's portfolio

- All content is in `content/site.ts`. For "update my portfolio", change only that file, plus the PDF if there is a new resume.
- The resume is `public/Nitish_Kumar_Resume.pdf`. Keep the file name when replacing it. It is a public copy without the phone number and "Green Card EAD", so never overwrite it with the version used for job applications.
- The layout is in `app/page.tsx`; animated parts are client components in `app/_components/`. Colors are in `app/globals.css` (one emerald accent, light and dark).

## Rules

- Never invent facts. Every title, date, number and skill must match the resume. Ask Nitish if something is missing.
- The three example prompts come from the README of github.com/nitishub/llm-guardrails.
- Only link to pages you have checked.
- No phone number, street address, visa or work-permit details, or salary in the page text.
- Motion is allowed but must respect reduced motion (`MotionRoot` and `useReducedMotion`). No chatbot, avatars or photos.
- Write in first person, in short, plain sentences.
- `**text**` in the content highlights a result. Use it once per item.

Before you finish, run `npm run lint` and `npm run build`, and check the page at 360 px and desktop widths in light and dark.
