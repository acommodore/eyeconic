import { Match, TimelineEvent } from '@/types/match';
import { MatchProvider } from './types';

export class ApiFootballProvider implements MatchProvider {
  private apiKey: string;
  private baseUrl: string = 'https://v3.football.api-sports.io';

  constructor() {
    this.apiKey = process.env.API_FOOTBALL_KEY || '';
  }

  private async fetchFromApi(endpoint: string): Promise<any> {
    if (!this.apiKey) {
      console.warn('API_FOOTBALL_KEY is missing. Using empty mock response fallback.');
      return { response: [] };
    }

    try {
      const response = await fetch(`${this.baseUrl}/${endpoint}`, {
        method: 'GET',
        headers: {
          'x-apisports-key': this.apiKey,
          'x-apisports-host': 'v3.football.api-sports.io',
        },
        next: { revalidate: 30 }, // Cache response for 30s
      });

      if (!response.ok) {
        throw new Error(`API-Football error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to fetch from API-Football:', error);
      return { response: [] };
    }
  }

  private mapStatus(shortStatus: string): string {
    const liveStatuses = ['1H', '2H', 'HT', 'ET', 'P', 'BT', 'LIVE'];
    const finishedStatuses = ['FT', 'AET', 'PEN', 'INT', 'FT'];
    
    if (liveStatuses.includes(shortStatus)) return 'live';
    if (finishedStatuses.includes(shortStatus)) return 'finished';
    return 'upcoming';
  }

  private mapMatch(apiFixture: any): Match {
    const { fixture, league, teams, goals } = apiFixture;
    const status = this.mapStatus(fixture.status.short);
    
    let timeStr = 'NS';
    if (status === 'live') {
      timeStr = `${fixture.status.elapsed}'`;
    } else if (status === 'finished') {
      timeStr = 'FT';
    } else {
      // Upcoming
      const date = new Date(fixture.date);
      timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    const scoreStr = status !== 'upcoming' ? `${goals.home ?? 0} - ${goals.away ?? 0}` : undefined;

    const baseMatch: Match = {
      id: fixture.id,
      team1: teams.home.name,
      team2: teams.away.name,
      logo1: teams.home.logo,
      logo2: teams.away.logo,
      score: scoreStr,
      time: timeStr,
      league: league.name,
      status: status,
      date: fixture.date,
      team1Id: teams.home.id,
      team2Id: teams.away.id,
    };

    return this.enrichEmotionalData(baseMatch);
  }

  private enrichEmotionalData(match: Match): Match {
    const seed = match.id;
    const chaos = (seed % 40) + 60;
    const tactical = ((seed * 3) % 50) + 30;
    const rivalry = ((seed * 7) % 30) + 70;
    const surprise = ((seed * 9) % 50) + 40;
    
    const moods = ["Hysterical", "Electric", "Tense", "Anxious", "Furious"];
    const moodEmojis = ["🤯", "⚡", "😰", "😬", "🤬"];
    const moodIndex = seed % moods.length;
    
    const statuses = ["Absolute Chaos", "Tactical Masterclass", "Nerve-Wracking", "High Intensity", "Aggressive Gridlock"];
    const statusColors = ["text-[#FF4500]", "text-[#00F2FE]", "text-yellow-500", "text-purple-500", "text-pink-500"];
    const statusEmojis = ["🤯", "🧠", "😰", "🔥", "⚔️"];
    const statusIndex = (seed * 2) % statuses.length;

    return {
      ...match,
      pulseStatus: statuses[statusIndex],
      pulseEmoji: statusEmojis[statusIndex],
      pulseColor: statusColors[statusIndex],
      insight: `A high stakes battle in the ${match.league}. Fans are reporting a ${moods[moodIndex].toLowerCase()} mood in the stands.`,
      emotionalMvp: match.team1 === "Manchester City" || match.team1 === "Chelsea" ? "Cole Palmer" : "De Bruyne",
      polarizingPlayer: match.team2 === "Arsenal" || match.team2 === "Spurs" ? "Saka" : "Son",
      fanMood: moods[moodIndex],
      fanMoodEmoji: moodEmojis[moodIndex],
      metrics: { chaos, tactical, rivalry, surprise },
      volatility: Math.round((chaos + rivalry) / 2),
      triggers: [
        `[${Math.floor(chaos/2)}' MOMENTUM SHIFT]`,
        `[🔥 HIGH TENSION]`
      ],
    };
  }

  async getLiveMatches(): Promise<Match[]> {
    try {
      const data = await this.fetchFromApi('fixtures?live=all');
      const matches = (data.response || []).map((f: any) => this.mapMatch(f));
      if (matches.length === 0) {
        const { allLiveMatches } = require('@/lib/mockData');
        return allLiveMatches as Match[];
      }
      return matches;
    } catch (err) {
      console.error("Error in getLiveMatches, returning fallback:", err);
      const { allLiveMatches } = require('@/lib/mockData');
      return allLiveMatches as Match[];
    }
  }

  async getMatchLineups(id: string | number): Promise<any> {
    const data = await this.fetchFromApi(`fixtures/lineups?fixture=${id}`);
    const apiLineups = data.response || [];
    if (apiLineups.length < 2) return undefined;
    
    const parseTeamLineup = (teamData: any, isHome: boolean) => {
      const formation = teamData.formation || '4-4-2';
      const rawPlayers = teamData.startXI || [];
      const substitutes = (teamData.substitutes || []).map((s: any) => ({
        name: s.player.name,
        number: s.player.number,
      }));

      const rows: Record<number, any[]> = {};
      rawPlayers.forEach((p: any) => {
        const grid = p.player.grid;
        if (!grid) return;
        const [r, c] = grid.split(':').map(Number);
        if (!rows[r]) rows[r] = [];
        rows[r].push({ player: p.player, col: c });
      });

      const startXI: any[] = [];
      const getXCoordinates = (count: number) => {
        if (count === 1) return [50];
        if (count === 2) return [30, 70];
        if (count === 3) return [20, 50, 80];
        if (count === 4) return [15, 38, 62, 85];
        return [10, 30, 50, 70, 90];
      };

      const gk = rawPlayers.find((p: any) => p.player.pos === 'G');
      if (gk) {
        startXI.push({
          name: gk.player.name.toUpperCase(),
          number: gk.player.number,
          x: 50,
          y: isHome ? 6 : 94,
        });
      }

      Object.entries(rows).forEach(([rStr, playersInRow]) => {
        const r = Number(rStr);
        if (r === 1) return; // GK handled

        playersInRow.sort((a, b) => a.col - b.col);

        let y = 0;
        if (isHome) {
          y = 12 + (r - 1) * 8;
        } else {
          y = 88 - (r - 1) * 8;
        }

        const xs = getXCoordinates(playersInRow.length);
        playersInRow.forEach((pData, idx) => {
          startXI.push({
            name: pData.player.name.toUpperCase(),
            number: pData.player.number,
            x: xs[idx] || 50,
            y: y,
            glow: pData.player.number === 10 || pData.player.number === 7,
          });
        });
      });

      return {
        formation,
        startXI,
        substitutes,
      };
    };

    return {
      team1: parseTeamLineup(apiLineups[0], true),
      team2: parseTeamLineup(apiLineups[1], false),
    };
  }

  async getMatchStats(id: string | number): Promise<any[]> {
    const data = await this.fetchFromApi(`fixtures/statistics?fixture=${id}`);
    const statsData = data.response || [];
    if (statsData.length < 2) return [];

    const homeStats = statsData[0].statistics || [];
    const awayStats = statsData[1].statistics || [];

    const statsMap: Record<string, { home: any; away: any }> = {};

    homeStats.forEach((s: any) => {
      statsMap[s.type] = { home: s.value, away: null };
    });

    awayStats.forEach((s: any) => {
      if (statsMap[s.type]) {
        statsMap[s.type].away = s.value;
      } else {
        statsMap[s.type] = { home: null, away: s.value };
      }
    });

    const parsedStats: any[] = [];

    const mapStat = (apiType: string, label: string, type: 'percent' | 'number') => {
      const entry = statsMap[apiType];
      if (!entry) return;

      const parseVal = (val: any) => {
        if (val === null || val === undefined) return 0;
        if (typeof val === 'string') {
          return parseInt(val.replace('%', ''), 10) || 0;
        }
        return val;
      };

      parsedStats.push({
        label,
        team1: parseVal(entry.home),
        team2: parseVal(entry.away),
        type,
      });
    };

    mapStat("Ball Possession", "Possession", "percent");
    mapStat("Total Shots", "Shots", "number");
    mapStat("Shots on Target", "Shots on Target", "number");
    mapStat("Total passes", "Passes", "number");
    mapStat("Passes %", "Pass Accuracy", "percent");
    mapStat("Fouls", "Fouls", "number");
    mapStat("Corner Kicks", "Corners", "number");

    return parsedStats;
  }

  async getMatchH2H(team1Id: number, team2Id: number): Promise<any[]> {
    const data = await this.fetchFromApi(`fixtures/headtohead?h2h=${team1Id}-${team2Id}&last=5`);
    const fixtures = data.response || [];

    return fixtures.map((f: any) => {
      const date = new Date(f.fixture.date).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
      return {
        date,
        homeTeam: f.teams.home.name,
        awayTeam: f.teams.away.name,
        score: `${f.goals.home ?? 0} - ${f.goals.away ?? 0}`,
      };
    });
  }

  generateDynamicMockLineup(teamName: string, isHome: boolean) {
    const positions = [
      { x: 50, y: isHome ? 6 : 94 },
      { x: 15, y: isHome ? 15 : 85 },
      { x: 35, y: isHome ? 15 : 85 },
      { x: 65, y: isHome ? 15 : 85 },
      { x: 85, y: isHome ? 15 : 85 },
      { x: 30, y: isHome ? 25 : 75 },
      { x: 50, y: isHome ? 23 : 77 },
      { x: 70, y: isHome ? 25 : 75 },
      { x: 20, y: isHome ? 35 : 65 },
      { x: 50, y: isHome ? 38 : 62, glow: true },
      { x: 80, y: isHome ? 35 : 65 },
    ];
    
    const prefix = teamName.substring(0, 3).toUpperCase();
    const startXI = positions.map((pos, idx) => ({
      name: `${prefix} Player ${idx + 1}`,
      number: idx + 2,
      x: pos.x,
      y: pos.y,
      glow: pos.glow,
    }));

    return {
      formation: "4-3-3",
      startXI,
      substitutes: Array.from({ length: 7 }, (_, idx) => ({
        name: `${prefix} Sub ${idx + 1}`,
        number: idx + 15
      }))
    };
  }

  async getMatchById(id: string | number): Promise<Match | undefined> {
    const numericId = Number(id);
    if (numericId <= 15) {
      const { allLiveMatches, upcomingTableData, finishedTableData } = require('@/lib/mockData');
      const liveMatch = allLiveMatches.find((m: any) => m.id === numericId);
      if (liveMatch) return { ...liveMatch, status: 'live' } as Match;
      const upcomingMatch = upcomingTableData.find((m: any) => m.id === numericId);
      if (upcomingMatch) return { ...upcomingMatch, status: 'upcoming' } as Match;
      const finishedMatch = finishedTableData.find((m: any) => m.id === numericId);
      if (finishedMatch) return { ...finishedMatch, status: 'finished' } as Match;
    }

    try {
      const data = await this.fetchFromApi(`fixtures?id=${id}`);
      const fixtures = data.response || [];
      if (fixtures.length === 0) {
        const { allLiveMatches, upcomingTableData, finishedTableData } = require('@/lib/mockData');
        const liveMatch = allLiveMatches.find((m: any) => m.id === numericId);
        if (liveMatch) return { ...liveMatch, status: 'live' } as Match;
        const upcomingMatch = upcomingTableData.find((m: any) => m.id === numericId);
        if (upcomingMatch) return { ...upcomingMatch, status: 'upcoming' } as Match;
        const finishedMatch = finishedTableData.find((m: any) => m.id === numericId);
        if (finishedMatch) return { ...finishedMatch, status: 'finished' } as Match;
        return undefined;
      }
      
      const match = this.mapMatch(fixtures[0]);
      const events = await this.getMatchEvents(id);
      match.timelineEvents = events;
      
      let lineups = await this.getMatchLineups(id);
      if (!lineups) {
        lineups = {
          team1: this.generateDynamicMockLineup(match.team1, true),
          team2: this.generateDynamicMockLineup(match.team2, false),
        };
      }
      match.lineups = lineups;

      const stats = await this.getMatchStats(id);
      if (stats && stats.length > 0) {
        match.stats = stats;
      }
      if (match.team1Id && match.team2Id) {
        const h2h = await this.getMatchH2H(match.team1Id, match.team2Id);
        if (h2h && h2h.length > 0) {
          match.h2h = h2h;
        }
      }
      return match;
    } catch (err) {
      console.error("Error in getMatchById, trying mock fallback:", err);
      const { allLiveMatches, upcomingTableData, finishedTableData } = require('@/lib/mockData');
      const liveMatch = allLiveMatches.find((m: any) => m.id === numericId);
      if (liveMatch) return { ...liveMatch, status: 'live' } as Match;
      const upcomingMatch = upcomingTableData.find((m: any) => m.id === numericId);
      if (upcomingMatch) return { ...upcomingMatch, status: 'upcoming' } as Match;
      const finishedMatch = finishedTableData.find((m: any) => m.id === numericId);
      if (finishedMatch) return { ...finishedMatch, status: 'finished' } as Match;
      return undefined;
    }
  }

  async getUpcomingMatches(): Promise<Match[]> {
    try {
      const todayStr = new Date().toISOString().split('T')[0];
      const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      
      const [todayData, tomorrowData] = await Promise.all([
        this.fetchFromApi(`fixtures?date=${todayStr}`),
        this.fetchFromApi(`fixtures?date=${tomorrowStr}`)
      ]);

      const allFixtures = [
        ...(todayData.response || []),
        ...(tomorrowData.response || [])
      ];

      const ALLOWED_LEAGUE_IDS = [39, 140, 135, 78, 61, 2, 3, 4, 9, 10];

      const matches = allFixtures
        .filter((f: any) => {
          const status = f.fixture.status.short;
          const isUpcoming = status === 'NS' || status === 'TBD';
          return isUpcoming && ALLOWED_LEAGUE_IDS.includes(f.league.id);
        })
        .map((f: any) => this.mapMatch(f))
        .slice(0, 15);

      if (matches.length === 0) {
        const { upcomingTableData } = require('@/lib/mockData');
        return upcomingTableData as Match[];
      }
      return matches;
    } catch (err) {
      console.error("Error in getUpcomingMatches, falling back to mock data:", err);
      const { upcomingTableData } = require('@/lib/mockData');
      return upcomingTableData as Match[];
    }
  }

  async getFinishedMatches(): Promise<Match[]> {
    try {
      const todayStr = new Date().toISOString().split('T')[0];
      const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];

      const [todayData, yesterdayData] = await Promise.all([
        this.fetchFromApi(`fixtures?date=${todayStr}`),
        this.fetchFromApi(`fixtures?date=${yesterdayStr}`)
      ]);

      const allFixtures = [
        ...(todayData.response || []),
        ...(yesterdayData.response || [])
      ];

      const ALLOWED_LEAGUE_IDS = [39, 140, 135, 78, 61, 2, 3, 4, 9, 10];

      const matches = allFixtures
        .filter((f: any) => {
          const status = f.fixture.status.short;
          const isFinished = status === 'FT' || status === 'AET' || status === 'PEN';
          return isFinished && ALLOWED_LEAGUE_IDS.includes(f.league.id);
        })
        .map((f: any) => this.mapMatch(f))
        .slice(0, 15);

      if (matches.length === 0) {
        const { finishedTableData } = require('@/lib/mockData');
        return finishedTableData as Match[];
      }
      return matches;
    } catch (err) {
      console.error("Error in getFinishedMatches, falling back to mock data:", err);
      const { finishedTableData } = require('@/lib/mockData');
      return finishedTableData as Match[];
    }
  }

  async getMatchEvents(id: string | number): Promise<TimelineEvent[]> {
    const data = await this.fetchFromApi(`fixtures/events?fixture=${id}`);
    return (data.response || []).map((e: any, index: number) => ({
      id: index + 1,
      time: `${e.time.elapsed}'`,
      team: e.team.name,
      type: e.type.toLowerCase(),
      player: e.player.name || 'Unknown Player',
      detail: e.detail || '',
    }));
  }
}
