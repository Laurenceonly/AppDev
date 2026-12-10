# StaffDesk final project submission

StaffDesk is a browser-based staff records and leave management system for small organizations. Employees can track their staff assignments and manage leave requests. HR maintains departments and staff assignments and reviews pending leave requests.

| Deliverable | Link or status |
| --- | --- |
| Working web application | All five modules in the revised scope are implemented. The three related tables, permissions, and database constraints pass the local PostgreSQL test. Frontend tests covered employee leave CRUD, staff assignments, departments, HR approval, and responsive layouts. Live sign-in and sign-out were verified on `1622a63`. Fresh signup and email confirmation still need live verification. |
| Live deployment | [StaffDesk on Vercel](https://staffdesk-one.vercel.app/login) returned HTTP 200 on December 10. Confirm that the recording shows the release currently deployed. |
| Source and commit history | The [public repository](https://github.com/Laurenceonly/AppDev) returned HTTP 200. The [history](https://github.com/Laurenceonly/AppDev/commits/main/) includes setup, workspace, documentation, and workflow fix commits. |
| Project documentation | [README and local setup](../README.md) cover the problem, employee and HR users, modules, table relationships, setup, and environment variables. |
| AI-assisted development documentation | The [record](ai-development.md) contains seven completed Codex phases. Section V requires the actual prompt, purpose, AI tool, evaluation, and changes made for each record. The separate ChatGPT result is still pending. |
| Official project scope | The [scope draft](project-scope.md) covers the revised title, description, five modules, and stack. The PDF draft needs the team to confirm the roster and complete the section, submission date, printed name, signature, and declaration date. Instructor confirmation and LMS submission are unverified. |
| Pre-recorded presentation | The [run sheet](presentation.md) follows the required order. Record the actual deployed app and add the video link. No recording or LMS receipt was available for this audit. |

## Presentation and submission checks

- Confirm that the production URL serves the release being presented.
- Use dedicated demo accounts and synthetic staff records. Show employee leave CRUD, HR review, and the employee’s decision history. Verify access isolation with a second employee.
- Report the actual signup and email confirmation result. Custom SMTP was deferred.
- Check that the GitHub and live URLs open for the intended audience and that the recording contains no credentials or confirmation URLs.
- Confirm the revised scope and current submission arrangements with the instructor. The dates in the [official announcement](it415-final-examination.md) have passed.
