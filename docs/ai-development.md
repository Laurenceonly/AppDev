# AI-assisted development record

The original prompts preserve what was actually sent. Refined drafts identify the intended instructions for a phase. Each executed prompt records the work performed and the checks that ran.

## Submission summary

Seven numbered parts have a documented prompt and result from OpenAI Codex. The three discovery records at the end provide additional project history.

| Part | Phase | Status |
| --- | --- | --- |
| 1 | Project brief and scaffold verification | Completed |
| 2 | Employee leave frontend | Completed |
| 3 | Database and access control | Completed |
| 4 | Email redirect debugging | Completed locally |
| 5 | Release and live workflow verification | Completed for the workflows listed in the result |
| 6 | Presentation review in ChatGPT | Pending an actual ChatGPT result |
| 7 | Application-wide redesign and browser QA | Completed locally |
| 8 | Light theme and responsive request details | Completed locally |

The assignment requires at least six records across development phases and use of ChatGPT alongside Codex or Claude Code. The numerical requirement is covered by the completed parts above. Capture the actual ChatGPT prompt, response, and evaluation to finish the tool requirement.

## Part 1. Define StaffDesk and start the project

**Prompt:**

> Create **StaffDesk — Staff Records and Leave Management System**, a standalone browser-based Human Information System for the IT 415 final project. It replaces a mobile-first proposal with a system whose primary users can complete their work in a browser. Small organizations can lose track of staff assignments, leave requests, and decisions when those records live in messages and spreadsheets. Give employees one place to check their assignment, request leave, and see the decision. Give HR a shared staff directory and leave review queue. The end-to-end demo should show an employee submitting a request, HR deciding it, and the employee seeing the recorded outcome.
>
> **Users.** Employees view their own profile, update their display name, and manage their own leave requests. HR administrators maintain departments and job assignments, view staff records, and decide requests from other employees. Every new account starts as an employee. A database administrator grants HR access.
>
> **Modules.** (1) Accounts and access provides email/password signup, email confirmation, sign-in, sign-out, and a protected workspace. (2) Staff profiles and directory lets employees view their assignment and HR manage department and job title assignments. (3) Departments lets HR create, view, rename, and delete departments when no staff are assigned. (4) Leave requests lets employees create, view, edit, and delete their own pending requests and see decisions in their history. (5) Leave review lets HR approve or decline another employee’s pending request and records who decided it and when. Apply each decision once.
>
> **Scope and limitations.** The first release serves one small organization and has two application roles, employee and HR. It covers staff profiles, departments, and a single-step leave decision. Leave duration is measured in calendar days. Payroll, attendance, leave balances, and multi-step approvals are outside the first release. Use synthetic staff data for local checks and the recorded demo.
>
> **Tech stack.** Use Node.js 22 or later and npm. For this repository, use `npm ci` and the committed lockfile, which resolves Next.js 16.5.0 App Router, React 19.3.1, strict TypeScript 5.9.3, `@supabase/ssr` 0.10.3, and `@supabase/supabase-js` 2.120.0. Use Next.js Server Components for reads, Server Actions for form writes, a route handler for email confirmation, and Next.js Proxy for session refresh. Use Supabase Auth and PostgreSQL, GitHub for source control, and Vercel for hosting. For a fresh scaffold, use Tailwind CSS v4 via `@tailwindcss/postcss`. In the current checkout, keep the existing CSS through scaffold verification and evaluate a Tailwind migration as a separate frontend change. Read `AGENTS.md` and the installed Next.js guides before changing application code.
>
> **Infrastructure and security.** Put the schema in a versioned migration. Link `profiles.id` to `auth.users.id`, `profiles.department_id` to `departments.id`, and leave request owners and reviewers to `profiles.id`. Store local values in `.env.local` and configure the corresponding Vercel environment values. Document `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.example`. Use the publishable key with the signed-in user’s session. Keep private credentials out of Git, client bundles, and logs. Check the session and role in protected reads and mutations. Enforce row ownership and role permissions in PostgreSQL with row-level security, column grants, and a scoped review function. Keep role assignment and review fields out of ordinary form updates. Apply a decision, reviewer, and timestamp in a single database operation that only succeeds for someone else’s pending request.
>
> **Interface.** Prioritize an employee’s current action and the status of their requests. Give HR clear routes to the directory, departments, and review queue. Use shared form, navigation, and status components. Check the application shell at mobile and desktop widths. Use visible keyboard focus, explicit field labels, text status labels, and useful empty, success, and error messages.
>
> **Part 1 deliverables and stopping point.** Compare the scope with `docs/project-scope.md` and the requirements in `docs/it415-final-examination.md`. Deliver a form-ready brief covering the title, problem, intended users, purpose, scope, limitations, five official modules, and technologies. Then inspect the existing checkout and fill any foundation gaps in the app shell, authentication entry points, role-aware workspace, SQL migration, `.env.example`, and README setup. Preserve working features and unrelated changes. Stop at the foundation and leave the employee and HR feature flows for their own prompts.
>
> **Acceptance checks.** Run `npm run check`, `npm test`, and `npm run build`. Confirm the sign-in and signup forms render, requests from signed-out users to protected employee and HR pages redirect to sign-in, and a confirmation link without a token is handled safely. Use the local PostgreSQL permission test to check default employee roles, cross-employee read and write isolation, and rejection of unauthorized, self, or repeated leave decisions. Use synthetic records. State which checks ran locally and which still need a live Supabase session or the Vercel deployment. Summarize the result in terms of what was delivered, what it enables, and any remaining verification. For the final submission, demonstrate full browser CRUD and include the GitHub repository, live deployment, README, AI development record, and recorded demo.

