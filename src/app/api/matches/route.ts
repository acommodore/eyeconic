import { NextResponse } from 'next/server';
import { getProvider } from '@/services/providers';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status') || 'live';
    const provider = getProvider();

    let matches = [];
    if (status === 'live') {
      matches = await provider.getLiveMatches();
    } else if (status === 'upcoming') {
      matches = await provider.getUpcomingMatches();
    } else if (status === 'finished') {
      matches = await provider.getFinishedMatches();
    } else {
      return NextResponse.json({ error: 'Invalid status parameter' }, { status: 400 });
    }

    return NextResponse.json({ matches });
  } catch (error: any) {
    console.error('API Matches error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
