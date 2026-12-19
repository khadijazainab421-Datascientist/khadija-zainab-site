/**
 * Content for the About pages. Each part of the story lives in its own file in
 * content/about/ so it can be updated through /admin without touching code:
 *
 *   founder.json      photo, introduction, education, skills map, journey
 *   memberships.json  organisations and community involvement
 *   events.json       events, conferences and places
 *   books.json        Books That Shaped My Thinking
 *   hobbies.json      hobbies and personal interests
 *   vynex.json        the What is Vynex? page
 *
 * Empty fields are treated as "not confirmed yet": pages hide them or say they
 * are to be added, and never fill them with guesses.
 */
import founderJson from "@/content/about/founder.json";
import membershipsJson from "@/content/about/memberships.json";
import eventsJson from "@/content/about/events.json";
import booksJson from "@/content/about/books.json";
import hobbiesJson from "@/content/about/hobbies.json";
import vynexJson from "@/content/about/vynex.json";

export type SkillLevel = "practice" | "learning";

export interface Founder {
  name: string;
  photo: { src: string; alt: string };
  founderTitle: string;
  academic: string;
  interests: string[];
  headline: string;
  intro: string;
  education: { degree: string; institution: string; start: string; end: string; status: string; note?: string }[];
  /** kind says what it is (Recognition, Leadership, Nomination…), so a nomination is never shown as a win. */
  achievements: { title: string; detail?: string; kind?: string; date?: string }[];
  exploring: { area: string; detail: string; evidence: string[] }[];
  skillMap: { name: string; level: SkillLevel; group: "data" | "security" | "technology"; evidence?: string[]; note?: string }[];
  journey: { why: string; balance: string; challenges: string; building: string };
}

export interface Organisation {
  name: string; short: string; kind: string; membership: string; highlights: string[];
  role: string; since: string; description: string; url: string; accent: "red" | "blue" | "ink";
}

export interface Photo { src: string; alt: string }

export interface EventItem {
  title: string; organiser: string; kind: string; roles: string[]; venue: string; city: string;
  /** YYYY-MM-DD or YYYY-MM; endDate for events over several days. */
  date: string; endDate?: string; description: string; certificate?: string; certificateReceived?: boolean; photos: Photo[];
}

export interface Place { name: string; region: string; kind: string; note: string; photo?: Photo }

export interface Book {
  title: string; author: string; cover?: string; summary: string; lessons: string[]; meaning: string;
  /** Optional, e.g. "2026". */ read?: string;
}

export type HobbyIcon = "book" | "code" | "map" | "people" | "camera" | "pen" | "music" | "globe" | "spark";
export interface Hobby { name: string; icon: HobbyIcon; text: string }

export interface Vynex {
  source: { label: string; url: string; reviewed: string };
  lede: string;
  facts: { label: string; value: string }[];
  what: string[];
  why: { text: string; quote: string; quoteSource: string };
  vision: string; mission: string; promise: string;
  services: { id: string; name: string; tag: string; summary: string; points: string[]; url: string }[];
  locations: string[];
  ecommerce: { summary: string; platforms: string[]; payments: string[]; points: { title: string; text: string }[]; url: string };
  approach: { summary: string; steps: { title: string; text: string }[]; principles: { title: string; text: string }[] };
  values: { title: string; text: string }[];
  tagline: string;
  future: { text: string; plans: { title: string; text: string }[] };
  connection: string;
}

export const founder = founderJson as Founder;
export const organisations = membershipsJson.organisations as Organisation[];
export const events = eventsJson.events as EventItem[];
export const places = eventsJson.places as Place[];
export const books = booksJson.books as Book[];
export const hobbies = hobbiesJson.hobbies as Hobby[];
export const vynex = vynexJson as Vynex;

/** Progress through a dated programme, for the education card. */
export function programmeProgress(start: string, end: string, now = new Date()) {
  const s = new Date(`${start}-01`), e = new Date(`${end}-01`);
  const total = e.getTime() - s.getTime();
  const done = Math.min(Math.max(now.getTime() - s.getTime(), 0), total);
  const pct = total > 0 ? done / total : 0;
  const year = Math.min(Math.floor((now.getTime() - s.getTime()) / (365.25 * 864e5)) + 1, Math.round(total / (365.25 * 864e5)));
  return { pct, year, years: Math.round(total / (365.25 * 864e5)) };
}

/** "17–19 Nov 2026", "21 Nov 2026" or "Nov 2026" from YYYY-MM(-DD) dates. */
export function dateRange(start: string, end?: string) {
  if (!start) return "";
  const fmt = (d: string, o: Intl.DateTimeFormatOptions) => new Date(`${d.length === 7 ? `${d}-01` : d}T00:00:00Z`).toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  const hasDay = start.length === 10;
  if (!end) return hasDay ? fmt(start, { day: "numeric", month: "short", year: "numeric" }) : fmt(start, { month: "short", year: "numeric" });
  if (start.slice(0, 7) === end.slice(0, 7) && hasDay) return `${Number(start.slice(8))}–${fmt(end, { day: "numeric", month: "short", year: "numeric" })}`;
  return `${fmt(start, { day: "numeric", month: "short" })} – ${fmt(end, { day: "numeric", month: "short", year: "numeric" })}`;
}

export function monthYear(ym: string) {
  if (!ym) return "";
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, 1)).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
}
