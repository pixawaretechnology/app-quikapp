import 'package:flutter/material.dart';
import '../services/codemagic_service.dart';
import '../models/build_model.dart';
import '../widgets/phone_simulator.dart';

class WizardScreen extends StatefulWidget {
  final Function(CodemagicBuild, String token, String appId) onBuildTriggered;

  const WizardScreen({super.key, required this.onBuildTriggered});

  @override
  State<WizardScreen> createState() => _WizardScreenState();
}

class _WizardScreenState extends State<WizardScreen> {
  final _formKey = GlobalKey<FormState>();

  // Config States
  String _appName = 'FreshMart';
  String _packageName = 'com.quikapp.freshmart';
  String _businessType = 'grocery';
  Color _themeColor = const Color(0xFF10B981);
  double _borderRadius = 8.0;

  // Codemagic Credentials
  final _apiTokenController = TextEditingController(text: 'MOCK_TOKEN');
  final _appIdController = TextEditingController(text: '65f8abcd1234ef001a2b3c4d');
  final _workflowIdController = TextEditingController(text: 'release-workflow-id');

  bool _loading = false;
  String? _errorMessage;

  // Helper colors
  final List<Color> _presetColors = [
    const Color(0xFFEC4899), // Pink (Fashion)
    const Color(0xFF10B981), // Emerald (Grocery)
    const Color(0xFFF97316), // Orange (Cafe)
    const Color(0xFF3B82F6), // Blue (Electronics)
    const Color(0xFF6366F1), // Indigo
  ];

  @override
  void dispose() {
    _apiTokenController.dispose();
    _appIdController.dispose();
    _workflowIdController.dispose();
    super.dispose();
  }

