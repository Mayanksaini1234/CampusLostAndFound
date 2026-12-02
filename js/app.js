/* Campus Lost & Found: browser-only academic demonstration. */
const KEY = {
  users: "campus_users",
  items: "campus_items",
  claims: "campus_claims",
  notifications: "campus_notifications",
  categories: "campus_categories",
  current: "campus_currentUser",
};
const CATS = [
  "ID Card",
  "Electronics",
  "Books",
  "Accessories",
  "Stationery",
  "Wallet/Purse",
  "Clothing",
  "Other",
];
const categories = () => (get("categories").length ? get("categories") : CATS);
const id = () =>
  `R${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
const get = (k) => JSON.parse(localStorage.getItem(KEY[k]) || "[]");
const put = (k, v) => localStorage.setItem(KEY[k], JSON.stringify(v));
const user = () => JSON.parse(localStorage.getItem(KEY.current) || "null");
function seed() {
  if (localStorage.getItem(KEY.users)) return;
  let users = [
    {
      id: "u-admin",
      name: "Portal Administrator",
      email: "admin@jiit.edu",
      enrollment: "ADMIN",
      password: "Admin@123",
      role: "Administrator",
      active: true,
      contact: "",
    },
    {
      id: "u-1",
      name: "Aarav Sharma",
      email: "aarav@jiit.edu",
      enrollment: "22103001",
      password: "Student@123",
      role: "Student",
      active: true,
      contact: "",
    },
    {
      id: "u-2",
      name: "Meera Kapoor",
      email: "meera@jiit.edu",
      enrollment: "FAC-104",
      password: "Faculty@123",
      role: "Faculty",
      active: true,
      contact: "",
    },
  ];
  put("users", users);
  put("categories", CATS);
  let samples = [
    [
      "Blue ID card",
      "ID Card",
      "Lost",
      "Library entrance",
      "2026-10-28",
      "A blue institute ID card in a clear sleeve.",
    ],
    [
      "Wireless earbuds",
      "Electronics",
      "Found",
      "Cafeteria, ground floor",
      "2026-11-02",
      "White wireless earbuds in a charging case.",
    ],
    [
      "Calculus textbook",
      "Books",
      "Lost",
      "Block C, Room 204",
      "2026-11-05",
      "Stewart Calculus, eighth edition with notes.",
    ],
    [
      "Black wallet",
      "Wallet/Purse",
      "Found",
      "Sports complex reception",
      "2026-11-08",
      "Small black leather wallet. Owner can identify contents.",
    ],
    [
      "Silver water bottle",
      "Accessories",
      "Lost",
      "Central lawn",
      "2026-11-09",
      "Insulated bottle with a small mountain sticker.",
    ],
    [
      "USB-C charger",
      "Electronics",
      "Found",
      "Lab 3, Block A",
      "2026-11-10",
      "65W charger and cable left by a desk.",
    ],
    [
      "Sketchbook",
      "Books",
      "Lost",
      "Art studio",
      "2026-11-11",
      "A5 kraft-cover sketchbook with initials inside.",
    ],
    [
      "Red umbrella",
      "Accessories",
      "Found",
      "Main gate security",
      "2026-11-12",
      "Compact red umbrella, found after afternoon rain.",
    ],
    [
      "Notebook and pens",
      "Stationery",
      "Lost",
      "Lecture hall 5",
      "2026-11-13",
      "Green notebook with two black pens.",
    ],
    [
      "Grey hoodie",
      "Clothing",
      "Found",
      "Hostel common room",
      "2026-11-14",
      "Grey zip hoodie, medium size.",
    ],
  ];
  put(
    "items",
    samples.map((x, i) => ({
      id: `ITM-${1001 + i}`,
      name: x[0],
      category: x[1],
      type: x[2],
      location: x[3],
      date: x[4],
      description: x[5],
      image: "",
      owner: i % 2 ? "u-2" : "u-1",
      ownerName: i % 2 ? "Meera Kapoor" : "Aarav Sharma",
      status: "Active",
      created: new Date(x[4]).toISOString(),
    })),
  );
  put("claims", [
    {
      id: "CLM-1001",
      itemId: "ITM-1002",
      itemName: "Wireless earbuds",
      userId: "u-1",
      name: "Aarav Sharma",
      email: "aarav@jiit.edu",
      evidence: "I can provide the Bluetooth device name.",
      marks: "Small scratch near the hinge",
      details: "Found the matching case at home.",
      status: "Pending",
      created: new Date().toISOString(),
      note: "",
    },
    {
      id: "CLM-1002",
      itemId: "ITM-1004",
      itemName: "Black wallet",
      userId: "u-2",
      name: "Meera Kapoor",
      email: "meera@jiit.edu",
      evidence: "Contains a library card ending 419.",
      marks: "Initials MK inside",
      details: "Wallet was misplaced yesterday.",
      status: "Rejected",
      created: new Date().toISOString(),
      note: "Details did not match the item.",
    },
  ]);
  put("notifications", []);
}
function notify(uid, title, text) {
  let a = get("notifications");
  a.unshift({
    id: id(),
    userId: uid,
    title,
    text,
    created: new Date().toISOString(),
    read: false,
  });
  put("notifications", a);
}
function esc(x = "") {
  return String(x).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function msg(s, err = false) {
  let el = document.querySelector("#message");
  if (el) {
    el.textContent = s;
    el.className = "notice" + (err ? " error" : "");
    el.hidden = false;
  } else {
    let t = document.createElement("div");
    t.className = "toast";
    t.textContent = s;
    document.body.append(t);
    setTimeout(() => t.remove(), 2600);
  }
}
const date = (s) =>
  s
    ? new Date(s + "T00:00:00").toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";
function requireUser() {
  if (!user()) {
    location.href = "login.html";
    return false;
  }
  return true;
}
function requireAdmin() {
  if (!user()) {
    location.href = "../login.html";
    return false;
  }
  if (user().role !== "Administrator") {
    location.href = "../dashboard.html";
    return false;
  }
  return true;
}
const links = [
  ["dashboard.html", "Dashboard"],
  ["report-lost.html", "Report Lost Item"],
  ["report-found.html", "Report Found Item"],
  ["browse.html", "Browse Items"],
  ["my-reports.html", "My Reports"],
  ["my-claims.html", "My Claims"],
  ["notifications.html", "Notifications"],
  ["profile.html", "Profile"],
];
function sidebar(admin = false) {
  let prefix = admin ? "../" : "";
  let ls = admin
    ? [
        ["admin-dashboard.html", "Dashboard"],
        ["admin-users.html", "Manage Users"],
        ["admin-items.html", "Manage Items"],
        ["admin-claims.html", "Manage Claims"],
      ]
    : links;
  return `<aside class="sidebar">${ls.map(([href, n]) => `<a class="side-link" href="${prefix + href}">${n}</a>`).join("")}<a class="side-link" href="${prefix}index.html" data-logout>Logout</a></aside>`;
}
function shell(title, body, admin = false) {
  document.body.innerHTML = `<header class="topbar"><a class="brand" href="${admin ? "../index.html" : "index.html"}"><span class="brand-mark">↗</span> CampusFind</a><div class="nav-links"><a href="${admin ? "../browse.html" : "browse.html"}">Browse</a><a href="${admin ? "../dashboard.html" : "dashboard.html"}">Dashboard</a><a class="btn btn-primary" href="${admin ? "../report-lost.html" : "report-lost.html"}">＋ Report item</a></div></header><div class="sidebar-layout">${sidebar(admin)}<main class="main-content"><div class="page-title"><div><span class="eyebrow">${admin ? "Administration" : "Campus portal"}</span><h1>${title}</h1></div><span class="pill">${esc(user()?.name || "")}</span></div>${body}</main></div>`;
}
const itemLink = (x) => `item-details.html?id=${encodeURIComponent(x.id)}`;
function itemCard(x) {
  let symbol =
    {
      Electronics: "🎧",
      Books: "📚",
      "ID Card": "🪪",
      Accessories: "🎒",
      "Wallet/Purse": "👛",
      Clothing: "🧥",
      Stationery: "✏️",
    }[x.category] || "📦";
  return `<article class="card item-card"><a href="${itemLink(x)}"><div class="item-visual">${x.image ? `<img src="${x.image}" alt="${esc(x.name)}" style="width:100%;height:100%;object-fit:cover">` : symbol}</div></a><div class="item-body"><div class="row"><span class="badge ${x.type.toLowerCase()}">${x.type}</span><span class="muted" style="font-size:12px">${esc(x.category)}</span></div><h3 style="margin-top:10px">${esc(x.name)}</h3><div class="item-meta">📍 ${esc(x.location)} · ${date(x.date)}</div><p>${esc(x.description.slice(0, 90))}${x.description.length > 90 ? "…" : ""}</p><a class="btn btn-light" href="${itemLink(x)}">View details</a></div></article>`;
}
function activeItems() {
  return get("items").filter((x) => x.status === "Active");
}
function landing() {
  let all = activeItems();
  document.body.innerHTML = `<header class="topbar"><a class="brand" href="index.html"><span class="brand-mark">↗</span> CampusFind</a><nav class="nav-links"><a href="#how">How it works</a><a href="browse.html">Browse items</a><a href="login.html">Log in</a><a class="btn btn-primary" href="register.html">Join the portal</a></nav></header><section class="hero"><div class="hero-inner"><div><span class="eyebrow">Jaypee Institute · Campus community</span><h1>Lost Something on Campus? Let's Find It.</h1><p>A trusted place for students, faculty and staff to report belongings, reconnect with owners and make campus a little less forgetful.</p><div class="hero-actions"><a class="btn btn-primary" href="report-lost.html">Report Lost Item</a><a class="btn btn-outline" href="report-found.html">Report Found Item</a></div></div><div class="hero-art"><span>🎒</span><div class="art-note one">✓ Reunited on campus</div><div class="art-note two">10 recent reports</div></div></div></section><main class="container"><section class="section"><div class="section-head"><div><span class="eyebrow">Community board</span><h2>Recently reported</h2></div><a class="btn btn-light" href="browse.html">Explore all items →</a></div><div class="grid">${all.slice().reverse().slice(0, 3).map(itemCard).join("")}</div></section><section class="section" id="how"><div class="section-head"><div><span class="eyebrow">Simple by design</span><h2>How it works</h2></div></div><div class="grid"><article class="card"><span class="eyebrow">01 / Report</span><h3>Share what happened</h3><p>Add a clear description, date and campus location. A photo can help others recognize it.</p></article><article class="card"><span class="eyebrow">02 / Search</span><h3>Explore the board</h3><p>Filter reports by category and type to find a possible match across campus.</p></article><article class="card"><span class="eyebrow">03 / Reconnect</span><h3>Verify and recover</h3><p>Submit private ownership details for found items. Administrators coordinate review.</p></article></div></section><section class="stats"><div class="stat"><span>Active listings</span><strong>${all.length}</strong></div><div class="stat"><span>Lost reports</span><strong>${all.filter((x) => x.type === "Lost").length}</strong></div><div class="stat"><span>Found reports</span><strong>${all.filter((x) => x.type === "Found").length}</strong></div><div class="stat"><span>Community members</span><strong>${get("users").length}</strong></div></section></main><footer class="footer"><a class="brand" href="index.html"><span class="brand-mark">↗</span> CampusFind</a><p>Campus Lost & Found Management Portal · Jaypee Institute of Information Technology</p><p>For assistance, contact your campus administration.</p></footer>`;
}
function formPage(title, type) {
  if (!requireUser()) return;
  let isLost = type === "Lost";
  shell(
    title,
    `<div class="card" style="max-width:820px;margin-top:22px"><p>Tell the campus community what ${isLost ? "you misplaced" : "you discovered"}. Your report will be visible in active listings.</p><div id="message" hidden></div><form id="item-form" class="form-grid"><div class="field"><label>Item name *</label><input name="name" required maxlength="80" placeholder="e.g. Blue water bottle"></div><div class="field"><label>Category *</label><select name="category" required>${CATS.map((x) => `<option>${x}</option>`).join("")}</select></div><div class="field"><label>Date ${isLost ? "lost" : "found"} *</label><input name="date" type="date" required max="${new Date().toISOString().slice(0, 10)}"></div><div class="field"><label>Campus location *</label><input name="location" required maxlength="100" placeholder="Building, room or area"></div><div class="field full"><label>Description *</label><textarea name="description" required minlength="10" maxlength="600" placeholder="Distinctive details that can help identify the item"></textarea></div><div class="field full"><label>Optional image (JPG, PNG or WEBP, up to 1 MB)</label><input type="file" name="image" accept="image/jpeg,image/png,image/webp"><img class="preview" hidden></div><div class="field full"><button class="btn btn-primary">Submit ${type.toLowerCase()} report</button></div></form></div>`,
  );
  imagePreview();
  document.querySelector("#item-form").onsubmit = async (e) => {
    e.preventDefault();
    let f = new FormData(e.currentTarget),
      img = await readImage(e.currentTarget.elements.image.files[0]);
    let u = user(),
      items = get("items");
    let x = {
      id: id(),
      name: f.get("name").trim(),
      category: f.get("category"),
      type,
      date: f.get("date"),
      location: f.get("location").trim(),
      description: f.get("description").trim(),
      image: img,
      owner: u.id,
      ownerName: u.name,
      status: "Active",
      created: new Date().toISOString(),
    };
    items.push(x);
    try {
      put("items", items);
      notify(u.id, `${type} report submitted`, `${x.name} is now listed.`);
      location.href = "my-reports.html";
    } catch {
      msg(
        "Could not save this image. Try a smaller image or submit without it.",
        true,
      );
    }
  };
}
function readImage(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve("");
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 1024 * 1024
    )
      return reject(msg("Choose a JPG, PNG or WEBP image up to 1 MB.", true));
    let r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}
