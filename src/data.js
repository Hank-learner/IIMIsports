import content from "./content.json";

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/events", label: "Events" },
  { to: "/achievements", label: "Achievements" },
  { to: "/gallery", label: "Gallery" },
  { to: "/media", label: "Media" },
  { to: "/facilities", label: "Facilities" },
  { to: "/case-studies", label: "Case Studies" },
];

const APP_ROUTES = new Set(navLinks.map((link) => link.to));
const ROUTE_LABELS = Object.fromEntries(
  navLinks.map((link) => [link.to, link.label]),
);
const EVENT_COLORS = ["brand", "magenta", "gold", "teal", "pink"];
const CASE_TAGS = [
  "Strategy",
  "Analytics",
  "Marketing",
  "Governance",
  "Economics",
  "Turnaround",
];
const PROGRAM_NOTES = {
  PGP: "Flagship MBA",
  IPM: "Integrated Programme",
  EFPM: "Doctoral research",
  "Executive MBA": "For working professionals",
};
const SPORTS = [
  "Football",
  "Basketball",
  "Cricket",
  "Badminton",
  "Table Tennis",
  "Tennis",
  "Volleyball",
  "Athletics",
  "Swimming",
  "Hockey",
];
const FACILITY_BADGES = [
  ["football", "FB"],
  ["basketball", "BB"],
  ["badminton", "BD"],
  ["table tennis", "TT"],
  ["tennis", "TN"],
  ["cricket", "CR"],
  ["swimming", "SW"],
  ["indoor", "IN"],
  ["gym", "GY"],
];

