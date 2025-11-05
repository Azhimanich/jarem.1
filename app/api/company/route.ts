import { NextRequest, NextResponse } from 'next/server';
import { getCompanyInfo, updateCompanyInfo } from '@/lib/database';
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/utils/api-response';

// GET - Get company info
export async function GET() {
  try {
    const companyInfo = await getCompanyInfo();
    
    if (!companyInfo) {
      return successResponse(null, 'Company info not found', 404);
    }

    return successResponse(companyInfo, 'Company info retrieved successfully');
  } catch (error) {
    console.error('Error fetching company info:', error);
    return serverErrorResponse('Failed to fetch company info');
  }
}

// PUT - Update company info
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (body.mission && !Array.isArray(body.mission)) {
      return errorResponse('Mission must be an array', 400);
    }

    // Update company info
    await updateCompanyInfo({
      name: body.name,
      tagline: body.tagline,
      vision: body.vision,
      mission: body.mission,
      philosophy: body.philosophy,
      address: body.address,
      phone: body.phone,
      email: body.email,
      whatsapp: body.whatsapp,
    });

    const updatedInfo = await getCompanyInfo();
    return successResponse(updatedInfo, 'Company info updated successfully');
  } catch (error) {
    console.error('Error updating company info:', error);
    return serverErrorResponse('Failed to update company info');
  }
}

