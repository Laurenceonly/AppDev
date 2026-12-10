# StaffDesk project scope and IT 415 guidelines answers

## Official project scope form

### Team information

Enter all team members from the official Week 9 roster, your section, and the actual date submitted.

**Revision status**  
Select **This revises our Week 9 Project Proposal**.

> Our Week 9 project, GraphiScan, uses a mobile app for its main screening workflows and an admin web portal. For the IT 415 final project, we revised the scope to StaffDesk, a standalone Human Information System. Employees and HR administrators can complete their workflows in a web browser.

**Project title**  
StaffDesk — Staff Records and Leave Management System

**Description**  
Small organizations can lose track of staff assignments and leave requests when they rely on messages and spreadsheets. StaffDesk gives employees a browser-based workspace to maintain their display name, view their staff assignment, and submit and track leave. HR administrators manage departments, assign staff, and review leave requests. Each employee can access their own profile and leave records. HR can access staff records and decide other employees’ pending requests.

| Official module | Description |
| --- | --- |
| Accounts and access | Employees and HR administrators sign up, sign in, sign out, and access the workspace according to their assigned role. |
| Staff profiles and directory | Employees view their staff assignment and update their display name, while HR views the directory and assigns departments and job titles. |
| Departments | HR adds, views, renames, and deletes departments used for staff assignments. |
| Leave requests | Employees create, view, edit, and delete pending requests and track the status of submitted requests. |
| Leave review | HR views pending requests from other staff and approves or declines them. |

**Frontend**  
Next.js App Router, React, TypeScript, and CSS.

**Backend and database**  
Next.js Server Actions, Supabase Auth, and PostgreSQL with row-level security. The source is on GitHub and the app is deployed on Vercel.

### Team declaration

Enter the submitter’s printed name, signature, and declaration date on the official form. Confirm the scope revision and current submission arrangements with the instructor. Submit the completed form through the LMS.

## What to say in the presentation

Follow this order from Section X of the guidelines. Introduce the stack before opening the application walkthrough.

1. **Title.** “Our project is StaffDesk, a Staff Records and Leave Management System.”
2. **Problem, users, and purpose.** “Small organizations can lose track of staff assignments and leave requests across messages and spreadsheets. StaffDesk gives employees one place to check their assignment and track leave. HR uses it to maintain departments, assign staff, and review requests.”
3. **Official modules.** “Our five modules are Accounts and access, Staff profiles and directory, Departments, Leave requests, and Leave review.” Use the table above to explain what each module does and who uses it.
4. **Frontend and backend.** “We use Next.js App Router, React, TypeScript, and CSS for the frontend. Next.js Server Actions handle form submissions, and Supabase provides authentication and PostgreSQL. A department can have many profiles, and a profile can have many leave requests. Row-level security limits access based on ownership and role.”
5. **GitHub and deployment.** “GitHub tracks our work through commits for setup, features, fixes, and documentation. Vercel hosts the working application.” Show the repository and commit history, then open the actual deployed app. [Repository](https://github.com/Laurenceonly/AppDev) · [Live StaffDesk](https://staffdesk-one.vercel.app/login)

## What to demonstrate and submit

- **Authentication and access.** Sign in as an employee, show the employee workspace, and sign out. Use HR to show the additional menu and review actions. Demo fresh signup and confirmation only after verifying email delivery with a team-controlled account.
- **CRUD and review.** Create a leave request, open it, edit the reason, and delete a separate pending request. As HR, show staff assignments and departments, approve the employee’s request, then return to the employee view and show the recorded decision.
- **AI assistance.** Explain one real prompt, the tool used, what you checked, and what changed before you used the answer. The log contains seven completed Codex records. The separate ChatGPT result still needs to be captured. [AI development record](ai-development.md)
- **Submission.** Include the working deployment URL, repository URL, README, AI documentation, pre-recorded video, and completed scope form. [Submission checklist](submission.md) · [Presentation run sheet](presentation.md)
