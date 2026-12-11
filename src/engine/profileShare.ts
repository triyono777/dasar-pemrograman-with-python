import type { AppProgressState, EditableUserProfile, SharedProfilePayload } from '../types';
import {
  calculateLevelInfo,
  countCompletedModules,
  countTotalMiniGameStars,
} from './gamification';

export const MAX_BIO_LENGTH = 180;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export function validateProfileInput(input: EditableUserProfile): string | null {
  const name = input.name.trim();
  const nim = input.nim.trim();
  const kelas = input.kelas.trim();
  const prodi = input.prodi.trim();
  const institusi = input.institusi.trim();
  const email = input.email.trim();
  const bio = input.bio.trim();

  if (name.length < 2) {
    return 'Nama lengkap minimal terdiri dari 2 karakter.';
  }
  if (nim.length < 4) {
    return 'NIM / Nomor Induk minimal terdiri dari 4 karakter.';
  }
  if (kelas.length < 2) {
    return 'Kelas praktikum wajib diisi (contoh: IF-1A).';
  }
  if (prodi.length < 2) {
    return 'Program studi wajib diisi (contoh: Teknik Informatika).';
  }
  if (institusi.length > 80) {
    return 'Nama kampus/institusi maksimal 80 karakter.';
  }
  if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Format email tidak valid (contoh: nama@kampus.ac.id).';
  }
  if (bio.length > MAX_BIO_LENGTH) {
    return `Bio singkat maksimal ${MAX_BIO_LENGTH} karakter.`;
  }
  return null;
}

export const MAX_SHARE_NICKNAME_LENGTH = 24;
const DEFAULT_NICKNAME = 'Pelajar Python';

function cleanNickname(nickname: string): string {
  return nickname.replace(/\s+/g, ' ').trim().slice(0, MAX_SHARE_NICKNAME_LENGTH) || DEFAULT_NICKNAME;
}

export function buildSharedProfilePayload(state: AppProgressState, nickname: string): SharedProfilePayload {
  return {
    nickname: cleanNickname(nickname),
    xp: state.profile.xp,
    level: calculateLevelInfo(state.profile.xp).level,
    completedModules: countCompletedModules(state),
    totalStars: countTotalMiniGameStars(state),
    badgesCount: state.unlockedBadgeIds.length,
  };
}