function slugify(value) {
  return String(value ?? "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function safeInternalRoute(route, fallback = "/events") {
  if (!route || typeof route !== "string") return fallback;
  if (APP_ROUTES.has(route)) return route;

  if (route.startsWith("/achievements")) return "/achievements";
  if (route.startsWith("/gallery")) return "/gallery";
  if (route.startsWith("/media")) return "/media";
  if (route.startsWith("/facilities")) return "/facilities";
  if (route.startsWith("/case-studies")) return "/case-studies";
  if (route.startsWith("/events")) return "/events";
  if (route.startsWith("/news") || route.startsWith("/standings")) {
    return "/events";
  }

  return fallback;
}

function formatDate(value) {
  if (!value) return "TBA";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function capitalize(value) {
  const text = String(value ?? "").trim();
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

function pickColor(preferred, index) {
  return EVENT_COLORS.includes(preferred)
    ? preferred
    : EVENT_COLORS[index % EVENT_COLORS.length];
}

function inferSport(value) {
  const text = String(value ?? "").toLowerCase();
  return SPORTS.find((sport) => text.includes(sport.toLowerCase())) || "Sport";
}

function inferEventTag(name) {
  const text = String(name ?? "").toLowerCase();
  if (text.includes("section")) return "League";
  if (text.includes("cup")) return "Cup";
  if (text.includes("dronotsav")) return "Flagship";
  return "Tournament";
}

function inferCaseTag(caseStudy, index) {
  if (caseStudy?.tag) return caseStudy.tag;

  const text = `${caseStudy?.title ?? ""} ${caseStudy?.summary ?? ""}`.toLowerCase();
  if (text.includes("market")) return "Marketing";
  if (text.includes("analytic") || text.includes("data")) return "Analytics";
  if (text.includes("econom")) return "Economics";
  if (text.includes("govern")) return "Governance";
  if (text.includes("turnaround")) return "Turnaround";
  return CASE_TAGS[index % CASE_TAGS.length];
}

function facilityBadge(name) {
  const lowered = String(name ?? "").toLowerCase();

  for (const [keyword, badge] of FACILITY_BADGES) {
    if (lowered.includes(keyword)) return badge;
  }

  return String(name ?? "SP")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function routeLabel(route) {
  return ROUTE_LABELS[route] || "Explore";
}

function parseScore(score) {
  const match = String(score ?? "").match(/^\s*(\d+)\s*[-:]\s*(\d+)\s*$/);
  return match ? [match[1], match[2]] : [null, null];
}

function placeholderFor(item, width = 1200, height = 800) {
  const seed =
    item?.seed ||
    item?.title ||
    item?.name ||
    item?.caption ||
    item?.label ||
    item?.id ||
    "iimi-sports";

  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`;
}

export function imageOf(item, width = 1200, height = 800) {
  const image = typeof item?.image === "string" ? item.image.trim() : "";
  return image || placeholderFor(item, width, height);
}

export function imageFallback(item, width = 1200, height = 800) {
  return (event) => {
    const fallback = placeholderFor(item, width, height);

    if (event.currentTarget.dataset.fallbackApplied === "true") return;

    event.currentTarget.dataset.fallbackApplied = "true";
    event.currentTarget.src = fallback;
  };
}

export const img = imageOf;

const rawInstitute = content.institute ?? {};

export const institute = {
  name: rawInstitute.name || "IIM Indore Sports",
  motto: rawInstitute.motto || "Siddhi Moolam Prabandhanam",
  mottoMeaning:
    rawInstitute.mottoMeaning ||
    "The root of all achievement is management",
  founded: rawInstitute.founded || 1996,
  address:
    rawInstitute.address ||
    "IIM Indore, Prabandh Shikhar, Rau-Pithampur Road, Indore, MP",
  inventoryFormUrl: rawInstitute.inventoryFormUrl || "#",
  mapsQuery:
    rawInstitute.mapsQuery || rawInstitute.mapQuery || rawInstitute.address || "",
  mapEmbedUrl: rawInstitute.mapEmbedUrl || "",
};

export const homeStats = (content.homeStats ?? []).map((item, index) => ({
  id: index + 1,
  label: item.label || `Stat ${index + 1}`,
  value: item.value ?? item.count ?? 0,
}));

export const programs = (content.programs ?? []).map((program, index) => {
  if (typeof program === "string") {
    return {
      code: program,
      note: PROGRAM_NOTES[program] || "Programme",
    };
  }

  return {
    code: program.code || program.name || `Programme ${index + 1}`,
    note: program.note || program.description || "Programme",
  };
});

export const slides = (content.slides ?? []).map((slide, index) => {
  const href = safeInternalRoute(
    slide.href || slide.buttonLink,
    index === 0 ? "/events" : "/achievements",
  );

  return {
    id: index + 1,
    title: slide.title || `Feature ${index + 1}`,
    desc: slide.desc || slide.subtitle || "",
    tag: slide.tag || slide.buttonText || "Featured",
    section: slide.section || routeLabel(href),
    href,
    image: slide.image || "",
    seed: slide.seed || slugify(slide.title || `slide-${index + 1}`),
  };
});

export const fixtures = (content.fixtures ?? []).map((fixture, index) => {
  const [parsedHome, parsedAway] = parseScore(fixture.score);
  const status =
    fixture.status || (fixture.score ? "ft" : fixture.date ? "scheduled" : "live");

  return {
    id: index + 1,
    sport: fixture.sport || inferSport(fixture.title),
    home: fixture.home || fixture.teamA || fixture.team1 || "Home",
    away: fixture.away || fixture.teamB || fixture.team2 || "Away",
    home_score: fixture.home_score ?? parsedHome,
    away_score: fixture.away_score ?? parsedAway,
    status,
    minute: fixture.minute || "",
    time: fixture.time || formatDate(fixture.date),
    date: fixture.date || "",
  };
});

export const events = (content.events ?? []).map((event, index) => ({
  id: index + 1,
  name: event.name || event.title || `Event ${index + 1}`,
  blurb: event.blurb || event.description || "",
  when: event.when || (event.date ? formatDate(event.date) : "Annual"),
  tag: event.tag || inferEventTag(event.name || event.title),
  color: pickColor(event.color, index),
  image: event.image || "",
  seed: event.seed || slugify(event.name || event.title || `event-${index + 1}`),
}));

export const achievements = (content.achievements ?? []).map(
  (achievement, index) => ({
    id: index + 1,
    year: achievement.year || "",
    tournament:
      achievement.tournament || achievement.event || achievement.title || "",
    sport: achievement.sport || inferSport(achievement.event || achievement.title),
    result: capitalize(achievement.result || "Gold"),
  }),
);

export const medalTally = Array.isArray(content.medalTally)
  ? content.medalTally
  : [
      {
        label: "Gold",
        count: content.medalTally?.gold ?? 0,
        color: "gold",
      },
      {
        label: "Silver",
        count: content.medalTally?.silver ?? 0,
        color: "brand",
      },
      {
        label: "Bronze",
        count: content.medalTally?.bronze ?? 0,
        color: "magenta",
      },
    ];

export const facilities = (content.facilities ?? []).map((facility, index) => ({
  id: index + 1,
  name: facility.name || `Facility ${index + 1}`,
  desc: facility.desc || facility.description || "",
  icon: facility.icon || facilityBadge(facility.name),
  image: facility.image || "",
  seed:
    facility.seed || slugify(facility.name || `facility-${index + 1}`),
}));

export const videos = (content.videos ?? []).map((video, index) => ({
  id: video.id || `video-${index + 1}`,
  title: video.title || `Video ${index + 1}`,
}));

export const reels = (content.reels ?? [])
  .map((reel) => (typeof reel === "string" ? reel : reel.url))
  .filter(Boolean);

export const gallery = (content.gallery ?? []).map((item, index) => ({
  id: index + 1,
  caption: item.caption || item.title || `Gallery image ${index + 1}`,
  image: item.image || "",
  seed: item.seed || slugify(item.title || `gallery-${index + 1}`),
}));

export const caseStudies = (content.caseStudies ?? []).map((item, index) => ({
  id: index + 1,
  title: item.title || `Case study ${index + 1}`,
  blurb: item.blurb || item.summary || "",
  source: item.source || "Sports Management",
  href: item.href || item.url || "",
  tag: inferCaseTag(item, index),
  image: item.image || "",
  seed: item.seed || slugify(item.title || `case-study-${index + 1}`),
}));

export const standings = (content.standings ?? []).map((row, index) => ({
  pos: row.pos || index + 1,
  team: row.team || `Section ${index + 1}`,
  p: row.p ?? row.played ?? 0,
  w: row.w ?? row.won ?? 0,
  d: row.d ?? row.drawn ?? 0,
  l: row.l ?? row.lost ?? 0,
  pts: row.pts ?? 0,
  form: Array.isArray(row.form) ? row.form : [],
}));

export const news = (content.news ?? []).map((item, index) => ({
  id: index + 1,
  title: item.title || `News item ${index + 1}`,
  tag: item.tag || (index === 0 ? "Featured" : "Update"),
  featured: item.featured ?? index === 0,
  href: safeInternalRoute(
    item.href || item.link,
    index === 0 ? "/events" : "/achievements",
  ),
  image: item.image || "",
  date: item.date ? formatDate(item.date) : "",
  seed: item.seed || slugify(item.title || `news-${index + 1}`),
}));