  void _triggerBuild() async {
    if (!_formKey.currentState!.validate()) return;
    _formKey.currentState!.save();

    setState(() {
      _loading = true;
      _errorMessage = null;
    });

    try {
      final colorHex = '#${_themeColor.value.toRadixString(16).substring(2)}';
      final build = await CodemagicService.triggerBuild(
        apiToken: _apiTokenController.text,
        appId: _appIdController.text,
        workflowId: _workflowIdController.text,
        appName: _appName,
        themeColor: colorHex,
        businessType: _businessType,
        isMock: _apiTokenController.text == 'MOCK_TOKEN',
      );

      widget.onBuildTriggered(
        build,
        _apiTokenController.text,
        _appIdController.text,
      );

      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text('Build triggered successfully! Build ID: ${build.id}'),
          backgroundColor: const Color(0xFF10B981),
        ),
      );
    } catch (e) {
      setState(() {
        _errorMessage = e.toString().replaceAll('Exception: ', '');
      });
    } finally {
      setState(() {
        _loading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(16.0),
      child: Form(
        key: _formKey,
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Customization Options Form
            Expanded(
              flex: 3,
              child: Card(
                color: const Color(0xFF111827).withOpacity(0.7),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16),
                  side: const BorderSide(color: Colors.white10),
                ),
                child: Padding(
                  padding: const EdgeInsets.all(24.0),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        'Customize Store Template',
                        style: TextStyle(
                          fontSize: 20,
                          fontWeight: FontWeight.bold,
                          color: Colors.white,
                        ),
                      ),
                      const SizedBox(height: 16),
                      if (_errorMessage != null) ...[
                        Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: Colors.red.withOpacity(0.1),
                            border: Border.all(color: Colors.red.withOpacity(0.3)),
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: Row(
                            children: [
                              const Icon(Icons.error_outline, color: Colors.red),
                              const SizedBox(width: 8),
                              Expanded(
                                child: Text(
                                  _errorMessage!,
                                  style: const TextStyle(color: Colors.redAccent, fontSize: 13),
                                ),
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(height: 16),
                      ],

                      // Form Fields
                      TextFormField(
                        initialValue: _appName,
                        decoration: const InputDecoration(
                          labelText: 'App / Brand Name',
                          labelStyle: TextStyle(color: Colors.white60),
                          enabledBorder: UnderlineInputBorder(borderSide: BorderSide(color: Colors.white12)),
                          focusedBorder: UnderlineInputBorder(borderSide: BorderSide(color: Color(0xFF3B82F6))),
                        ),
                        style: const TextStyle(color: Colors.white),
                        validator: (v) => v!.isEmpty ? 'Field required' : null,
                        onSaved: (v) => _appName = v!,
                        onChanged: (v) => setState(() => _appName = v),
                      ),
                      const SizedBox(height: 12),

                      TextFormField(
                        initialValue: _packageName,
                        decoration: const InputDecoration(
                          labelText: 'Package ID (e.g. com.store.app)',
                          labelStyle: TextStyle(color: Colors.white60),
                          enabledBorder: UnderlineInputBorder(borderSide: BorderSide(color: Colors.white12)),
                          focusedBorder: UnderlineInputBorder(borderSide: BorderSide(color: Color(0xFF3B82F6))),
                        ),
                        style: const TextStyle(color: Colors.white),
                        validator: (v) => v!.isEmpty ? 'Field required' : null,
                        onSaved: (v) => _packageName = v!,
                      ),
                      const SizedBox(height: 16),

                      // Business Type Dropdown
                      DropdownButtonFormField<String>(
                        value: _businessType,
                        dropdownColor: const Color(0xFF1F2937),
                        decoration: const InputDecoration(
                          labelText: 'Business Vertical',
                          labelStyle: TextStyle(color: Colors.white60),
                          enabledBorder: UnderlineInputBorder(borderSide: BorderSide(color: Colors.white12)),
                        ),
                        style: const TextStyle(color: Colors.white),
                        items: const [
                          DropdownMenuItem(value: 'fashion', child: Text('Fashion & Boutique 🧥')),
                          DropdownMenuItem(value: 'grocery', child: Text('Grocery & Mart 🥑')),
                          DropdownMenuItem(value: 'restaurant', child: Text('Cafe & Restaurant 🍔')),
                          DropdownMenuItem(value: 'electronics', child: Text('Electronics & Gadgets 🎧')),
                        ],
                        onChanged: (v) {
                          setState(() {
                            _businessType = v!;
                            // Automatically align colors if preset
                            if (v == 'fashion') _themeColor = _presetColors[0];
                            else if (v == 'grocery') _themeColor = _presetColors[1];
                            else if (v == 'restaurant') _themeColor = _presetColors[2];
                            else if (v == 'electronics') _themeColor = _presetColors[3];
                          });
                        },
                      ),
                      const SizedBox(height: 20),

                      // Theme color configuration
                      const Text(
                        'Primary Accent Theme Color',
                        style: TextStyle(color: Colors.white70, fontSize: 13),
                      ),
                      const SizedBox(height: 8),
                      Row(
                        children: _presetColors.map((color) {
                          final isSelected = _themeColor.value == color.value;
                          return GestureDetector(
                            onTap: () => setState(() => _themeColor = color),
                            child: Container(
                              margin: const EdgeInsets.only(right: 12),
                              width: 32,
                              height: 32,
                              decoration: BoxDecoration(
                                color: color,
                                shape: BoxShape.circle,
                                border: isSelected 
                                    ? Border.all(color: Colors.white, width: 2) 
                                    : Border.all(color: Colors.transparent),
                              ),
                              child: isSelected 
                                  ? const Icon(Icons.check, size: 16, color: Colors.white) 
                                  : null,
                            ),
                          );
                        }).toList(),
                      ),
                      const SizedBox(height: 20),

                      // Corner Radius Slider
                      Text(
                        'Corner Radius: ${_borderRadius.toInt()}px',
                        style: const TextStyle(color: Colors.white70, fontSize: 13),
                      ),
                      Slider(
                        value: _borderRadius,
                        min: 0,
                        max: 24,
                        activeColor: _themeColor,
                        inactiveColor: Colors.white12,
                        onChanged: (val) => setState(() => _borderRadius = val),
                      ),
                      const SizedBox(height: 24),

                      const Divider(color: Colors.white10),
                      const SizedBox(height: 16),
                      const Text(
                        'Codemagic Integration API Settings',
                        style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white),
                      ),
                      const SizedBox(height: 12),

                      TextFormField(
                        controller: _apiTokenController,
                        decoration: const InputDecoration(
                          labelText: 'Codemagic API Key / Access Token',
                          labelStyle: TextStyle(color: Colors.white60),
                          helperText: 'Use default "MOCK_TOKEN" to run a local sandbox simulation',
                          helperStyle: TextStyle(color: Colors.white38),
                          enabledBorder: UnderlineInputBorder(borderSide: BorderSide(color: Colors.white12)),
                        ),
                        obscureText: _apiTokenController.text != 'MOCK_TOKEN',
                        style: const TextStyle(color: Colors.white, fontFamily: 'monospace'),
                        validator: (v) => v!.isEmpty ? 'Field required' : null,
                      ),
                      const SizedBox(height: 12),

                      TextFormField(
                        controller: _appIdController,
                        decoration: const InputDecoration(
                          labelText: 'Codemagic App ID',
                          labelStyle: TextStyle(color: Colors.white60),
                          enabledBorder: UnderlineInputBorder(borderSide: BorderSide(color: Colors.white12)),
                        ),
                        style: const TextStyle(color: Colors.white, fontFamily: 'monospace'),
                        validator: (v) => v!.isEmpty ? 'Field required' : null,
                      ),
                      const SizedBox(height: 12),

                      TextFormField(
                        controller: _workflowIdController,
                        decoration: const InputDecoration(
                          labelText: 'Codemagic Build Workflow ID',
                          labelStyle: TextStyle(color: Colors.white60),
                          enabledBorder: UnderlineInputBorder(borderSide: BorderSide(color: Colors.white12)),
                        ),
                        style: const TextStyle(color: Colors.white, fontFamily: 'monospace'),
                        validator: (v) => v!.isEmpty ? 'Field required' : null,
                      ),
                      const SizedBox(height: 24),

                      SizedBox(
                        width: double.infinity,
                        height: 48,
                        child: ElevatedButton(
                          onPressed: _loading ? null : _triggerBuild,
                          style: ElevatedButton.styleFrom(
                            backgroundColor: _themeColor,
                            foregroundColor: Colors.white,
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                          ),
                          child: _loading
                              ? const SizedBox(
                                  height: 20,
                                  width: 20,
                                  child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2),
                                )
                              : const Row(
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  children: [
                                    Icon(Icons.bolt),
                                    SizedBox(width: 8),
                                    Text('Kickoff Codemagic Build Pipelines', style: TextStyle(fontWeight: FontWeight.bold)),
                                  ],
                                ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
            const SizedBox(width: 20),

            // Live App Preview Column
            Expanded(
              flex: 2,
              child: Column(
                children: [
                  const Text(
                    'LIVE STORE PREVIEW',
                    style: TextStyle(
                      color: Colors.white60,
                      fontWeight: FontWeight.bold,
                      fontSize: 12,
                      letterSpacing: 1.5,
                    ),
                  ),
                  const SizedBox(height: 12),
                  PhoneSimulator(
                    appName: _appName,
                    themeColor: _themeColor,
                    businessType: _businessType,
                    borderRadius: _borderRadius,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