export function buildProfileShareText(payload: SharedProfilePayload, shareUrl?: string): string {
  return [
    `Progres Belajar PyDasar Studio · ${payload.nickname}`,
    `Level ${payload.level} · ${payload.xp} XP`,
    `${payload.completedModules}/13 Modul · ${payload.totalStars} Bintang Mini-Game · ${payload.badgesCount} Lencana`,
    ...(shareUrl ? [`Lihat kartu progres: ${shareUrl}`] : []),
  ].join('\n');
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(token: string): string {
  const padded = token.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

// Explicit allowlist on export and import, even if a caller supplies extra fields.
function pickSharedProgress(value: SharedProfilePayload): SharedProfilePayload {
  return {
    nickname: cleanNickname(value.nickname),
    xp: value.xp,
    level: value.level,
    completedModules: value.completedModules,
    totalStars: value.totalStars,
    badgesCount: value.badgesCount,
  };
}

export function encodeSharedProfilePayload(payload: SharedProfilePayload): string {
  return toBase64Url(JSON.stringify(pickSharedProgress(payload)));
}

export function decodeSharedProfilePayload(token: string): SharedProfilePayload | null {
  if (!/^[A-Za-z0-9_-]{1,1024}$/.test(token)) return null;
  try {
    const parsed = JSON.parse(fromBase64Url(token)) as Partial<SharedProfilePayload> | null;
    if (typeof parsed?.nickname !== 'string' || typeof parsed.xp !== 'number') return null;
    const count = (value: unknown, max = 1_000_000) =>
      typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.min(max, Math.round(value))) : 0;
    return pickSharedProgress({
      nickname: parsed.nickname,
      xp: count(parsed.xp),
      level: Math.max(1, count(parsed.level)),
      completedModules: count(parsed.completedModules, 13),
      totalStars: count(parsed.totalStars),
      badgesCount: count(parsed.badgesCount),
    });
  } catch {
    return null;
  }
}

export function readSharedProfileHash(hash: string): SharedProfilePayload | null {
  const prefix = '#progres=';
  return hash.startsWith(prefix) ? decodeSharedProfilePayload(hash.slice(prefix.length)) : null;
}

export function buildProfileShareUrl(baseHref: string, payload: SharedProfilePayload): string {
  const hash = `#progres=${encodeSharedProfilePayload(payload)}`;
  try {
    return new URL(hash, new URL('/', baseHref)).href;
  } catch {
    return hash;
  }
}

/**
 * Resizes and center-crops an uploaded image file to a 256x256 JPEG Data URL
 * so it stores reliably inside localStorage and renders sharply on profile cards.
 */
export function processProfilePhotoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('File harus berupa gambar (JPG, PNG, atau WebP).'));
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      reject(new Error('Ukuran foto maksimal 5 MB.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file foto.'));
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) {
        reject(new Error('Data foto tidak valid.'));
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Gambar tidak dapat dimuat. Coba file lain.'));
      img.onload = () => {
        try {
          const size = 256;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(dataUrl);
            return;
          }
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, size, size);
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          resolve(canvas.toDataURL('image/jpeg', 0.86));
        } catch {
          resolve(dataUrl);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

/** Render a progress card with nickname initials, without a personal photo. */
export async function renderProfileCardPng(payload: SharedProfilePayload): Promise<string> {
  const W = 960;
  const H = 540;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas tidak tersedia.');

  // Clean light editorial card canvas with slate/cobalt accents
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, W, H);

  // Top cobalt header band
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, W, 148);
  ctx.fillStyle = '#1D4ED8';
  ctx.fillRect(0, 144, W, 6);

  // Header brand text
  ctx.fillStyle = '#93C5FD';
  ctx.font = '600 14px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('PROGRES BELAJAR · DASAR PEMROGRAMAN PYTHON', 48, 52);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('PyDasar Studio', 48, 92);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '600 15px "IBM Plex Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`LEVEL ${payload.level}`, W - 48, 86);
  ctx.textAlign = 'left';

  // Main white profile panel
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(40, 118, W - 80, 380, 20);
  ctx.fill();
  ctx.stroke();

  const avatarX = 72;
  const avatarY = 180;
  const avatarSize = 120;
  ctx.fillStyle = '#1D4ED8';
  ctx.beginPath();
  ctx.roundRect(avatarX, avatarY, avatarSize, avatarSize, 20);
  ctx.fill();
  const initials = payload.nickname.split(' ').map(part => [...part][0]).join('').slice(0, 2).toUpperCase();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 42px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(initials || 'PY', avatarX + avatarSize / 2, avatarY + avatarSize / 2);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = '#1D4ED8';
  ctx.font = '600 16px system-ui, sans-serif';
  ctx.fillText('Kartu Progres Belajar', 224, 215);
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 38px system-ui, sans-serif';
  ctx.fillText(payload.nickname, 224, 267, 650);

  // Stats strip (4 clean metric tiles)
  const stats = [
    { label: 'TOTAL XP', value: `${payload.xp} XP` },
    { label: 'MODUL TUNTAS', value: `${payload.completedModules} / 13` },
    { label: 'BINTANG MINI-GAME', value: `${payload.totalStars} ★` },
    { label: 'LENCANA TERBUKA', value: `${payload.badgesCount} Lencana` },
  ];
  const tileY = 382;
  const tileW = 192;
  const tileH = 84;
  const tileGap = 16;

  stats.forEach((st, idx) => {
    const tx = 72 + idx * (tileW + tileGap);
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(tx, tileY, tileW, tileH, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#64748B';
    ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(st.label, tx + 16, tileY + 28);

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 22px "IBM Plex Mono", monospace';
    ctx.fillText(st.value, tx + 16, tileY + 62);
  });

  return canvas.toDataURL('image/png');
}
