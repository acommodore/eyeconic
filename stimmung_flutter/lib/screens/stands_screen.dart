import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/match_provider.dart';
import '../theme/app_theme.dart';

/// StandsScreen displaying Featured Stand, Live Stands, and FAB to Push Agenda
class StandsScreen extends StatefulWidget {
  const StandsScreen({Key? key}) : super(key: key);

  @override
  State<StandsScreen> createState() => _StandsScreenState();
}

class _StandsScreenState extends State<StandsScreen> {
  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<MatchProvider>(context);
    final customAgendas = provider.customAgendas;

    // Hardcoded mock live stands (mirroring stands/page.tsx)
    final mockLiveStands = [
      {"id": "1", "title": "Liverpool post-match: Salah MVP debate", "listeners": "5.2K", "host": "LFCFanTV", "bg": "https://images.unsplash.com/photo-1518605368461-1ee12523b1c4?q=80&w=1000"},
      {"id": "2", "title": "VAR controversy: Every big call discussed", "listeners": "3.1K", "host": "TheRef", "bg": "https://images.unsplash.com/photo-1552318965-6e6be7484ada?q=80&w=1000"},
      {"id": "3", "title": "Transfer Rumors: Mbappe to Madrid?", "listeners": "1.8K", "host": "MadridistaHQ", "bg": "https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=1000"},
      {"id": "4", "title": "Serie A Title Race: Inter's dominance", "listeners": "950", "host": "CalcioTalk", "bg": "https://images.unsplash.com/photo-1574629810360-7efbb1925846?q=80&w=1000"},
    ];

