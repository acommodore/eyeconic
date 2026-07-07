/// TimelineEvent Model representing specific timeline events (goals, cards, subs, halftime)
class TimelineEvent {
  final int id;
  final String time;
  final String team;
  final String type; // 'goal', 'yellow', 'sub', 'halftime'
  final String player;
  final String detail;
  final String? playerIn;
  final String? playerOut;

  TimelineEvent({
    required this.id,
    required this.time,
    required this.team,
    required this.type,
    required this.player,
    required this.detail,
    this.playerIn,
    this.playerOut,
  });

  factory TimelineEvent.fromJson(Map<String, dynamic> json) {
    return TimelineEvent(
      id: json['id'] as int,
      time: json['time'] as String,
      team: json['team'] as String,
      type: json['type'] as String,
      player: json['player'] as String,
      detail: json['detail'] as String,
      playerIn: json['playerIn'] as String?,
      playerOut: json['playerOut'] as String?,
    );
  }
}

/// Match Model representing full match statistics, metadata, and status
class Match {
  final int id;
  final String team1;
  final String team2;
  final String score;
  final String time;
  final String logo1;
  final String logo2;
  final String league;
  final String pulseStatus;
  final String pulseEmoji;
  final String pulseColor;
  final String insight;
  final String emotionalMvp;
  final String polarizingPlayer;
  final String fanMood;
  final String fanMoodEmoji;
  final Map<String, int> metrics; // chaos, tactical, rivalry, surprise
  final bool bookmarked;
  final String agenda;
  final int volatility;
  final List<String> triggers;
  final List<TimelineEvent> timelineEvents;
  final String? team1Short;
  final String? team2Short;
  final String status; // 'live', 'upcoming', 'finished'

  Match({
    required this.id,
    required this.team1,
    required this.team2,
    required this.score,
    required this.time,
    required this.logo1,
    required this.logo2,
    required this.league,
    required this.pulseStatus,
    required this.pulseEmoji,
    required this.pulseColor,
    required this.insight,
    required this.emotionalMvp,
    required this.polarizingPlayer,
    required this.fanMood,
    required this.fanMoodEmoji,
    required this.metrics,
    required this.bookmarked,
    required this.agenda,
    required this.volatility,
    required this.triggers,
    required this.timelineEvents,
    this.team1Short,
    this.team2Short,
    required this.status,
  });

  String get homeShort => team1Short ?? team1.substring(0, 3).toUpperCase();
  String get awayShort => team2Short ?? team2.substring(0, 3).toUpperCase();
}
