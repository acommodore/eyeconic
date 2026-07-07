import 'package:flutter/material.dart';
import '../models/match.dart';

/// MatchProvider managing state, user votes, and providing mock matches data.
class MatchProvider extends ChangeNotifier {
  // Store lineup votes by match ID: key=matchId, value=votedOption
  final Map<int, String> _lineupVotes = {};

  // Store lists of user custom pushed agendas (stands)
  final List<Map<String, dynamic>> _customAgendas = [];

  Map<int, String> get lineupVotes => _lineupVotes;
  List<Map<String, dynamic>> get customAgendas => _customAgendas;

  String? getVote(int matchId) => _lineupVotes[matchId];

  void castVote(int matchId, String value) {
    _lineupVotes[matchId] = value;
    notifyListeners();
  }

  void pushAgenda(String title, int heatLevel, Map<String, String> match) {
    _customAgendas.insert(0, {
      'id': DateTime.now().millisecondsSinceEpoch.toString(),
      'title': title,
      'listeners': '1',
      'host': 'Me',
      'seed': 'MeSeed',
      'bg': 'https://images.unsplash.com/photo-1508244751996-379b7685d612?q=80&w=1000',
      'match': '${match['team1']} VS ${match['team2']}',
    });
    notifyListeners();
  }

  // Live and finished matches mock data mirroring mockData.ts
  List<Match> get matches => [
        Match(
          id: 12,
          team1: "Chelsea",
          team2: "Arsenal",
          score: "3 - 3",
          time: "90+4'",
          logo1: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",
          logo2: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
          team1Short: "CHE",
          team2Short: "ARS",
          league: "Premier League",
          pulseStatus: "Absolute Chaos",
          pulseEmoji: "🤯",
          pulseColor: "orange",
          insight: "Stamford Bridge is erupting after a 94th minute equalizer! VAR checking for offside.",
          emotionalMvp: "Palmer",
          polarizingPlayer: "Jackson",
          fanMood: "Hysterical",
          fanMoodEmoji: "🤯",
          metrics: {"chaos": 100, "tactical": 60, "rivalry": 100, "surprise": 90},
          bookmarked: true,
          agenda: "VAR Check / Absolute Chaos",
          volatility: 100,
          triggers: ["[94' EQUALIZER]", "[VAR CHECK]"],
          status: "live",
          timelineEvents: [
            TimelineEvent(id: 1, time: "12'", team: "CHE", type: "goal", player: "Cole Palmer", detail: "Penalty scored after a foul in the box."),
            TimelineEvent(id: 2, time: "34'", team: "ARS", type: "goal", player: "Bukayo Saka", detail: "Brilliant solo run and finish into the top corner."),
            TimelineEvent(id: 3, time: "45+2'", team: "CHE", type: "yellow", player: "Moises Caicedo", detail: "Foul on Odegaard."),
            TimelineEvent(id: 8, time: "HT", team: "NEUTRAL", type: "halftime", player: "Half Time", detail: "The referee blows for half-time. Stimmung has spawned exclusive home & away stands for the break!"),
            TimelineEvent(id: 4, time: "58'", team: "ARS", type: "goal", player: "Gabriel Martinelli", detail: "Counter attack goal assisted by Rice."),
            TimelineEvent(id: 5, time: "77'", team: "CHE", type: "goal", player: "Nicolas Jackson", detail: "Tap in from close range after a rebound."),
            TimelineEvent(id: 6, time: "89'", team: "ARS", type: "goal", player: "Declan Rice", detail: "Long range strike to take the lead late on!"),
            TimelineEvent(id: 7, time: "90+4'", team: "CHE", type: "goal", player: "Cole Palmer", detail: "Last minute dramatic equalizer! Absolute scenes."),
          ],
        ),
        Match(
          id: 1,
          team1: "Liverpool",
          team2: "Man City",
          score: "1 - 2",
          time: "74'",
          logo1: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg",
          logo2: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
          team1Short: "LIV",
          team2Short: "MCI",
          league: "Premier League",
          pulseStatus: "Volatile",
          pulseEmoji: "⚡",
          pulseColor: "coral",
          insight: "Liverpool fans have grown frustrated with the midfield after repeated turnovers.",
          emotionalMvp: "De Bruyne",
          polarizingPlayer: "Mac Allister",
          fanMood: "Anxious",
          fanMoodEmoji: "😬",
          metrics: {"chaos": 95, "tactical": 80, "rivalry": 90, "surprise": 40},
          bookmarked: true,
          agenda: "Midfield Capitulation / Tension Spiking",
          volatility: 95,
          triggers: ["[82' RED CARD]", "[VAR DISALLOWED GOAL]"],
          status: "live",
          timelineEvents: [
            TimelineEvent(id: 1, time: "2'", team: "LIV", type: "goal", player: "Mohamed Salah", detail: "Right footed shot from the center of the box to the bottom right corner. Assisted by Trent Alexander-Arnold."),
            TimelineEvent(id: 2, time: "18'", team: "MCI", type: "yellow", player: "Rodri", detail: "Foul on Alexis Mac Allister."),
            TimelineEvent(id: 3, time: "35'", team: "LIV", type: "yellow", player: "Wataru Endo", detail: "Foul on Kevin De Bruyne."),
            TimelineEvent(id: 8, time: "HT", team: "NEUTRAL", type: "halftime", player: "Half Time", detail: "The referee blows for half-time. Stimmung has spawned exclusive home & away stands for the break!"),
            TimelineEvent(id: 4, time: "45+2'", team: "MCI", type: "sub", playerIn: "Jeremy Doku", playerOut: "Jack Grealish", detail: "Tactical substitution."),
            TimelineEvent(id: 5, time: "60'", team: "MCI", type: "goal", player: "Kevin De Bruyne", detail: "Brilliant strike from distance."),
            TimelineEvent(id: 6, time: "70'", team: "MCI", type: "goal", player: "Erling Haaland", detail: "Tap in from close range. City take the lead!"),
          ],
        ),
        Match(
          id: 13,
          team1: "Newcastle",
          team2: "Spurs",
          score: "4 - 1",
          time: "80'",
          logo1: "https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg",
          logo2: "https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg",
          team1Short: "NEW",
          team2Short: "TOT",
          league: "Premier League",
          pulseStatus: "Humiliation",
          pulseEmoji: "💀",
          pulseColor: "coral",
          insight: "Spurs high line completely exposed. Fanbase in meltdown mode.",
          emotionalMvp: "Isak",
          polarizingPlayer: "Romero",
          fanMood: "Toxic",
          fanMoodEmoji: "🤬",
          metrics: {"chaos": 85, "tactical": 30, "rivalry": 80, "surprise": 95},
          bookmarked: true,
          agenda: "High Line Exposed / Fan Meltdown",
          volatility: 92,
          triggers: ["[RED CARD]", "[PENALTY CLAIM]"],
          status: "live",
          timelineEvents: [
            TimelineEvent(id: 1, time: "14'", team: "NEW", type: "goal", player: "Alexander Isak", detail: "Runs behind the high line and scores easily."),
            TimelineEvent(id: 2, time: "22'", team: "TOT", type: "yellow", player: "Cristian Romero", detail: "Rash challenge."),
            TimelineEvent(id: 3, time: "30'", team: "NEW", type: "goal", player: "Anthony Gordon", detail: "Another ball over the top, rounds the keeper."),
            TimelineEvent(id: 4, time: "44'", team: "TOT", type: "goal", player: "Heung-min Son", detail: "Pulls one back before half time."),
            TimelineEvent(id: 8, time: "HT", team: "NEUTRAL", type: "halftime", player: "Half Time", detail: "The referee blows for half-time. Stimmung has spawned exclusive home & away stands for the break!"),
            TimelineEvent(id: 5, time: "65'", team: "NEW", type: "goal", player: "Alexander Isak", detail: "Header from a corner."),
            TimelineEvent(id: 6, time: "78'", team: "NEW", type: "goal", player: "Harvey Barnes", detail: "Curler from outside the box."),
            TimelineEvent(id: 7, time: "80'", team: "TOT", type: "yellow", player: "Destiny Udogie", detail: "Frustration foul."),
          ],
        ),
      ];
}
