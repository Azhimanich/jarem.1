import { NextRequest, NextResponse } from 'next/server';
import { successResponse, errorResponse } from '@/lib/utils/api-response';

export async function GET(request: NextRequest) {
  const token = request.cookies.get('admin_token')?.value;

  if (token) {
    try {
      // Verify token (simple check - in production use proper JWT verification)
      const decoded = Buffer.from(token, 'base64').toString('utf-8');
      const [username] = decoded.split(':');
      
      if (username) {
        return successResponse({ authenticated: true, username }, 'Authenticated');
      }
    } catch (error) {
      // Token invalid
    }
  }

  return errorResponse('Not authenticated', 401);
}

