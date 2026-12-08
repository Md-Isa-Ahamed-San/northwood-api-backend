export function getDocsHtml({ seededBugs }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Northwood API Backend — Docs &amp; Playground</title>
  <style>
    :root {
      --bg: #0b1020;
      --surface: #121a2f;
      --surface-2: #18233f;
      --border: #273558;
      --text: #e6ecf8;
      --muted: #9fb0d3;
      --accent: #60a5fa;
      --get: #22c55e;
      --post: #3b82f6;
      --put: #f59e0b;
      --patch: #a855f7;
      --delete: #ef4444;
      --warn: #fbbf24;
      --code-bg: #080d1a;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Bengali", sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
    }
    .container {
      max-width: 1080px;
      margin: 0 auto;
      padding: 28px 18px 64px;
    }
    header {
      background: linear-gradient(135deg, #131d36, #0f172a);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 24px;
      margin-bottom: 22px;
    }
    h1 {
      margin: 0 0 8px;
      font-size: 1.7rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }
    .pill {
      font-size: 0.78rem;
      padding: 3px 10px;
      border-radius: 999px;
      font-weight: 600;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--accent);
    }
    .pill.warn { color: var(--warn); border-color: rgba(251, 191, 36, 0.35); }
    .subtitle { color: var(--muted); margin: 0 0 16px; }
    .grid-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
      gap: 14px;
      margin-bottom: 24px;
    }
    .info-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px;
    }
    .info-card h3 {
      margin: 0 0 8px;
      font-size: 1rem;
      color: var(--accent);
    }
    .info-card p, .info-card ul {
      margin: 6px 0;
      font-size: 0.92rem;
      color: var(--muted);
    }
    .info-card ul { padding-left: 18px; }
    code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      background: var(--code-bg);
      color: #c7d7fe;
      padding: 2px 6px;
      border-radius: 5px;
      font-size: 0.86em;
    }
    .token-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px 16px;
      margin-bottom: 24px;
    }
    .token-bar label { font-size: 0.9rem; font-weight: 600; }
    .token-bar input {
      flex: 1;
      min-width: 220px;
      background: var(--code-bg);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 8px 10px;
      border-radius: 8px;
      font-family: ui-monospace, monospace;
      font-size: 0.86rem;
    }
    .btn {
      background: var(--surface-2);
      color: var(--text);
      border: 1px solid var(--border);
      padding: 7px 12px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 0.85rem;
      font-weight: 600;
    }
    .btn:hover { border-color: var(--accent); }
    .btn.primary { background: #2563eb; border-color: #3b82f6; color: #fff; }
    .btn.primary:hover { background: #1d4ed8; }
    .section-title {
      margin: 28px 0 12px;
      font-size: 1.18rem;
      border-bottom: 1px solid var(--border);
      padding-bottom: 6px;
    }
    .endpoint {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      margin-bottom: 14px;
      overflow: hidden;
    }
    .endpoint-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      padding: 13px 16px;
      cursor: pointer;
      user-select: none;
    }
    .endpoint-head:hover { background: rgba(255,255,255,0.02); }
    .method {
      font-size: 0.76rem;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 6px;
      min-width: 62px;
      text-align: center;
      color: #fff;
    }
    .GET { background: var(--get); color: #052e16; }
    .POST { background: var(--post); }
    .PUT { background: var(--put); color: #271500; }
    .PATCH { background: var(--patch); }
    .DELETE { background: var(--delete); }
    .path {
      font-family: ui-monospace, monospace;
      font-weight: 600;
      font-size: 0.96rem;
    }
    .summary {
      color: var(--muted);
      font-size: 0.9rem;
      margin-left: auto;
    }
    .endpoint-body {
      border-top: 1px solid var(--border);
      padding: 16px;
      display: none;
    }
    .endpoint.open .endpoint-body { display: block; }
    .cols {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 14px;
    }
    pre {
      background: var(--code-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 12px;
      overflow-x: auto;
      font-size: 0.83rem;
      margin: 6px 0 10px;
      color: #dbeafe;
    }
    textarea.req-input {
      width: 100%;
      min-height: 92px;
      background: var(--code-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
      padding: 10px;
      font-family: ui-monospace, monospace;
      font-size: 0.83rem;
      margin-bottom: 8px;
      resize: vertical;
    }
    .live-output {
      margin-top: 10px;
      display: none;
    }
    .live-output.show { display: block; }
    .status-line {
      font-size: 0.84rem;
      font-weight: 600;
      margin-bottom: 4px;
    }
    .note-box {
      background: rgba(251, 191, 36, 0.08);
      border: 1px solid rgba(251, 191, 36, 0.3);
      border-radius: 8px;
      padding: 10px 12px;
      font-size: 0.88rem;
      color: #fde68a;
      margin: 8px 0 12px;
    }
    .small-label {
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>
        Northwood API Backend
        <span class="pill">REST API Docs</span>
        <span class="pill warn">SEEDED_BUGS=${seededBugs ? "true" : "false"}</span>
      </h1>
      <p class="subtitle">
        SQA API testing practice-এর জন্য standalone backend। নিচে সব API endpoint, কীভাবে request পাঠাতে হবে, আর কেমন output পাবেন সব দেওয়া আছে। চাইলে এখান থেকেই <strong>Try It</strong> button-এ click করে live test করতে পারবেন।
      </p>
      <div>
        <span class="small-label">Base URL:</span>
        <code id="baseUrl"></code>
      </div>
    </header>

    <div class="grid-2">
      <div class="info-card">
        <h3>1. Test Accounts &amp; Token কীভাবে পাবেন?</h3>
        <p>Protected endpoint (<code>/api/profile</code>, <code>/api/admin/stats</code>, <code>/api/orders</code>) call করতে হলে <code>POST /api/auth/login</code> থেকে token নিতে হবে:</p>
        <ul>
          <li><strong>Customer:</strong> <code>rahim@test.com</code> / <code>Pass@123</code></li>
          <li><strong>Admin:</strong> <code>admin@northwood.test</code> / <code>Admin@123</code></li>
          <li><strong>Partner API Key:</strong> header <code>x-api-key: nw-demo-key-2026</code></li>
        </ul>
      </div>
      <div class="info-card">
        <h3>2. Important Notes (QA Practice)</h3>
        <ul>
          <li>এটি একটি <strong>in-memory database</strong>, তাই server restart হলে বা <code>POST /api/reset</code> call করলে data আবার initial অবস্থায় ফিরে যাবে।</li>
          <li><code>SEEDED_BUGS=true</code> থাকলে ২টা intentional bug active থাকে (যেমন: wrong password-এ <code>200 OK</code> এবং negative price-এ <code>201 Created</code>)।</li>
          <li>Postman-এ token পাঠাতে <strong>Authorization &rarr; Bearer Token</strong> select করে token paste করুন।</li>
        </ul>
      </div>
    </div>

    <div class="token-bar">
      <label for="globalToken">Active Bearer Token:</label>
      <input id="globalToken" type="text" placeholder="Login করলে বা নিচের button-এ click করলে token এখানে set হবে" />
      <button class="btn" onclick="setToken('nw_tok_rahim_2026_demo')">Use Customer Token</button>
      <button class="btn" onclick="setToken('nw_tok_admin_2026_demo')">Use Admin Token</button>
      <button class="btn" onclick="setToken('')">Clear</button>
    </div>

    <div id="docsRoot"></div>
  </div>

  <script>
    const BASE_URL = window.location.origin;
    document.getElementById("baseUrl").textContent = BASE_URL;

    function setToken(tok) {
      document.getElementById("globalToken").value = tok;
    }

    const SECTIONS = [
      {
        title: "1. Health & Reset",
        items: [
          {
            method: "GET",
            path: "/api/health",
            summary: "Server ঠিকমতো চলছে কিনা check করার endpoint",
            desc: "Server-এর current status, port আর SEEDED_BUGS flag-এর অবস্থা দেখায়।",
            headers: "None",
            expectedStatus: "200 OK",
            expectedOutput: { status: "ok", service: "northwood-api-backend", port: 4000, seededBugs: true }
          },
          {
            method: "POST",
            path: "/api/reset",
            summary: "Database-কে একদম শুরু অবস্থায় reset করে",
            desc: "Test করার সময় অনেক data add বা delete করলে এই endpoint call করে সব data আবার আগের 6টা product আর 2টা user-এ ফিরিয়ে আনতে পারবেন।",
            headers: "None",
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
            desc: "name, email আর password (8-20 characters) পাঠালে নতুন user create হয়। একই email আবার দিলে 409 Conflict আসবে।",
            headers: "Content-Type: application/json",
            defaultBody: { name: "Test Student", email: "student1@test.com", password: "Password123" },
            expectedStatus: "201 Created (or 400 / 409 on error)",
            expectedOutput: { message: "Registration successful", user: { id: 3, name: "Test Student", email: "student1@test.com", role: "customer" } }
          },
          {
            method: "POST",
            path: "/api/auth/login",
            summary: "Email ও password দিয়ে Bearer token দেয়",
            desc: "সঠিক email ও password দিলে response-এ token পাবেন। এই token-টাই protected endpoint-এ Authorization header হিসেবে পাঠাতে হবে।",
            note: "SEEDED API-BUG-01: ভুল password দিলে 401 Unauthorized আসার কথা, কিন্তু SEEDED_BUGS=true থাকায় 200 OK দিয়ে { success: false, error: 'Invalid credentials' } return করে!",
            headers: "Content-Type: application/json",
            defaultBody: { email: "rahim@test.com", password: "Pass@123" },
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
            summary: "Logged-in user-এর profile দেখায় (Bearer Token লাগে)",
            desc: "Header-এ Authorization: Bearer <token> পাঠাতে হবে। Token না দিলে বা ভুল token দিলে 401 Unauthorized আসবে।",
            auth: "bearer",
            headers: "Authorization: Bearer <token>",
            expectedStatus: "200 OK (or 401 Unauthorized)",
            expectedOutput: { id: 1, name: "Rahim Uddin", email: "rahim@test.com", role: "customer" }
          },
          {
            method: "GET",
            path: "/api/admin/stats",
            summary: "Admin-দের জন্য total stats (Admin Token লাগে)",
            desc: "এখানে admin role-এর token লাগবে (admin@northwood.test)। Customer token দিলে 403 Forbidden আসবে, আর token না দিলে 401 Unauthorized আসবে।",
            auth: "bearer",
            headers: "Authorization: Bearer nw_tok_admin_2026_demo",
            expectedStatus: "200 OK (401 no token, 403 non-admin)",
            expectedOutput: { totalUsers: 2, totalProducts: 6, totalOrders: 1 }
          },
          {
            method: "GET",
            path: "/api/partner/catalog",
            summary: "Partner feed (API Key header লাগে)",
            desc: "এখানে Bearer token না, বরং x-api-key header-এ nw-demo-key-2026 পাঠাতে হবে।",
            apiKey: "nw-demo-key-2026",
            headers: "x-api-key: nw-demo-key-2026",
            expectedStatus: "200 OK (or 401 Unauthorized)",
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
            desc: "সব product দেখতে সরাসরি /api/products call করুন। Filter করতে চাইলে query parameter যোগ করুন, যেমন /api/products?category=bags (bags, home, tech, office, travel)।",
            headers: "None",
            allowPathEdit: true,
            expectedStatus: "200 OK",
            expectedOutput: { count: 6, products: [{ id: 1, name: "Canvas Tote Bag", category: "bags", price: 1200, inStock: true }] }
          },
          {
            method: "GET",
            path: "/api/products/1",
            summary: "একটি product-এর details দেখা",
            desc: "URL-এর শেষে product-এর id দিতে হবে (যেমন 1)। ওই id না থাকলে 404 Not Found আসবে।",
            headers: "None",
            allowPathEdit: true,
            expectedStatus: "200 OK (or 404 Not Found)",
            expectedOutput: { id: 1, name: "Canvas Tote Bag", category: "bags", price: 1200, inStock: true, tags: ["cotton", "daily"], seller: { name: "Northwood Studio", city: "Dhaka" } }
          },
          {
            method: "POST",
            path: "/api/products",
            summary: "নতুন product add করা",
            desc: "name আর price (number, > 0) দেওয়া compulsory। category, inStock, tags optional.",
            note: "SEEDED API-BUG-02: price-এ negative value (যেমন -500) দিলে 400 Bad Request আসার কথা, কিন্তু SEEDED_BUGS=true থাকলে 201 Created হয়ে যায়!",
            headers: "Content-Type: application/json",
            defaultBody: { name: "Mechanical Keyboard", category: "tech", price: 3200, inStock: true, tags: ["rgb", "gaming"] },
            expectedStatus: "201 Created (or 400 Bad Request)",
            expectedOutput: { id: 7, name: "Mechanical Keyboard", category: "tech", price: 3200, inStock: true, tags: ["rgb", "gaming"], seller: { name: "Northwood Studio", city: "Dhaka" } }
          },
          {
            method: "PUT",
            path: "/api/products/1",
            summary: "পুরো product object replace/update করা",
            desc: "PUT request-এ full object (name, category, price) পাঠাতে হবে। কোনো field বাদ দিলে 400 Bad Request আসবে।",
            headers: "Content-Type: application/json",
            allowPathEdit: true,
            defaultBody: { name: "Canvas Tote Bag V2", category: "bags", price: 1350, inStock: true, tags: ["cotton"] },
            expectedStatus: "200 OK (or 400 / 404)",
            expectedOutput: { id: 1, name: "Canvas Tote Bag V2", category: "bags", price: 1350, inStock: true, tags: ["cotton"] }
          },
          {
            method: "PATCH",
            path: "/api/products/1",
            summary: "Product-এর শুধু কিছু field update করা",
            desc: "সব field না পাঠিয়ে শুধু যেটা change করতে চান (যেমন শুধু price বা inStock) সেটাই JSON body-তে পাঠান।",
            headers: "Content-Type: application/json",
            allowPathEdit: true,
            defaultBody: { price: 1100 },
            expectedStatus: "200 OK (or 404 Not Found)",
            expectedOutput: { id: 1, name: "Canvas Tote Bag", category: "bags", price: 1100, inStock: true }
          },
          {
            method: "DELETE",
            path: "/api/products/1",
            summary: "Product delete করা",
            desc: "ওই id-এর product delete করে দেয়। Product না পেলে 404 Not Found আসে।",
            headers: "None",
            allowPathEdit: true,
            expectedStatus: "200 OK (or 404 Not Found)",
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
            summary: "নতুন order place করা (Bearer Token লাগে)",
            desc: "Subtotal >= 1000 হলে 5% discount, আর coupon 'SAVE10' দিলে আরও 10% (মোট 15%) discount calculate করে order confirm করে।",
            auth: "bearer",
            headers: "Content-Type: application/json + Authorization: Bearer <token>",
            defaultBody: { productId: 1, qty: 1, coupon: "SAVE10" },
            expectedStatus: "201 Created (401 no token, 404 product not found)",
            expectedOutput: { id: 102, userId: 1, items: [{ productId: 1, qty: 1, price: 1200 }], coupon: "SAVE10", subtotal: 1200, discountPercent: 15, total: 1020, status: "CONFIRMED" }
          },
          {
            method: "GET",
            path: "/api/error-demo",
            summary: "500 Server Error test করার demo endpoint",
            desc: "Postman test-এ server error (500) কীভাবে handle করতে হয় তা practice করার জন্য এই endpoint সবসময় 500 return করে।",
            headers: "None",
            expectedStatus: "500 Internal Server Error",
            expectedOutput: { error: "Internal Server Error: database connection timeout" }
          }
        ]
      }
    ];

    const root = document.getElementById("docsRoot");
    let cardIndex = 0;

    SECTIONS.forEach((section) => {
      const h2 = document.createElement("h2");
      h2.className = "section-title";
      h2.textContent = section.title;
      root.appendChild(h2);

      section.items.forEach((item) => {
        const id = "ep_" + cardIndex++;
        const card = document.createElement("div");
        card.className = "endpoint";
        card.id = id;

        const hasBody = item.defaultBody !== undefined;
        const bodyJson = hasBody ? JSON.stringify(item.defaultBody, null, 2) : "";
        const expectedJson = JSON.stringify(item.expectedOutput, null, 2);

        card.innerHTML = \`
          <div class="endpoint-head" onclick="toggleCard('\${id}')">
            <span class="method \${item.method}">\${item.method}</span>
            <span class="path">\${item.path}</span>
            <span class="summary">\${item.summary}</span>
          </div>
          <div class="endpoint-body">
            <p style="margin-top:0">\${item.desc}</p>
            \${item.note ? \`<div class="note-box">\${item.note}</div>\` : ""}
            <p style="font-size:0.88rem;color:var(--muted)"><strong>Required Headers:</strong> <code>\${item.headers}</code></p>
            <div class="cols">
              <div>
                <div class="small-label">Try It (Live Request)</div>
                \${item.allowPathEdit ? \`<input id="\${id}_path" class="req-input" style="min-height:auto;margin-top:6px" value="\${item.path}" />\` : \`<input id="\${id}_path" type="hidden" value="\${item.path}" />\`}
                \${hasBody ? \`<textarea id="\${id}_body" class="req-input">\${bodyJson}</textarea>\` : \`<p style="font-size:0.85rem;color:var(--muted)">No request body needed.</p>\`}
                <button class="btn primary" onclick="runRequest('\${id}', '\${item.method}', '\${item.auth || ""}', '\${item.apiKey || ""}')">Send Request</button>
              </div>
              <div>
                <div class="small-label">Expected Output (\${item.expectedStatus})</div>
                <pre>\${expectedJson}</pre>
              </div>
            </div>
            <div id="\${id}_out" class="live-output">
              <div id="\${id}_status" class="status-line"></div>
              <pre id="\${id}_res"></pre>
            </div>
          </div>
        \`;
        root.appendChild(card);
      });
    });

    function toggleCard(id) {
      document.getElementById(id).classList.toggle("open");
    }

    async function runRequest(id, method, authType, apiKey) {
      const path = document.getElementById(id + "_path").value.trim();
      const bodyEl = document.getElementById(id + "_body");
      const outBox = document.getElementById(id + "_out");
      const statusEl = document.getElementById(id + "_status");
      const resEl = document.getElementById(id + "_res");

      const headers = {};
      if (authType === "bearer") {
        const tok = document.getElementById("globalToken").value.trim();
        if (tok) headers["Authorization"] = "Bearer " + tok;
      }
      if (apiKey) {
        headers["x-api-key"] = apiKey;
      }

      const opts = { method, headers };
      if (bodyEl) {
        headers["Content-Type"] = "application/json";
        opts.body = bodyEl.value;
      }

      outBox.classList.add("show");
      statusEl.textContent = "Sending request...";
      resEl.textContent = "";

      try {
        const res = await fetch(BASE_URL + path, opts);
        const text = await res.text();
        let formatted = text;
        try {
          const parsed = JSON.parse(text);
          formatted = JSON.stringify(parsed, null, 2);
          if (path === "/api/auth/login" && parsed.token) {
            setToken(parsed.token);
          }
        } catch {}
        statusEl.textContent = "Live Status: " + res.status + " " + res.statusText;
        statusEl.style.color = res.ok ? "#4ade80" : "#f87171";
        resEl.textContent = formatted;
      } catch (err) {
        statusEl.textContent = "Request failed";
        statusEl.style.color = "#f87171";
        resEl.textContent = err.message;
      }
    }
  </script>
</body>
</html>`;
}
