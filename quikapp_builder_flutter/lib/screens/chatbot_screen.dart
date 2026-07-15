import 'package:flutter/material.dart';

class ChatbotScreen extends StatefulWidget {
  final String businessType;
  final Color themeColor;

  const ChatbotScreen({
    super.key,
    required this.businessType,
    required this.themeColor,
  });

  @override
  State<ChatbotScreen> createState() => _ChatbotScreenState();
}

class _ChatbotScreenState extends State<ChatbotScreen> {
  final List<Map<String, dynamic>> _messages = [];
  final TextEditingController _controller = TextEditingController();
  final ScrollController _scrollController = ScrollController();
  bool _typing = false;

  // Local products database synced from businessType
  List<Map<String, String>> _syncedCatalog = [];

  @override
  void initState() {
    super.initState();
    _initializeCatalog();
    // Add welcome message
    _messages.add({
      'text': 'Hello! I am your store assistant. How can I help you find products or resolve issues today?',
      'isUser': false,
    });
  }

  void _initializeCatalog() {
    if (widget.businessType == 'fashion') {
      _syncedCatalog = [
        {'name': 'Classic Leather Jacket', 'price': '₹4,999', 'category': 'Outerwear', 'stock': '45'},
        {'name': 'Minimalist Gold Necklace', 'price': '₹2,499', 'category': 'Jewelry', 'stock': '120'},
        {'name': 'Summer Linen Dress', 'price': '₹1,899', 'category': 'Dresses', 'stock': '12'},
        {'name': 'Retro Canvas Sneakers', 'price': '₹1,599', 'category': 'Footwear', 'stock': '85'},
      ];
    } else if (widget.businessType == 'grocery') {
      _syncedCatalog = [
        {'name': 'Organic Avocados', 'price': '₹180', 'category': 'Fresh Produce', 'stock': '200'},
        {'name': 'Sourdough Bread', 'price': '₹90', 'category': 'Bakery', 'stock': '35'},
        {'name': 'Olive Oil', 'price': '₹850', 'category': 'Pantry', 'stock': '60'},
        {'name': 'Greek Yogurt', 'price': '₹140', 'category': 'Dairy', 'stock': '8'},
      ];
    } else if (widget.businessType == 'restaurant') {
      _syncedCatalog = [
        {'name': 'Cheeseburger', 'price': '₹299', 'category': 'Mains', 'stock': '150'},
        {'name': 'Truffle Fries', 'price': '₹189', 'category': 'Appetizers', 'stock': '180'},
        {'name': 'Vanilla Latte', 'price': '₹149', 'category': 'Beverages', 'stock': '250'},
        {'name': 'Cheesecake', 'price': '₹220', 'category': 'Desserts', 'stock': '20'},
      ];
    } else {
      _syncedCatalog = [
        {'name': 'Headphones', 'price': '₹8,999', 'category': 'Audio', 'stock': '30'},
        {'name': 'Fitness Band', 'price': '₹2,499', 'category': 'Wearables', 'stock': '95'},
        {'name': 'Wireless Charger', 'price': '₹1,299', 'category': 'Accessories', 'stock': '15'},
        {'name': 'Smart Assistant', 'price': '₹4,499', 'category': 'Smart Home', 'stock': '40'},
      ];
    }
  }

  void _sendMessage() {
    final query = _controller.text.trim();
    if (query.isEmpty) return;

    setState(() {
      _messages.add({'text': query, 'isUser': true});
      _controller.clear();
      _typing = true;
    });

    _scrollToBottom();

    // Answer calculation
    Timer(_typingDuration(query), () {
      final answer = _generateResponse(query);
      if (mounted) {
        setState(() {
          _messages.add({'text': answer, 'isUser': false});
          _typing = false;
        });
        _scrollToBottom();
      }
    });
  }

  Duration _typingDuration(String text) {
    int len = text.length;
    if (len > 30) return const Duration(milliseconds: 1500);
    return const Duration(milliseconds: 900);
  }

