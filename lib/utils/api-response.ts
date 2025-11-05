import { NextResponse } from 'next/server';

export function successResponse(data: any, message?: string, status: number = 200) {
  return NextResponse.json(
    {
      success: true,
      message: message || 'Operation successful',
      data,
    },
    { status }
  );
}

export function errorResponse(message: string, status: number = 400, errors?: string[]) {
  return NextResponse.json(
    {
      success: false,
      message,
      errors: errors || [],
    },
    { status }
  );
}

export function serverErrorResponse(message: string = 'Internal server error') {
  return NextResponse.json(
    {
      success: false,
      message,
    },
    { status: 500 }
  );
}

export function notFoundResponse(message: string = 'Resource not found') {
  return NextResponse.json(
    {
      success: false,
      message,
    },
    { status: 404 }
  );
}

