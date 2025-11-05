import { NextRequest, NextResponse } from 'next/server';
import { getProducts, createProduct } from '@/lib/database';
import { validateProduct } from '@/lib/utils/validation';
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/utils/api-response';

// GET - Get all products
export async function GET() {
  try {
    const products = await getProducts();
    return successResponse(products, 'Products retrieved successfully');
  } catch (error) {
    console.error('Error fetching products:', error);
    return serverErrorResponse('Failed to fetch products');
  }
}

// POST - Create new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate product data
    const validation = validateProduct(body);
    if (!validation.valid) {
      return errorResponse('Validation failed', 400, validation.errors);
    }

    // Create product
    const productId = await createProduct({
      name: body.name,
      description: body.description,
      longDescription: body.longDescription,
      price: body.price,
      image: body.image,
      category: body.category,
      featured: body.featured || false,
      benefits: body.benefits || [],
      composition: body.composition || [],
      certifications: body.certifications || [],
    });

    return successResponse({ id: productId }, 'Product created successfully', 201);
  } catch (error) {
    console.error('Error creating product:', error);
    return serverErrorResponse('Failed to create product');
  }
}
