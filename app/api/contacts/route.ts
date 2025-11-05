import { NextRequest, NextResponse } from 'next/server';
import { getContacts, saveContact } from '@/lib/database';
import { validateContact } from '@/lib/utils/validation';
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/utils/api-response';

// GET - Get all contacts
export async function GET() {
  try {
    const contacts = await getContacts();
    return successResponse(contacts, 'Contacts retrieved successfully');
  } catch (error) {
    console.error('Error fetching contacts:', error);
    return serverErrorResponse('Failed to fetch contacts');
  }
}

// POST - Create new contact (from contact form)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate contact data
    const validation = validateContact(body);
    if (!validation.valid) {
      return errorResponse('Validation failed', 400, validation.errors);
    }

    // Save contact
    await saveContact({
      name: body.name,
      email: body.email,
      phone: body.phone,
      subject: body.subject,
      message: body.message,
    });

    return successResponse(null, 'Contact message saved successfully', 201);
  } catch (error) {
    console.error('Error saving contact:', error);
    return serverErrorResponse('Failed to save contact message');
  }
}

