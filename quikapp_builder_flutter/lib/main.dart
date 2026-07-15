import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'models/build_model.dart';
import 'screens/wizard_screen.dart';
import 'screens/dashboard_screen.dart';
import 'screens/chatbot_screen.dart';

void main() {
  runApp(const QuikAppBuilderApp());
}

class QuikAppBuilderApp extends StatelessWidget {
  const QuikAppBuilderApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'QuikApp Live Selfservice Builder',
      debugShowCheckedModeBanner: false,
      theme: ThemeData.light().copyWith(
        scaffoldBackgroundColor: const Color(0xFFF8FAFC), // Light Slate
        primaryColor: const Color(0xFFFF7300), // Orange
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFFFF7300),
          brightness: Brightness.light,
        ),
        textTheme: GoogleFonts.interTextTheme(
          ThemeData.light().textTheme,
        ),
      ),
      home: const MainLayoutShell(),
    );
  }
}

class MainLayoutShell extends StatefulWidget {
  const MainLayoutShell({super.key});

  @override
  State<MainLayoutShell> createState() => _MainLayoutShellState();
}

class _MainLayoutShellState extends State<MainLayoutShell> {
  int _activeTabIndex = 0; // 0 for Wizard, 1 for Builds Dashboard, 2 for AI Chatbot
  final List<CodemagicBuild> _activeBuilds = [];
  String _apiToken = 'MOCK_TOKEN';
  String _appId = '65f8abcd1234ef001a2b3c4d';
  String _currentBusinessType = 'grocery'; // Default synced business type

  void _handleNewBuildTriggered(CodemagicBuild newBuild, String token, String appId) {
    setState(() {
      _activeBuilds.insert(0, newBuild);
      _apiToken = token;
      _appId = appId;
      _currentBusinessType = newBuild.businessType;
      _activeTabIndex = 1; // Auto switch to Dashboard tab
    });
  }

  @override
  Widget build(BuildContext context) {
    const primaryColor = Color(0xFFFF7300);

    return Scaffold(
      body: Row(
        children: [
          // Sidebar Menu Layout (Responsive SaaS Style)
          Container(
            width: 250,
            decoration: const BoxDecoration(
              color: Color(0xFF1E293B), // Deep Slate Sidebar for branding contrast
              border: Border(right: BorderSide(color: Colors.white12)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Sidebar Header Brand
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(6),
                        decoration: BoxDecoration(
                          color: primaryColor,
                          borderRadius: BorderRadius.circular(8),
                        ),
                        child: const Icon(Icons.bolt, color: Colors.white, size: 20),
                      ),
                      const SizedBox(width: 10),
                      const Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'QuikApp OS',
                            style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16, color: Colors.white),
                          ),
                          Text(
                            'Codemagic Selfservice',
                            style: TextStyle(fontSize: 10, color: Colors.white38),
                          ),
                        ],
                      )
                    ],
                  ),
                ),
                const Divider(color: Colors.white12),
                const SizedBox(height: 10),

                // Navigation list
                _buildSidebarItem(
                  index: 0,
                  icon: Icons.rocket_launch_outlined,
                  title: 'Store Creator Wizard',
                ),
                _buildSidebarItem(
                  index: 1,
                  icon: Icons.dashboard_outlined,
                  title: 'Codemagic Builds',
                  badgeCount: _activeBuilds.where((b) => b.status == 'building').length,
                ),
                _buildSidebarItem(
                  index: 2,
                  icon: Icons.chat_bubble_outline_outlined,
                  title: 'Store AI Assistant',
                ),

                const Spacer(),
                Padding(
                  padding: const EdgeInsets.all(20.0),
                  child: Container(
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: Colors.white.withValues(alpha: 0.02),
                      borderRadius: BorderRadius.circular(8),
                      border: Border.all(color: Colors.white10),
                    ),
                    child: const Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Target Exports', style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.white70)),
                        SizedBox(height: 8),
                        Text('• HTML5 PWA Website', style: TextStyle(fontSize: 11, color: Colors.white38)),
                        Text('• Android Bundle (AAB)', style: TextStyle(fontSize: 11, color: Colors.white38)),
                        Text('• Apple Swift App (IPA)', style: TextStyle(fontSize: 11, color: Colors.white38)),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),

          // Main Workspace Dashboard
          Expanded(
            child: Scaffold(
              appBar: AppBar(
                backgroundColor: const Color(0xFFF8FAFC),
                elevation: 0,
                title: Text(
                  _activeTabIndex == 0 
                      ? 'Omnichannel Setup Wizard' 
                      : _activeTabIndex == 1 
                          ? 'Codemagic Build Pipelines' 
                          : 'Store AI Assistant',
                  style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 20, color: Colors.black87),
                ),
                actions: [
                  Center(
                    child: Container(
                      margin: const EdgeInsets.only(right: 20),
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(
                        color: Colors.black.withValues(alpha: 0.05),
                        borderRadius: BorderRadius.circular(20),
                        border: Border.all(color: Colors.black12),
                      ),
                      child: const Row(
                        children: [
                          Icon(Icons.shield_outlined, size: 14, color: Colors.blueAccent),
                          SizedBox(width: 4),
                          Text('Selfservice SDK', style: TextStyle(fontSize: 11, color: Colors.black87)),
                        ],
                      ),
                    ),
                  )
                ],
              ),
              body: IndexedStack(
                index: _activeTabIndex,
                children: [
                  WizardScreen(onBuildTriggered: _handleNewBuildTriggered),
                  DashboardScreen(
                    initialBuilds: _activeBuilds,
                    apiToken: _apiToken,
                    appId: _appId,
                  ),
                  ChatbotScreen(
                    businessType: _currentBusinessType,
                    themeColor: primaryColor,
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSidebarItem({
    required int index,
    required IconData icon,
    required String title,
    int badgeCount = 0,
  }) {
    final isSelected = _activeTabIndex == index;
    final primaryColor = const Color(0xFFFF7300);

    return GestureDetector(
      onTap: () {
        setState(() {
          _activeTabIndex = index;
        });
      },
      child: Container(
        margin: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(8),
          color: isSelected ? primaryColor.withValues(alpha: 0.15) : Colors.transparent,
          border: Border.all(
            color: isSelected ? primaryColor.withValues(alpha: 0.2) : Colors.transparent,
          ),
        ),
        child: Row(
          children: [
            Icon(icon, color: isSelected ? primaryColor : Colors.white54, size: 20),
            const SizedBox(width: 12),
            Expanded(
              child: Text(
                title,
                style: TextStyle(
                  color: isSelected ? Colors.white : Colors.white70,
                  fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                  fontSize: 13,
                ),
              ),
            ),
            if (badgeCount > 0)
              Container(
                padding: const EdgeInsets.all(4),
                decoration: BoxDecoration(color: primaryColor, shape: BoxShape.circle),
                child: Text(
                  badgeCount.toString(),
                  style: const TextStyle(color: Colors.white, fontSize: 9, fontWeight: FontWeight.bold),
                ),
              )
          ],
        ),
      ),
    );
  }
}