  String _generateResponse(String query) {
    final lower = query.toLowerCase();

    // Check for specific products in synced catalog
    for (var item in _syncedCatalog) {
      if (lower.contains(item['name']!.toLowerCase()) || 
          lower.contains(item['name']!.split(' ').last.toLowerCase())) {
        if (lower.contains('price') || lower.contains('cost') || lower.contains('how much')) {
          return 'The ${item['name']} is priced at ${item['price']}.';
        }
        if (lower.contains('stock') || lower.contains('available') || lower.contains('many')) {
          return 'Yes, we have ${item['stock']} units of ${item['name']} in stock currently.';
        }
        return 'We sell the ${item['name']} (${item['category']}) for ${item['price']}. Would you like me to add it to your cart?';
      }
    }

    if (lower.contains('products') || lower.contains('items') || lower.contains('sell') || lower.contains('catalog')) {
      final names = _syncedCatalog.map((i) => '${i['name']} (${i['price']})').join(', ');
      return 'Our current active catalog includes: $names. Anything specific you are looking for?';
    }

    if (lower.contains('hi') || lower.contains('hello') || lower.contains('hey')) {
      return 'Hello there! How can I assist you with your purchase today?';
    }

    if (lower.contains('hours') || lower.contains('time') || lower.contains('open')) {
      return 'We are open 24/7 online! Deliveries are processed between 9:00 AM and 8:00 PM daily.';
    }

    if (lower.contains('refund') || lower.contains('return')) {
      return 'We offer a hassle-free 14-day return policy for unused items. Simply request a return label in your order dispatch settings.';
    }

    return 'I am not sure I fully understand. You can ask me about catalog prices, available stock levels, or store hours!';
  }

  void _scrollToBottom() {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (_scrollController.hasClients) {
        _scrollController.animateTo(
          _scrollController.position.maxScrollExtent,
          duration: const Duration(milliseconds: 300),
          curve: Curves.easeOut,
        );
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Store AI Assistant', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
        backgroundColor: Colors.white,
        foregroundColor: Colors.black87,
        elevation: 1,
      ),
      body: Container(
        color: const Color(0xFFF8FAFC),
        child: Column(
          children: [
            // Messages list
            Expanded(
              child: ListView.builder(
                controller: _scrollController,
                padding: const EdgeInsets.all(12),
                itemCount: _messages.length,
                itemBuilder: (context, index) {
                  final msg = _messages[index];
                  final isUser = msg['isUser'] as bool;

                  return Align(
                    alignment: isUser ? Alignment.centerRight : Alignment.centerLeft,
                    child: Container(
                      margin: const EdgeInsets.symmetric(vertical: 4),
                      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                      constraints: BoxConstraints(maxWidth: MediaQuery.of(context).size.width * 0.7),
                      decoration: BoxDecoration(
                        color: isUser ? widget.themeColor : Colors.white,
                        borderRadius: BorderRadius.only(
                          topLeft: const Radius.circular(12),
                          topRight: const Radius.circular(12),
                          bottomLeft: Radius.circular(isUser ? 12 : 0),
                          bottomRight: Radius.circular(isUser ? 0 : 12),
                        ),
                        boxShadow: [
                          BoxShadow(
                            color: Colors.black.withValues(alpha: 0.03),
                            blurRadius: 4,
                            offset: const Offset(0, 2),
                          )
                        ],
                      ),
                      child: Text(
                        msg['text'],
                        style: TextStyle(
                          color: isUser ? Colors.white : Colors.black87,
                          fontSize: 13,
                        ),
                      ),
                    ),
                  );
                },
              ),
            ),

            if (_typing)
              Padding(
                padding: const EdgeInsets.only(left: 16, bottom: 8),
                child: Row(
                  children: [
                    Text(
                      'AI Assistant is typing...',
                      style: TextStyle(fontSize: 11, color: Colors.grey[600], fontStyle: FontStyle.italic),
                    ),
                  ],
                ),
              ),

            // Input field
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 8),
              decoration: const BoxDecoration(
                color: Colors.white,
                border: Border(top: BorderSide(color: Color(0xFFE2E8F0))),
              ),
              child: Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: _controller,
                      decoration: const InputDecoration(
                        hintText: 'Ask about catalog, prices, or store hours...',
                        hintStyle: TextStyle(fontSize: 13, color: Colors.grey),
                        border: InputBorder.none,
                        contentPadding: EdgeInsets.symmetric(horizontal: 12),
                      ),
                      style: const TextStyle(fontSize: 13, color: Colors.black87),
                      onSubmitted: (_) => _sendMessage(),
                    ),
                  ),
                  IconButton(
                    icon: Icon(Icons.send, color: widget.themeColor),
                    onPressed: _sendMessage,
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

// Simulated Timer wrapper to bypass standard imports
class Timer {
  Timer(Duration duration, void Function() callback) {
    Future.delayed(duration, callback);
  }
}
