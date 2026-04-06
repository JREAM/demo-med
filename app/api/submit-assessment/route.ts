import { NextRequest, NextResponse } from 'next/server';
import { authFetch } from '@/lib/auth-fetch';

/**
 * Simple proxy to submit assessment results to rela API
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = await authFetch(`/submit-assessment`, {
      method: 'POST',
      body: JSON.stringify(body),
    });
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
