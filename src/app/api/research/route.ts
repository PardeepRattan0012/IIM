import { NextRequest, NextResponse } from 'next/server';
import { runInvestmentResearch } from '@/lib/agent';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { companyName, mode } = body;

    if (!companyName || typeof companyName !== 'string') {
      return NextResponse.json(
        { error: 'Company name is required and must be a string.' },
        { status: 400 }
      );
    }

    // Determine mode: check if public env override is set or use frontend choice
    let selectedMode: 'live' | 'mock' = 'mock';
    if (mode === 'live' || process.env.NEXT_PUBLIC_DEFAULT_MODE === 'live') {
      selectedMode = 'live';
    }

    // Double check if API keys exist. If they don't, fallback to mock.
    const hasKeys = !!(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY);
    if (selectedMode === 'live' && !hasKeys) {
      console.warn('Live mode requested but no API keys found. Falling back to mock.');
      selectedMode = 'mock';
    }

    const result = await runInvestmentResearch(companyName, selectedMode);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('API research route error:', error);
    return NextResponse.json(
      { error: error.message || 'An error occurred during research.' },
      { status: 500 }
    );
  }
}
