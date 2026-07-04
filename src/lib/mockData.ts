export const allLiveMatches = [
  {
    id: 12,
    team1: "Chelsea",
    team2: "Arsenal",
    score: "3 - 3",
    time: "90+4'",
    logo1: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",
    logo2: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
    league: "Premier League",
    pulseStatus: "Absolute Chaos",
    pulseEmoji: "🤯",
    pulseColor: "text-orange-500",
    insight: "Stamford Bridge is erupting after a 94th minute equalizer! VAR checking for offside.",
    emotionalMvp: "Palmer",
    polarizingPlayer: "Jackson",
    fanMood: "Hysterical",
    fanMoodEmoji: "🤯",
    metrics: { chaos: 100, tactical: 60, rivalry: 100, surprise: 90 },
    bookmarked: true,
    agenda: "VAR Check / Absolute Chaos",
    volatility: 100,
    triggers: ["[94' EQUALIZER]", "[VAR CHECK]"],
    timelineEvents: [
      { id: 1, time: "12'", team: "Chelsea", type: "goal", player: "Cole Palmer", detail: "Penalty scored after a foul in the box." },
      { id: 2, time: "34'", team: "Arsenal", type: "goal", player: "Bukayo Saka", detail: "Brilliant solo run and finish into the top corner." },
      { id: 3, time: "45+2'", team: "Chelsea", type: "yellow", player: "Moises Caicedo", detail: "Foul on Odegaard." },
      { id: 8, time: "HT", team: "NEUTRAL", type: "halftime", player: "Half Time", detail: "The referee blows for half-time. Stimmung has spawned exclusive home & away stands for the break!" },
      { id: 4, time: "58'", team: "Arsenal", type: "goal", player: "Gabriel Martinelli", detail: "Counter attack goal assisted by Rice." },
      { id: 5, time: "77'", team: "Chelsea", type: "goal", player: "Nicolas Jackson", detail: "Tap in from close range after a rebound." },
      { id: 6, time: "89'", team: "Arsenal", type: "goal", player: "Declan Rice", detail: "Long range strike to take the lead late on!" },
      { id: 7, time: "90+4'", team: "Chelsea", type: "goal", player: "Cole Palmer", detail: "Last minute dramatic equalizer! Absolute scenes." }
    ],
    hotTakes: [
      { state: 'debunked', text: 'Arsenal Defensive Collapse', sub: 'Saliba missed 3 crucial interceptions.' },
      { state: 'verified', text: 'Palmer is inevitable', sub: '2 goals from 2 shots on target. Lethal.' }
    ]
  },
  {
    id: 13,
    team1: "Newcastle",
    team2: "Spurs",
    score: "4 - 1",
    time: "80'",
    logo1: "https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg",
    logo2: "https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg",
    league: "Premier League",
    pulseStatus: "Humiliation",
    pulseEmoji: "💀",
    pulseColor: "text-coral",
    insight: "Spurs high line completely exposed. Fanbase in meltdown mode.",
    emotionalMvp: "Isak",
    polarizingPlayer: "Romero",
    fanMood: "Toxic",
    fanMoodEmoji: "🤬",
    metrics: { chaos: 85, tactical: 30, rivalry: 80, surprise: 95 },
    bookmarked: true,
    agenda: "High Line Exposed / Fan Meltdown",
    volatility: 92,
    triggers: ["[RED CARD]", "[PENALTY CLAIM]"],
    timelineEvents: [
      { id: 1, time: "14'", team: "Newcastle", type: "goal", player: "Alexander Isak", detail: "Runs behind the high line and scores easily." },
      { id: 2, time: "22'", team: "Spurs", type: "yellow", player: "Cristian Romero", detail: "Rash challenge." },
      { id: 3, time: "30'", team: "Newcastle", type: "goal", player: "Anthony Gordon", detail: "Another ball over the top, rounds the keeper." },
      { id: 4, time: "44'", team: "Spurs", type: "goal", player: "Heung-min Son", detail: "Pulls one back before half time." },
      { id: 8, time: "HT", team: "NEUTRAL", type: "halftime", player: "Half Time", detail: "The referee blows for half-time. Stimmung has spawned exclusive home & away stands for the break!" },
      { id: 5, time: "65'", team: "Newcastle", type: "goal", player: "Alexander Isak", detail: "Header from a corner." },
      { id: 6, time: "78'", team: "Newcastle", type: "goal", player: "Harvey Barnes", detail: "Curler from outside the box." },
      { id: 7, time: "80'", team: "Spurs", type: "yellow", player: "Destiny Udogie", detail: "Frustration foul." }
    ],
    hotTakes: [
      { state: 'verified', text: 'Angeball Exposed', sub: 'High line punished ruthlessly by Isak.' },
      { state: 'debunked', text: 'Spurs Midfield Control', sub: 'Bissouma lost possession 12 times.' }
    ]
  },
  {
    id: 1,
    team1: "Liverpool",
    team2: "Man City",
    score: "1 - 2",
    time: "74'",
    logo1: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg",
    logo2: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
    league: "Premier League",
    pulseStatus: "Volatile",
    pulseEmoji: "⚡",
    pulseColor: "text-coral",
    insight: "Liverpool fans have grown frustrated with the midfield after repeated turnovers.",
    emotionalMvp: "De Bruyne",
    polarizingPlayer: "Mac Allister",
    fanMood: "Anxious",
    fanMoodEmoji: "😬",
    metrics: { chaos: 95, tactical: 80, rivalry: 90, surprise: 40 },
    bookmarked: true,
    agenda: "Midfield Capitulation / Tension Spiking",
    volatility: 95,
    triggers: ["[82' RED CARD]", "[VAR DISALLOWED GOAL]"],
    timelineEvents: [
      { id: 1, time: "2'", team: "Liverpool", type: "goal", player: "Mohamed Salah", detail: "Right footed shot from the center of the box to the bottom right corner. Assisted by Trent Alexander-Arnold." },
      { id: 2, time: "18'", team: "Man City", type: "yellow", player: "Rodri", detail: "Foul on Alexis Mac Allister." },
      { id: 3, time: "35'", team: "Liverpool", type: "yellow", player: "Wataru Endo", detail: "Foul on Kevin De Bruyne." },
      { id: 8, time: "HT", team: "NEUTRAL", type: "halftime", player: "Half Time", detail: "The referee blows for half-time. Stimmung has spawned exclusive home & away stands for the break!" },
      { id: 4, time: "45+2'", team: "Man City", type: "sub", playerIn: "Jeremy Doku", playerOut: "Jack Grealish", detail: "Tactical substitution." },
      { id: 5, time: "60'", team: "Man City", type: "goal", player: "Kevin De Bruyne", detail: "Brilliant strike from distance." },
      { id: 6, time: "70'", team: "Man City", type: "goal", player: "Erling Haaland", detail: "Tap in from close range. City take the lead!" }
    ],
    hotTakes: [
      { state: 'debunked', text: 'Man City Midfield Capitulation', sub: 'Rodri completed 92% of passes under pressure.' },
      { state: 'debunked', text: 'xG Overperformance', sub: 'Liverpool converted 1.2 xG into 2 goals against the run of play.' }
    ]
  },
  {
    id: 2,
    team1: "Real Madrid",
    team2: "Barcelona",
    score: "2 - 2",
    time: "82'",
    logo1: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg",
    logo2: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
    league: "La Liga",
    pulseStatus: "Heating Up",
    pulseEmoji: "🔥",
    pulseColor: "text-coral",
    insight: "Fans are split on Vinicius despite his assist.",
    emotionalMvp: "Bellingham",
    polarizingPlayer: "Vinicius Jr",
    fanMood: "Electric",
    fanMoodEmoji: "🤩",
    metrics: { chaos: 85, tactical: 85, rivalry: 99, surprise: 30 },
    bookmarked: true,
    agenda: "Vinicius Backlash / Boiling Point",
    volatility: 88,
    triggers: ["[CROWD UNREST]"],
    timelineEvents: [
      { id: 1, time: "12'", team: "Barcelona", type: "goal", player: "Robert Lewandowski", detail: "Header from a corner." },
      { id: 2, time: "32'", team: "Real Madrid", type: "goal", player: "Jude Bellingham", detail: "Tap in from a Vinicius cross." },
      { id: 3, time: "55'", team: "Barcelona", type: "goal", player: "Lamine Yamal", detail: "Sensational solo goal." },
      { id: 4, time: "75'", team: "Real Madrid", type: "goal", player: "Rodrygo", detail: "Fast counter attack." }
    ],
    hotTakes: [
      { state: 'verified', text: 'El Clasico Delivers', sub: '4 goals in a thrilling encounter.' },
      { state: 'debunked', text: 'Barca Defense Solid', sub: 'Conceded 2 goals from fast breaks.' }
    ]
  },
  {
    id: 3,
    team1: "Arsenal",
    team2: "Bayern",
    score: "0 - 0",
    time: "45'",
    logo1: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
    logo2: "https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_München_logo_%282017%29.svg",
    league: "Champions League",
    pulseStatus: "Tense",
    pulseEmoji: "😬",
    pulseColor: "text-blue-400",
    insight: "Nervous energy dominates the Emirates.",
    emotionalMvp: "Saliba",
    polarizingPlayer: "Havertz",
    fanMood: "Nervous",
    fanMoodEmoji: "😰",
    metrics: { chaos: 40, tactical: 95, rivalry: 70, surprise: 20 },
    bookmarked: false,
    agenda: "Tactical Stalemate / Nervous Energy",
    volatility: 42,
    triggers: ["[0 SHOTS ON TARGET]"],
    timelineEvents: [
      { id: 1, time: "15'", team: "Bayern", type: "yellow", player: "Joshua Kimmich", detail: "Tactical foul." },
      { id: 2, time: "30'", team: "Arsenal", type: "yellow", player: "Declan Rice", detail: "Late challenge." }
    ],
    hotTakes: [
      { state: 'verified', text: 'Tactical Masterclass', sub: 'Both teams cancelling each other out.' }
    ]
  },
  {
    id: 7,
    team1: "Aston Villa",
    team2: "Ajax",
    score: "3 - 0",
    time: "60'",
    logo1: "https://a.espncdn.com/i/teamlogos/soccer/500/362.png",
    logo2: "https://upload.wikimedia.org/wikipedia/en/7/79/Ajax_Amsterdam.svg",
    league: "Europa Conference League",
    pulseStatus: "Domination",
    pulseEmoji: "🔥",
    pulseColor: "text-green-400",
    insight: "Villa Park is rocking. Complete surprise demolition.",
    emotionalMvp: "Watkins",
    polarizingPlayer: "Henderson",
    fanMood: "Euphoric",
    fanMoodEmoji: "🎉",
    metrics: { chaos: 70, tactical: 60, rivalry: 40, surprise: 98 },
    bookmarked: false,
    agenda: "Total Demolition / Euphoria",
    volatility: 75,
    triggers: ["[HAT-TRICK HERO]"],
    timelineEvents: [
      { id: 1, time: "10'", team: "Aston Villa", type: "goal", player: "Ollie Watkins", detail: "Early breakthrough." },
      { id: 2, time: "35'", team: "Aston Villa", type: "goal", player: "Leon Bailey", detail: "Curled into the top corner." },
      { id: 3, time: "55'", team: "Aston Villa", type: "goal", player: "Ollie Watkins", detail: "Brilliant team move." }
    ],
    hotTakes: [
      { state: 'verified', text: 'Ajax Humiliation', sub: '3-0 down in 60 mins.' }
    ]
  }
];

