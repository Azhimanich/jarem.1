import { NextRequest, NextResponse } from 'next/server';
import { getProductById, updateProduct, deleteProduct } from '@/lib/database';
import { validateProduct } from '@/lib/utils/validation';
import { successResponse, errorResponse, serverErrorResponse, notFoundResponse } from '@/lib/utils/api-response';

// GET - Get product by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await getProductById(id);
    
    if (!product) {
      return notFoundResponse('Product not found');
    }

    return successResponse(product, 'Product retrieved successfully');
  } catch (error) {
    console.error('Error fetching product:', error);
    return serverErrorResponse('Failed to fetch product');
  }
}

// PUT - Update product
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Check if product exists
    const existingProduct = await getProductById(id);
    if (!existingProduct) {
      return notFoundResponse('Product not found');
    }

    const body = await request.json();
    
    // Validate if required fields are present for partial update
    if (body.benefits && body.benefits.length === 0) {
      return errorResponse('Product must have at least one benefit', 400);
    }
    if (body.composition && body.composition.length === 0) {
      return errorResponse('Product must have at least one composition', 400);
    }
    if (body.certifications && body.certifications.length === 0) {
      return errorResponse('Product must have at least one certification', 400);
    }

    // Update product
    await updateProduct(id, {
      name: body.name,
      description: body.description,
      longDescription: body.longDescription,
      price: body.price,
      image: body.image,
      category: body.category,
      featured: body.featured,
      benefits: body.benefits,
      composition: body.composition,
      certifications: body.certifications,
    });

    const updatedProduct = await getProductById(id);
    return successResponse(updatedProduct, 'Product updated successfully');
  } catch (error) {
    console.error('Error updating product:', error);
    return serverErrorResponse('Failed to update product');
  }
}

// DELETE - Delete product
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Check if product exists
    const existingProduct = await getProductById(id);
    if (!existingProduct) {
      return notFoundResponse('Product not found');
    }

    await deleteProduct(id);
    return successResponse(null, 'Product deleted successfully');
  } catch (error) {
    console.error('Error deleting product:', error);
    return serverErrorResponse('Failed to delete product');
  }
}