    // Merge custom agendas pushed by user at the beginning of the list
    final allStands = [...customAgendas, ...mockLiveStands];

    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: Colors.white),
          onPressed: () => Navigator.pop(context),
        ),
        title: const Text(
          "THE STANDS",
          style: TextStyle(fontSize: 12, fontWeight: FontWeight.black, letterSpacing: 1.5),
        ),
        centerTitle: true,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // HERO Featured stand banner
            _buildHeroFeaturedCard(context),
            const SizedBox(height: 32),
            
            // Header Live Stands
            const Row(
              children: [
                Icon(Icons.whatshot, color: AppTheme.coralOrange, size: 20),
                SizedBox(width: 8),
                Text(
                  "LIVE STANDS",
                  style: TextStyle(fontSize: 12, fontWeight: FontWeight.black, letterSpacing: 1.0),
                ),
              ],
            ),
            const SizedBox(height: 16),

            // Horizontal scrolling live stands list with hidden scrollbar
            SizedBox(
              height: 170,
              child: ScrollConfiguration(
                behavior: const ScrollBehavior().copyWith(scrollbars: false), // Hide scrollbar
                child: ListView.builder(
                  scrollDirection: Axis.horizontal,
                  itemCount: allStands.length,
                  itemBuilder: (context, idx) {
                    final stand = allStands[idx];
                    return _buildLiveStandCard(
                      title: stand['title'] as String,
                      listeners: stand['listeners'] as String,
                      host: stand['host'] as String,
                      bgUrl: stand['bg'] as String,
                    );
                  },
                ),
              ),
            ),
            const SizedBox(height: 32),

            // Scheduled stands section
            const Row(
              children: [
                Icon(Icons.calendar_today, color: AppTheme.amberGold, size: 18),
                SizedBox(width: 8),
                Text(
                  "SCHEDULED TODAY",
                  style: TextStyle(fontSize: 12, fontWeight: FontWeight.black, letterSpacing: 1.0),
                ),
              ],
            ),
            const SizedBox(height: 16),
            _buildScheduledItem("19:00", "UCL Semi-final Preview", "In 2h 15m"),
            _buildScheduledItem("20:30", "Transfer Deadline Talk", "In 3h 45m"),
            _buildScheduledItem("22:00", "La Liga Title Race", "In 5h 15m"),
          ],
        ),
      ),
      // Floating action button styled like X's layout
      floatingActionButton: FloatingActionButton(
        backgroundColor: AppTheme.primaryCyan,
        foregroundColor: Colors.black,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        child: const Icon(Icons.plus_one_outlined),
        onPressed: () => _showPushAgendaBottomSheet(context, provider),
      ),
    );
  }

  Widget _buildHeroFeaturedCard(BuildContext context) {
    return Container(
      height: 180,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(24),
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
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                decoration: BoxDecoration(
                  color: AppTheme.coralOrange.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: AppTheme.coralOrange.withOpacity(0.3)),
                ),
                child: const Row(
                  children: [
                    Icon(Icons.radio, color: AppTheme.coralOrange, size: 10),
                    SizedBox(width: 4),
                    Text("ON AIR", style: TextStyle(fontSize: 8, color: AppTheme.coralOrange, fontWeight: FontWeight.bold)),
                  ],
                ),
              ),
              const Text("🎙️ 12.4K listening", style: TextStyle(fontSize: 9, color: AppTheme.textMuted)),
            ],
          ),
          const Text(
            "Arsenal vs Man City:\nTitle Decider Debate",
            style: TextStyle(fontSize: 20, fontWeight: FontWeight.black, height: 1.2),
          ),
          ElevatedButton(
            style: ElevatedButton.styleFrom(
              backgroundColor: AppTheme.primaryCyan,
              foregroundColor: Colors.black,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            ),
            onPressed: () {},
            child: const Text("JOIN", style: TextStyle(fontSize: 10, fontWeight: FontWeight.black)),
          ),
        ],
      ),
    );
  }

  Widget _buildLiveStandCard({
    required String title,
    required String listeners,
    required String host,
    required String bgUrl,
  }) {
    return Container(
      width: 220,
      margin: const EdgeInsets.only(right: 12),
      decoration: BoxDecoration(
        color: AppTheme.surface,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.white.withOpacity(0.05)),
      ),
      padding: const EdgeInsets.all(12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.between,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.between,
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                decoration: BoxDecoration(
                  color: AppTheme.coralOrange.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(8),
                ),
                child: const Text("LIVE", style: TextStyle(fontSize: 7, color: AppTheme.coralOrange, fontWeight: FontWeight.bold)),
              ),
              Text("👥 $listeners", style: const TextStyle(fontSize: 8, color: AppTheme.textMuted)),
            ],
          ),
          const SizedBox(height: 8),
          Text(
            title,
            style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, height: 1.3),
            maxLines: 3,
            overflow: TextOverflow.ellipsis,
          ),
          const Divider(height: 16),
          Row(
            mainAxisAlignment: MainAxisAlignment.between,
            children: [
              Text(
                "BY @$host",
                style: const TextStyle(fontSize: 8, fontWeight: FontWeight.bold, color: AppTheme.textMuted),
              ),
              const Text(
                "JOIN",
                style: TextStyle(fontSize: 8, fontWeight: FontWeight.black, color: AppTheme.primaryTeal),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildScheduledItem(String time, String title, String relativeTime) {
    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppTheme.surface,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.white.withOpacity(0.04)),
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
            decoration: BoxDecoration(
              color: Colors.black,
              borderRadius: BorderRadius.circular(10),
            ),
            child: Text(time, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: AppTheme.textMuted)),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold)),
                const SizedBox(height: 4),
                Text(relativeTime, style: const TextStyle(fontSize: 9, color: AppTheme.amberGold, fontWeight: FontWeight.bold)),
              ],
            ),
          ),
          const Icon(Icons.notifications_none_outlined, size: 18, color: AppTheme.textMuted),
        ],
      ),
    );
  }

  // Bottom sheet pop-up styled like Push Agenda form
  void _showPushAgendaBottomSheet(BuildContext context, MatchProvider provider) {
    final titleController = TextEditingController();
    
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppTheme.surface,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(28))),
      builder: (context) {
        return Padding(
          padding: EdgeInsets.only(
            bottom: MediaQuery.of(context).viewInsets.bottom + 20,
            left: 20,
            right: 20,
            top: 20,
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.between,
                children: [
                  const Text(
                    "PUSH AGENDA",
                    style: TextStyle(fontSize: 12, fontWeight: FontWeight.black, letterSpacing: 1.5),
                  ),
                  IconButton(
                    icon: const Icon(Icons.close, color: AppTheme.textMuted),
                    onPressed: () => Navigator.pop(context),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              TextField(
                controller: titleController,
                maxLines: 3,
                style: const TextStyle(fontSize: 14, color: Colors.white),
                decoration: InputDecoration(
                  hintText: "What debate are we starting today?",
                  hintStyle: const TextStyle(color: AppTheme.textMuted),
                  filled: true,
                  fillColor: Colors.white.withOpacity(0.03),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(16),
                    borderSide: BorderSide(color: Colors.white.withOpacity(0.08)),
                  ),
                  focusedBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(16),
                    borderSide: const BorderSide(color: AppTheme.primaryCyan),
                  ),
                ),
              ),
              const SizedBox(height: 24),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  style: ElevatedButton.styleFrom(
                    backgroundColor: AppTheme.primaryCyan,
                    foregroundColor: Colors.black,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                    padding: const EdgeInsets.symmetric(vertical: 16),
                  ),
                  onPressed: () {
                    final title = titleController.text.trim();
                    if (title.isNotEmpty) {
                      provider.pushAgenda(
                        title, 
                        50, 
                        {"team1": "CHE", "team2": "ARS"}
                      );
                      Navigator.pop(context);
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(
                          content: Text("Agenda pushed successfully! Stand is live."),
                          backgroundColor: AppTheme.primaryTeal,
                        ),
                      );
                    }
                  },
                  child: const Text(
                    "PUSH AGENDA",
                    style: TextStyle(fontSize: 12, fontWeight: FontWeight.black, letterSpacing: 1.0),
                  ),
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}
