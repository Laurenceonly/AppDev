import type { Metadata } from 'next';
import './styles.css';

export const metadata: Metadata = {
  title: { default: 'StaffDesk', template: '%s | StaffDesk' },
  description: 'Staff records, departments, and leave requests in one workspace.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