export const upcomingTableData = [
  { id: 4, team1: "Arsenal", team2: "Everton", time: "14:00", status: "upcoming", logo1: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg", logo2: "https://upload.wikimedia.org/wikipedia/en/7/7c/Everton_FC_logo.svg", league: "Premier League", mood: "Tactical Battle 🧠", hyped: true, volatility: 82, triggers: ["[MUST WIN]"] },
  { id: 5, team1: "Barcelona", team2: "Real Madrid", time: "16:30", status: "upcoming", logo1: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg", logo2: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg", league: "La Liga", mood: "High Tension ⚡", hyped: true, volatility: 91, triggers: ["[TITLE DECIDER]"] },
  { id: 6, team1: "Man United", team2: "Liverpool", time: "19:00", status: "upcoming", logo1: "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg", logo2: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg", league: "Premier League", mood: "Chaos ⚡", hyped: true, volatility: 98, triggers: ["[DERBY]"] },
  { id: 8, team1: "Chelsea", team2: "Newcastle", time: "20:00", status: "upcoming", logo1: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg", logo2: "https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg", league: "Premier League", mood: "Desperation 😰", hyped: false, volatility: 65, triggers: [] },
  { id: 9, team1: "Inter Milan", team2: "Milan", time: "21:00", status: "upcoming", logo1: "https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg", logo2: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg", league: "Serie A", mood: "Strategic ♟️", hyped: false, volatility: 55, triggers: [] },
];

export const finishedTableData = [
  { id: 10, team1: "Dortmund", team2: "PSG", score: "1 - 1", time: "FT", status: "finished", logo1: "https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg", logo2: "https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg", league: "Champions League", mood: "Relief 😮‍💨", hyped: true, volatility: 88, triggers: ["[LATE EQUALIZER]"] },
  { id: 11, team1: "Inter", team2: "Roma", score: "2 - 0", time: "FT", status: "finished", logo1: "https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg", logo2: "https://upload.wikimedia.org/wikipedia/en/f/f7/AS_Roma_logo_%282017%29.svg", league: "Serie A", mood: "Clinical 🎯", hyped: false, volatility: 45, triggers: [] },
];

export const allMatches = [
  ...allLiveMatches.map(m => ({ ...m, status: 'live' })),
  ...upcomingTableData,
  ...finishedTableData
];

