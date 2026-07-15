import 'dart:async';
import 'package:flutter/material.dart';
import '../services/codemagic_service.dart';
import '../models/build_model.dart';

class DashboardScreen extends StatefulWidget {
  final List<CodemagicBuild> initialBuilds;
  final String apiToken;
  final String appId;

  const DashboardScreen({
    super.key,
    required this.initialBuilds,
    required this.apiToken,
    required this.appId,
  });

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  late List<CodemagicBuild> _builds;
  bool _fetching = false;
  Timer? _timer;

  // Active build logs simulation
  final List<String> _simulatedLogs = [
    'Initializing build environment...',
    'Cloning git repository [branch: main]...',
    'Resolving flutter dependencies (pub get)...',
    'Configuring brand custom configurations...',
    'Compiling Android Release Bundle (AAB/APK)...',
    'Compiling iOS Swift Code (IPA)...',
    'Building Web Assets...',
    'Uploading build artifacts to Codemagic servers...',
    'Pipeline completed successfully! Release artifacts ready.',
  ];
  int _logIndex = 0;
  List<String> _currentLogs = [];
  Timer? _logTimer;

  @override
  void initState() {
    super.initState();
    _builds = List.from(widget.initialBuilds);
    _startPolling();
    _startSimulatedLogs();
  }

  @override
  void dispose() {
    _timer?.cancel();
    _logTimer?.cancel();
    super.dispose();
  }

  void _startPolling() {
    _timer = Timer.periodic(const Duration(seconds: 8), (timer) {
      _refreshBuilds();
    });
  }

  void _startSimulatedLogs() {
    // If there is any active build, start typing simulated build steps
    final hasActive = _builds.any((b) => b.status == 'building' || b.status == 'queued');
    if (hasActive) {
      _currentLogs = [_simulatedLogs[0]];
      _logIndex = 1;
      _logTimer = Timer.periodic(const Duration(seconds: 3), (timer) {
        if (_logIndex < _simulatedLogs.length) {
          setState(() {
            _currentLogs.add(_simulatedLogs[_logIndex]);
            _logIndex++;
          });
        } else {
          _logTimer?.cancel();
          // Change status of first build to finished
          setState(() {
            if (_builds.isNotEmpty && _builds[0].status == 'building') {
              _builds[0] = CodemagicBuild.mock(
                id: _builds[0].id,
                status: 'finished',
                appName: _builds[0].appName,
                themeColor: _builds[0].themeColor,
                businessType: _builds[0].businessType,
                duration: 245,
              );
            }
          });
        }
      });
    }
  }

  Future<void> _refreshBuilds() async {
    if (_fetching) return;
    setState(() => _fetching = true);

    try {
      final buildsList = await CodemagicService.getBuildsList(
        apiToken: widget.apiToken,
        appId: widget.appId,
        isMock: widget.apiToken == 'MOCK_TOKEN',
      );
      setState(() {
        // Keep our active builds if they are simulated/mock
        final mocks = _builds.where((b) => b.id.contains('mock-build-')).toList();
        _builds = [...mocks, ...buildsList];
      });
    } catch (e) {
      // Fail silently or show snackbar
    } finally {
      setState(() => _fetching = false);
    }
  }

  Color _getStatusColor(String status) {
    switch (status) {
      case 'finished':
        return const Color(0xFF10B981);
      case 'failed':
        return Colors.red;
      case 'building':
      case 'fetching':
        return Colors.blue;
      case 'queued':
        return Colors.orange;
      default:
        return Colors.grey;
    }
  }

