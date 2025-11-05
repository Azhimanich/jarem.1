import { NextRequest, NextResponse } from 'next/server';
import { getTestimonials, updateTestimonial, deleteTestimonial } from '@/lib/database';
import { validateTestimonial } from '@/lib/utils/validation';
import { successResponse, errorResponse, serverErrorResponse, notFoundResponse } from '@/lib/utils/api-response';

// Helper to get testimonial by ID
async function getTestimonialById(id: string) {
  const testimonials = await getTestimonials();
  return testimonials.find(t => t.id === id) || null;
}

// GET - Get testimonial by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const testimonial = await getTestimonialById(id);
    
    if (!testimonial) {
      return notFoundResponse('Testimonial not found');
    }

    return successResponse(testimonial, 'Testimonial retrieved successfully');
  } catch (error) {
    console.error('Error fetching testimonial:', error);
    return serverErrorResponse('Failed to fetch testimonial');
  }
}

// PUT - Update testimonial
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Check if testimonial exists
    const existingTestimonial = await getTestimonialById(id);
    if (!existingTestimonial) {
      return notFoundResponse('Testimonial not found');
    }

    const body = await request.json();
    
    // Validate rating if provided
    if (body.rating !== undefined && (body.rating < 1 || body.rating > 5)) {
      return errorResponse('Rating must be between 1 and 5', 400);
    }

    // Update testimonial
    await updateTestimonial(id, {
      name: body.name,
      role: body.role,
      image: body.image,
      rating: body.rating,
      comment: body.comment,
      productId: body.productId,
    });

    const updatedTestimonial = await getTestimonialById(id);
    return successResponse(updatedTestimonial, 'Testimonial updated successfully');
  } catch (error) {
    console.error('Error updating testimonial:', error);
    return serverErrorResponse('Failed to update testimonial');
  }
}

// DELETE - Delete testimonial
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Check if testimonial exists
    const existingTestimonial = await getTestimonialById(id);
    if (!existingTestimonial) {
      return notFoundResponse('Testimonial not found');
    }

    await deleteTestimonial(id);
    return successResponse(null, 'Testimonial deleted successfully');
  } catch (error) {
    console.error('Error deleting testimonial:', error);
    return serverErrorResponse('Failed to delete testimonial');
  }
}

