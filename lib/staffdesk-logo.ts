import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function getStaffDeskLogoDataUrl() {
  const logo = await readFile(join(process.cwd(), 'public', 'staffdesk-logo.png'));
  return `data:image/png;base64,${logo.toString('base64')}`;
}
