import { NextRequest, NextResponse } from 'next/server';
import { getBlogPostById, updateBlogPost, deleteBlogPost } from '@/lib/database';
import { validateBlogPost } from '@/lib/utils/validation';
import { successResponse, errorResponse, serverErrorResponse, notFoundResponse } from '@/lib/utils/api-response';

// GET - Get blog post by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const post = await getBlogPostById(id);
    
    if (!post) {
      return notFoundResponse('Blog post not found');
    }

    return successResponse(post, 'Blog post retrieved successfully');
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return serverErrorResponse('Failed to fetch blog post');
  }
}

// PUT - Update blog post
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Check if blog post exists
    const existingPost = await getBlogPostById(id);
    if (!existingPost) {
      return notFoundResponse('Blog post not found');
    }

    const body = await request.json();
    
    // Update blog post
    await updateBlogPost(id, {
      title: body.title,
      excerpt: body.excerpt,
      content: body.content,
      author: body.author,
      date: body.date,
      image: body.image,
      category: body.category,
    });

    const updatedPost = await getBlogPostById(id);
    return successResponse(updatedPost, 'Blog post updated successfully');
  } catch (error) {
    console.error('Error updating blog post:', error);
    return serverErrorResponse('Failed to update blog post');
  }
}

// DELETE - Delete blog post
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Check if blog post exists
    const existingPost = await getBlogPostById(id);
    if (!existingPost) {
      return notFoundResponse('Blog post not found');
    }

    await deleteBlogPost(id);
    return successResponse(null, 'Blog post deleted successfully');
  } catch (error) {
    console.error('Error deleting blog post:', error);
    return serverErrorResponse('Failed to delete blog post');
  }
}
