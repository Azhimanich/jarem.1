import { NextRequest, NextResponse } from 'next/server';
import { successResponse } from '@/lib/utils/api-response';

export async function POST(request: NextRequest) {
  const response = NextResponse.json(
    {
      success: true,
      message: 'Logout berhasil',
    },
    { status: 200 }
  );

  // Clear cookie
  response.cookies.delete('admin_token');

  return response;
}

