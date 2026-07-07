import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/match_provider.dart';
import '../theme/app_theme.dart';
import '../models/match.dart';
import 'match_detail_screen.dart';

/// HomeScreen dashboard containing carousels, league filters, and matches lists
class HomeScreen extends StatefulWidget {
  const HomeScreen({Key? key}) : super(key: key);

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  String activeFilter = 'All';
  final List<String> leagues = ['All', 'Premier League', 'La Liga', 'Serie A', 'Bundesliga'];

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<MatchProvider>(context);
    final allMatches = provider.matches;
    final liveMatches = allMatches.where((m) => m.status == 'live').toList();
    
    // Filters matches by active league selection
    final filteredMatches = activeFilter == 'All' 
        ? allMatches 
        : allMatches.where((m) => m.league == activeFilter).toList();

    return Scaffold(
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header logo row
              Row(
                mainAxisAlignment: MainAxisAlignment.between,
                children: [
                  const Text(
                    "STIMMUNG",
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.black,
                      letterSpacing: 2.0,
                      color: AppTheme.primaryTeal,
                    ),
                  ),
                  IconButton(
                    icon: const Icon(Icons.settings_outlined, color: Colors.white),
                    onPressed: () {},
                  ),
                ],
              ),
              const SizedBox(height: 24),
              
              // HERO CAROUSEL: featured match
              if (liveMatches.isNotEmpty) ...[
                _buildFeaturedMatchCard(context, liveMatches.first),
                const SizedBox(height: 24),
              ],

              // League category filters (flex scroll-like horizontally scrollable list)
              SizedBox(
                height: 38,
                child: ListView.builder(
                  scrollDirection: Axis.horizontal,
                  itemCount: leagues.length,
                  itemBuilder: (context, idx) {
                    final league = leagues[idx];
                    final isActive = league == activeFilter;
                    return GestureDetector(
                      onTap: () => setState(() => activeFilter = league),
                      child: Container(
                        margin: const EdgeInsets.only(right: 8),
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                        decoration: BoxDecoration(
                          color: isActive ? AppTheme.primaryTeal : Colors.white.withOpacity(0.03),
                          borderRadius: BorderRadius.circular(20),
                          border: Border.all(
                            color: isActive ? Colors.transparent : Colors.white.withOpacity(0.08),
                          ),
                        ),
                        child: Text(
                          league.toUpperCase(),
                          style: TextStyle(
                            fontSize: 10,
                            fontWeight: FontWeight.black,
                            color: isActive ? Colors.black : Colors.white,
                            letterSpacing: 0.5,
                          ),
                        ),
                      ),
                    );
                  },
                ),
              ),
              const SizedBox(height: 24),

              // Grouped lists of matches (Live Matches, Upcoming Matches, etc.)
              _buildGroupedSectionHeader("LIVE MATCHES", Colors.redAccent),
              const SizedBox(height: 12),
              ListView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: filteredMatches.where((m) => m.status == 'live').length,
                itemBuilder: (context, idx) {
                  final match = filteredMatches.where((m) => m.status == 'live').toList()[idx];
                  return _buildMatchListItem(context, match);
                },
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildFeaturedMatchCard(BuildContext context, Match match) {
    return GestureDetector(
      onTap: () => Navigator.push(
        context,
        MaterialPageRoute(builder: (context) => MatchDetailScreen(match: match)),
      ),
      child: Container(
        height: 220,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(28),
          border: Border.all(color: Colors.white.withOpacity(0.05)),
          gradient: AppTheme.featuredHeroGradient,
        ),
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.between,
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: Colors.red.withOpacity(0.1),
                    border: Border.all(color: Colors.red.withOpacity(0.3)),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Row(
                    children: [
                      Container(
                        width: 6,
                        height: 6,
                        decoration: const BoxDecoration(color: Colors.red, shape: BoxShape.circle),
                      ),
                      const SizedBox(width: 6),
                      const Text(
                        "MATCH OF THE MOMENT",
                        style: TextStyle(fontSize: 8, fontWeight: FontWeight.black, color: Colors.red),
                      ),
                    ],
                  ),
                ),
                Text(
                  match.time,
                  style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: AppTheme.textMuted),
                ),
              ],
            ),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  "${match.team1} vs ${match.team2}",
                  style: const TextStyle(fontSize: 22, fontWeight: FontWeight.black, height: 1.2),
                ),
                const SizedBox(height: 8),
                Text(
                  match.insight,
                  style: const TextStyle(fontSize: 12, color: AppTheme.textMuted),
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  "VOLATILITY: ${match.volatility}%",
                  style: const TextStyle(fontSize: 10, fontWeight: FontWeight.black, color: AppTheme.primaryTeal),
                ),
                const Icon(Icons.arrow_forward_ios, size: 14, color: AppTheme.primaryTeal),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildGroupedSectionHeader(String title, Color accentColor) {
    return Row(
      children: [
        Container(
          width: 3,
          height: 18,
          decoration: BoxDecoration(color: accentColor, borderRadius: BorderRadius.circular(2)),
        ),
        const SizedBox(width: 8),
        Text(
          title,
          style: const TextStyle(fontSize: 12, fontWeight: FontWeight.black, letterSpacing: 1.0),
        ),
      ],
    );
  }

  Widget _buildMatchListItem(BuildContext context, Match match) {
    return GestureDetector(
      onTap: () => Navigator.push(
        context,
        MaterialPageRoute(builder: (context) => MatchDetailScreen(match: match)),
      ),
      child: Container(
        margin: const EdgeInsets.only(bottom: 12),
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: AppTheme.surface,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: Colors.white.withOpacity(0.05)),
        ),
        child: Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    match.league.toUpperCase(),
                    style: const TextStyle(fontSize: 8, color: AppTheme.textMuted, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    "${match.team1} vs ${match.team2}",
                    style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    match.insight,
                    style: const TextStyle(fontSize: 11, color: AppTheme.textMuted),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                ],
              ),
            ),
            const SizedBox(width: 12),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
              decoration: BoxDecoration(
                color: Colors.white.withOpacity(0.03),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: Colors.white.withOpacity(0.08)),
              ),
              child: Text(
                match.score,
                style: const TextStyle(fontSize: 14, fontWeight: FontWeight.black, fontFamily: 'monospace'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
