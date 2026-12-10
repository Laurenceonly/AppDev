# IT 415 official project scope — StaffDesk

Use the answers below to complete the Official Project Scope Submission form. Confirm the group details and the revised scope with your instructor before submitting.

## I. Team information

- **Team members:** Andrea B. Amoroso and Ralph Laurence C. Sayo. Confirm these names against the official Week 9 roster.
- **Section:** Enter your section.
- **Date submitted:** Enter the actual submission date.

## II. Revision status

Select **This revises our Week 9 Project Proposal**.

> Our Week 9 project, GraphiScan, uses a mobile app for its main screening workflows and an admin web portal. For the IT 415 final project, we revised the scope to StaffDesk, a standalone Human Information System. Employees and HR administrators can complete their workflows in a web browser.

## III. Project title and description

**Project title**

StaffDesk — Staff Records and Leave Management System

**Description**

Small organizations can lose track of staff assignments and leave requests when they rely on messages and spreadsheets. StaffDesk gives employees a browser-based workspace to maintain their display name, view their staff assignment, and submit and track leave. HR administrators manage departments, assign staff, and review leave requests. Each employee can access their own profile and leave records. HR can access staff records and decide other employees’ pending requests.

## IV. Official modules covered

| Official module | Description |
| --- | --- |
| Accounts and access | Employees and HR administrators sign up, sign in, sign out, and access the workspace according to their assigned role. |
| Staff profiles and directory | Employees view their staff assignment and update their display name, while HR views the directory and assigns departments and job titles. |
| Departments | HR adds, views, renames, and deletes departments used for staff assignments. |
| Leave requests | Employees create, view, edit, and delete pending requests and track the status of submitted requests. |
| Leave review | HR views pending requests from other staff and approves or declines them. |

## V. Technologies used

**Frontend**

Next.js App Router, React, TypeScript, and CSS.

**Backend and database**

Next.js Server Actions, Supabase Auth, and PostgreSQL with row-level security. The source is on GitHub and the app is deployed on Vercel.

## VI. Team declaration

Enter the submitter’s printed name, signature, and declaration date on the official form. Confirm the scope revision and current submission arrangements with the instructor. Submit the completed form through the LMS.

## System scope and limitations

StaffDesk supports employee accounts, staff assignments, departments, and leave management for a small organization. New accounts receive the employee role. A database administrator grants HR access. Employees can edit or delete their own requests while they are pending. HR can approve or decline other employees’ pending requests. Leave duration is counted in calendar days. Fresh signup email delivery remains unverified.
