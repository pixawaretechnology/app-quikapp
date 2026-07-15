import 'package:flutter/material.dart';

class PhoneSimulator extends StatelessWidget {
  final String appName;
  final Color themeColor;
  final String businessType;
  final double borderRadius;

  const PhoneSimulator({
    super.key,
    required this.appName,
    required this.themeColor,
    required this.businessType,
    this.borderRadius = 8.0,
  });

  @override
  Widget build(BuildContext context) {
    // Get product icons based on business type
    List<Map<String, String>> mockProducts = [];
    String tagline = 'Welcome to our store';
    
    if (businessType == 'fashion') {
      tagline = 'Elevate Your Everyday Style';
      mockProducts = [
        {'name': 'Leather Jacket', 'icon': '🧥', 'price': '₹4,999'},
        {'name': 'Gold Necklace', 'icon': '📿', 'price': '₹2,499'},
        {'name': 'Summer Dress', 'icon': '👗', 'price': '₹1,899'},
        {'name': 'Sneakers', 'icon': '👟', 'price': '₹1,599'},
      ];
    } else if (businessType == 'grocery') {
      tagline = 'Freshness Delivered Daily';
      mockProducts = [
        {'name': 'Avocados', 'icon': '🥑', 'price': '₹180'},
        {'name': 'Sourdough', 'icon': '🍞', 'price': '₹90'},
        {'name': 'Olive Oil', 'icon': '🫒', 'price': '₹850'},
        {'name': 'Greek Yogurt', 'icon': '🥛', 'price': '₹140'},
      ];
    } else if (businessType == 'restaurant') {
      tagline = 'Delicious Food, Crafted with Love';
      mockProducts = [
        {'name': 'Cheeseburger', 'icon': '🍔', 'price': '₹299'},
        {'name': 'Truffle Fries', 'icon': '🍟', 'price': '₹189'},
        {'name': 'Vanilla Latte', 'icon': '☕', 'price': '₹149'},
        {'name': 'Cheesecake', 'icon': '🍰', 'price': '₹220'},
      ];
    } else {
      tagline = 'Powering Your Digital Life';
      mockProducts = [
        {'name': 'Headphones', 'icon': '🎧', 'price': '₹8,999'},
        {'name': 'Fitness Band', 'icon': '⌚', 'price': '₹2,499'},
        {'name': 'Wireless Charger', 'icon': '🔋', 'price': '₹1,299'},
        {'name': 'Smart Assistant', 'icon': '🔊', 'price': '₹4,499'},
      ];
    }

    return Container(
      width: 300,
      height: 560,
      decoration: BoxDecoration(
        color: Colors.black,
        borderRadius: BorderRadius.circular(32),
        border: Border.all(color: Colors.grey[800]!, width: 8),
        boxShadow: const [
          BoxShadow(
            color: Colors.black54,
            blurRadius: 20,
            offset: Offset(0, 10),
          )
        ],
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(24),
        child: Container(
          color: const Color(0xFFF8FAFC),
          child: Column(
            children: [
              // iPhone style status bar & notch
              Container(
                height: 24,
                color: Colors.black,
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Padding(
                      padding: EdgeInsets.only(left: 16),
                      child: Text(
                        '9:41',
                        style: TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.bold),
                      ),
                    ),
                    Container(
                      width: 80,
                      height: 14,
                      decoration: const BoxDecoration(
                        color: Colors.black,
                        borderRadius: BorderRadius.only(
                          bottomLeft: Radius.circular(8),
                          bottomRight: Radius.circular(8),
                        ),
                      ),
                    ),
                    const Padding(
                      padding: EdgeInsets.only(right: 16),
                      child: Row(
                        children: [
                          Icon(Icons.signal_cellular_4_bar, color: Colors.white, size: 10),
                          SizedBox(width: 2),
                          Icon(Icons.wifi, color: Colors.white, size: 10),
                          SizedBox(width: 2),
                          Icon(Icons.battery_std, color: Colors.white, size: 10),
                        ],
                      ),
                    ),
                  ],
                ),
              ),

              // Store App Bar
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                decoration: const BoxDecoration(
                  color: Colors.white,
                  border: Border(bottom: BorderSide(color: Color(0xFFE2E8F0))),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      appName,
                      style: TextStyle(
                        fontWeight: FontWeight.bold,
                        fontSize: 14,
                        color: themeColor,
                      ),
                    ),
                    const Icon(Icons.shopping_bag_outlined, size: 18, color: Colors.black87),
                  ],
                ),
              ),

              // App Banner
              Expanded(
                child: ListView(
                  padding: const EdgeInsets.all(10),
                  children: [
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: themeColor.withOpacity(0.1),
                        borderRadius: BorderRadius.circular(borderRadius),
                      ),
                      child: Column(
                        children: [
                          Text(
                            appName,
                            style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16, color: Colors.black87),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            tagline,
                            style: const TextStyle(fontSize: 11, color: Colors.black54),
                            textAlign: TextAlign.center,
                          ),
                          const SizedBox(height: 8),
                          ElevatedButton(
                            onPressed: () {},
                            style: ElevatedButton.styleFrom(
                              backgroundColor: themeColor,
                              foregroundColor: Colors.white,
                              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
                              minimumSize: const Size(60, 26),
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(borderRadius / 1.5),
                              ),
                            ),
                            child: const Text('Shop Now', style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold)),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 12),

                    // Products Title
                    const Text(
                      'Best Sellers',
                      style: TextStyle(fontWeight: FontWeight.bold, fontSize: 12, color: Colors.black87),
                    ),
                    const SizedBox(height: 6),

                    // Products Grid
                    GridView.builder(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                        crossAxisCount: 2,
                        crossAxisSpacing: 8,
                        mainAxisSpacing: 8,
                        childAspectRatio: 0.85,
                      ),
                      itemCount: mockProducts.length,
                      itemBuilder: (context, index) {
                        final prod = mockProducts[index];
                        return Container(
                          padding: const EdgeInsets.all(6),
                          decoration: BoxDecoration(
                            color: Colors.white,
                            borderRadius: BorderRadius.circular(borderRadius),
                            border: Border.all(color: const Color(0xFFF1F5F9)),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Expanded(
                                child: Container(
                                  width: double.infinity,
                                  decoration: BoxDecoration(
                                    color: const Color(0xFFF8FAFC),
                                    borderRadius: BorderRadius.circular(borderRadius / 2),
                                  ),
                                  alignment: Alignment.center,
                                  child: Text(
                                    prod['icon']!,
                                    style: const TextStyle(fontSize: 24),
                                  ),
                                ),
                              ),
                              const SizedBox(height: 4),
                              Text(
                                prod['name']!,
                                style: const TextStyle(fontSize: 9, fontWeight: FontWeight.bold, color: Colors.black87),
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                              ),
                              Text(
                                prod['price']!,
                                style: TextStyle(fontSize: 9, fontWeight: FontWeight.bold, color: themeColor),
                              ),
                            ],
                          ),
                        );
                      },
                    ),
                  ],
                ),
              ),

              // Bottom Navigation Bar
              Container(
                height: 44,
                decoration: const BoxDecoration(
                  color: Colors.white,
                  border: Border(top: BorderSide(color: Color(0xFFE2E8F0))),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceAround,
                  children: [
                    Icon(Icons.home, size: 18, color: themeColor),
                    const Icon(Icons.search, size: 18, color: Colors.grey),
                    const Icon(Icons.favorite_border, size: 18, color: Colors.grey),
                    const Icon(Icons.person_outline, size: 18, color: Colors.grey),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
