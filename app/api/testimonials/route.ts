import { NextRequest, NextResponse } from 'next/server';
import { getTestimonials, createTestimonial } from '@/lib/database';
import { validateTestimonial } from '@/lib/utils/validation';
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/utils/api-response';

// GET - Get all testimonials
export async function GET() {
  try {
    const testimonials = await getTestimonials();
    return successResponse(testimonials, 'Testimonials retrieved successfully');
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return serverErrorResponse('Failed to fetch testimonials');
  }
}

// POST - Create new testimonial
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate testimonial data
    const validation = validateTestimonial(body);
    if (!validation.valid) {
      return errorResponse('Validation failed', 400, validation.errors);
    }

    // Create testimonial
    const testimonialId = await createTestimonial({
      name: body.name,
      role: body.role,
      image: body.image,
      rating: body.rating,
      comment: body.comment,
      productId: body.productId || undefined,
    });

    return successResponse({ id: testimonialId }, 'Testimonial created successfully', 201);
  } catch (error) {
    console.error('Error creating testimonial:', error);
    return serverErrorResponse('Failed to create testimonial');
  }
}