**Result:**

Codex drafted the project brief for **StaffDesk**, a browser-based system that gives employees one place to request and track leave and gives HR a staff directory and review queue. The brief defines two roles, five modules, and a first release for one small organization. The five modules match the [project scope draft](project-scope.md). The brief is ready for team review and the scope revision still needs instructor confirmation.

The earlier scaffold verification confirmed that the existing app builds, protected routes redirect signed-out users, and the database test enforces employee and HR permissions. The current app uses CSS. Live email confirmation and Vercel deployment are still pending.

### Scaffold verification already performed

**Original request**

> lets us do part 1 state the purpose as well

**Refined prompt used**

> Verify the existing StaffDesk scaffold against the IT 415 requirements and repository guidance. Confirm the locked stack, setup instructions, authentication routes, and database protections. Run the type check, permission test, production build, and signed-out route checks. Preserve the existing UI and report live Supabase and Vercel checks separately.

**Result.** Verified the existing Node.js and npm setup, the package lock, the environment template, and the README setup steps. The local install matched the lockfile, including Next.js 16.5.0, React 19.3.1, TypeScript 5.9.3, `@supabase/ssr` 0.10.3, and `@supabase/supabase-js` 2.120.0. StaffDesk already has a protected workspace and an initial PostgreSQL migration for departments, profiles, and leave requests. The app continues to use its current CSS.

**Evaluation and verification.** Correct for the local scaffold. `npm run check`, `npm test`, and `npm run build` passed. With synthetic Supabase configuration and a signed-out request, the built app served the login and signup forms, redirected the workspace, new-leave, and HR review routes to login, and rejected a confirmation link without a token. The PGlite test verified the default employee role, cross-employee isolation, pending-request CRUD, and HR review restrictions. The route check uses the README’s `localhost` hostname. The initial run against `127.0.0.1` returned a `localhost` redirect for `/auth/confirm`, and the run using the documented hostname passed. Application code required no changes for this phase. Live confirmation email delivery, authenticated employee and HR sessions, and the public Vercel deployment still need verification.

## Development prompt sequence

1. **Project definition and scaffolding.** Agree on the title, idea, purpose, users, stack, modules, scope, and limitations. Review the repository setup, route shell, authentication entry points, and initial migration against that brief.
2. **Frontend.** Implement and verify one employee-facing workflow first. Use the same form and navigation conventions when moving on to the HR review queue.
3. **Backend and database.** Verify how the signup trigger, ownership rules, role permissions, and leave decisions work against PostgreSQL.
4. **Debugging or refactoring.** Use an observed issue or a concrete maintenance problem. Record how it was reproduced and how the repair was verified.
5. **Live verification.** Check production email confirmation, both roles, the leave workflow, and isolation between the two employee accounts.
6. **Review and documentation.** Use ChatGPT to review a concrete project artifact, such as the demo run sheet against the official criteria. Record the actual prompt, the result, and the changes applied.

