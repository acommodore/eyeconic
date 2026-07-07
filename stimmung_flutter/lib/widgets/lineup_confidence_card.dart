import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/match.dart';
import '../providers/match_provider.dart';
import '../theme/app_theme.dart';

/// LineupConfidenceCard widget mirroring Next.js Lineup Confidence lineup voting.
class LineupConfidenceCard extends StatelessWidget {
  final Match match;

  const LineupConfidenceCard({Key? key, required this.match}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<MatchProvider>(context);
    final userVote = provider.getVote(match.id);
    final hasVoted = userVote != null;

    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: AppTheme.surface,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: Colors.white.withOpacity(0.05)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            "LINEUP CONFIDENCE",
            style: TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.black,
              color: AppTheme.textMuted,
              letterSpacing: 1.5,
            ),
          ),
          const SizedBox(height: 8),
          if (!hasVoted) ...[
            const Text(
              "Which lineup do you think is stronger?",
              style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 4),
            const Text(
              "Your vote will join other neutral analysts.",
              style: TextStyle(fontSize: 10, color: AppTheme.textMuted),
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                // Home Team voting
                Expanded(
                  child: _buildVoteButton(
                    context,
                    label: match.homeShort,
                    onTap: () => provider.castVote(match.id, "stronger_home"),
                    logoUrl: match.logo1,
                  ),
                ),
                const SizedBox(width: 8),
                // Even Match/Neutral voting
                Expanded(
                  child: _buildVoteButton(
                    context,
                    label: "EVEN MATCH",
                    onTap: () => provider.castVote(match.id, "stronger_draw"),
                    icon: "⚖️",
                  ),
                ),
                const SizedBox(width: 8),
                // Away Team voting
                Expanded(
                  child: _buildVoteButton(
                    context,
                    label: match.awayShort,
                    onTap: () => provider.castVote(match.id, "stronger_away"),
                    logoUrl: match.logo2,
                  ),
                ),
              ],
            ),
          ] else ...[
            const Text(
              "Lineup Strength Sentiment Results",
              style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 16),
            _buildResultRow(
              title: "${match.team1.toUpperCase()} FANS",
              percentage: 64,
              color: const Color(0xFF00FF66),
              isVoted: userVote == "stronger_home",
              logoUrl: match.logo1,
            ),
            const SizedBox(height: 12),
            _buildResultRow(
              title: "⚖️ NEUTRAL OPINION",
              percentage: 52,
              color: AppTheme.amberGold,
              isVoted: userVote == "stronger_draw",
            ),
            const SizedBox(height: 12),
            _buildResultRow(
              title: "${match.team2.toUpperCase()} FANS",
              percentage: 36,
              color: AppTheme.coralOrange,
              isVoted: userVote == "stronger_away",
              logoUrl: match.logo2,
            ),
          ],
        ],
      ),
    );
  }

  Widget _buildVoteButton(
    BuildContext context, {
    required String label,
    required VoidCallback onTap,
    String? logoUrl,
    String? icon,
  }) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
        decoration: BoxDecoration(
          color: Colors.white.withOpacity(0.03),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Colors.white.withOpacity(0.08)),
        ),
        child: Column(
          children: [
            if (logoUrl != null)
              Image.network(logoUrl, height: 24, width: 24, errorBuilder: (c, o, s) => const Icon(Icons.shield, size: 24))
            else if (icon != null)
              Text(icon, style: const TextStyle(fontSize: 20)),
            const SizedBox(height: 8),
            Text(
              label,
              style: const TextStyle(fontSize: 8, fontWeight: FontWeight.black, letterSpacing: 0.5),
              textAlign: TextAlign.center,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildResultRow({
    required String title,
    required int percentage,
    required Color color,
    required bool isVoted,
    String? logoUrl,
  }) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.between,
          children: [
            Row(
              children: [
                if (logoUrl != null) ...[
                  Image.network(logoUrl, height: 14, width: 14, errorBuilder: (c, o, s) => const SizedBox()),
                  const SizedBox(width: 6),
                ],
                Text(
                  title,
                  style: const TextStyle(fontSize: 9, fontWeight: FontWeight.bold, color: AppTheme.textMuted),
                ),
              ],
            ),
            Text(
              "$percentage% CONFIDENT",
              style: TextStyle(fontSize: 9, fontWeight: FontWeight.black, color: color),
            ),
          ],
        ),
        const SizedBox(height: 6),
        ClipRRect(
          borderRadius: BorderRadius.circular(10),
          child: Container(
            height: 6,
            color: Colors.white.withOpacity(0.05),
            child: Align(
              alignment: Alignment.centerLeft,
              child: Container(
                width: double.infinity,
                margin: EdgeInsets.only(right: 300 * ((100 - percentage) / 100)),
                height: double.infinity,
                color: color,
              ),
            ),
          ),
        ),
        if (isVoted) ...[
          const SizedBox(height: 4),
          Text(
            "YOUR VOTE • STRONGER",
            style: TextStyle(fontSize: 7, fontWeight: FontWeight.bold, color: color),
          ),
        ],
      ],
    );
  }
}
