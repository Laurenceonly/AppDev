import { ImageResponse } from 'next/og';
import { getStaffDeskLogoDataUrl } from '@/lib/staffdesk-logo';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default async function AppleIcon() {
  const logo = await getStaffDeskLogoDataUrl();
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: 42, background: '#fcf9ee' }}>
      <img src={logo} width={580} height={386} style={{ position: 'absolute', left: -200, top: -103 }} />
    </div>,
    size,
  );
}
