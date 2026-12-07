# StaffDesk recorded demonstration

Use the deployed URL, a dedicated employee account, a dedicated HR account, and synthetic records. Open the two accounts in separate browser profiles or windows before recording. Verify both accounts with the final deployment.

1. **Title**  
   “Our project is StaffDesk, a staff records and leave management system.”
2. **Description**  
   Explain how StaffDesk gives employees and HR a shared record of department assignments and leave requests.
3. **Official modules**  
   Introduce accounts and access, staff profiles and directory, departments, leave requests, and leave review.
4. **Technologies**  
   Name Next.js, React, TypeScript, CSS, Supabase Auth, and PostgreSQL. Explain that a department can have many staff profiles, and a staff profile can have many leave requests.
5. **GitHub and deployment**  
   Show the repository, meaningful commits, and README. Open the actual Vercel deployment. Keep secrets and environment value screens out of the recording.

## Browser demonstration

| Account | Action and expected result |
| --- | --- |
| Signed out | Open the live URL and show the sign-in page and Create account link. Sign in as the employee. |
| Employee | Submit a Personal leave request, open its detail page, edit the reason, and show the saved change. Create a second temporary request and delete it while it is pending. |
| HR | Add a demo department, rename it, and assign the employee to it in the staff directory. Review the first leave request and approve it. |
| Employee | Refresh My leave and show the Approved result. Show the new department on My profile, then sign out. |

Explain one genuine AI record, including what the response proposed, how you evaluated it, and what you changed. Show the tests or test results if time permits. Use the confirmed live and repository URLs in the final submission.
