const DEFAULT_CONFIG = {
  restaurantName: "YOUR RESTAURANT NAME",
  restaurantLocation: "Restaurant location / city",
  restaurantPhone: "+91 XXXXX XXXXX",
  fssaiNumber: "XXXXXXXXXXXXXX",
  restaurantLogo: "assets/restaurant-logo-placeholder.svg",
  qrColor: "#2a0d06",
  scanText: "SCAN ME FOR MENU",
  tables: [
    {
      diningArea: "AC Dining",
      tableName: "Table 01",
      capacity: 4,
      menuUrl: "https://pappel.myrestotoday.com/?table=1"
    }
  ]
};

function formatPhone(phoneValue) {
  if (Array.isArray(phoneValue)) {
    return phoneValue
      .map((num) => String(num || "").trim())
      .filter(Boolean)
      .join(", ");
  }
  return String(phoneValue || "").trim();
}

function formatCapacity(capacity) {
  if (capacity === undefined || capacity === null) return "";
  const text = String(capacity).trim();
  if (!text) return "";
  if (/^\d+$/.test(text)) {
    const num = Number(text);
    return `${num} ${num === 1 ? "Seat" : "Seats"}`;
  }
  return text;
}

function renderQr(posterEl, url, color) {
  const qr = posterEl.querySelector('[data-role="qrcode"]');
  const fallback = posterEl.querySelector('[data-role="qrFallback"]');
  const centerLogo = posterEl.querySelector('[data-role="qrCenterLogo"]');
  const centerTint = posterEl.querySelector('[data-role="qrCenterTint"]');

  if (centerTint) centerTint.style.backgroundColor = color;
  qr.innerHTML = "";

  if (!url) {
    fallback.style.display = "flex";
    if (centerLogo) centerLogo.style.display = "none";
    return;
  }

  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Invalid protocol");
    if (typeof QRCode === "undefined") {
      fallback.innerHTML = "QR library unavailable.<br>Connect to the internet and reload.";
      fallback.style.display = "flex";
      if (centerLogo) centerLogo.style.display = "none";
      return;
    }
    new QRCode(qr, {
      text: parsed.href,
      width: 420,
      height: 420,
      colorDark: color,
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });
    fallback.style.display = "none";
    if (centerLogo) centerLogo.style.display = "block";
  } catch {
    fallback.innerHTML = "Invalid menu URL<br>in stand-config.json";
    fallback.style.display = "flex";
    if (centerLogo) centerLogo.style.display = "none";
  }
}

function createStandElement(template, cfg, table) {
  const fragment = template.content.cloneNode(true);
  const poster = fragment.querySelector(".poster");
  const get = (role) => poster.querySelector(`[data-role="${role}"]`);

  const name = (cfg.restaurantName || "").trim() || DEFAULT_CONFIG.restaurantName;
  const location = (cfg.restaurantLocation || "").trim();
  const phone = formatPhone(cfg.restaurantPhone);
  const fssai = (cfg.fssaiNumber || "").trim();
  const scanText = (cfg.scanText || "").trim() || DEFAULT_CONFIG.scanText;
  const qrColor = (cfg.qrColor || "").trim() || DEFAULT_CONFIG.qrColor;

  const locationEl = get("previewLocation");
  locationEl.classList.add("location-line");
  get("previewName").textContent = name;
  locationEl.textContent = location;
  get("previewPhone").textContent = phone ? "Phone: " + phone : "";
  get("previewFssai").textContent = fssai ? "FSSAI Lic. No.: " + fssai : "";
  get("scanRibbon").textContent = scanText;

  if (cfg.restaurantLogo) {
    const logoImg = get("restaurantLogo");
    logoImg.onerror = () => {
      logoImg.onerror = null;
      logoImg.src = "assets/restaurant-logo-placeholder.svg";
    };
    logoImg.src = cfg.restaurantLogo;
  }
  if (cfg.pappelLogo) get("pappelLogo").src = cfg.pappelLogo;
  if (cfg.myRestoLogo) get("myRestoLogo").src = cfg.myRestoLogo;

  const diningArea = (table.diningArea || "").trim();
  const tableName = (table.tableName || "").trim();
  const capacityText = formatCapacity(table.capacity);

  const badge = get("tableBadge");
  const areaEl = get("previewDiningArea");
  const tableEl = get("previewTableName");
  const capEl = get("previewCapacity");
  const sep1 = get("tableSep1");
  const sep2 = get("tableSep2");

  const parts = [
    { el: areaEl, val: diningArea },
    { el: tableEl, val: tableName },
    { el: capEl, val: capacityText }
  ];

  const visibleCount = parts.filter((p) => Boolean(p.val)).length;
  if (visibleCount === 0) {
    badge.style.display = "none";
  } else {
    badge.style.display = "inline-flex";
    parts.forEach((p) => {
      p.el.textContent = p.val;
      p.el.style.display = p.val ? "inline" : "none";
    });
    sep1.style.display = diningArea && (tableName || capacityText) ? "inline" : "none";
    sep2.style.display = tableName && capacityText ? "inline" : "none";
  }

  const tableUrl = (table.menuUrl || "").trim();
  renderQr(poster, tableUrl, qrColor);
  return fragment;
}

function renderAllStands(rawConfig) {
  const cfg = { ...DEFAULT_CONFIG, ...rawConfig };
  const container = document.getElementById("standsContainer");
  const template = document.getElementById("posterTemplate");
  container.innerHTML = "";

  const tables = Array.isArray(cfg.tables) && cfg.tables.length > 0
    ? cfg.tables
    : [{
        diningArea: cfg.diningArea || "",
        tableName: cfg.tableName || "",
        capacity: cfg.capacity || "",
        menuUrl: cfg.menuUrl || ""
      }];

  tables.forEach((table) => {
    container.appendChild(createStandElement(template, cfg, table));
  });
}

async function initStands() {
  if (window.location.protocol !== "file:") {
    try {
      const response = await fetch("stand-config.json", { cache: "no-store" });
      if (!response.ok) throw new Error("Failed to load stand-config.json");
      const data = await response.json();
      renderAllStands(data);
      return;
    } catch {
      // Fall through to window.STAND_CONFIG
    }
  }
  renderAllStands(window.STAND_CONFIG || DEFAULT_CONFIG);
}

window.addEventListener("load", initStands);
