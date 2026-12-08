// Initial seed data for Northwood Goods REST API (matches Modules 02-05).
// Prices are in BDT (taka) so checkout rules (>= 1000 -> 5%, SAVE10 -> 10%) stay 1:1 with the course.

export const API_KEY = "nw-demo-key-2026";

export function createSeedState() {
  return {
    users: [
      {
        id: 1,
        name: "Rahim Uddin",
        email: "rahim@test.com",
        password: "Pass@123",
        role: "customer",
        token: "nw_tok_rahim_2026_demo",
      },
      {
        id: 2,
        name: "Nadia Rahman",
        email: "admin@northwood.test",
        password: "Admin@123",
        role: "admin",
        token: "nw_tok_admin_2026_demo",
      },
    ],
    products: [
      { id: 1, name: "Canvas Tote Bag", category: "bags", price: 1200, inStock: true, tags: ["cotton", "daily"], seller: { name: "Northwood Studio", city: "Dhaka" } },
      { id: 2, name: "Ceramic Coffee Mug", category: "home", price: 450, inStock: true, tags: ["ceramic", "gift"], seller: { name: "Northwood Studio", city: "Dhaka" } },
      { id: 3, name: "Wireless Earbuds", category: "tech", price: 2400, inStock: true, tags: ["audio", "bluetooth"], seller: { name: "Northwood Tech", city: "Dhaka" } },
      { id: 4, name: "Linen Desk Mat", category: "office", price: 800, inStock: true, tags: ["desk", "minimal"], seller: { name: "Northwood Studio", city: "Dhaka" } },
      { id: 5, name: "Insulated Steel Bottle", category: "travel", price: 1000, inStock: true, tags: ["steel", "eco"], seller: { name: "Northwood Travel", city: "Chattogram" } },
      { id: 6, name: "Leather Card Holder", category: "bags", price: 650, inStock: false, tags: ["leather", "slim"], seller: { name: "Northwood Studio", city: "Dhaka" } },
    ],
    orders: [
      {
        id: 101,
        userId: 1,
        items: [{ productId: 1, qty: 1, price: 1200 }],
        coupon: "SAVE10",
        subtotal: 1200,
        discountPercent: 15,
        total: 1020,
        status: "CONFIRMED",
      },
    ],
    nextProductId: 7,
    nextUserId: 3,
    nextOrderId: 102,
  };
}
