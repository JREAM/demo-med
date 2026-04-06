import { NextRequest, NextResponse } from 'next/server';
import { authFetch } from '@/lib/auth-fetch';

/**
 * Simple proxy to our external patient API
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const page = searchParams.get('page') || '1';
  const limit = searchParams.get('limit') || '10';

  try {
    const data = await authFetch(`/patients?page=${page}&limit=${limit}`);
    return NextResponse.json(data);
  } catch (error: any) {
    // Im copying their error style, but prefer to use status: 1/0, or status: error, succes,
    // then have the message: reason, that way you only check one key, but YOLO!
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
