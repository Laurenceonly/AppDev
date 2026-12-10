# StaffDesk handoff log

## Resume here

The cobalt light redesign is available at [the local sign-in page](http://127.0.0.1:3000/login) while the preview server is running. It uses isolated synthetic records. The desktop My leave and Leave review pages show the selected request beside the list. Narrow layouts open the existing request detail route.

**December 10, 2026.** On the previously verified release `1622a63`, [StaffDesk on Vercel](https://staffdesk-one.vercel.app/) returned HTTP 200 for `/login`, redirected signed-out workspace requests to `/login`, and redirected `/auth/confirm` without a token to the confirmation error. Supabase’s Site URL points to the Vercel origin. Custom SMTP is deferred and fresh signup email delivery still needs verification.

1. Core live checks passed with synthetic accounts: employee sign-in and sign-out, leave CRUD, employee isolation, HR approval, and the employee’s read-only approval view.
2. Record the walkthrough on the actual deployed site. Fresh signup email is still unverified and should be described as pending. Remove temporary HR access when the demo accounts are no longer needed.
3. Run the Part 6 review in a signed-in ChatGPT session and record its actual response and evaluation in the [AI development record](ai-development.md).
4. Verify the links and complete the remaining items in the [submission checklist](submission.md).
5. Confirm the scope revision and current submission arrangements with the instructor. The checklist lists December 1 for the scope form and December 7 for the final outputs and presentation. Complete the form’s section, dates, submitter name, and signature before submission. The LMS submission and presentation recording are still pending.

## Verified milestones

| Date | Result |
| --- | --- |
| 2026-12-07 | Scoped StaffDesk as a standalone web-based Human Information System with staff profiles, departments, leave requests, and HR review. |
| 2026-12-07 | `npm run check`, `npm test`, and `npm run build` passed locally. The database test exercises the migration, foreign keys, role permissions, and CRUD using embedded PostgreSQL. |
| 2026-12-07 | Opened the sign-in and sign-up screens in Playwright and confirmed the protected HR route redirects to sign-in when the backend is unconfigured. Live authenticated browser workflows still need testing. |
| 2026-12-07 | Pushed the implementation and submission documentation to [AppDev on GitHub](https://github.com/Laurenceonly/AppDev). The last published commit at this checkpoint was `d89610a`. |
| 2026-12-07 | Created the separate StaffDesk Supabase project in KnightLabs. Supabase SQL Editor reported success when applying [the database migration](../supabase/migrations/202612070001_staffdesk.sql). |
| 2026-12-07 | Created the `staffdesk` Vercel Hobby project from `Laurenceonly/AppDev` on `main`, with the Next.js preset and both Supabase variables entered for Production and Preview. Clicking Deploy opened Vercel identity verification. |
| 2026-12-10 | Reviewed the course checklist. Updated the demo run sheet to cover live signup and confirmation and the second employee’s access check. Local type checking, the embedded PostgreSQL test, and the production build passed. |
| 2026-12-10 | Saved the instructor’s final examination announcement as a Markdown reference and linked it from the README. Resume with Vercel verification. |
| 2026-12-10 | Reworked the three existing AI records from project discovery onward. Each preserves the exact historical prompt and includes a refined version. Add genuine records for scaffolding, frontend, backend or database, and debugging or refactoring, including ChatGPT use. |
| 2026-12-10 | Drafted the implementation kickoff prompt against the installed dependencies, schema, and permission rules. Capture the actual prompt and evaluate its result when run in an AI session. |
| 2026-12-10 | Specified Tailwind CSS v4 in the kickoff prompt. The current app still uses its original CSS. |
| 2026-12-10 | Reviewed the existing scaffold and reran type checking, the permission test, and the production build successfully. Added a phased prompt sequence and an employee leave UI prompt for the current stylesheet. Live authentication and deployment checks are pending. |
| 2026-12-10 | Recorded Part 1 with its purpose, the refined prompt used, and the local results. The lockfile matched the installed stack. Type checks, the database test, the production build, and signed-out route checks passed. Part 1 is ready for team review. The employee leave UI is the next prompt phase. |
| 2026-12-10 | Revised Part 1 to begin with the StaffDesk project brief, including the title, problem, users, five modules, limitations, and stack. Preserved the earlier scaffold verification as evidence. Review the brief before starting the employee leave UI phase. |
| 2026-12-10 | Formatted Part 1 with Prompt and Result headings. The result summarizes the project brief and the earlier local verification. |
| 2026-12-10 | Refined the Part 1 kickoff draft with locked stack versions, setup and security requirements, explicit deliverables, and measurable acceptance checks. The Prompt and Result format remains in use for team review. |
| 2026-12-10 | Started Part 2 with an employee leave UI review and a passing database permission test. Recorded a refined prompt to retain mobile duration and preserve form entries on invalid dates. Review the proposed changes before implementation. |
| 2026-12-10 | Drafted Part 3 against the existing PostgreSQL migration and test suite. It defines data integrity, role permissions, leave decision checks, and forward migration requirements. Execution is pending. |
| 2026-12-10 | Ran Part 3 in local PGlite and added tests for staff privacy, invalid leave data and department references, and decision history. `npm test`, `npm run build`, and `npm run check` passed. Application and migration code needed no changes. Live Supabase and Vercel checks remain pending. |
| 2026-12-10 | Implemented Part 2. The leave list retains duration on mobile, and the create/edit form preserves entries and gives an inline message for reversed dates. Focused checks, Playwright with synthetic local data, `npm test`, `npm run build`, and `npm run check` passed. Actual Supabase and Vercel verification remains pending. |
| 2026-12-10 | Fixed and verified the Part 4 confirmation callback’s hostname change. Eight cases passed locally with a synthetic Auth endpoint. A real link returned `otp_expired` at `localhost:3000`, where no server was listening. GitHub still returned no deployment records. Verify the Vercel origin and Supabase confirmation configuration before sending a fresh email. |
| 2026-12-10 | Confirmed production is ready in Vercel and saved `https://staffdesk-one.vercel.app` as the Supabase Auth Site URL. Supabase disabled changes to the Confirm signup email template until custom SMTP is configured. The current production build is from `d89610a`. |
| 2026-12-10 | Prepared the branded StaffDesk confirmation email and documented the subject and template location. Publishing and delivery verification require custom SMTP. |
| 2026-12-10 | Opened StaffDesk’s Supabase SMTP settings and confirmed custom SMTP is off. Waiting for the provider and verified sender. Enter provider credentials directly in the dashboard. Then save SMTP, publish the confirmation template, and check delivery. |
| 2026-12-10 | Deferred SMTP at the user’s request and rechecked the live sign-in page. It returned HTTP 200. Recorded release and demo verification as the next phase. |
| 2026-12-10 | Pushed the tested application and permission-test changes to GitHub `main` as `1622a63`. Vercel marked that commit ready, and public login, signed-out workspace, and missing-token callback checks passed. Asked for live demo-account approval and sign-in on a separate ChatGPT tab for the required review. |
| 2026-12-10 | Confirmed three synthetic demo accounts (two employees and a temporary HR user). In a private browser window the live employee logged in, opened an empty leave list, created a Personal request, and saved an updated reason. A separate pending request was created for the delete check. Browser input paused while the user was interacting with the window. Finish the remaining live checks before recording. |
| 2026-12-10 | Finished the core live workflow on `1622a63`. The employee deleted the disposable request, the coworker saw an empty list and received 404 on the original request’s detail and edit paths, HR approved the original request, and the employee saw the decision with no edit or delete controls. Sign-out returned to login. |
| 2026-12-10 | Redesigned sign-in, navigation, leave, profile, and HR screens locally. The production build, TypeScript, embedded PostgreSQL permission test, and 55 Chromium viewport and page checks passed with synthetic local data. Employee and HR workflow checks covered leave CRUD, access isolation, HR approval, staff assignment, department CRUD, and keyboard confirmations. Documented the design system in [DESIGN.md](../DESIGN.md) and verified the supplement tokens against the source CSS. |
| 2026-12-10 | Applied the cobalt light design and desktop request panels to My leave and Leave review. The production build, TypeScript check, and database permission test passed. Chromium passed 77 page and viewport checks, plus desktop selection and Back, mobile detail routing, inline HR approval, employee leave CRUD, and keyboard confirmation behavior. Checked palette contrast and reviewed desktop and mobile screenshots. The redesign is local. |
| 2026-12-10 | Captured desktop and phone screenshots of the light sign-in form. Chromium verified the form at widths of 320, 390, 667 landscape, 768, and 1440 px with 44 px controls and no horizontal overflow. Sign-in and account creation links worked in both directions. |
| 2026-12-10 | Added an AI development submission summary. Seven numbered Codex parts document completed work across different phases. The separate ChatGPT result is pending and remains required for the submission. |
| 2026-12-10 | Audited the final exam announcement, original guidelines PDF, official scope form and prepared draft, source, and deliverables. GitHub and Vercel sign-in returned HTTP 200. GitHub main is at `1622a63`. TypeScript and the PostgreSQL permission test passed. Updated the submission checklist with the outstanding scope confirmation, LMS evidence, live signup check, ChatGPT record, recording, and unpublished local changes. |
| 2026-12-10 | Rechecked the light redesign before grouping the release commits. The production build, TypeScript check, and PostgreSQL permission test passed. |
| 2026-12-10 | Pushed five focused commits to GitHub main through `1b39767`. Vercel reported a successful deployment for that commit, and the public sign-in page served the new cobalt stylesheet. Use the deployed app for the presentation. Fresh signup email delivery still needs verification. |
| 2026-12-10 | Prepared a local UI revision for review. My leave and Leave review put the list and selection on a shared surface, distinguish the selected row, and group the schedule, reason, and actions. The production build, TypeScript check, PostgreSQL test, and 77 Chromium layout checks passed during this revision. A final local check verified the desktop selection and mobile detail route. |
| 2026-12-10 | Updated the project scope Markdown with copy-ready official form answers, the Section X presentation order, and the evidence to demonstrate. |

| 2026-12-10 | Reorganized the project scope Markdown to match the official form sections and clarified the system limits. Team details and instructor confirmation still need verification. |

| 2026-12-10 | Prepared StaffDesk-specific answers to the final project guidelines, including the presentation order, system modules, stack, demonstration, and outstanding submission items. |

| 2026-12-10 | Removed the presentation run sheet and its submission links at the user's request. The project scope and guidelines answers retain the required project information. |

| 2026-12-10 | Removed the mockup prompt and presentation run sheet from the submission materials. Checked tracked files for common credential patterns before committing. |

## Files to reopen

- [README and setup instructions](../README.md)
- [Final examination instructions](it415-final-examination.md)
- [Revised project scope](project-scope.md)
- [AI development record](ai-development.md)
- Local PDF outputs under `output/pdf/` include `IT415-Final-Project-Checklist.pdf` and `StaffDesk-Official-Scope-Draft.pdf`.

When updating this log, add the date, the verified result, and the next action. Keep passwords, authentication codes, and environment values out of the log.
