import express from "express";
import cors from "cors";
import { API_KEY, createSeedState } from "./data/seed.js";
import { getDocsHtml } from "./docs.js";
import { createRateLimiter } from "./rateLimit.js";

const app = express();
const PORT = Number(process.env.PORT ?? 4000);
// Set SEEDED_BUGS=false to verify fixed behavior; true by default for QA practice.
const SEEDED_BUGS = process.env.SEEDED_BUGS !== "false";

// Trust reverse proxy (e.g. Render) so req.ip reflects the student's real IP.
app.set("trust proxy", 1);
app.use(cors());
app.use(express.json());
app.use("/api", createRateLimiter());

let db = createSeedState();

function getBearerUser(req) {
  const header = req.headers.authorization ?? "";
  if (!header.startsWith("Bearer ")) return null;
  const token = header.slice("Bearer ".length).trim();
  return db.users.find((u) => u.token === token) ?? null;
}

// 0. Interactive API Documentation UI
app.get("/", (_req, res) => {
  res.status(200).type("html").send(getDocsHtml({ seededBugs: SEEDED_BUGS }));
});

// 1. Health & Reset
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "northwood-api-backend",
    port: PORT,
    seededBugs: SEEDED_BUGS,
  });
});

app.post("/api/reset", (_req, res) => {
  db = createSeedState();
  res.status(200).json({ reset: true, products: db.products.length, users: db.users.length });
});

// 2. Auth Endpoints
app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: "name, email, and password are required" });
  }
  if (String(password).length < 8 || String(password).length > 20) {
    return res.status(400).json({ error: "Password must be 8-20 characters" });
  }
  const normalized = String(email).trim().toLowerCase();
  if (db.users.some((u) => u.email.toLowerCase() === normalized)) {
    return res.status(409).json({ error: "Email already registered" });
  }
  const user = {
    id: db.nextUserId++,
    name: String(name).trim(),
    email: normalized,
    password: String(password),
    role: "customer",
    token: `nw_tok_user_${db.nextUserId}_demo`,
  };
  db.users.push(user);
  return res.status(201).json({
    message: "Registration successful",
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }
  const user = db.users.find((u) => u.email.toLowerCase() === String(email).trim().toLowerCase());
  if (!user || user.password !== String(password)) {
    // SEEDED API-BUG-01: Returns 200 OK instead of 401 Unauthorized on wrong credentials!
    if (SEEDED_BUGS) {
      return res.status(200).json({ success: false, error: "Invalid credentials" });
    }
    return res.status(401).json({ error: "Invalid email or password" });
  }
  return res.status(200).json({
    token: user.token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

// 3. Protected Profile, Admin & Partner API Key Endpoints
app.get("/api/profile", (req, res) => {
  const user = getBearerUser(req);
  if (!user) {
    return res.status(401).json({ error: "Unauthorized: valid Bearer token required" });
  }
  return res.status(200).json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  });
});

app.get("/api/admin/stats", (req, res) => {
  const user = getBearerUser(req);
  if (!user) {
    return res.status(401).json({ error: "Unauthorized: Bearer token required" });
  }
  if (user.role !== "admin") {
    return res.status(403).json({ error: "Forbidden: admin role required" });
  }
  return res.status(200).json({
    totalUsers: db.users.length,
    totalProducts: db.products.length,
    totalOrders: db.orders.length,
  });
});

app.get("/api/partner/catalog", (req, res) => {
  const key = req.headers["x-api-key"];
  if (key !== API_KEY) {
    return res.status(401).json({ error: "Unauthorized: invalid or missing x-api-key" });
  }
  return res.status(200).json({
    partner: "Northwood Public Feed",
    count: db.products.length,
    items: db.products.map(({ id, name, price, inStock }) => ({ id, name, price, inStock })),
  });
});

// 4. Products CRUD (GET, POST, PUT, PATCH, DELETE)
app.get("/api/products", (req, res) => {
  const category = req.query.category ? String(req.query.category).toLowerCase() : null;
  const items = category ? db.products.filter((p) => p.category.toLowerCase() === category) : db.products;
  return res.status(200).json({ count: items.length, products: items });
});

app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = db.products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ error: `Product ${req.params.id} not found` });
  }
  return res.status(200).json(product);
});

app.post("/api/products", (req, res) => {
  const { name, category = "general", price, inStock = true, tags = [] } = req.body ?? {};
  if (!name || String(name).trim() === "") {
    return res.status(400).json({ error: "Product name is required" });
  }
  if (typeof price !== "number" || Number.isNaN(price)) {
    return res.status(400).json({ error: "Price must be a number" });
  }
  if (price === 0) {
    return res.status(400).json({ error: "Price must be greater than 0" });
  }
  // SEEDED API-BUG-02: Accepts negative price (e.g. -500) and returns 201 Created!
  if (!SEEDED_BUGS && price < 0) {
    return res.status(400).json({ error: "Price cannot be negative" });
  }
  const created = {
    id: db.nextProductId++,
    name: String(name).trim(),
    category: String(category),
    price,
    inStock: Boolean(inStock),
    tags: Array.isArray(tags) ? tags : [],
    seller: { name: "Northwood Studio", city: "Dhaka" },
  };
  db.products.push(created);
  return res.status(201).json(created);
});

app.put("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: `Product ${req.params.id} not found` });
  }
  const { name, category, price, inStock, tags } = req.body ?? {};
  if (!name || !category || typeof price !== "number") {
    return res.status(400).json({ error: "PUT requires full object: name, category, price" });
  }
  const replaced = {
    id,
    name: String(name),
    category: String(category),
    price,
    inStock: Boolean(inStock ?? true),
    tags: Array.isArray(tags) ? tags : [],
    seller: db.products[idx].seller,
  };
  db.products[idx] = replaced;
  return res.status(200).json(replaced);
});

app.patch("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = db.products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ error: `Product ${req.params.id} not found` });
  }
  const allowed = ["name", "category", "price", "inStock", "tags"];
  for (const key of allowed) {
    if (req.body && key in req.body) {
      product[key] = req.body[key];
    }
  }
  return res.status(200).json(product);
});

app.delete("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: `Product ${req.params.id} not found` });
  }
  db.products.splice(idx, 1);
  return res.status(200).json({ deleted: true, id });
});

// 5. Protected Orders Endpoint
app.post("/api/orders", (req, res) => {
  const user = getBearerUser(req);
  if (!user) {
    return res.status(401).json({ error: "Unauthorized: Bearer token required" });
  }
  const { productId, qty = 1, coupon = "" } = req.body ?? {};
  const product = db.products.find((p) => p.id === Number(productId));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  const subtotal = product.price * Number(qty);
  let discountPercent = 0;
  if (subtotal >= 1000) discountPercent += 5;
  if (String(coupon).trim().toUpperCase() === "SAVE10") discountPercent += 10;
  const total = Math.round(subtotal * (1 - discountPercent / 100));
  const order = {
    id: db.nextOrderId++,
    userId: user.id,
    items: [{ productId: product.id, qty: Number(qty), price: product.price }],
    coupon: coupon || null,
    subtotal,
    discountPercent,
    total,
    status: "CONFIRMED",
  };
  db.orders.push(order);
  return res.status(201).json(order);
});

// 6. Intentional 500 Server Error Demo (Module 05 V03)
app.get("/api/error-demo", (_req, res) => {
  return res.status(500).json({ error: "Internal Server Error: database connection timeout" });
});

app.listen(PORT, () => {
  console.log(`Northwood API Backend running at http://localhost:${PORT}/api (SEEDED_BUGS=${SEEDED_BUGS})`);
});
