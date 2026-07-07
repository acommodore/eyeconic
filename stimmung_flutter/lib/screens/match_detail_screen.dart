import 'package:flutter/material.dart';
import '../models/match.dart';
import '../theme/app_theme.dart';
import '../widgets/lineup_confidence_card.dart';
import '../widgets/half_time_timeline_card.dart';
import 'stands_screen.dart';

/// MatchDetailScreen representing real-time match details feed and tabs
class MatchDetailScreen extends StatefulWidget {
  final Match match;

  const MatchDetailScreen({Key? key, required this.match}) : super(key: key);

  @override
  State<MatchDetailScreen> createState() => _MatchDetailScreenState();
}

class _MatchDetailScreenState extends State<MatchDetailScreen> with SingleTickerProviderStateMixin {
  late TabController _tabController;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final match = widget.match;
    final isLive = match.status == 'live';

    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: Colors.white),
          onPressed: () => Navigator.pop(context),
        ),
        title: Text(
          match.league.toUpperCase(),
          style: const TextStyle(fontSize: 10, fontWeight: FontWeight.black, letterSpacing: 1.5),
        ),
        centerTitle: true,
      ),
      body: Column(
        children: [
          // Header banner card
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
            child: Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: AppTheme.surface,
                borderRadius: BorderRadius.circular(28),
                border: Border.all(color: Colors.white.withOpacity(0.05)),
              ),
              child: Column(
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceAround,
                    children: [
                      // Home Team info
                      Column(
                        children: [
                          Image.network(
                            match.logo1,
                            height: 64,
                            width: 64,
                            errorBuilder: (c, o, s) => const Icon(Icons.shield, size: 64),
                          ),
                          const SizedBox(height: 8),
                          Text(match.team1, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                        ],
                      ),
                      
                      // Score and Live tag
                      Column(
                        children: [
                          if (isLive) ...[
                            Container(
                              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                              decoration: BoxDecoration(
                                color: AppTheme.coralOrange.withOpacity(0.1),
                                borderRadius: BorderRadius.circular(12),
                                border: Border.all(color: AppTheme.coralOrange.withOpacity(0.3)),
                              ),
                              child: const Row(
                                children: [
                                  Icon(Icons.fiber_manual_record, color: AppTheme.coralOrange, size: 8),
                                  SizedBox(width: 4),
                                  Text("LIVE", style: TextStyle(fontSize: 8, color: AppTheme.coralOrange, fontWeight: FontWeight.bold)),
                                ],
                              ),
                            ),
                            const SizedBox(height: 6),
                          ] else ...[
                            const Text("FT", style: TextStyle(fontSize: 10, color: AppTheme.textMuted, fontWeight: FontWeight.bold)),
                            const SizedBox(height: 6),
                          ],
                          Text(
                            match.score,
                            style: const TextStyle(fontSize: 32, fontWeight: FontWeight.black, fontFamily: 'monospace'),
                          ),
                          const SizedBox(height: 4),
                          Text(match.time, style: const TextStyle(fontSize: 10, color: AppTheme.textMuted)),
                        ],
                      ),

                      // Away Team info
                      Column(
                        children: [
                          Image.network(
                            match.logo2,
                            height: 64,
                            width: 64,
                            errorBuilder: (c, o, s) => const Icon(Icons.shield, size: 64),
                          ),
                          const SizedBox(height: 8),
                          Text(match.team2, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                        ],
                      ),
                    ],
                  ),
                  
                  // Conditional rendering of dual join stands selector for live matches
                  if (isLive) ...[
                    const SizedBox(height: 16),
                    Row(
                      children: [
                        Expanded(
                          child: GestureDetector(
                            onTap: () => Navigator.push(
                              context,
                              MaterialPageRoute(builder: (context) => const StandsScreen()),
                            ),
                            child: Container(
                              padding: const EdgeInsets.symmetric(vertical: 8),
                              decoration: BoxDecoration(
                                color: AppTheme.primaryTeal.withOpacity(0.08),
                                borderRadius: BorderRadius.circular(12),
                                border: Border.all(color: AppTheme.primaryTeal.withOpacity(0.3)),
                              ),
                              child: Center(
                                child: Text(
                                  "← JOIN ${match.homeShort}",
                                  style: const TextStyle(fontSize: 10, fontWeight: FontWeight.black, color: AppTheme.primaryTeal),
                                ),
                              ),
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: GestureDetector(
                            onTap: () => Navigator.push(
                              context,
                              MaterialPageRoute(builder: (context) => const StandsScreen()),
                            ),
                            child: Container(
                              padding: const EdgeInsets.symmetric(vertical: 8),
                              decoration: BoxDecoration(
                                color: AppTheme.coralOrange.withOpacity(0.08),
                                borderRadius: BorderRadius.circular(12),
                                border: Border.all(color: AppTheme.coralOrange.withOpacity(0.3)),
                              ),
                              child: Center(
                                child: Text(
                                  "JOIN ${match.awayShort} →",
                                  style: const TextStyle(fontSize: 10, fontWeight: FontWeight.black, color: AppTheme.coralOrange),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ],
                ],
              ),
            ),
          ),
          
          // Tab navigation bar
          TabBar(
            controller: _tabController,
            indicatorColor: AppTheme.primaryTeal,
            labelColor: AppTheme.primaryTeal,
            unselectedLabelColor: AppTheme.textMuted,
            tabs: const [
              Tab(text: "TIMELINE"),
              Tab(text: "STATS"),
              Tab(text: "LINEUP"),
            ],
          ),

          // Tab content area
          Expanded(
            child: TabBarView(
              controller: _tabController,
              children: [
                _buildTimelineTab(match),
                _buildStatsTab(match),
                _buildLineupTab(match),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildTimelineTab(Match match) {
    return ListView.builder(
      padding: const EdgeInsets.all(16.0),
      itemCount: match.timelineEvents.length,
      itemBuilder: (context, idx) {
        final event = match.timelineEvents[idx];
        
        // Render custom HalftimeTimelineCard for HT state
        if (event.type == 'halftime') {
          return HalfTimeTimelineCard(match: match, event: event);
        }

        return Container(
          margin: const EdgeInsets.only(bottom: 12),
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: AppTheme.surface,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: Colors.white.withOpacity(0.05)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.between,
                children: [
                  Text(
                    "${event.minute}' • ${event.type.toUpperCase()}",
                    style: const TextStyle(color: AppTheme.primaryTeal, fontWeight: FontWeight.black, fontSize: 10),
                  ),
                  Text(
                    event.team,
                    style: const TextStyle(color: AppTheme.textMuted, fontWeight: FontWeight.bold, fontSize: 10),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              if (event.player.isNotEmpty) ...[
                Text(
                  event.player,
                  style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
                ),
                const SizedBox(height: 4),
              ],
              Text(
                event.detail,
                style: const TextStyle(fontSize: 12, color: AppTheme.textMuted),
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildStatsTab(Match match) {
    final stats = [
      {'label': 'Possession', 'home': 48, 'away': 52},
      {'label': 'Shots', 'home': 14, 'away': 9},
      {'label': 'Shots on Target', 'home': 6, 'away': 2},
      {'label': 'Passes', 'home': 450, 'away': 512},
    ];

    return ListView.builder(
      padding: const EdgeInsets.all(16.0),
      itemCount: stats.length,
      itemBuilder: (context, idx) {
        final stat = stats[idx];
        final homeVal = stat['home'] as int;
        final awayVal = stat['away'] as int;
        final total = homeVal + awayVal;
        
        return Padding(
          padding: const EdgeInsets.only(bottom: 16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.between,
                children: [
                  Text(
                    "$homeVal",
                    style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: AppTheme.primaryTeal),
                  ),
                  Text(
                    (stat['label'] as String).toUpperCase(),
                    style: const TextStyle(fontSize: 10, fontWeight: FontWeight.black, color: AppTheme.textMuted),
                  ),
                  Text(
                    "$awayVal",
                    style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: AppTheme.coralOrange),
                  ),
                ],
              ),
              const SizedBox(height: 6),
              Row(
                children: [
                  Expanded(
                    flex: homeVal,
                    child: Container(
                      height: 4,
                      decoration: const BoxDecoration(
                        color: AppTheme.primaryTeal,
                        borderRadius: BorderRadius.only(topLeft: Radius.circular(2), bottomLeft: Radius.circular(2)),
                      ),
                    ),
                  ),
                  Expanded(
                    flex: awayVal,
                    child: Container(
                      height: 4,
                      decoration: const BoxDecoration(
                        color: AppTheme.coralOrange,
                        borderRadius: BorderRadius.only(topRight: Radius.circular(2), bottomRight: Radius.circular(2)),
                      ),
                    ),
                  ),
                ],
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildLineupTab(Match match) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        children: [
          // Embedding lineup confidence rating card
          LineupConfidenceCard(match: match),
          const SizedBox(height: 24),
          
          const Text(
            "STARTING XI LINEUPS",
            style: TextStyle(fontSize: 10, fontWeight: FontWeight.black, color: AppTheme.textMuted, letterSpacing: 1.5),
          ),
          const SizedBox(height: 16),
          // Clean grid list showing mock starting players layout
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  children: [
                    Text(match.team1.toUpperCase(), style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12)),
                    const SizedBox(height: 12),
                    _buildPlayerName("Alisson (GK)"),
                    _buildPlayerName("Alexander-Arnold"),
                    _buildPlayerName("Konate"),
                    _buildPlayerName("Van Dijk"),
                    _buildPlayerName("Robertson"),
                    _buildPlayerName("Mac Allister"),
                    _buildPlayerName("Salah"),
                  ],
                ),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  children: [
                    Text(match.team2.toUpperCase(), style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12)),
                    const SizedBox(height: 12),
                    _buildPlayerName("Ederson (GK)"),
                    _buildPlayerName("Walker"),
                    _buildPlayerName("Dias"),
                    _buildPlayerName("Akanji"),
                    _buildPlayerName("Gvardiol"),
                    _buildPlayerName("Rodri"),
                    _buildPlayerName("De Bruyne"),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildPlayerName(String name) {
    return Container(
      width: double.infinity,
      margin: const EdgeInsets.only(bottom: 6),
      padding: const EdgeInsets.symmetric(vertical: 8, horizontal: 12),
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.02),
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: Colors.white.withOpacity(0.04)),
      ),
      child: Text(
        name,
        style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w500),
        textAlign: TextAlign.center,
      ),
    );
  }
}
