import 'package:flutter/material.dart';
import '../models/match.dart';
import '../theme/app_theme.dart';
import '../screens/stands_screen.dart';

/// HalfTimeTimelineCard widget displaying the active stands selection inside timeline events
class HalfTimeTimelineCard extends StatelessWidget {
  final Match match;
  final TimelineEvent event;

  const HalfTimeTimelineCard({
    Key? key,
    required this.match,
    required this.event,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 24),
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: AppTheme.surface,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: AppTheme.amberGold.withOpacity(0.3)),
        boxShadow: [
          BoxShadow(
            color: AppTheme.amberGold.withOpacity(0.05),
            blurRadius: 20,
            spreadRadius: 2,
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.between,
            children: [
              Text(
                event.time,
                style: const TextStyle(
                  color: AppTheme.amberGold,
                  fontWeight: FontWeight.black,
                  fontSize: 12,
                  letterSpacing: 1.5,
                ),
              ),
              const Text("⏳", style: TextStyle(fontSize: 16)),
            ],
          ),
          const SizedBox(height: 6),
          const Text(
            "Half Time Stands Active",
            style: TextStyle(
              fontSize: 18,
              fontWeight: FontWeight.black,
              letterSpacing: 0.5,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            event.detail,
            style: const TextStyle(
              fontSize: 12,
              color: AppTheme.textMuted,
              height: 1.4,
            ),
          ),
          const SizedBox(height: 16),
          // Separator line
          Container(
            height: 1,
            color: Colors.white.withOpacity(0.05),
          ),
          const SizedBox(height: 12),
          Row(
            mainAxisAlignment: MainAxisAlignment.between,
            children: [
              const Text(
                "JOIN STAND",
                style: TextStyle(fontSize: 9, fontWeight: FontWeight.black, letterSpacing: 1.5),
              ),
              Row(
                children: [
                  Container(
                    width: 6,
                    height: 6,
                    decoration: const BoxDecoration(
                      color: AppTheme.amberGold,
                      shape: BoxShape.circle,
                    ),
                  ),
                  const SizedBox(width: 6),
                  const Text(
                    "12.4K FANS ACTIVE",
                    style: TextStyle(fontSize: 9, fontWeight: FontWeight.black, color: AppTheme.textMuted),
                  ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 16),
          Row(
            children: [
              // Home Team Stand Button
              Expanded(
                child: GestureDetector(
                  onTap: () => Navigator.push(
                    context,
                    MaterialPageRoute(builder: (context) => const StandsScreen()),
                  ),
                  child: Container(
                    padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
                    decoration: BoxDecoration(
                      color: AppTheme.primaryTeal.withOpacity(0.08),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: AppTheme.primaryTeal.withOpacity(0.3)),
                    ),
                    child: Column(
                      children: [
                        const Icon(Icons.mic, color: AppTheme.primaryTeal, size: 20),
                        const SizedBox(height: 6),
                        Text(
                          "← JOIN ${match.homeShort}",
                          style: const TextStyle(
                            fontSize: 10,
                            fontWeight: FontWeight.black,
                            color: AppTheme.primaryTeal,
                          ),
                          textAlign: TextAlign.center,
                        ),
                      ],
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 12),
              // Away Team Stand Button
              Expanded(
                child: GestureDetector(
                  onTap: () => Navigator.push(
                    context,
                    MaterialPageRoute(builder: (context) => const StandsScreen()),
                  ),
                  child: Container(
                    padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
                    decoration: BoxDecoration(
                      color: AppTheme.coralOrange.withOpacity(0.08),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: AppTheme.coralOrange.withOpacity(0.3)),
                    ),
                    child: Column(
                      children: [
                        const Icon(Icons.mic, color: AppTheme.coralOrange, size: 20),
                        const SizedBox(height: 6),
                        Text(
                          "JOIN ${match.awayShort} →",
                          style: const TextStyle(
                            fontSize: 10,
                            fontWeight: FontWeight.black,
                            color: AppTheme.coralOrange,
                          ),
                          textAlign: TextAlign.center,
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