**Scaffold review.** The existing repository already contains the app shell, email confirmation route, protected workspace, role-aware navigation, initial migration, environment template, and local setup documentation. Type checking, the PGlite permissions test, and the production build passed locally. The implementation uses its existing stylesheet. Live email confirmation and signed-in browser verification are still pending.

## Part 2. Employee leave workflow

**Prompt:**

> Improve the existing StaffDesk employee leave workflow so an employee can request time off, check what HR decided, and correct a pending request without losing their work. Work within the approved leave requests module. Review `docs/project-scope.md` and the installed Next.js forms guide. Use the app’s Next.js App Router, React, TypeScript, current stylesheet, Supabase session, and existing PostgreSQL access rules. Reuse `LeaveForm`, `LeaveList`, `Status`, and `Notice` where they fit. Keep the current workspace typography, color palette, and navigation.
>
> On **My leave**, call the primary action **Request leave**. Keep the existing status filters and make the empty state useful. Each request row should expose its type, dates, duration, and written status on desktop and mobile. Use aligned rows on desktop and stack secondary details on narrow screens. The detail page shows the dates, duration, reason, current status, and decision date when present. Show editing and deletion only for requests that the signed-in employee owns and that remain pending. Keep the confirmation before deletion.
>
> Use one form for new and edited requests. Give every field a visible label. When the end date precedes the start date, explain how to correct it beside the date fields and preserve the employee’s entries on validation failure. Keep leave reasons and other form entries out of URLs. Provide a visible pending, success, or error state when submitting. Keep server-side date and ownership checks and PostgreSQL row-level security in force. Preserve HR review behavior and the existing routes.
>
> Verify at 390px and 1280px using synthetic requests. Check keyboard navigation, visible focus, readable status without color, and a page without horizontal overflow. Exercise create, open, edit, cancel, and delete for a pending request. Confirm a decided request has no edit or delete controls. Verify that invalid dates retain the entered form values. Use the PostgreSQL test to check cross-employee isolation. Run `npm run check`, `npm test`, and `npm run build`. Report the exact scenarios observed locally and which still need signed-in Supabase sessions.

**Result:**

Codex implemented the employee leave UI fixes. The **My leave** action is labeled **Request leave**, and the list now shows duration on narrow screens. The shared create/edit form keeps the leave type, dates, and reason when a save fails and shows a date-order message attached to the end-date field. Entries stay out of the URL. The server still checks the user, validates the input, and limits edits to the employee’s own pending request.

**Evaluation.** Correct in the local checks. The focused checks reproduced the lost form entries and hidden duration before the changes and passed afterward. Playwright with a local Supabase fixture passed at 390 px and 1280 px and verified keyboard focus, cancel, create, edit, both delete confirmation outcomes, and read-only behavior for a decided request. `npm test`, `npm run build`, and `npm run check` passed. The browser fixture used synthetic records, so production Supabase sessions and Vercel still need verification.

## Part 3. Database and access control

**Prompt:**

> Verify and, where evidence requires it, correct the StaffDesk backend so staff information stays private and leave decisions stay consistent. This phase covers Supabase Auth, PostgreSQL, and the Next.js server-side calls that read or modify staff records. Use the existing schema, naming, and application routes. Read `AGENTS.md`, the installed Next.js guidance on authentication and Server Actions, the Supabase migration, `lib/supabase.ts`, `app/actions.ts`, and `tests/permissions.test.mjs` before changing anything. Work against a disposable local database with synthetic accounts.
>
> **Data model.** Check that `profiles` references `auth.users` and `departments`, and that `leave_requests` references the employee and optional reviewer in `profiles`. Verify that new accounts become employees regardless of signup metadata, staff assignments reference existing departments, and a department with assigned staff cannot be deleted. Confirm that the database enforces valid leave types, ordered dates, and a trimmed reason of 3 to 1,000 characters.
>
> **Permission rules.** Evaluate the migration and server calls together. Signed-out callers have no access to staff or leave records. Signed-in employees can read departments, read their own profile, update their own display name, and create, read, edit, or delete their own pending requests. They can read their own decided requests. HR can manage departments and staff assignments and read staff records and leave requests. Only a database administrator can grant HR access. Keep authentication and authorization in the server handlers and enforcement in PostgreSQL row-level security, column grants, and scoped functions. Use the signed-in session and publishable key. Keep ownership, role, and review fields outside ordinary form writes.
>
> **Decision rules.** Verify that only HR can approve or decline someone else’s pending leave. A decision must update the status, reviewer, and timestamp together. Repeating a decision or editing or deleting a decided request must leave the original outcome intact. Verify each case using the PostgreSQL role and synthetic user identity that the app would have, including two employees, one HR user, and a signed-out role. Check outcomes where the database rejects an operation and where row-level security filters it silently. Assert the row contents after an operation that must have no effect.
>
> **Changes and verification.** Start with the existing PGlite test. Add focused regression checks for any confirmed issue or material coverage gap. If a schema or policy fix is necessary, create a forward SQL migration and verify that it can be applied after the original migration with existing synthetic rows. Preserve already-applied migrations, working application behavior, and unrelated changes. Run `npm test`, `npm run check`, and `npm run build`. Document the policy or rule each test confirms. Identify checks that still need live Supabase, such as confirmation email delivery and actual sessions. Return a concise result with the tool used, what was verified or changed, why it matters, and the observed command results.

