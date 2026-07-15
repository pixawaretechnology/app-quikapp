class CodemagicBuild {
  final String id;
  final String status;
  final DateTime createdAt;
  final DateTime? finishedAt;
  final int? duration;
  final String appName;
  final String themeColor;
  final String businessType;
  final List<BuildArtifact> artifacts;

  CodemagicBuild({
    required this.id,
    required this.status,
    required this.createdAt,
    this.finishedAt,
    this.duration,
    required this.appName,
    required this.themeColor,
    required this.businessType,
    required this.artifacts,
  });

  factory CodemagicBuild.fromJson(Map<String, dynamic> json) {
    // Extract env variables from Codemagic API payload if present
    final env = json['environment']?['variables'] ?? {};
    final appName = env['APP_NAME'] ?? 'Unnamed App';
    final themeColor = env['THEME_COLOR'] ?? '#3b82f6';
    final businessType = env['BUSINESS_TYPE'] ?? 'fashion';

    final artifactsList = (json['artifacts'] as List?)?.map((art) {
      return BuildArtifact.fromJson(art);
    }).toList() ?? [];

    return CodemagicBuild(
      id: json['_id'] ?? json['id'] ?? '',
      status: json['status'] ?? 'queued',
      createdAt: json['createdAt'] != null 
          ? DateTime.parse(json['createdAt']) 
          : DateTime.now(),
      finishedAt: json['finishedAt'] != null 
          ? DateTime.parse(json['finishedAt']) 
          : null,
      duration: json['duration'],
      appName: appName,
      themeColor: themeColor,
      businessType: businessType,
      artifacts: artifactsList,
    );
  }

  // Generate a mock build for presentation purposes when API config is omitted
  factory CodemagicBuild.mock({
    required String id,
    required String status,
    required String appName,
    required String themeColor,
    required String businessType,
    int? duration,
    List<BuildArtifact>? artifacts,
  }) {
    return CodemagicBuild(
      id: id,
      status: status,
      createdAt: DateTime.now().subtract(const Duration(minutes: 5)),
      finishedAt: status == 'finished' || status == 'failed' 
          ? DateTime.now() 
          : null,
      duration: duration,
      appName: appName,
      themeColor: themeColor,
      businessType: businessType,
      artifacts: artifacts ?? (status == 'finished' ? [
        BuildArtifact(
          name: '$appName Android Release.apk',
          type: 'apk',
          url: 'https://codemagic.io/artifacts/mock-download-apk',
        ),
        BuildArtifact(
          name: '$appName iOS App Store.ipa',
          type: 'ipa',
          url: 'https://codemagic.io/artifacts/mock-download-ipa',
        ),
        BuildArtifact(
          name: '$appName Web Build',
          type: 'web',
          url: 'https://freshmart-quikapp.web.app',
        ),
      ] : []),
    );
  }
}

class BuildArtifact {
  final String name;
  final String type; // 'apk', 'ipa', 'web', 'other'
  final String url;

  BuildArtifact({
    required this.name,
    required this.type,
    required this.url,
  });

  factory BuildArtifact.fromJson(Map<String, dynamic> json) {
    final name = json['name'] ?? 'Release Artifact';
    String type = 'other';
    if (name.endsWith('.apk') || name.contains('apk')) type = 'apk';
    else if (name.endsWith('.ipa') || name.contains('ipa')) type = 'ipa';
    else if (name.contains('web') || name.contains('html')) type = 'web';

    return BuildArtifact(
      name: name,
      type: type,
      url: json['url'] ?? '',
    );
  }
}