function imagePreview() {
  let input = document.querySelector("input[type=file]");
  if (input)
    input.onchange = () => {
      let f = input.files[0],
        im = document.querySelector(".preview");
      if (
        f &&
        f.size <= 1048576 &&
        ["image/jpeg", "image/png", "image/webp"].includes(f.type)
      ) {
        im.src = URL.createObjectURL(f);
        im.hidden = false;
      } else if (f) {
        im.hidden = true;
        msg("Choose a JPG, PNG or WEBP image up to 1 MB.", true);
      }
    };
}
function table(rows, headers) {
  return `<div class="table-wrap"><table><thead><tr>${headers.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${rows || `<tr><td colspan="${headers.length}" class="empty">Nothing here yet.</td></tr>`}</tbody></table></div>`;
}
function dashboard() {
  if (!requireUser()) return;
  let u = user(),
    mine = get("items").filter((x) => x.owner === u.id),
    claims = get("claims").filter((x) => x.userId === u.id),
    stats = [
      ["Total reports", mine.length],
      ["Lost items", mine.filter((x) => x.type === "Lost").length],
      ["Found items", mine.filter((x) => x.type === "Found").length],
      ["Pending claims", claims.filter((x) => x.status === "Pending").length],
    ];
  shell(
    "Good to see you, " + esc(u.name.split(" ")[0]),
    `<p>Here is your campus activity at a glance.</p><div class="stats">${stats.map((x) => `<div class="stat"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("")}</div><div class="row"><a class="btn btn-primary" href="report-lost.html">＋ Report lost item</a><a class="btn btn-outline" href="report-found.html">＋ Report found item</a><a class="btn btn-outline" href="browse.html">Browse listings</a></div><section class="section"><div class="section-head"><div><h2>Recent activity</h2><p>Your latest reports and updates</p></div><a href="my-reports.html" class="btn btn-light">My reports</a></div>${table(
      mine
        .slice(-5)
        .reverse()
        .map(
          (x) =>
            `<tr><td><a href="${itemLink(x)}"><b>${esc(x.name)}</b></a></td><td><span class="badge ${x.type.toLowerCase()}">${x.type}</span></td><td>${date(x.date)}</td><td><span class="badge ${x.status.toLowerCase()}">${x.status}</span></td></tr>`,
        )
        .join(""),
      ["Item", "Type", "Date", "Status"],
    )}</section>`,
  );
}
function browse() {
  let cats = CATS;
  document.body.innerHTML = `<header class="topbar"><a class="brand" href="index.html"><span class="brand-mark">↗</span> CampusFind</a><nav class="nav-links"><a href="dashboard.html">Dashboard</a><a class="btn btn-primary" href="report-lost.html">＋ Report item</a></nav></header><main class="container"><div class="page-title"><div><span class="eyebrow">Community board</span><h1>Browse items</h1><p>Search active lost and found reports around campus.</p></div></div><div class="toolbar"><input id="search" placeholder="Search items, places or descriptions"><select id="category"><option value="">All categories</option>${cats.map((x) => `<option>${x}</option>`).join("")}</select><select id="type"><option value="">Lost & found</option><option>Lost</option><option>Found</option></select><input id="from" type="date" aria-label="From date"><input id="to" type="date" aria-label="To date"><select id="sort"><option value="latest">Latest first</option><option value="oldest">Oldest first</option></select></div><p id="count" class="muted"></p><div class="grid" id="items-grid"></div></main>`;
  let render = () => {
    let q = document.querySelector("#search").value.toLowerCase(),
      cat = document.querySelector("#category").value,
      type = document.querySelector("#type").value,
      from = document.querySelector("#from").value,
      to = document.querySelector("#to").value,
      sort = document.querySelector("#sort").value;
    let a = activeItems()
      .filter(
        (x) =>
          (!q ||
            [x.name, x.description, x.location, x.category]
              .join(" ")
              .toLowerCase()
              .includes(q)) &&
          (!cat || x.category === cat) &&
          (!type || x.type === type) &&
          (!from || x.date >= from) &&
          (!to || x.date <= to),
      )
      .sort((a, b) =>
        sort === "latest"
          ? b.created.localeCompare(a.created)
          : a.created.localeCompare(b.created),
      );
    document.querySelector("#items-grid").innerHTML =
      a.map(itemCard).join("") ||
      '<div class="empty card">No matching items. Try changing your filters.</div>';
    document.querySelector("#count").textContent =
      `${a.length} item${a.length === 1 ? "" : "s"} found`;
  };
  document
    .querySelectorAll(".toolbar input,.toolbar select")
    .forEach((x) => (x.oninput = render));
  render();
}
function details() {
  let x = get("items").find(
    (a) => a.id === new URLSearchParams(location.search).get("id"),
  );
  if (!x) {
    document.body.innerHTML =
      '<main class="container"><h1>Item not found</h1><a href="browse.html">Back to browse</a></main>';
    return;
  }
  let u = user();
  document.body.innerHTML = `<header class="topbar"><a class="brand" href="index.html"><span class="brand-mark">↗</span> CampusFind</a><nav class="nav-links"><a href="browse.html">Browse items</a><a href="dashboard.html">Dashboard</a></nav></header><main class="container"><a href="browse.html" class="muted">← Back to listings</a><div class="detail-layout" style="margin-top:20px"><div class="detail-image">${x.image ? `<img src="${x.image}" alt="${esc(x.name)}" style="width:100%;height:100%;object-fit:cover;border-radius:14px">` : "📦"}</div><div><span class="badge ${x.type.toLowerCase()}">${x.type}</span> <span class="badge">${esc(x.category)}</span><h1 style="margin-top:14px">${esc(x.name)}</h1><p>${esc(x.description)}</p><div class="card"><p><b>${x.type === "Lost" ? "Date lost" : "Date found"}</b><br>${date(x.date)}</p><p><b>Campus location</b><br>${esc(x.location)}</p><p><b>Reported by</b><br>${esc(x.ownerName || "Campus community member")}</p><p><b>Listing status</b><br>${esc(x.status)}</p></div>${x.type === "Found" && x.status === "Active" ? `<p><a class="btn btn-primary" href="claim.html?id=${encodeURIComponent(x.id)}">Submit ownership claim</a></p>` : ""}${x.type === "Lost" ? '<p class="muted">If this looks like your item, contact the reporter through campus administration.</p>' : ""}</div></div></main>`;
}
function claimPage() {
  if (!requireUser()) return;
  let x = get("items").find(
    (a) => a.id === new URLSearchParams(location.search).get("id"),
  );
  if (!x || x.type !== "Found" || x.status !== "Active") {
    location.href = "browse.html";
    return;
  }
  let u = user();
  shell(
    "Submit ownership claim",
    `<p>Ownership evidence is private and visible only to administrators.</p><div class="card" style="max-width:800px"><div class="notice">Claiming: <b>${esc(x.name)}</b> · ${esc(x.category)}</div><div id="message" hidden></div><form id="claim-form" class="form-grid"><div class="field"><label>Item ID</label><input value="${esc(x.id)}" readonly></div><div class="field"><label>Item name</label><input value="${esc(x.name)}" readonly></div><div class="field"><label>Your name *</label><input name="name" required value="${esc(u.name)}"></div><div class="field"><label>Email *</label><input name="email" type="email" required value="${esc(u.email)}"></div><div class="field full"><label>Ownership evidence *</label><textarea name="evidence" required minlength="8" placeholder="Describe details only the owner would know"></textarea></div><div class="field full"><label>Identifying marks</label><input name="marks" placeholder="Scratches, initials, stickers, etc."></div><div class="field full"><label>Additional description</label><textarea name="details"></textarea></div><div class="field full"><button class="btn btn-primary">Submit claim</button></div></form></div>`,
  );
  document.querySelector("#claim-form").onsubmit = (e) => {
    e.preventDefault();
    let claims = get("claims");
    if (
      claims.some(
        (c) => c.itemId === x.id && c.userId === u.id && c.status === "Pending",
      )
    )
      return msg("You already have a pending claim for this item.", true);
    let f = new FormData(e.currentTarget);
    claims.push({
      id: id(),
      itemId: x.id,
      itemName: x.name,
      userId: u.id,
      name: f.get("name"),
      email: f.get("email"),
      evidence: f.get("evidence"),
      marks: f.get("marks"),
      details: f.get("details"),
      status: "Pending",
      created: new Date().toISOString(),
      note: "",
    });
    put("claims", claims);
    notify(
      u.id,
      "Claim submitted",
      `Your claim for ${x.name} is pending review.`,
    );
    location.href = "my-claims.html";
  };
}
function myReports() {
  if (!requireUser()) return;
  let u = user(),
    a = get("items")
      .filter((x) => x.owner === u.id)
      .reverse();
  shell(
    "My reports",
    `<p>Manage the items you have reported.</p><div class="row"><a class="btn btn-primary" href="report-lost.html">＋ Lost item</a><a class="btn btn-outline" href="report-found.html">＋ Found item</a></div><div style="margin-top:20px">${table(a.map((x) => `<tr><td><b>${esc(x.name)}</b><div class="muted">${esc(x.category)}</div></td><td><span class="badge ${x.type.toLowerCase()}">${x.type}</span></td><td>${date(x.date)}</td><td><span class="badge ${x.status.toLowerCase()}">${x.status}</span></td><td><a class="btn btn-light" href="${itemLink(x)}">View</a> ${x.status === "Active" ? `<button class="btn btn-outline" data-edit="${x.id}">Edit</button> <button class="btn btn-danger" data-delete="${x.id}">Delete</button>` : ""}</td></tr>`).join(""), ["Item", "Type", "Submitted date", "Status", "Actions"])}</div>`,
  );
  document.querySelectorAll("[data-delete]").forEach(
    (b) =>
      (b.onclick = () => {
        if (confirm("Delete this report?")) {
          put(
            "items",
            get("items").filter((x) => x.id !== b.dataset.delete),
          );
          myReports();
        }
      }),
  );
  document
    .querySelectorAll("[data-edit]")
    .forEach((b) => (b.onclick = () => editItem(b.dataset.edit)));
}
function editItem(itemId) {
  let x = get("items").find((a) => a.id === itemId),
    name = prompt("Item name", x.name);
  if (name === null) return;
  let description = prompt("Description", x.description);
  if (description === null) return;
  let a = get("items");
  a[a.findIndex((y) => y.id === itemId)] = {
    ...x,
    name: name.trim(),
    description: description.trim(),
  };
  put("items", a);
  myReports();
}
function myClaims() {
  if (!requireUser()) return;
  let a = get("claims")
    .filter((x) => x.userId === user().id)
    .reverse();
  shell(
    "My claims",
    `<p>Track claim decisions and administrator messages.</p>${table(a.map((x) => `<tr><td><b>${esc(x.itemName)}</b><div class="muted">${x.itemId}</div></td><td>${new Date(x.created).toLocaleDateString()}</td><td><span class="badge ${x.status.toLowerCase()}">${x.status}</span></td><td>${esc(x.note || "Awaiting administrator review")}</td></tr>`).join(""), ["Claimed item", "Submitted", "Status", "Review message"])}`,
  );
}
function notifications() {
  if (!requireUser()) return;
  let a = get("notifications").filter((x) => x.userId === user().id);
  shell(
    "Notifications",
    `<p>Updates about your reports and claims.</p><div class="grid">${a.map((x) => `<article class="card"><span class="eyebrow">${new Date(x.created).toLocaleString()}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`).join("") || '<div class="empty card">No notifications yet.</div>'}</div>`,
  );
}
function profile() {
  if (!requireUser()) return;
  let u = user();
  shell(
    "Profile",
    `<p>Your account information.</p><div class="card" style="max-width:650px"><div id="message" hidden></div><form id="profile-form"><div class="field"><label>Full name</label><input name="name" required value="${esc(u.name)}"></div><div class="field"><label>Email address</label><input name="email" type="email" required value="${esc(u.email)}"></div><div class="field"><label>Contact information</label><input name="contact" value="${esc(u.contact || "")}" placeholder="Phone or preferred contact"></div><div class="field"><label>Enrollment number</label><input value="${esc(u.enrollment)}" disabled></div><button class="btn btn-primary">Save profile</button></form></div>`,
  );
  document.querySelector("#profile-form").onsubmit = (e) => {
    e.preventDefault();
    let f = new FormData(e.currentTarget),
      users = get("users");
    if (users.some((x) => x.email === f.get("email") && x.id !== u.id))
      return msg("That email is already in use.", true);
    let next = {
      ...u,
      name: f.get("name").trim(),
      email: f.get("email").trim(),
      contact: f.get("contact").trim(),
    };
    users[users.findIndex((x) => x.id === u.id)] = next;
    put("users", users);
    localStorage.setItem(KEY.current, JSON.stringify(next));
    msg("Profile saved.");
  };
}
function register() {
  document.body.innerHTML = `<header class="topbar"><a class="brand" href="index.html"><span class="brand-mark">↗</span> CampusFind</a><a href="login.html">Log in</a></header><main class="auth-wrap"><section class="auth-card"><span class="eyebrow">Campus community</span><h1>Create your account</h1><p>Join students, faculty and staff using CampusFind.</p><div id="message" hidden></div><form id="register-form"><div class="field"><label>Full name *</label><input name="name" required></div><div class="field"><label>Email address *</label><input name="email" type="email" required></div><div class="field"><label>Enrollment number *</label><input name="enrollment" required></div><div class="field"><label>Role *</label><select name="role"><option>Student</option><option>Faculty</option><option>Staff</option></select></div><div class="field"><label>Password *</label><input name="password" type="password" minlength="8" required placeholder="At least 8 chars, upper/lower & number"></div><div class="field"><label>Confirm password *</label><input name="confirm" type="password" required></div><button class="btn btn-primary" style="width:100%">Create account</button></form><div class="divider"></div><p>Already registered? <a href="login.html" style="color:var(--blue)">Log in</a></p></section></main>`;
  document.querySelector("#register-form").onsubmit = (e) => {
    e.preventDefault();
    let f = new FormData(e.currentTarget),
      email = f.get("email").trim().toLowerCase(),
      pass = f.get("password");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return msg("Enter a valid email address.", true);
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}/.test(pass))
      return msg(
        "Use at least 8 characters with upper/lowercase letters and a number.",
        true,
      );
    if (pass !== f.get("confirm")) return msg("Passwords do not match.", true);
    let a = get("users");
    if (a.some((x) => x.email.toLowerCase() === email))
      return msg("An account with that email already exists.", true);
    a.push({
      id: id(),
      name: f.get("name").trim(),
      email,
      enrollment: f.get("enrollment").trim(),
      password: pass,
      role: f.get("role"),
      active: true,
      contact: "",
    });
    put("users", a);
    msg("Account created. You can now log in.");
  };
}
function login() {
  document.body.innerHTML = `<header class="topbar"><a class="brand" href="index.html"><span class="brand-mark">↗</span> CampusFind</a><a href="register.html">Create account</a></header><main class="auth-wrap"><section class="auth-card"><span class="eyebrow">Welcome back</span><h1>Log in</h1><p>Continue to your campus portal.</p><div id="message" hidden></div><form id="login-form"><div class="field"><label>Email address</label><input name="email" type="email" required></div><div class="field"><label>Password</label><input name="password" type="password" required></div><button class="btn btn-primary" style="width:100%">Log in</button></form><div class="divider"></div><p><b>Demo administrator</b><br>admin@jiit.edu · Admin@123</p><p><b>Demo student</b><br>aarav@jiit.edu · Student@123</p><p>New here? <a href="register.html" style="color:var(--blue)">Create an account</a></p></section></main>`;
  document.querySelector("#login-form").onsubmit = (e) => {
    e.preventDefault();
    let f = new FormData(e.currentTarget),
      u = get("users").find(
        (x) =>
          x.email.toLowerCase() === f.get("email").trim().toLowerCase() &&
          x.password === f.get("password"),
      );
    if (!u || !u.active)
      return msg(
        "Email or password is incorrect, or this account is inactive.",
        true,
      );
    localStorage.setItem(KEY.current, JSON.stringify(u));
    location.href =
      u.role === "Administrator"
        ? "admin/admin-dashboard.html"
        : "dashboard.html";
  };
}
function adminDashboard() {
  if (!requireAdmin()) return;
  let items = get("items"),
    claims = get("claims");
  let s = [
    ["Registered users", get("users").length],
    ["Lost reports", items.filter((x) => x.type === "Lost").length],
    ["Found reports", items.filter((x) => x.type === "Found").length],
    ["Pending claims", claims.filter((x) => x.status === "Pending").length],
    ["Resolved items", items.filter((x) => x.status === "Resolved").length],
  ];
  shell(
    "Administrator dashboard",
    `<p>Campus reports and recovery activity at a glance.</p><div class="stats">${s.map((x) => `<div class="stat"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("")}</div><div class="grid"><a class="card" href="admin-users.html"><h3>Manage users →</h3><p>Search and manage campus accounts.</p></a><a class="card" href="admin-items.html"><h3>Manage items →</h3><p>Review listings and recovery status.</p></a><a class="card" href="admin-claims.html"><h3>Review claims →</h3><p>Check private evidence and record decisions.</p></a></div>`,
    true,
  );
}
function adminUsers() {
  if (!requireAdmin()) return;
  shell(
    "Manage users",
    `<div class="toolbar"><input id="search" placeholder="Search by name, email or enrollment"></div><div id="table"></div>`,
    true,
  );
  let render = () => {
    let q = document.querySelector("#search").value.toLowerCase(),
      a = get("users").filter((x) =>
        [x.name, x.email, x.enrollment].join(" ").toLowerCase().includes(q),
      );
    document.querySelector("#table").innerHTML = table(
      a
        .map(
          (x) =>
            `<tr><td><b>${esc(x.name)}</b><div class="muted">${esc(x.enrollment)}</div></td><td>${esc(x.email)}</td><td>${esc(x.role)}</td><td><span class="badge ${x.active ? "approved" : "rejected"}">${x.active ? "Active" : "Inactive"}</span></td><td>${x.role !== "Administrator" ? `<button class="btn btn-outline" data-toggle="${x.id}">${x.active ? "Deactivate" : "Activate"}</button> <button class="btn btn-danger" data-deluser="${x.id}">Delete</button>` : "—"}</td></tr>`,
        )
        .join(""),
      ["User", "Email", "Role", "Status", "Actions"],
    );
    document.querySelectorAll("[data-toggle]").forEach(
      (b) =>
        (b.onclick = () => {
          let users = get("users"),
            i = users.findIndex((x) => x.id === b.dataset.toggle);
          users[i].active = !users[i].active;
          put("users", users);
          render();
        }),
    );
    document.querySelectorAll("[data-deluser]").forEach(
      (b) =>
        (b.onclick = () => {
          if (confirm("Delete this user account?")) {
            put(
              "users",
              get("users").filter((x) => x.id !== b.dataset.deluser),
            );
            render();
          }
        }),
    );
  };
  document.querySelector("#search").oninput = render;
  render();
}
function adminItems() {
  if (!requireAdmin()) return;
  shell(
    "Manage items",
    `<div class="toolbar"><input id="search" placeholder="Search items"><select id="type"><option value="">All types</option><option>Lost</option><option>Found</option></select><select id="status"><option value="">All statuses</option><option>Active</option><option>Resolved</option></select></div><div id="table"></div>`,
    true,
  );
  let render = () => {
    let q = document.querySelector("#search").value.toLowerCase(),
      t = document.querySelector("#type").value,
      s = document.querySelector("#status").value,
      a = get("items").filter(
        (x) =>
          (!q ||
            [x.name, x.location, x.description]
              .join(" ")
              .toLowerCase()
              .includes(q)) &&
          (!t || x.type === t) &&
          (!s || x.status === s),
      );
    document.querySelector("#table").innerHTML = table(
      a
        .map(
          (x) =>
            `<tr><td><b>${esc(x.name)}</b><div class="muted">${esc(x.location)}</div></td><td><span class="badge ${x.type.toLowerCase()}">${x.type}</span></td><td>${esc(x.ownerName || "")}</td><td><span class="badge ${x.status.toLowerCase()}">${x.status}</span></td><td>${x.status === "Active" ? `<button class="btn btn-light" data-resolve="${x.id}">Mark resolved</button> ` : ""}<button class="btn btn-outline" data-editadmin="${x.id}">Edit</button> <button class="btn btn-danger" data-delitem="${x.id}">Remove</button></td></tr>`,
        )
        .join(""),
      ["Item", "Type", "Reporter", "Status", "Actions"],
    );
    document.querySelectorAll("[data-resolve]").forEach(
      (b) =>
        (b.onclick = () => {
          let a = get("items"),
            i = a.findIndex((x) => x.id === b.dataset.resolve);
          a[i].status = "Resolved";
          put("items", a);
          notify(
            a[i].owner,
            "Item marked resolved",
            `${a[i].name} was marked resolved by an administrator.`,
          );
          render();
        }),
    );
    document.querySelectorAll("[data-delitem]").forEach(
      (b) =>
        (b.onclick = () => {
          if (confirm("Remove this listing?")) {
            put(
              "items",
              get("items").filter((x) => x.id !== b.dataset.delitem),
            );
            render();
          }
        }),
    );
    document
      .querySelectorAll("[data-editadmin]")
      .forEach((b) => (b.onclick = () => editAdminItem(b.dataset.editadmin)));
  };
  document
    .querySelectorAll(".toolbar select,.toolbar input")
    .forEach((x) => (x.oninput = render));
  render();
}
function editAdminItem(itemId) {
  let a = get("items"),
    i = a.findIndex((x) => x.id === itemId),
    x = a[i],
    name = prompt("Item name", x.name);
  if (name === null) return;
  let loc = prompt("Location", x.location);
  if (loc === null) return;
  a[i] = { ...x, name: name.trim(), location: loc.trim() };
  put("items", a);
  adminItems();
}
function adminClaims() {
  if (!requireAdmin()) return;
  shell(
    "Manage claims",
    `<div class="toolbar"><select id="filter"><option value="">All claims</option><option>Pending</option><option>Approved</option><option>Rejected</option></select></div><div id="claims-table"></div>`,
    true,
  );
  let render = () => {
    let f = document.querySelector("#filter").value,
      a = get("claims").filter((x) => !f || x.status === f);
    document.querySelector("#claims-table").innerHTML = table(
      a
        .map(
          (x) =>
            `<tr><td><b>${esc(x.itemName)}</b><div class="muted">${x.itemId}</div></td><td>${esc(x.name)}<div class="muted">${esc(x.email)}</div></td><td><details><summary>View private evidence</summary><p><b>Evidence:</b> ${esc(x.evidence)}</p><p><b>Identifying marks:</b> ${esc(x.marks || "—")}</p><p><b>Additional:</b> ${esc(x.details || "—")}</p></details></td><td><span class="badge ${x.status.toLowerCase()}">${x.status}</span><div class="muted">${esc(x.note || "")}</div></td><td>${x.status === "Pending" ? `<button class="btn btn-light" data-decision="Approved" data-id="${x.id}">Approve</button> <button class="btn btn-danger" data-decision="Rejected" data-id="${x.id}">Reject</button>` : x.status === "Approved" ? `<button class="btn btn-outline" data-markresolved="${x.itemId}">Mark recovered</button>` : "—"}</td></tr>`,
        )
        .join(""),
      ["Item", "Claimant", "Private evidence", "Decision", "Actions"],
    );
    document.querySelectorAll("[data-decision]").forEach(
      (b) =>
        (b.onclick = () => {
          let note = prompt("Add a review message (optional):", "");
          if (note === null) return;
          let a = get("claims"),
            i = a.findIndex((x) => x.id === b.dataset.id);
          a[i].status = b.dataset.decision;
          a[i].note = note;
          a[i].reviewedAt = new Date().toISOString();
          a[i].reviewedBy = user().name;
          put("claims", a);
          notify(
            a[i].userId,
            `Claim ${a[i].status.toLowerCase()}`,
            `Your claim for ${a[i].itemName} was ${a[i].status.toLowerCase()}. ${note}`,
          );
          render();
        }),
    );
    document.querySelectorAll("[data-markresolved]").forEach(
      (b) =>
        (b.onclick = () => {
          let a = get("items"),
            i = a.findIndex((x) => x.id === b.dataset.markresolved);
          if (i < 0) return;
          a[i].status = "Resolved";
          put("items", a);
          notify(
            a[i].owner,
            "Item marked resolved",
            `${a[i].name} has been recovered.`,
          );
          render();
        }),
    );
  };
  document.querySelector("#filter").onchange = render;
  render();
}
function logout() {
  localStorage.removeItem(KEY.current);
  location.href =
    (location.pathname.includes("/admin/") ? "../" : "") + "index.html";
}
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-logout]")) {
    e.preventDefault();
    logout();
  }
});
seed();
let page = document.body.dataset.page;
const run = {
  home: landing,
  login,
  register,
  dashboard,
  browse,
  details,
  claim: claimPage,
  lost: () => formPage("Report a lost item", "Lost"),
  found: () => formPage("Report a found item", "Found"),
  reports: myReports,
  claims: myClaims,
  notifications,
  profile,
  adminDashboard,
  adminUsers,
  adminItems,
  adminClaims,
};
(run[page] || landing)();