**Result:**

OpenAI Codex reviewed the server handlers and expanded the [local PostgreSQL permission test](../tests/permissions.test.mjs). The extra checks confirmed that signed-out users cannot read profiles, employees cannot change their staff assignments, invalid leave data and missing department references are rejected, and HR can approve or decline another employee’s pending request. Each decision records the reviewer and timestamp. Rejected self-review, repeat review, and edits or deletion after a decision leave the relevant record intact.

**Evaluation.** Correct for the tested local scenarios. `npm test`, `npm run build`, and `npm run check` passed. The existing rules passed the added checks, so the changes were limited to test coverage and this record. PGlite uses simulated Supabase identities. Email confirmation, signed-in browser sessions, and production deployment still need live verification.

## Part 4. Debug email confirmation redirects

**Prompt:**

> Trace why StaffDesk’s email confirmation callback changes `127.0.0.1` to `localhost`. Reproduce the change on the built Next.js app before editing. Exercise missing, wrong-type, expired, and valid confirmations against a synthetic Supabase Auth endpoint on both hostnames. Keep the fixed destinations, existing verification step, and session cookie handling. Ensure both success and failure resolve on the hostname the browser originally opened. Rerun the callback checks, database test, production build, and type check. State what still requires a fresh production confirmation email.

**Result:**

OpenAI Codex reproduced the hostname change on both successful and unsuccessful callbacks. The route had built absolute URLs using Next.js’s normalized request URL. It now returns fixed, relative destinations so the browser resolves them on the hostname it opened. Eight local HTTP cases passed, covering four confirmation outcomes on both hostnames. The success path kept its session cookie. `npm test`, `npm run build`, and `npm run check` also passed.

**Live verification blocker.** An earlier confirmation link returned `otp_expired` and directed the browser to `localhost:3000`. The Vercel dashboard subsequently showed production ready at `https://staffdesk-one.vercel.app`, and Supabase confirmed the Site URL was updated to that origin. The dashboard requires custom SMTP before the Confirm signup template can point to `/auth/confirm`. The live build is still from `d89610a`, which predates the local callback fix. Fresh email verification is pending.

## Part 5. Verify the release and demo workflows

**Prompt:**

> Prepare the verified StaffDesk changes for the existing GitHub and Vercel release. Confirm which commit is live, identify the local files for the release, and verify that Vercel serves the intended commit and a public sign-in page after publication. Keep custom SMTP out of scope. Use only confirmed demo accounts the team controls and synthetic records. Verify employee sign-in, create/read/update/delete of a pending request, HR approval, the employee’s decision history, isolation from a second employee, and sign-out. Check fresh signup separately if confirmation mail is available. Record the deployment URL, commit, outcomes observed, and any scenario that could not be verified. Keep credentials and confirmation links out of the record and presentation.

**Result:**

