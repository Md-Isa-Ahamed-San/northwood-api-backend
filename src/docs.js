export function getDocsHtml({ seededBugs }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Northwood API Backend — Postman-Style API Docs</title>
  <style>
    :root {
      --bg: #1c1c1e;
      --surface: #232326;
      --surface-2: #2b2b30;
      --border: #3a3a40;
      --text: #f3f4f6;
      --muted: #a1a1aa;
      --pm-orange: #ff6c37;
      --get: #6bdd9a;
      --post: #ffe47e;
      --put: #74aef6;
      --patch: #c0a8e1;
      --delete: #f79a8e;
      --code-bg: #161618;
      --ok: #34d399;
      --err: #f87171;
      --warn: #fbbf24;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Bengali", sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.55;
    }
    .container {
      max-width: 1080px;
      margin: 0 auto;
      padding: 24px 18px 64px;
    }
    header {
      background: var(--surface);
      border: 1px solid var(--border);
      border-top: 3px solid var(--pm-orange);
      border-radius: 10px;
      padding: 22px;
      margin-bottom: 20px;
    }
    h1 {
      margin: 0 0 8px;
      font-size: 1.55rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }
    .pill {
      font-size: 0.75rem;
      padding: 3px 10px;
      border-radius: 999px;
      font-weight: 600;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--pm-orange);
    }
    .pill.warn { color: var(--warn); border-color: rgba(251, 191, 36, 0.35); }
    .subtitle { color: var(--muted); margin: 0 0 14px; font-size: 0.95rem; }
    .base-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      font-size: 0.9rem;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 14px;
      margin-bottom: 24px;
    }
    .info-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 16px;
    }
    .info-card h3 {
      margin: 0 0 8px;
      font-size: 0.98rem;
      color: var(--pm-orange);
    }
    .info-card p, .info-card ul {
      margin: 6px 0;
      font-size: 0.9rem;
      color: var(--muted);
    }
    .info-card ul { padding-left: 18px; }
    code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      background: var(--code-bg);
      color: #e4e4e7;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.85em;
    }
    .section-title {
      margin: 28px 0 12px;
      font-size: 1.12rem;
      color: #fff;
      border-bottom: 1px solid var(--border);
      padding-bottom: 6px;
    }
    .pm-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      margin-bottom: 14px;
      overflow: hidden;
    }
    .pm-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      cursor: pointer;
      user-select: none;
    }
    .pm-head:hover { background: rgba(255, 255, 255, 0.03); }
    .method-txt {
      font-family: ui-monospace, monospace;
      font-weight: 800;
      font-size: 0.82rem;
      min-width: 60px;
    }
    .m-GET { color: var(--get); }
    .m-POST { color: var(--post); }
    .m-PUT { color: var(--put); }
    .m-PATCH { color: var(--patch); }
    .m-DELETE { color: var(--delete); }
    .ep-path {
      font-family: ui-monospace, monospace;
      font-weight: 600;
      font-size: 0.94rem;
    }
    .ep-summary {
      color: var(--muted);
      font-size: 0.88rem;
      margin-left: auto;
    }
    .pm-body {
      display: none;
      border-top: 1px solid var(--border);
      padding: 16px;
    }
    .pm-card.open .pm-body { display: block; }
    .ep-desc {
      margin: 0 0 12px;
      font-size: 0.92rem;
      color: #d4d4d8;
    }
    .note-box {
      background: rgba(251, 191, 36, 0.09);
      border: 1px solid rgba(251, 191, 36, 0.35);
      border-radius: 6px;
      padding: 9px 12px;
      font-size: 0.86rem;
      color: #fde68a;
      margin-bottom: 12px;
    }
    .nb-red-box {
      background: rgba(239, 68, 68, 0.14);
      border: 1px solid rgba(248, 113, 113, 0.6);
      border-left: 4px solid #ef4444;
      border-radius: 8px;
      padding: 12px 16px;
      margin-bottom: 20px;
      color: #fecaca;
      font-size: 0.94rem;
    }
    .nb-red-box strong {
      color: #fca5a5;
    }

    /* Postman Request URL Bar */
    .pm-url-bar {
      display: flex;
      align-items: stretch;
      background: var(--code-bg);
      border: 1px solid var(--border);
      border-radius: 6px;
      overflow: hidden;
      margin-bottom: 12px;
    }
    .pm-method-box {
      padding: 9px 14px;
      font-family: ui-monospace, monospace;
      font-weight: 800;
      font-size: 0.84rem;
      background: var(--surface-2);
      border-right: 1px solid var(--border);
      display: flex;
      align-items: center;
    }
    .pm-url-text {
      flex: 1;
      padding: 9px 12px;
      font-family: ui-monospace, monospace;
      font-size: 0.86rem;
      color: #e4e4e7;
      overflow-x: auto;
      white-space: nowrap;
    }
    .copy-btn {
      background: var(--surface-2);
      color: var(--text);
      border: none;
      border-left: 1px solid var(--border);
      padding: 0 14px;
      cursor: pointer;
      font-size: 0.8rem;
      font-weight: 600;
    }
    .copy-btn:hover { background: #34343a; color: var(--pm-orange); }

    /* Postman Tabs */
    .pm-tabs {
      display: flex;
      gap: 18px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 10px;
      font-size: 0.84rem;
    }
    .pm-tab {
      padding: 6px 2px;
      cursor: pointer;
      color: var(--muted);
      border-bottom: 2px solid transparent;
      font-weight: 600;
    }
    .pm-tab.active {
      color: var(--text);
      border-bottom-color: var(--pm-orange);
    }
    .pm-tab .dot {
      display: inline-block;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--ok);
      margin-left: 5px;
      vertical-align: middle;
    }
    .pm-panel { display: none; margin-bottom: 14px; }
    .pm-panel.active { display: block; }

    /* Postman Key-Value Table */
    table.pm-kv {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.84rem;
      background: var(--code-bg);
      border: 1px solid var(--border);
      border-radius: 6px;
      overflow: hidden;
    }
    table.pm-kv th, table.pm-kv td {
      text-align: left;
      padding: 7px 10px;
      border-bottom: 1px solid var(--border);
    }
    table.pm-kv th {
      background: var(--surface-2);
      color: var(--muted);
      font-weight: 600;
      font-size: 0.78rem;
      text-transform: uppercase;
    }
    table.pm-kv tr:last-child td { border-bottom: none; }
    .empty-msg {
      font-size: 0.84rem;
      color: var(--muted);
      padding: 8px 10px;
      background: var(--code-bg);
      border: 1px solid var(--border);
      border-radius: 6px;
    }

    .body-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.78rem;
      color: var(--muted);
      margin-bottom: 6px;
    }
    pre {
      background: var(--code-bg);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 12px;
      overflow-x: auto;
      font-size: 0.82rem;
      margin: 0;
      color: #e4e4e7;
    }

    /* Postman Response Pane */
    .pm-response {
      border-top: 1px solid var(--border);
      padding-top: 12px;
      margin-top: 6px;
    }
    .pm-res-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
      font-size: 0.82rem;
    }
    .res-title { font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 0.03em; }
    .status-badge {
      font-family: ui-monospace, monospace;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 4px;
      background: rgba(52, 211, 153, 0.12);
      color: var(--ok);
    }
    .status-badge.err {
      background: rgba(248, 113, 113, 0.12);
      color: var(--err);
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>
        Northwood API Backend
        <span class="pill">Postman-Style API Guide</span>
        <span class="pill warn">SEEDED_BUGS=${seededBugs ? "true" : "false"}</span>
      </h1>
      <p class="subtitle">
        SQA API testing practice-এর জন্য Postman layout-এর মতো করে সব endpoint সাজানো হয়েছে। প্রতিটি endpoint-এ click করলে Postman-এর মতোই <strong>URL bar</strong>, <strong>Params</strong>, <strong>Authorization</strong>, <strong>Headers</strong>, <strong>Body</strong> এবং <strong>Expected Response</strong> দেখতে পাবেন।
      </p>
      <div class="base-row">
        <strong>Base URL:</strong>
        <code id="baseUrl"></code>
        <button class="copy-btn" style="border:1px solid var(--border);border-radius:5px;padding:4px 10px" onclick="copyText(BASE_URL, this)">Copy Base URL</button>
      </div>
    </header>

    <div class="nb-red-box">
      <strong>N.B.:</strong> API-তে unnecessary request করা যাবে না — প্রতি IP থেকে <strong>1 minute-এ maximum 30টা request</strong> পাঠানো যাবে। এর বেশি request পাঠালে <strong>rate limiting (<code>429 Too Many Requests</code>)</strong> খেয়ে যাবেন!
    </div>

    <div class="grid-2">
      <div class="info-card">
        <h3>1. Postman-এ Token কীভাবে পাবেন ও বসাবেন?</h3>
        <ul>
          <li>প্রথমে <code>POST /api/auth/login</code> request পাঠিয়ে <code>token</code> copy করুন।</li>
          <li><strong>Customer Login:</strong> <code>rahim@test.com</code> / <code>Pass@123</code></li>
          <li><strong>Admin Login:</strong> <code>admin@northwood.test</code> / <code>Admin@123</code></li>
          <li>Protected route-এ Postman-এর <strong>Authorization</strong> tab &rarr; Type: <code>Bearer Token</code> select করে token paste করুন।</li>
          <li>Partner route-এর জন্য <strong>Headers</strong> tab-এ <code>x-api-key: nw-demo-key-2026</code> দিন।</li>
        </ul>
      </div>
      <div class="info-card">
        <h3>2. Important QA Notes</h3>
        <ul>
          <li>এটি একটি <strong>in-memory database</strong>। Server restart হলে বা <code>POST /api/reset</code> call করলে সব data আবার initial অবস্থায় ফিরে যাবে।</li>
          <li><code>SEEDED_BUGS=true</code> থাকলে ২টা intentional bug active থাকে (<code>API-BUG-01</code>: wrong password-এ <code>200 OK</code>, <code>API-BUG-02</code>: negative price-এ <code>201 Created</code>)।</li>
          <li>এই page শুধু documentation দেখার জন্য — actual request পাঠাতে Postman বা Thunder Client use করুন।</li>
        </ul>
      </div>
    </div>

    <div id="docsRoot"></div>
  </div>

  <script>
    const BASE_URL = window.location.origin;
    document.getElementById("baseUrl").textContent = BASE_URL;

    function copyText(text, btn) {
      navigator.clipboard.writeText(text).then(() => {
        const old = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = old; }, 1200);
      });
    }

    const SECTIONS = [
      {
        title: "1. Health & Reset",
        items: [
          {
            method: "GET",
            path: "/api/health",
            summary: "Server ঠিকমতো চলছে কিনা check করার endpoint",
            desc: "Server-এর current status, port আর SEEDED_BUGS flag-এর অবস্থা check করার জন্য।",
            auth: { type: "No Auth", detail: "কোনো token বা API key লাগবে না।" },
            expectedStatus: "200 OK",
            expectedOutput: { status: "ok", service: "northwood-api-backend", port: 4000, seededBugs: true }
          },
          {
            method: "POST",
            path: "/api/reset",
            summary: "Database-কে একদম শুরু অবস্থায় reset করে",
            desc: "Testing-এর সময় অনেক data add বা delete হয়ে গেলে এই request পাঠিয়ে সব data আবার আগের 6টা product ও 2টা user-এ ফিরিয়ে আনা যায়।",
            auth: { type: "No Auth", detail: "কোনো token লাগবে না।" },
            expectedStatus: "200 OK",
            expectedOutput: { reset: true, products: 6, users: 2 }
          }
        ]
      },
      {
        title: "2. Authentication (Register & Login)",
        items: [
          {
            method: "POST",
            path: "/api/auth/register",
            summary: "নতুন customer account তৈরি করে",
            desc: "Body-তে name, email আর password (8-20 characters) দিলে নতুন customer create হবে। একই email আবার দিলে 409 Conflict আসবে।",
            auth: { type: "No Auth", detail: "কোনো token লাগবে না।" },
            headers: [{ key: "Content-Type", value: "application/json" }],
            body: { name: "Test Student", email: "student1@test.com", password: "Password123" },
            expectedStatus: "201 Created (400 / 409 on error)",
            expectedOutput: { message: "Registration successful", user: { id: 3, name: "Test Student", email: "student1@test.com", role: "customer" } }
          },
          {
            method: "POST",
            path: "/api/auth/login",
            summary: "Email ও password দিয়ে Bearer token দেয়",
            desc: "সঠিক email ও password দিলে response-এ token পাবেন। এই token-টাই protected endpoint-এ Authorization -> Bearer Token হিসেবে দিতে হবে।",
            note: "SEEDED API-BUG-01: ভুল password দিলে 401 Unauthorized আসার কথা, কিন্তু SEEDED_BUGS=true থাকায় 200 OK দিয়ে { success: false, error: 'Invalid credentials' } return করে!",
            auth: { type: "No Auth", detail: "Login করে token নেওয়ার endpoint।" },
            headers: [{ key: "Content-Type", value: "application/json" }],
            body: { email: "rahim@test.com", password: "Pass@123" },
            expectedStatus: "200 OK",
            expectedOutput: { token: "nw_tok_rahim_2026_demo", user: { id: 1, name: "Rahim Uddin", email: "rahim@test.com", role: "customer" } }
          }
        ]
      },
      {
        title: "3. Protected Profile, Admin & Partner API Key",
        items: [
          {
            method: "GET",
            path: "/api/profile",
            summary: "Logged-in user-এর profile দেখায় (Bearer Token)",
            desc: "Postman-এর Authorization tab-এ Bearer Token select করে login থেকে পাওয়া token দিতে হবে। Token না দিলে বা ভুল হলে 401 Unauthorized আসবে।",
            auth: { type: "Bearer Token", detail: "Token: nw_tok_rahim_2026_demo (অথবা login থেকে পাওয়া যেকোনো valid token)" },
            headers: [{ key: "Authorization", value: "Bearer nw_tok_rahim_2026_demo" }],
            expectedStatus: "200 OK (401 Unauthorized if no/bad token)",
            expectedOutput: { id: 1, name: "Rahim Uddin", email: "rahim@test.com", role: "customer" }
          },
          {
            method: "GET",
            path: "/api/admin/stats",
            summary: "Admin-দের জন্য total stats (Admin Token)",
            desc: "এখানে admin role-এর token লাগবে (admin@northwood.test)। Customer token দিলে 403 Forbidden আসবে, আর token না দিলে 401 Unauthorized আসবে।",
            auth: { type: "Bearer Token (Admin)", detail: "Token: nw_tok_admin_2026_demo" },
            headers: [{ key: "Authorization", value: "Bearer nw_tok_admin_2026_demo" }],
            expectedStatus: "200 OK (401 no token, 403 customer token)",
            expectedOutput: { totalUsers: 2, totalProducts: 6, totalOrders: 1 }
          },
          {
            method: "GET",
            path: "/api/partner/catalog",
            summary: "Partner public feed (API Key)",
            desc: "এখানে Bearer token না, বরং Postman-এর Headers tab (বা Auth -> API Key) দিয়ে x-api-key পাঠাতে হবে।",
            auth: { type: "API Key", detail: "Key: x-api-key | Value: nw-demo-key-2026 | Add to: Header" },
            headers: [{ key: "x-api-key", value: "nw-demo-key-2026" }],
            expectedStatus: "200 OK (401 if invalid/missing key)",
            expectedOutput: { partner: "Northwood Public Feed", count: 6, items: [{ id: 1, name: "Canvas Tote Bag", price: 1200, inStock: true }] }
          }
        ]
      },
      {
        title: "4. Products CRUD",
        items: [
          {
            method: "GET",
            path: "/api/products",
            summary: "সব product list বা category দিয়ে filter",
            desc: "সব product দেখতে কোনো query param ছাড়াই call করুন। Filter করতে চাইলে Postman-এর Params tab-এ category add করুন।",
            params: [{ key: "category", value: "bags (optional)", desc: "Filter: bags, home, tech, office, travel" }],
            auth: { type: "No Auth", detail: "কোনো token লাগবে না।" },
            expectedStatus: "200 OK",
            expectedOutput: { count: 6, products: [{ id: 1, name: "Canvas Tote Bag", category: "bags", price: 1200, inStock: true }] }
          },
          {
            method: "GET",
            path: "/api/products/1",
            summary: "একটি product-এর details দেখা",
            desc: "URL-এর শেষে product-এর id (যেমন 1) দিতে হবে। ওই id না থাকলে 404 Not Found আসবে।",
            auth: { type: "No Auth", detail: "কোনো token লাগবে না।" },
            expectedStatus: "200 OK (404 Not Found if missing)",
            expectedOutput: { id: 1, name: "Canvas Tote Bag", category: "bags", price: 1200, inStock: true, tags: ["cotton", "daily"], seller: { name: "Northwood Studio", city: "Dhaka" } }
          },
          {
            method: "POST",
            path: "/api/products",
            summary: "নতুন product add করা",
            desc: "Postman-এ Body -> raw -> JSON select করে নিচের data পাঠান। name আর price (number, > 0) দেওয়া compulsory.",
            note: "SEEDED API-BUG-02: price-এ negative value (যেমন -500) দিলে 400 Bad Request আসার কথা, কিন্তু SEEDED_BUGS=true থাকলে 201 Created হয়ে যায়!",
            auth: { type: "No Auth", detail: "কোনো token লাগবে না।" },
            headers: [{ key: "Content-Type", value: "application/json" }],
            body: { name: "Mechanical Keyboard", category: "tech", price: 3200, inStock: true, tags: ["rgb", "gaming"] },
            expectedStatus: "201 Created (400 Bad Request on invalid input)",
            expectedOutput: { id: 7, name: "Mechanical Keyboard", category: "tech", price: 3200, inStock: true, tags: ["rgb", "gaming"], seller: { name: "Northwood Studio", city: "Dhaka" } }
          },
          {
            method: "PUT",
            path: "/api/products/1",
            summary: "পুরো product object replace/update করা",
            desc: "PUT request-এ full object (name, category, price) পাঠাতে হবে। কোনো required field বাদ দিলে 400 Bad Request আসবে।",
            auth: { type: "No Auth", detail: "কোনো token লাগবে না।" },
            headers: [{ key: "Content-Type", value: "application/json" }],
            body: { name: "Canvas Tote Bag V2", category: "bags", price: 1350, inStock: true, tags: ["cotton"] },
            expectedStatus: "200 OK (400 / 404 on error)",
            expectedOutput: { id: 1, name: "Canvas Tote Bag V2", category: "bags", price: 1350, inStock: true, tags: ["cotton"] }
          },
          {
            method: "PATCH",
            path: "/api/products/1",
            summary: "Product-এর শুধু কিছু field update করা",
            desc: "সব field না পাঠিয়ে শুধু যেটা change করতে চান (যেমন শুধু price বা inStock) সেটাই JSON body-তে দিন।",
            auth: { type: "No Auth", detail: "কোনো token লাগবে না।" },
            headers: [{ key: "Content-Type", value: "application/json" }],
            body: { price: 1100 },
            expectedStatus: "200 OK (404 Not Found if missing)",
            expectedOutput: { id: 1, name: "Canvas Tote Bag", category: "bags", price: 1100, inStock: true }
          },
          {
            method: "DELETE",
            path: "/api/products/1",
            summary: "Product delete করা",
            desc: "ওই id-এর product delete করে দেয়। Product না পেলে 404 Not Found আসে।",
            auth: { type: "No Auth", detail: "কোনো token লাগবে না।" },
            expectedStatus: "200 OK (404 Not Found if missing)",
            expectedOutput: { deleted: true, id: 1 }
          }
        ]
      },
      {
        title: "5. Protected Orders & Error Demo",
        items: [
          {
            method: "POST",
            path: "/api/orders",
            summary: "নতুন order place করা (Bearer Token)",
            desc: "Subtotal >= 1000 হলে 5% discount, আর coupon 'SAVE10' দিলে আরও 10% (মোট 15%) discount calculate করে order confirm করে।",
            auth: { type: "Bearer Token", detail: "Token: nw_tok_rahim_2026_demo" },
            headers: [
              { key: "Content-Type", value: "application/json" },
              { key: "Authorization", value: "Bearer nw_tok_rahim_2026_demo" }
            ],
            body: { productId: 1, qty: 1, coupon: "SAVE10" },
            expectedStatus: "201 Created (401 no token, 404 product missing)",
            expectedOutput: { id: 102, userId: 1, items: [{ productId: 1, qty: 1, price: 1200 }], coupon: "SAVE10", subtotal: 1200, discountPercent: 15, total: 1020, status: "CONFIRMED" }
          },
          {
            method: "GET",
            path: "/api/error-demo",
            summary: "500 Server Error test করার demo endpoint",
            desc: "Postman test-এ server error (500) কীভাবে handle করতে হয় তা practice করার জন্য এই endpoint সবসময় 500 return করে।",
            auth: { type: "No Auth", detail: "কোনো token লাগবে না।" },
            isErrorExpected: true,
            expectedStatus: "500 Internal Server Error",
            expectedOutput: { error: "Internal Server Error: database connection timeout" }
          }
        ]
      }
    ];

    const root = document.getElementById("docsRoot");
    let cardIdx = 0;

    SECTIONS.forEach((sec) => {
      const h2 = document.createElement("h2");
      h2.className = "section-title";
      h2.textContent = sec.title;
      root.appendChild(h2);

      sec.items.forEach((item) => {
        const cid = "pm_" + cardIdx++;
        const card = document.createElement("div");
        card.className = "pm-card";
        card.id = cid;

        const fullUrl = BASE_URL + item.path;
        const hasParams = Array.isArray(item.params) && item.params.length > 0;
        const hasHeaders = Array.isArray(item.headers) && item.headers.length > 0;
        const hasBody = item.body !== undefined;
        const hasAuthDot = item.auth && item.auth.type !== "No Auth";

        // Default active tab: Body if POST/PUT/PATCH with body, else Authorization if auth required, else Params
        const defaultTab = hasBody ? "body" : (hasAuthDot ? "auth" : "params");

        const paramsHtml = hasParams
          ? \`<table class="pm-kv"><thead><tr><th>Key</th><th>Value</th><th>Description</th></tr></thead><tbody>\${item.params.map(p => \`<tr><td><code>\${p.key}</code></td><td><code>\${p.value}</code></td><td>\${p.desc}</td></tr>\`).join("")}</tbody></table>\`
          : \`<div class="empty-msg">No Query Params required for this request.</div>\`;

        const authHtml = \`<div class="empty-msg"><strong>Type:</strong> <code>\${item.auth.type}</code><br/>\${item.auth.detail}</div>\`;

        const headersHtml = hasHeaders
          ? \`<table class="pm-kv"><thead><tr><th>Key</th><th>Value</th></tr></thead><tbody>\${item.headers.map(h => \`<tr><td><code>\${h.key}</code></td><td><code>\${h.value}</code></td></tr>\`).join("")}</tbody></table>\`
          : \`<div class="empty-msg">No custom Headers required.</div>\`;

        const bodyJson = hasBody ? JSON.stringify(item.body, null, 2) : "";
        const bodyHtml = hasBody
          ? \`<div class="body-meta"><span><strong>raw</strong> &bull; <code>JSON</code></span><button class="copy-btn" style="border:1px solid var(--border);border-radius:4px;padding:3px 9px" onclick='copyText(\${JSON.stringify(bodyJson)}, this)'>Copy Body JSON</button></div><pre>\${bodyJson}</pre>\`
          : \`<div class="empty-msg">none — This request does not have a body.</div>\`;

        const resJson = JSON.stringify(item.expectedOutput, null, 2);

        card.innerHTML = \`
          <div class="pm-head" onclick="toggleCard('\${cid}')">
            <span class="method-txt m-\${item.method}">\${item.method}</span>
            <span class="ep-path">\${item.path}</span>
            <span class="ep-summary">\${item.summary}</span>
          </div>
          <div class="pm-body">
            <p class="ep-desc">\${item.desc}</p>
            \${item.note ? \`<div class="note-box">\${item.note}</div>\` : ""}

            <div class="pm-url-bar">
              <div class="pm-method-box m-\${item.method}">\${item.method}</div>
              <div class="pm-url-text">\${fullUrl}</div>
              <button class="copy-btn" onclick="copyText('\${fullUrl}', this)">Copy URL</button>
            </div>

            <div class="pm-tabs">
              <div class="pm-tab \${defaultTab === 'params' ? 'active' : ''}" onclick="switchTab('\${cid}', 'params', this)">Params\${hasParams ? '<span class="dot"></span>' : ''}</div>
              <div class="pm-tab \${defaultTab === 'auth' ? 'active' : ''}" onclick="switchTab('\${cid}', 'auth', this)">Authorization\${hasAuthDot ? '<span class="dot"></span>' : ''}</div>
              <div class="pm-tab \${defaultTab === 'headers' ? 'active' : ''}" onclick="switchTab('\${cid}', 'headers', this)">Headers\${hasHeaders ? '<span class="dot"></span>' : ''}</div>
              <div class="pm-tab \${defaultTab === 'body' ? 'active' : ''}" onclick="switchTab('\${cid}', 'body', this)">Body\${hasBody ? '<span class="dot"></span>' : ''}</div>
            </div>

            <div class="pm-panel \${defaultTab === 'params' ? 'active' : ''}" data-tab="params">\${paramsHtml}</div>
            <div class="pm-panel \${defaultTab === 'auth' ? 'active' : ''}" data-tab="auth">\${authHtml}</div>
            <div class="pm-panel \${defaultTab === 'headers' ? 'active' : ''}" data-tab="headers">\${headersHtml}</div>
            <div class="pm-panel \${defaultTab === 'body' ? 'active' : ''}" data-tab="body">\${bodyHtml}</div>

            <div class="pm-response">
              <div class="pm-res-head">
                <span class="res-title">Expected Response &bull; Body (JSON)</span>
                <span class="status-badge \${item.isErrorExpected ? 'err' : ''}">Status: \${item.expectedStatus}</span>
              </div>
              <pre>\${resJson}</pre>
            </div>
          </div>
        \`;

        root.appendChild(card);
      });
    });

    function toggleCard(id) {
      document.getElementById(id).classList.toggle("open");
    }

    function switchTab(cardId, tabName, el) {
      const card = document.getElementById(cardId);
      card.querySelectorAll(".pm-tab").forEach((t) => t.classList.remove("active"));
      card.querySelectorAll(".pm-panel").forEach((p) => p.classList.remove("active"));
      el.classList.add("active");
      card.querySelector('.pm-panel[data-tab="' + tabName + '"]').classList.add("active");
    }
  </script>
</body>
</html>`;
}
