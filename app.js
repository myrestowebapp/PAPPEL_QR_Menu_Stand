const $ = (id) => document.getElementById(id);

const DEFAULT_CONFIG = {
  restaurantName: "YOUR RESTAURANT NAME",
  restaurantLocation: "Restaurant location / city",
  restaurantPhone: "+91 XXXXX XXXXX",
  fssaiNumber: "XXXXXXXXXXXXXX",
  menuUrl: "https://pappel.myrestotoday.com/",
  restaurantLogo: "assets/restaurant-logo-placeholder.svg",
  qrColor: "#2a0d06",
  scanText: "SCAN ME FOR MENU"
};

function renderQr(url, color) {
  const qr = $("qrcode");
  const fallback = $("qrFallback");
  const centerLogo = $("qrCenterLogo");
  const centerTint = $("qrCenterTint");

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

function applyConfig(rawConfig) {
  const cfg = { ...DEFAULT_CONFIG, ...rawConfig };
  const name = (cfg.restaurantName || "").trim() || DEFAULT_CONFIG.restaurantName;
  const location = (cfg.restaurantLocation || "").trim();
  const phone = (cfg.restaurantPhone || "").trim();
  const fssai = (cfg.fssaiNumber || "").trim();
  const scanText = (cfg.scanText || "").trim() || DEFAULT_CONFIG.scanText;
  const qrColor = (cfg.qrColor || "").trim() || DEFAULT_CONFIG.qrColor;

  $("previewName").textContent = name;
  $("previewLocation").textContent = location;
  $("previewPhone").textContent = phone ? "Phone: " + phone : "";
  $("previewFssai").textContent = fssai ? "FSSAI Lic. No.: " + fssai : "";
  $("scanRibbon").textContent = scanText;

  if (cfg.restaurantLogo) $("restaurantLogo").src = cfg.restaurantLogo;
  if (cfg.pappelLogo) $("pappelLogo").src = cfg.pappelLogo;
  if (cfg.myRestoLogo) $("myRestoLogo").src = cfg.myRestoLogo;

  renderQr((cfg.menuUrl || "").trim(), qrColor);
}

async function initStand() {
  try {
    const response = await fetch("stand-config.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Failed to load stand-config.json");
    const data = await response.json();
    applyConfig(data);
  } catch {
    applyConfig(DEFAULT_CONFIG);
  }
}

window.addEventListener("load", initStand);