OpenAI Codex ran `npm test`, `npm run build`, and `npm run check` successfully and published the tested application and permission-test changes to GitHub as [`1622a63`](https://github.com/Laurenceonly/AppDev/commit/1622a6329d208bcda8fb15bd6dbf8a845926beb1). Vercel marked that exact commit ready in production. Signed-out checks showed HTTP 200 for `/login`, a redirect to `/login` from `/workspace`, and the expected login error redirect from `/auth/confirm` without a token.

**Evaluation.** Correct for the tested release workflows. In private browsing, the synthetic employee signed in, created and viewed a Personal leave request, saved an updated reason, and deleted a separate disposable request. The second employee saw an empty leave list and got 404 on the original request’s detail and edit paths. HR approved the request, and the employee saw the decision date and Approved status with no edit or delete controls. Sign-out returned to login. The demo accounts were confirmed for testing. Fresh signup email delivery remains unverified because custom SMTP was deferred.

## Part 6. Review the presentation and submission

**Prompt:**

> Act as a reviewer for an IT 415 final project. Review the proposed StaffDesk presentation sequence: project title, problem and intended users, five modules, technologies, then GitHub history and a walkthrough of the live Vercel site. The stack is Next.js App Router, React, TypeScript, CSS, Supabase Auth, and PostgreSQL with row-level security. The modules are accounts and access, staff profiles and directory, departments, leave requests, and leave review. Production checks verified sign-in/sign-out, employee leave CRUD, isolation between employees, and HR approval appearing in the employee’s history. Fresh signup email has not been verified. Identify any missing evidence against the course requirements, suggest narration that accurately reflects those results, and give an ordered list of what to show in the browser. Call out limitations explicitly. Keep the response under 300 words and use synthetic examples.

**Result:**

Pending. The ChatGPT browser tab requires sign-in. Record the actual ChatGPT response and any resulting changes after the review runs.

## Part 7. Redesign and verify the existing application

### Prompt

> Act as a senior product designer, frontend engineer, and QA reviewer. Audit and redesign StaffDesk, the IT 415 staff records and leave management application for employees and HR. Begin with the project handoff, installed Next.js guidance, route map, and screenshots of the current application. Keep Next.js App Router, React, TypeScript, the existing CSS pipeline, Supabase Auth, and PostgreSQL. Preserve the five modules, authorization rules, stored data, existing operations, and deployment setup.
>
> Establish an evergreen and neutral visual system with a shared spacing grid, restrained typography, reusable forms and records, and role-appropriate navigation. Apply it to sign-in, account creation, employee overview, leave lists and details, request forms, profile, HR review, directory, and departments. Design for keyboard, touch, errors, loading, empty lists, long text, and reduced motion. Keep text labels for status, preserve recoverable form input, clear passwords on failed authentication, and confirm destructive actions. Avoid new dependencies and unnecessary queries.
>
> Implement the changes in place. Run the production build, type check, database permission test, and browser verification across narrow phones, tablet, landscape, and desktop. Use synthetic accounts for browser checks. Verify role access, employee leave CRUD, HR approval, department management, and keyboard behavior. Report what passed locally, what still needs live verification, and how to open the preview.

### Result

StaffDesk gained a common visual system, mobile navigation, aligned leave rows, consistent form feedback, and native confirmations. Leave list queries now request only the fields shown. The build, TypeScript check, and embedded PostgreSQL permission test passed. Chromium checked 11 screens across five viewport sizes and exercised employee and HR workflows with synthetic records. The redesign is available in the local preview. The production application remains on its earlier release.

The [mockup prompt](staffdesk-mockup-prompt.md) is a separate follow-up for generating visual references in ChatGPT.

## Part 8. Apply the light design and request panels

### Prompt

> Redesign the existing StaffDesk interface as a light-mode application. Use the supplied layout and typography description. Apply Segoe UI, a cool gray canvas, white cards, a tinted navigation rail, slate text, and cobalt controls with visible focus. Use 28–32 px page titles, 18–20 px panel titles, 14–16 px body text, and 12–13 px secondary labels. Use rose, amber, and blue text statuses for declined, pending, and approved requests.
>
> Keep the employee leave list and HR review queue beside the selected request on wide screens. Align request, date, duration, and status columns. Use the existing detail route on narrow screens and keep dates, duration, and status readable without horizontal scrolling. Keep the primary action beside the heading when space permits. Preserve accounts, routes, data, authorization, and existing leave actions. Reuse request details and confirmations across both layouts, place date errors beside the affected field, and respect reduced-motion preferences. Verify the production build, type check, database permissions, navigation, and responsive layouts with isolated preview records.

### Result

StaffDesk now uses a cobalt light theme. Desktop users can select a request without leaving the employee list or HR queue. Narrow layouts retain the vertical request list and dedicated details. HR approval from the desktop panel opens the selected decision in the Approved filter. The production build, type check, and local database permission test passed, along with 77 Chromium layout checks and employee and HR workflow checks. The redesigned application is available locally.

## 1. Choose a web-first project

- **Phase** Project discovery
- **Tool** OpenAI Codex
- **Purpose** Find a standalone web project to replace the original mobile-first proposal.

**Original prompt**

> lets create a new one since the graphiscan is app and the web is adminn

**Refined prompt**

> Act as a senior software engineer helping our team choose an IT 415 final project. GraphiScan’s main workflow runs in a mobile app, and its website serves as an admin portal. We need a standalone web application whose primary users can complete the main workflow in a browser.
>
> Compare two or three options that a student team can build and deploy for the final. For each, state who uses it, what problem it solves, and one workflow we can demonstrate from sign-in through a completed action. Show where authentication, role-based access, three related database tables, and browser-based create, read, update, and delete operations fit. Recommend one option and outline its minimum scope and delivery risks. Stop at the proposal stage so we can review the choice before implementation.

**Evaluation and changes before use** Partially correct. The initial response identified a help desk as a feasible web-first option. The instructor’s subsequent guidance led us to choose a Human Information System focused on staff records and leave. The revised choice and scope are recorded in the [StaffDesk project scope draft](project-scope.md).

## 2. Define StaffDesk’s scope

- **Phase** Requirements and system design
- **Tool** OpenAI Codex
- **Purpose** Apply the instructor’s Human Information System guidance to the revised proposal.

**Original prompt**

> You may retain, improve, or revise your original proposal. I encourage you to consider developing a Human Information System where appropriate to your project. this is what our inistructor said

**Refined prompt**

> Revise our IT 415 proposal into a browser-based Human Information System for a small organization. Use the instructor’s guidance and the final project requirements as constraints. Scope the first release around staff profiles, departments, and employee leave requests.
>
> Define what employees and HR administrators can see and change. Map the modules to the related database tables and show how the ownership rules would be enforced. New accounts should begin with employee access. Employees should be able to update their display name and manage their own pending requests. HR should manage departments and staff assignments and decide other employees’ pending requests. Propose a Next.js and Supabase implementation and describe a short browser demo that proves the core workflows and access restrictions. Format the result as a scope-form draft with a title, problem, intended users, module descriptions, and technologies. Identify any decisions that still need instructor confirmation.

**Evaluation and changes before use** Correct for the draft scope. The response identified staff records, departments, and leave review as the core modules. The implementation reserved role assignment for database administrators to prevent self-promotion. The embedded PostgreSQL test verified the role restrictions. Instructor confirmation of the scope revision is still pending. [Project scope](project-scope.md) · [Database test](../tests/permissions.test.mjs)

## 3. Turn the exam requirements into a checklist

- **Phase** Submission preparation
- **Tool** OpenAI Codex
- **Purpose** Give the group a quick reference for the requirements, deliverables, and presentation.

**Original prompt**

> the requirements the needed output th intrcutions turn it into a pdf so we can easily look at it

**Refined prompt**

> Use the instructor’s announcement, official Final Project Guidelines, and scope form to make a concise PDF checklist for our IT 415 group. Capture the two deadlines, what goes on the scope form, and every final submission item. Include the technical acceptance checks, AI prompt-record requirements, video presentation order, and official grading weights. Preserve the distinction between course requirements and recommendations. If the source does not specify a detail, leave it unspecified. Before handing over the PDF, compare the checklist with the source materials and inspect each rendered page for readability.

**Evaluation and changes before use** Correct. The checklist was compared with the supplied guidelines and scope form, rendered for visual review, and updated to include the instructor’s Human Information System suggestion. The [instructor’s announcement](it415-final-examination.md) is also available in Markdown.

## Record template

- **Phase and purpose**
- **AI tool used**
- **Original prompt** (exact wording sent to the tool)
- **Refined prompt** (optional rewrite, or record it as the exact prompt in a new entry if it is run)
- **Evaluation** (correct, partially correct, or incorrect, with the reason)
- **What changed before use and how the result was verified**

The final submission needs at least six genuine prompt records, including initial scaffolding, frontend implementation, backend or database work, and debugging or refactoring. See the submission summary for completed Codex phases and the pending ChatGPT record.
