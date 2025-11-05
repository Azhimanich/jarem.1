import { NextRequest, NextResponse } from 'next/server';
import { getBlogPosts, createBlogPost } from '@/lib/database';
import { validateBlogPost } from '@/lib/utils/validation';
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/utils/api-response';

// GET - Get all blog posts
export async function GET() {
  try {
    const posts = await getBlogPosts();
    return successResponse(posts, 'Blog posts retrieved successfully');
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return serverErrorResponse('Failed to fetch blog posts');
  }
}

// POST - Create new blog post
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate blog post data
    const validation = validateBlogPost(body);
    if (!validation.valid) {
      return errorResponse('Validation failed', 400, validation.errors);
    }

    // Create blog post
    const postId = await createBlogPost({
      title: body.title,
      excerpt: body.excerpt,
      content: body.content,
      author: body.author,
      date: body.date,
      image: body.image,
      category: body.category,
    });

    return successResponse({ id: postId }, 'Blog post created successfully', 201);
  } catch (error) {
    console.error('Error creating blog post:', error);
    return serverErrorResponse('Failed to create blog post');
  }
}
