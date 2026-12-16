vague1-theme-media.js
// Vague 1 : Thème sombre, logos de clubs et avatars/photos joueurs (avec garde-fou de taille)

export const DARK_THEME_CSS = `
:root {
  --bg-app: #0b0f17;
  --bg-elevated: #121826;
  --bg-card: #161f30;
  --bg-card-hover: #1c273c;
  --bg-input: #0e1420;
  --text-primary: #f1f5f9;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  --border-subtle: rgba(148, 163, 184, 0.16);
  --border-strong: rgba(148, 163, 184, 0.30);
  --accent-primary: #38bdf8;
  --accent-primary-hover: #0ea5e9;
  --accent-secondary: #f59e0b;
  --success: #22c55e;
  --warning: #eab308;
  --danger: #ef4444;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --shadow-card: 0 10px 25px -5px rgba(0, 0, 0, 0.45);
}

html, body {
  background-color: var(--bg-app);
  color: var(--text-primary);
}

.arena-card, .card, .panel, .box {
  background-color: var(--bg-card);
  color: var(--text-primary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
}

.arena-muted, .text-muted, .subtext {
  color: var(--text-secondary);
}

.arena-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.78rem;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--text-primary);
}

.club-logo-frame {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  overflow: hidden;
  flex-shrink: 0;
}

.club-logo-frame img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.player-avatar-frame {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  overflow: hidden;
  flex-shrink: 0;
  font-weight: 700;
  user-select: none;
}

.player-avatar-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
`;

export function injectDarkThemeStyles(styleId = "arena-dark-theme-v1") {
  if (typeof document === "undefined") return;
  let el = document.getElementById(styleId);
  if (!el) {
    el = document.createElement("style");
    el.id = styleId;
    document.head.appendChild(el);
  }
  el.textContent = DARK_THEME_CSS;
}

// 5 avatars gratuits intégrés en SVG léger (aucune dépendance externe)
export const FREE_AVATARS = [
  {
    id: "preset_dart_bull",
    label: "Cible & Fléchette",
    dataUrl:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
          <rect width="80" height="80" rx="40" fill="#1e293b"/>
          <circle cx="40" cy="40" r="26" fill="none" stroke="#38bdf8" stroke-width="4"/>
          <circle cx="40" cy="40" r="14" fill="none" stroke="#f59e0b" stroke-width="4"/>
          <circle cx="40" cy="40" r="5" fill="#ef4444"/>
          <line x1="56" y1="24" x2="42" y2="38" stroke="#f8fafc" stroke-width="3" stroke-linecap="round"/>
        </svg>`
      )
  },
  {
    id: "preset_shield",
    label: "Écu Compétiteur",
    dataUrl:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
          <rect width="80" height="80" rx="40" fill="#172554"/>
          <path d="M40 16 L60 24 V42 C60 54 51 62 40 66 C29 62 20 54 20 42 V24 Z" fill="#2563eb" stroke="#93c5fd" stroke-width="2.5"/>
          <path d="M33 40 L38 45 L48 34" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`
      )
  },
  {
    id: "preset_flame",
    label: "Flamme 180",
    dataUrl:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
          <rect width="80" height="80" rx="40" fill="#27140b"/>
          <path d="M42 15 C46 26 57 31 57 44 C57 55 49 63 39 63 C29 63 22 55 22 45 C22 37 27 31 32 27 C31 32 34 35 37 35 C35 28 38 20 42 15 Z" fill="#f59e0b"/>
          <circle cx="40" cy="48" r="7" fill="#fef08a"/>
        </svg>`
      )
  },
  {
    id: "preset_wave",
    label: "Vague Océan",
    dataUrl:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
          <rect width="80" height="80" rx="40" fill="#082f49"/>
          <path d="M16 44 C23 36 31 36 38 44 C45 52 53 52 64 42" fill="none" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M16 54 C23 46 31 46 38 54 C45 62 53 62 64 52" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
        </svg>`
      )
  },
  {
    id: "preset_peak",
    label: "Sommet",
    dataUrl:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
          <rect width="80" height="80" rx="40" fill="#111827"/>
          <polygon points="16,56 35,26 48,45 55,35 66,56" fill="#334155" stroke="#cbd5e1" stroke-width="2.5" stroke-linejoin="round"/>
          <circle cx="56" cy="22" r="6" fill="#fbbf24"/>
        </svg>`
      )
  }
];

const INITIAL_PALETTES = [
  { bg: "#1d4ed8", fg: "#eff6ff" },
  { bg: "#0f766e", fg: "#f0fdfa" },
  { bg: "#b45309", fg: "#fffbeb" },
  { bg: "#7e22ce", fg: "#faf5ff" },
  { bg: "#be123c", fg: "#fff1f2" },
  { bg: "#15803d", fg: "#f0fdf4" },
  { bg: "#0369a1", fg: "#f0f9ff" },
  { bg: "#4338ca", fg: "#eef2ff" }
];

export function getInitials(nameOrLabel = "") {
  const parts = String(nameOrLabel || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "J";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getPaletteForKey(key = "") {
  const str = String(key || "");
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return INITIAL_PALETTES[hash % INITIAL_PALETTES.length];
}

export function resolvePlayerAvatarUrl(player = {}) {
  if (player.avatar_url && String(player.avatar_url).trim()) {
    return String(player.avatar_url).trim();
  }
  if (player.photo_url && String(player.photo_url).trim()) {
    return String(player.photo_url).trim();
  }
  if (player.avatar_preset_id) {
    const found = FREE_AVATARS.find((a) => a.id === player.avatar_preset_id);
    if (found) return found.dataUrl;
  }
  return null;
}

export function renderPlayerAvatarHtml(player = {}, sizePx = 36) {
  const displayName =
    player.full_name || player.name || player.nickname || player.label || "Joueur";
  const initials = getInitials(displayName);
  const palette = getPaletteForKey(player.id || displayName);
  const src = resolvePlayerAvatarUrl(player);
  const fontSize = Math.max(11, Math.round(sizePx * 0.38));

  const fallbackHtml = `<span style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:${palette.bg};color:${palette.fg};font-size:${fontSize}px;">${escapeAttr(initials)}</span>`;

  if (!src) {
    return `<span class="player-avatar-frame" style="width:${sizePx}px;height:${sizePx}px;" title="${escapeAttr(displayName)}">${fallbackHtml}</span>`;
  }

  return `<span class="player-avatar-frame" style="width:${sizePx}px;height:${sizePx}px;" title="${escapeAttr(displayName)}">
    <img src="${escapeAttr(src)}" alt="${escapeAttr(displayName)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
    <span style="display:none;width:100%;height:100%;align-items:center;justify-content:center;background:${palette.bg};color:${palette.fg};font-size:${fontSize}px;">${escapeAttr(initials)}</span>
  </span>`;
}

