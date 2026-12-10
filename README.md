# StaffDesk

StaffDesk is a browser-based staff information system for small organizations. Employees maintain their display names and track leave. HR administrators organize staff by department and decide leave requests.

## Modules

| Module | Who uses it and what it does |
| --- | --- |
| Accounts and access | Employees and HR sign in and out. New accounts start with employee access. |
| Staff profiles and directory | Employees view their assignments and update their display names. HR assigns departments and job titles. |
| Departments | HR creates, views, renames, and deletes departments. Assigned departments must be emptied before deletion. |
| Leave requests | Employees create, view, edit, and delete their pending requests, then see decisions in their history. |
| Leave review | HR reviews and approves or declines pending requests from other accounts. |

## Stack and data model

Next.js App Router, React, TypeScript, CSS, and Supabase Auth/PostgreSQL. The application uses the Supabase publishable key and the signed-in user’s session for database requests.

| Table | Relationships |
| --- | --- |
| `departments` | One department can have many staff profiles. |
| `profiles` | `id` references `auth.users.id`. `department_id` references `departments.id`. |
| `leave_requests` | `employee_id` and optional `reviewed_by` reference `profiles.id`. |

Row-level security restricts employee access to personal profiles and requests. Column grants prevent users from setting roles or review outcomes directly. The review function limits decisions to HR, blocks self-review, and updates only pending rows. The recorded duration is expressed in calendar days.

## Run locally

1. Install Node.js 22 or later and run `npm ci`.
2. Create a new Supabase project for StaffDesk. In its SQL Editor, apply [the migration](supabase/migrations/202612070001_staffdesk.sql) once, before creating accounts.
3. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from your project settings.
4. In Supabase Auth settings, set the Site URL to `http://localhost:3000` for local testing or the final production origin for deployment. After configuring custom SMTP, set the **Confirm signup** subject to **Confirm your StaffDesk account** and use the [StaffDesk confirmation email HTML](supabase/templates/confirm-signup.html) as its body. Use a delivery configuration that can send sign-up confirmation to your demo addresses.
5. Run `npm run dev` and open `http://localhost:3000`. Create two test accounts with email addresses your team controls. Confirm them if email confirmation is enabled.
6. In the SQL Editor, promote one dedicated demo account to HR. Substitute its actual email below. Sign out and back in to verify both roles.

```sql
update public.profiles p
set role = 'hr'
from auth.users u
where p.id = u.id and lower(u.email) = lower('replace-with-hr-demo-email@example.com')
returning p.id, p.role;
```

## Verify and deploy

```bash
npm run check
npm test
npm run build
```

The automated test runs the migration on embedded PostgreSQL with a local stand-in for Supabase identity. It checks ownership, role restrictions, CRUD, review decisions, and foreign keys. Verify sign-up, email delivery, sign-in, and the browser workflows against the actual Supabase project before recording the demonstration.

Import the GitHub repository into Vercel as a Next.js project. Set both Supabase variables for Production before deploying, and update the Supabase Auth Site URL to the Vercel production origin. Verify the public sign-in page and both test accounts from a private browser window. Keep demo credentials in the class submission channel if your instructor requests them.

## IT 415 materials

- [Final examination instructions](docs/it415-final-examination.md)
- [Revised project scope draft](docs/project-scope.md)
- [AI-assisted development record](docs/ai-development.md)
- [Presentation run sheet](docs/presentation.md)
