import { NextRequest, NextResponse } from 'next/server';
import { saveContact } from '@/lib/database';
import { validateContact } from '@/lib/utils/validation';
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/utils/api-response';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate contact data
    const validation = validateContact(body);
    if (!validation.valid) {
      return errorResponse('Validation failed', 400, validation.errors);
    }

    // Save to database
    await saveContact({
      name: body.name,
      email: body.email,
      phone: body.phone,
      subject: body.subject,
      message: body.message,
    });

    return successResponse(null, 'Pesan berhasil dikirim', 200);
  } catch (error) {
    console.error('Error saving contact:', error);
    return serverErrorResponse('Terjadi kesalahan saat menyimpan pesan');
  }
}