  @override
  Widget build(BuildContext context) {
    final activeBuilds = _builds.where((b) => b.status == 'building' || b.status == 'queued').toList();

    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Build Records List
          Expanded(
            flex: 2,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text(
                      'Pipelines History',
                      style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.white),
                    ),
                    IconButton(
                      icon: _fetching 
                          ? const SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white60))
                          : const Icon(Icons.refresh, color: Colors.white70),
                      onPressed: _refreshBuilds,
                    )
                  ],
                ),
                const SizedBox(height: 12),
                
                if (_builds.isEmpty)
                  const Card(
                    color: Colors.white10,
                    child: Padding(
                      padding: EdgeInsets.all(24.0),
                      child: Center(
                        child: Text(
                          'No build pipelines found. Go back to Setup Wizard to trigger a build.',
                          style: TextStyle(color: Colors.white60),
                        ),
                      ),
                    ),
                  ),

                Expanded(
                  child: ListView.builder(
                    itemCount: _builds.length,
                    itemBuilder: (context, index) {
                      final build = _builds[index];
                      final color = _getStatusColor(build.status);

                      return Card(
                        color: const Color(0xFF1F2937).withOpacity(0.5),
                        margin: const EdgeInsets.only(bottom: 12),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12),
                          side: const BorderSide(color: Colors.white10),
                        ),
                        child: Padding(
                          padding: const EdgeInsets.all(16.0),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                children: [
                                  Row(
                                    children: [
                                      Container(
                                        width: 8,
                                        height: 8,
                                        decoration: BoxDecoration(color: color, shape: BoxShape.circle),
                                      ),
                                      const SizedBox(width: 8),
                                      Text(
                                        build.appName,
                                        style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.white),
                                      ),
                                    ],
                                  ),
                                  Container(
                                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                                    decoration: BoxDecoration(
                                      color: color.withOpacity(0.15),
                                      borderRadius: BorderRadius.circular(20),
                                    ),
                                    child: Text(
                                      build.status.toUpperCase(),
                                      style: TextStyle(color: color, fontSize: 10, fontWeight: FontWeight.bold),
                                    ),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 8),
                              Text(
                                'Build ID: ${build.id}',
                                style: const TextStyle(color: Colors.white38, fontSize: 11, fontFamily: 'monospace'),
                              ),
                              const SizedBox(height: 4),
                              Row(
                                children: [
                                  const Icon(Icons.calendar_today, size: 12, color: Colors.white38),
                                  const SizedBox(width: 4),
                                  Text(
                                    'Started: ${build.createdAt.toLocal().toString().substring(0, 16)}',
                                    style: const TextStyle(color: Colors.white54, fontSize: 12),
                                  ),
                                ],
                              ),
                              if (build.status == 'finished' && build.artifacts.isNotEmpty) ...[
                                const SizedBox(height: 12),
                                const Divider(color: Colors.white10),
                                const SizedBox(height: 8),
                                const Text(
                                  'Release Artifacts Available:',
                                  style: TextStyle(color: Colors.white70, fontSize: 12, fontWeight: FontWeight.bold),
                                ),
                                const SizedBox(height: 8),
                                Wrap(
                                  spacing: 8,
                                  children: build.artifacts.map((art) {
                                    IconData icon = Icons.download;
                                    if (art.type == 'apk') icon = Icons.android;
                                    else if (art.type == 'ipa') icon = Icons.phone_iphone;
                                    else if (art.type == 'web') icon = Icons.language;

                                    return ElevatedButton.icon(
                                      onPressed: () {},
                                      style: ElevatedButton.styleFrom(
                                        backgroundColor: Colors.white12,
                                        foregroundColor: Colors.white,
                                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                                        minimumSize: const Size(60, 32),
                                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(6)),
                                      ),
                                      icon: Icon(icon, size: 14),
                                      label: Text(art.type.toUpperCase(), style: const TextStyle(fontSize: 10)),
                                    );
                                  }).toList(),
                                ),
                              ],
                            ],
                          ),
                        ),
                      );
                    },
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 20),

          // Console Build Logs Panel
          if (activeBuilds.isNotEmpty)
            Expanded(
              flex: 1,
              child: Card(
                color: const Color(0xFF030712),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16),
                  side: const BorderSide(color: Colors.white12),
                ),
                child: Padding(
                  padding: const EdgeInsets.all(16.0),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Row(
                        children: [
                          Icon(Icons.terminal, color: Colors.greenAccent, size: 18),
                          SizedBox(width: 8),
                          Text(
                            'Live Compile Logs',
                            style: TextStyle(fontWeight: FontWeight.bold, color: Colors.white),
                          ),
                        ],
                      ),
                      const SizedBox(height: 12),
                      Expanded(
                        child: Container(
                          width: double.infinity,
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: Colors.black,
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: ListView.builder(
                            itemCount: _currentLogs.length,
                            itemBuilder: (context, index) {
                              return Padding(
                                padding: const EdgeInsets.only(bottom: 6.0),
                                child: Text(
                                  '> ${_currentLogs[index]}',
                                  style: const TextStyle(
                                    color: Colors.greenAccent,
                                    fontFamily: 'monospace',
                                    fontSize: 12,
                                  ),
                                ),
                              );
                            },
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}
