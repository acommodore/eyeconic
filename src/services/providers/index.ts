import { Match, TimelineEvent } from '@/types/match';
import { allLiveMatches, upcomingTableData, finishedTableData } from '@/lib/mockData';
import { MatchProvider } from './types';
import { ApiFootballProvider } from './apiFootball';

// Fallback Mock Provider to prevent app crashes when API keys are absent
class MockProvider implements MatchProvider {
  async getLiveMatches(): Promise<Match[]> {
    return allLiveMatches as Match[];
  }

  async getMatchById(id: string | number): Promise<Match | undefined> {
    const numericId = Number(id);
    const liveMatch = allLiveMatches.find(m => m.id === numericId);
    if (liveMatch) return { ...liveMatch, status: 'live' } as Match;
    const upcomingMatch = upcomingTableData.find(m => m.id === numericId);
    if (upcomingMatch) return { ...upcomingMatch, status: 'upcoming' } as Match;
    const finishedMatch = finishedTableData.find(m => m.id === numericId);
    if (finishedMatch) return { ...finishedMatch, status: 'finished' } as Match;
    return undefined;
  }

  async getUpcomingMatches(): Promise<Match[]> {
    return upcomingTableData as Match[];
  }

  async getFinishedMatches(): Promise<Match[]> {
    return finishedTableData as Match[];
  }

  async getMatchEvents(id: string | number): Promise<TimelineEvent[]> {
    const match = await this.getMatchById(id);
    return match?.timelineEvents || [];
  }
}

export function getProvider(): MatchProvider {
  const providerType = process.env.SPORTS_DATA_PROVIDER || 'api-football';
  const apiKey = process.env.API_FOOTBALL_KEY;

  if (providerType === 'api-football' && apiKey) {
    return new ApiFootballProvider();
  }

  // Fallback to Mock data if no API provider is configured or API key is missing
  return new MockProvider();
}
