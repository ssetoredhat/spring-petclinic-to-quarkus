import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Proxy to Spring Boot /vets endpoint (not /api/vets)
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:8080';

  try {
    const response = await fetch(`${baseUrl}/vets`, {
      headers: {
        'Accept': 'application/xml',
      },
    });

    const xmlData = await response.text();

    return new NextResponse(xmlData, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch veterinarians data' },
      { status: 500 }
    );
  }
}
