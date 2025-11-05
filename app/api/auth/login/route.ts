import { NextRequest, NextResponse } from 'next/server';
import { successResponse, errorResponse } from '@/lib/utils/api-response';

// Default admin credentials (ubah di production!)
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    // Validate input
    if (!username || !password) {
      return errorResponse('Username dan password wajib diisi', 400);
    }

    // Check credentials
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      // Create session token (simple implementation)
      // In production, use JWT or proper session management
      const token = Buffer.from(`${username}:${Date.now()}`).toString('base64');
      
      const response = NextResponse.json(
        {
          success: true,
          message: 'Login berhasil',
          token,
        },
        { status: 200 }
      );

      // Set cookie
      response.cookies.set('admin_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24, // 24 hours
      });

      return response;
    } else {
      return errorResponse('Username atau password salah', 401);
    }
  } catch (error) {
    console.error('Login error:', error);
    return errorResponse('Terjadi kesalahan saat login', 500);
  }
}

