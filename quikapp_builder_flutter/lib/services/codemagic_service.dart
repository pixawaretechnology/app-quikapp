import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/build_model.dart';

class CodemagicService {
  static const String baseUrl = 'https://api.codemagic.io';

  // Trigger a build on Codemagic
  static Future<CodemagicBuild> triggerBuild({
    required String apiToken,
    required String appId,
    required String workflowId,
    required String appName,
    required String themeColor,
    required String businessType,
    bool isMock = false,
  }) async {
    if (isMock || apiToken.isEmpty || apiToken == 'MOCK_TOKEN') {
      // Return a simulated build starting immediately
      await Future.delayed(const Duration(milliseconds: 800));
      return CodemagicBuild.mock(
        id: 'mock-build-${DateTime.now().millisecondsSinceEpoch}',
        status: 'building',
        appName: appName,
        themeColor: themeColor,
        businessType: businessType,
      );
    }

    final url = Uri.parse('$baseUrl/builds');
    final response = await http.post(
      url,
      headers: {
        'Content-Type': 'application/json',
        'x-auth-token': apiToken,
      },
      body: jsonEncode({
        'appId': appId,
        'workflowId': workflowId,
        'branch': 'main',
        'environment': {
          'variables': {
            'APP_NAME': appName,
            'THEME_COLOR': themeColor,
            'BUSINESS_TYPE': businessType,
          }
        }
      }),
    );

    if (response.statusCode == 200 || response.statusCode == 201) {
      final data = jsonDecode(response.body);
      return CodemagicBuild.fromJson(data);
    } else {
      throw Exception('Failed to trigger build: ${response.body}');
    }
  }

  // Fetch status of a single build
  static Future<CodemagicBuild> getBuildStatus({
    required String apiToken,
    required String buildId,
    bool isMock = false,
    String? appName,
    String? themeColor,
    String? businessType,
  }) async {
    if (isMock || apiToken.isEmpty || apiToken == 'MOCK_TOKEN') {
      await Future.delayed(const Duration(milliseconds: 500));
      // Simulate build progress
      return CodemagicBuild.mock(
        id: buildId,
        status: 'finished', // Simulates completion upon fetch
        appName: appName ?? 'FreshMart',
        themeColor: themeColor ?? '#10b981',
        businessType: businessType ?? 'grocery',
        duration: 345,
      );
    }

    final url = Uri.parse('$baseUrl/builds/$buildId');
    final response = await http.get(
      url,
      headers: {
        'x-auth-token': apiToken,
      },
    );

    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return CodemagicBuild.fromJson(data['build'] ?? data);
    } else {
      throw Exception('Failed to fetch build status: ${response.body}');
    }
  }

  // Fetch list of builds for an app
  static Future<List<CodemagicBuild>> getBuildsList({
    required String apiToken,
    required String appId,
    bool isMock = false,
  }) async {
    if (isMock || apiToken.isEmpty || apiToken == 'MOCK_TOKEN') {
      await Future.delayed(const Duration(milliseconds: 600));
      return [
        CodemagicBuild.mock(
          id: 'mock-build-1',
          status: 'finished',
          appName: 'Moda Boutique',
          themeColor: '#ec4899',
          businessType: 'fashion',
          duration: 312,
        ),
        CodemagicBuild.mock(
          id: 'mock-build-2',
          status: 'failed',
          appName: 'VibeTech',
          themeColor: '#3b82f6',
          businessType: 'electronics',
          duration: 120,
        ),
      ];
    }

    final url = Uri.parse('$baseUrl/builds?appId=$appId');
    final response = await http.get(
      url,
      headers: {
        'x-auth-token': apiToken,
      },
    );

    if (response.statusCode == 200) {
      final Map<String, dynamic> data = jsonDecode(response.body);
      final List builds = data['builds'] ?? [];
      return builds.map((b) => CodemagicBuild.fromJson(b)).toList();
    } else {
      throw Exception('Failed to fetch builds list: ${response.body}');
    }
  }
}
