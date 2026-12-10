import type { Metadata, Viewport } from 'next';
import './styles.css';

export const metadata: Metadata = {
  title: { default: 'StaffDesk', template: '%s | StaffDesk' },
  description: 'Staff records, departments, and leave requests in one workspace.',
  applicationName: 'StaffDesk',
};

export const viewport: Viewport = {
  themeColor: '#fcf9ee',
  viewportFit: 'cover',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
