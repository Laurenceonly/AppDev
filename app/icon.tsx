import { ImageResponse } from 'next/og';
import { getStaffDeskLogoDataUrl } from '@/lib/staffdesk-logo';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default async function Icon() {
  const logo = await getStaffDeskLogoDataUrl();
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: 8, background: '#fcf9ee' }}>
      <img src={logo} width={116} height={77} style={{ position: 'absolute', left: -42, top: -22 }} />
    </div>,
    size,
  );
}