export function renderClubLogoHtml(club = {}, sizePx = 28) {
  const clubName = club.name || club.club_name || "Club";
  const logoUrl = club.logo_url ? String(club.logo_url).trim() : "";
  const badgeText = getInitials(clubName);
  const fontSize = Math.max(10, Math.round(sizePx * 0.36));

  const fallbackHtml = `<span style="font-size:${fontSize}px;font-weight:700;color:var(--text-secondary);">${escapeAttr(badgeText)}</span>`;

  if (!logoUrl) {
    return `<span class="club-logo-frame" style="width:${sizePx}px;height:${sizePx}px;" title="${escapeAttr(clubName)}">${fallbackHtml}</span>`;
  }

  return `<span class="club-logo-frame" style="width:${sizePx}px;height:${sizePx}px;" title="${escapeAttr(clubName)}">
    <img src="${escapeAttr(logoUrl)}" alt="${escapeAttr(clubName)}" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';" />
    <span style="display:none;font-size:${fontSize}px;font-weight:700;color:var(--text-secondary);">${escapeAttr(badgeText)}</span>
  </span>`;
}

// Compression et contrôle strict de la taille d'une photo joueur avant upload (par défaut max 350 Ko)
export async function preparePlayerPhotoFile(file, { maxBytes = 350 * 1024, maxDimension = 400 } = {}) {
  if (!file) {
    throw new Error("Aucun fichier sélectionné.");
  }
  if (!file.type || !file.type.startsWith("image/")) {
    throw new Error("Le fichier choisi doit être une image.");
  }
  if (file.size > 8 * 1024 * 1024) {
    throw new Error("Image trop volumineuse (maximum 8 Mo avant compression).");
  }

  const dataUrl = await readFileAsDataUrl(file);
  const img = await loadImageElement(dataUrl);

  let targetW = img.width || maxDimension;
  let targetH = img.height || maxDimension;
  if (targetW > maxDimension || targetH > maxDimension) {
    if (targetW >= targetH) {
      targetH = Math.round((targetH * maxDimension) / targetW);
      targetW = maxDimension;
    } else {
      targetW = Math.round((targetW * maxDimension) / targetH);
      targetH = maxDimension;
    }
  }

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, targetW, targetH);

  let quality = 0.82;
  let blob = await canvasToBlob(canvas, "image/jpeg", quality);

  while (blob && blob.size > maxBytes && quality > 0.35) {
    quality = Number((quality - 0.1).toFixed(2));
    blob = await canvasToBlob(canvas, "image/jpeg", quality);
  }

  if (!blob || blob.size > maxBytes) {
    throw new Error(
      `Impossible de descendre sous ${Math.round(maxBytes / 1024)} Ko sans trop dégrader l'image. Choisis une photo plus légère.`
    );
  }

  const optimizedFile = new File([blob], "avatar.jpg", { type: "image/jpeg" });
  return {
    file: optimizedFile,
    blob,
    sizeBytes: blob.size,
    width: targetW,
    height: targetH,
    previewUrl: URL.createObjectURL(blob)
  };
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Lecture du fichier impossible."));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Chargement de l'image impossible."));
    img.src = src;
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve) => {
    canvas.toBlob((b) => resolve(b), type, quality);
  });
}

function escapeAttr(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
