export interface TimelineEvent {
  id: number;
  time: string;
  team: string;
  type: string;
  player: string;
  detail: string;
}

export interface HotTake {
  state: 'debunked' | 'verified' | 'pending' | string;
  text: string;
  sub: string;
}

export interface MatchMetrics {
  chaos: number;
  tactical: number;
  rivalry: number;
  surprise: number;
}

export interface Match {
  id: number;
  team1: string;
  team2: string;
  score?: string;
  time: string;
  logo1: string;
  logo2: string;
  league: string;
  date?: string;
  
  // Custom "Eyeconic" Emotional Data
  pulseStatus?: string;
  pulseEmoji?: string;
  pulseColor?: string;
  insight?: string;
  emotionalMvp?: string;
  polarizingPlayer?: string;
  fanMood?: string;
  fanMoodEmoji?: string;
  metrics?: MatchMetrics;
  bookmarked?: boolean;
  agenda?: string;
  volatility?: number;
  triggers?: string[];
  timelineEvents?: TimelineEvent[];
  hotTakes?: HotTake[];
  status?: string;
  lineups?: {
    team1: {
      formation: string;
      startXI: { name: string; number?: number; x: number; y: number; glow?: boolean }[];
      substitutes: { name: string; number?: number }[];
    };
    team2: {
      formation: string;
      startXI: { name: string; number?: number; x: number; y: number; glow?: boolean }[];
      substitutes: { name: string; number?: number }[];
    };
  };
  team1Id?: number;
  team2Id?: number;
  stats?: { label: string; team1: number | string; team2: number | string; type: 'percent' | 'number' }[];
  h2h?: { date: string; homeTeam: string; awayTeam: string; score: string }[];
}
