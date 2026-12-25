import { FOCUS_AREAS, THEMES, VIBES } from "../data";
import { computeArchetype } from "./archetype";
import { daysAwayLabel, formatLongDate } from "./dates";
import type { CardTheme, JourneyState } from "../types";

const CARD_W = 1080;
const CARD_H = 1620;

function themeById(id: string): CardTheme {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

async function ensureFonts(): Promise<void> {
  if (!document.fonts) return;
  await document.fonts.ready;
  await Promise.all([
    document.fonts.load('650 72px "Fraunces"'),
    document.fonts.load('500 36px "Fraunces"'),
    document.fonts.load('550 32px "Outfit"'),
    document.fonts.load('500 28px "IBM Plex Mono"'),
  ]);
}

export async function renderJourneyCardPng(state: JourneyState): Promise<Blob> {
  await ensureFonts();

  const theme = themeById(state.themeId);
  const canvas = document.createElement("canvas");
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");

  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  ctx.fillStyle = theme.bgAlt;
  ctx.fillRect(0, 0, CARD_W, 18);
  ctx.fillRect(0, CARD_H - 18, CARD_W, 18);

  ctx.strokeStyle = theme.line;
  ctx.lineWidth = 4;
  roundRect(ctx, 36, 36, CARD_W - 72, CARD_H - 72, 36);
  ctx.stroke();

  ctx.strokeStyle = theme.line;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1.5;
  roundRect(ctx, 52, 52, CARD_W - 104, CARD_H - 104, 28);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.fillStyle = theme.accent;
  ctx.font = '500 26px "IBM Plex Mono"';
  ctx.textAlign = "left";
  ctx.fillText("RESOLUTION WALLAH  ·  2027", 92, 128);

  const name = state.displayName.trim();
  ctx.fillStyle = theme.ink;
  ctx.font = '650 64px "Fraunces"';
  const title = name ? `${name}'s Journey` : "My 2027 Journey";
  const titleLines = wrapText(ctx, title, CARD_W - 184);
  let y = 210;
  for (const line of titleLines) {
    ctx.fillText(line, 92, y);
    y += 74;
  }

  const vibe = VIBES.find((item) => item.id === state.vibeId)?.title ?? "2026";
  const archetype = computeArchetype(state);

  y += 18;
  ctx.fillStyle = theme.muted;
  ctx.font = '500 26px "IBM Plex Mono"';
  ctx.fillText("THE ARC", 92, y);
  y += 52;
  ctx.fillStyle = theme.ink;
  ctx.font = '500 40px "Fraunces"';
  ctx.fillText(vibe, 92, y);
  y += 28;
  ctx.fillStyle = theme.accent;
  ctx.font = '500 28px "Outfit"';
  ctx.fillText("↓", 92, y + 18);
  y += 64;
  ctx.fillStyle = theme.ink;
  ctx.font = '650 44px "Fraunces"';
  const archLines = wrapText(ctx, `${archetype.emoji}  ${archetype.name}`, CARD_W - 184);
  for (const line of archLines) {
    ctx.fillText(line, 92, y);
    y += 54;
  }
  ctx.fillStyle = theme.muted;
  ctx.font = '450 28px "Outfit"';
  const lineWrap = wrapText(ctx, archetype.line, CARD_W - 184);
  for (const line of lineWrap) {
    ctx.fillText(line, 92, y);
    y += 38;
  }

  y += 36;
  ctx.fillStyle = theme.muted;
  ctx.font = '500 26px "IBM Plex Mono"';
  ctx.fillText("FOCUS", 92, y);
  y += 28;

  const focuses = state.focusAreaIds
    .map((id) => FOCUS_AREAS.find((area) => area.id === id))
    .filter((area): area is NonNullable<typeof area> => Boolean(area));

  let chipX = 92;
  let chipY = y;
  ctx.font = '550 26px "Outfit"';
  for (const area of focuses) {
    const label = `${area.emoji}  ${area.short}`;
    const width = ctx.measureText(label).width + 36;
    if (chipX + width > CARD_W - 92) {
      chipX = 92;
      chipY += 58;
    }
    ctx.fillStyle = theme.chip;
    roundRect(ctx, chipX, chipY, width, 46, 23);
    ctx.fill();
    ctx.fillStyle = theme.chipInk;
    ctx.fillText(label, chipX + 18, chipY + 32);
    chipX += width + 12;
  }
  y = chipY + 86;

  ctx.fillStyle = theme.muted;
  ctx.font = '500 26px "IBM Plex Mono"';
  ctx.fillText("DATED ANCHORS", 92, y);
  y += 28;

  for (const [index, anchor] of state.anchors.entries()) {
    const boxH = 148;
    ctx.fillStyle = theme.bgAlt;
    roundRect(ctx, 92, y, CARD_W - 184, boxH, 22);
    ctx.fill();
    ctx.strokeStyle = theme.line;
    ctx.globalAlpha = 0.4;
    ctx.lineWidth = 1.5;
    roundRect(ctx, 92, y, CARD_W - 184, boxH, 22);
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.fillStyle = theme.accent;
    ctx.font = '500 24px "IBM Plex Mono"';
    ctx.fillText(`0${index + 1}`, 120, y + 42);

    ctx.fillStyle = theme.ink;
    ctx.font = '550 34px "Outfit"';
    const anchorTitle = wrapText(ctx, `${anchor.emoji}  ${anchor.title}`, CARD_W - 280);
    ctx.fillText(anchorTitle[0] ?? anchor.title, 176, y + 46);
    if (anchorTitle[1]) {
      ctx.font = '550 28px "Outfit"';
      ctx.fillText(anchorTitle[1], 176, y + 84);
    }

    ctx.fillStyle = theme.muted;
    ctx.font = '500 24px "IBM Plex Mono"';
    const metaY = anchorTitle[1] ? y + 122 : y + 100;
    ctx.fillText(`${formatLongDate(anchor.date)}   ·   ${daysAwayLabel(anchor.date)}`, 176, metaY);
    y += boxH + 18;
  }

  ctx.fillStyle = theme.muted;
  ctx.font = '500 22px "IBM Plex Mono"';
  ctx.textAlign = "center";
  ctx.fillText("LOCK IN YOUR 2027  ·  RESOLUTION WALLAH", CARD_W / 2, CARD_H - 78);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png"),
  );
  if (!blob) throw new Error("Could not export PNG");
  return blob;
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
