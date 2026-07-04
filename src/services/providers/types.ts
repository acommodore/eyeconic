import { Match, TimelineEvent } from '@/types/match';

export interface MatchProvider {
  getLiveMatches(): Promise<Match[]>;
  getMatchById(id: string | number): Promise<Match | undefined>;
  getUpcomingMatches(): Promise<Match[]>;
  getFinishedMatches(): Promise<Match[]>;
  getMatchEvents(id: string | number): Promise<TimelineEvent[]>;
}
