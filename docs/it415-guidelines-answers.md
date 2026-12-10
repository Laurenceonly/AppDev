# IT 415 final project guidelines — StaffDesk answers

This document prepares the team's answers for the final project presentation and submission. Confirm team details and the revised scope with your instructor.

## 1. Project title

**StaffDesk — Staff Records and Leave Management System**

## 2. Description, problem, and users

Small organizations may lose track of staff assignments and leave requests when information is spread across messages and spreadsheets. StaffDesk is a browser-based human information system that brings these records together.

Employees can view their assignments, update their display names, submit leave requests, and follow decisions. HR administrators manage departments and staff assignments and review other employees' pending leave requests.

## 3. Official modules covered

| Module | What it does and who uses it |
| --- | --- |
| Accounts and access | Staff sign up, sign in, and sign out. Access depends on the assigned employee or HR role. |
| Staff profiles and directory | Employees view their assignments and update their display names. HR views staff records and assigns departments and job titles. |
| Departments | HR creates, views, renames, and deletes departments. |
| Leave requests | Employees create and view requests, edit or delete their pending requests, and see decisions. |
| Leave review | HR views and approves or declines pending requests from other employees. |

## 4. Technologies and database

**Frontend** — Next.js App Router, React, TypeScript, and CSS.

**Backend and database** — Next.js Server Actions, Supabase Auth, and PostgreSQL. Supabase row-level security and database permissions restrict access according to the signed-in user's role and ownership.

The database has three related application tables. A department can have many profiles. Each profile is linked to an authentication user and may belong to a department. A profile can have many leave requests, and a reviewed request can reference an HR reviewer.

## 5. GitHub and deployment

GitHub stores the source code and commit history. The commits document setup, workspace features, fixes, design changes, and documentation. Vercel hosts the application.

- [StaffDesk GitHub repository](https://github.com/Laurenceonly/AppDev)
- [Commit history](https://github.com/Laurenceonly/AppDev/commits/main/)
- [Live StaffDesk application](https://staffdesk-one.vercel.app/login)
- [README and setup instructions](../README.md)

## 6. Submission status

| Requirement | Evidence or remaining work |
| --- | --- |
| Working web application | The five modules are implemented. Live employee leave CRUD and HR approval were previously verified. Recheck the current deployment before recording. |
| GitHub and deployment | Use the repository and live links above and confirm they open for the instructor. |
| README | The linked README explains the system, users, features, database relationships, and setup. |
| AI documentation | Seven Codex phases have prompt and result records. Capture the required ChatGPT use and actual result. For each submitted record include the prompt used, purpose, tool, evaluation, and changes made. [AI development record](ai-development.md) |
| Scope submission | Complete the official form using the [scope answers](project-scope.md). Confirm the team roster, section, dates, signature, revised scope, and submission with the instructor. |
| Presentation video | Record the actual deployed system and submit the video link. |

The announcement lists December 1, 2026 for scope submission and December 7, 2026 for the final output and presentation. Confirm current submission arrangements with the instructor.
