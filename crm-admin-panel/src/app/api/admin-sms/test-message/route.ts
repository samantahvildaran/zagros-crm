import { NextRequest, NextResponse } from 'next/server';
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from '@/lib/admin-backend';

export async function POST(req: NextRequest) {
  const denied = await requireAdminSession(req, 'settings.manage');
  if (denied) return denied;

  try {
    const response = await fetch(
      adminBackendUrl('/sms/admin/settings/test-message'),
      {
        method: 'POST',
        headers: adminBackendHeaders({
          Accept: 'application/json',
          'Content-Type': 'application/json',
        }),
        body: await req.text(),
      },
    );
    return new NextResponse(await response.text(), {
      status: response.status,
      headers: {
        'Content-Type':
          response.headers.get('content-type') ||
          'application/json; charset=utf-8',
      },
    });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
