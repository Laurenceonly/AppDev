# StaffDesk mockup prompt

Copy the text inside the block into ChatGPT.

```text
Act as a senior product designer. Create high-fidelity visual mockups for StaffDesk, a browser-based Staff Records and Leave Management System for a small organization and an IT 415 final project. StaffDesk gives employees one place to see their staff assignment, request leave, and follow HR’s decision. It gives HR one place to maintain assignments and review leave requests.

Design for two roles:
- Employees can sign in, see an overview, update their profile name, and view their department and job title. They can submit, view, edit, or delete their own pending leave requests. They can view approved and declined requests and their recorded decisions.
- HR administrators can use the same personal workspace and also access the staff directory, departments, and leave review. They can update staff department and job title, manage departments, and approve or decline pending requests from other employees. Show HR features in a separate navigation group and expose actions only to the role that can perform them.

Cover all five modules: accounts and access, staff profiles and directory, departments, employee leave requests, and leave review. Plan screens for sign-in, account creation, employee overview, My Leave, a new or edit request form, request detail, My Profile, HR Review Queue, Staff Directory, and Departments. The leave form has leave type, start date, end date, and reason. My Leave filters are All requests, Pending, Approved, and Declined. Show dates, duration, and a text status together. Include an inline invalid-date state, a helpful empty state, and a delete confirmation with Cancel and Delete request. Use fictional people and records. Exclude payroll, attendance tracking, chat, analytics, and leave balances.

Use a dark evergreen navigation rail on desktop, compact top navigation on mobile, light neutral surfaces, legible typography, and aligned data rows. Use one primary brand color, subtle semantic colors, restrained corners, and a 4 px spacing grid. Put the main action near its page heading. Keep body text readable, show a clear keyboard focus state, and allow at least 44 px for primary touch targets. Keep leave dates, duration, and status visible on mobile without horizontal scrolling. Avoid gradients, glass effects, oversized headings or dashboard cards, and generic marketing copy.

The existing application uses Next.js App Router, React, TypeScript, CSS, Supabase Auth, and PostgreSQL with row-level security. Keep the mockup feasible in that stack and preserve the workflows and roles above. Produce actual visual mockups, without code. Start with three separate, legible images: desktop My Leave at 1440 px, desktop HR Review Queue at 1440 px, and mobile My Leave at 390 px. Keep repeated elements consistent across images. Briefly annotate how the remaining screens use the same system. If possible, provide their individual frames as a second set. Keep annotations outside the interface and the UI text readable at the exported size.
```
