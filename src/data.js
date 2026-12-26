import instituteData from "./data/institute.json";
import achievementsData from "./data/achievements.json";
import eventsData from "./data/events.json";
import leaguesData from "./data/leagues.json";
import sectionWarsData from "./data/sectionwars.json";
import facilitiesData from "./data/facilities.json";
import mediaData from "./data/media.json";
import committeeData from "./data/committee.json";
import caseStudiesData from "./data/caseStudies.json";

const PUBLIC_ASSET_MODULES = import.meta.glob(
  "../public/**/*.{png,jpg,jpeg,webp,avif,svg,PNG,JPG,JPEG,WEBP,AVIF,SVG}",
  {
    eager: true,
    import: "default",
    query: "?url",
  },
);

const KNOWN_PUBLIC_ASSETS = new Map(
  Object.entries(PUBLIC_ASSET_MODULES).map(([filePath, url]) => [
    `/${filePath.split("../public/")[1].replace(/\\/g, "/")}`,
    url,
  ]),
);

const COLOR_BY_THEME = {
  brand: ["#081b57", "#0a2472", "#12318f"],
  gold: ["#6b3f00", "#d48e00", "#f5b301"],
  magenta: ["#4d0b3d", "#8e0e6d", "#ec4899"],
  teal: ["#0d4f4f", "#0ea5a5", "#7dd3fc"],
  pink: ["#65164b", "#ec4899", "#ffd166"],
};

function slugify(value) {
  return String(value ?? "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function titleCaseFromSlug(value) {
  return String(value ?? "")
    .replace(/\.[^.]+$/, "")
    .split(/[-_]+/g)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function normalizePublicPath(value) {
  const raw = String(value ?? "").trim();
  if (!raw) return "";
  if (/^(https?:|data:|blob:|mailto:|tel:|#)/i.test(raw)) return raw;

  const normalized = raw
    .replace(/\\/g, "/")
    .replace(/^\.?\//, "/")
    .replace(/^public\//, "/")
    .replace(/^\/+/, "/");

  return normalized.startsWith("/") ? normalized : `/${normalized}`;
}

function resolveAssetPath(value) {
  const normalized = normalizePublicPath(value);
  if (!normalized) return "";
  if (/^(https?:|data:|blob:|mailto:|tel:|#)/i.test(normalized)) {
    return normalized;
  }
  return KNOWN_PUBLIC_ASSETS.get(normalized) || "";
}

function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function placeholderFor(item, width = 1200, height = 800) {
  const title =
    item?.placeholderTitle ||
    item?.title ||
    item?.name ||
    item?.caption ||
    item?.winner ||
    item?.label ||
    "IIM Indore Sports";
  const subtitle =
    item?.placeholderSubtitle ||
    item?.categoryLabel ||
    item?.category ||
    item?.tag ||
    instituteData.motto;
  const [start, mid, end] =
    COLOR_BY_THEME[item?.placeholderTheme || item?.color || "brand"] ||
    COLOR_BY_THEME.brand;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${start}" />
          <stop offset="55%" stop-color="${mid}" />
          <stop offset="100%" stop-color="${end}" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" rx="${Math.round(
    Math.min(width, height) * 0.06,
  )}" fill="url(#g)" />
      <circle cx="${Math.round(width * 0.85)}" cy="${Math.round(
    height * 0.18,
  )}" r="${Math.round(Math.min(width, height) * 0.16)}" fill="rgba(255,255,255,0.08)" />
      <circle cx="${Math.round(width * 0.14)}" cy="${Math.round(
    height * 0.82,
  )}" r="${Math.round(Math.min(width, height) * 0.13)}" fill="rgba(255,255,255,0.08)" />
      <text x="${Math.round(width * 0.08)}" y="${Math.round(
    height * 0.2,
  )}" fill="rgba(255,255,255,0.8)" font-size="${Math.round(
    Math.max(width, height) * 0.03,
  )}" font-family="Barlow, Arial, sans-serif" font-weight="700" letter-spacing="3">IIM INDORE SPORTS</text>
      <text x="${Math.round(width * 0.08)}" y="${Math.round(
    height * 0.58,
  )}" fill="#ffffff" font-size="${Math.round(
    Math.max(width, height) * 0.08,
  )}" font-family="Barlow Condensed, Arial, sans-serif" font-weight="800">${escapeXml(
    title,
  )}</text>
      <text x="${Math.round(width * 0.08)}" y="${Math.round(
    height * 0.7,
  )}" fill="rgba(255,255,255,0.84)" font-size="${Math.round(
    Math.max(width, height) * 0.035,
  )}" font-family="Barlow, Arial, sans-serif">${escapeXml(subtitle)}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function imageOf(item, width = 1200, height = 800) {
  const resolved = resolveAssetPath(item?.image);
  return resolved || placeholderFor(item, width, height);
}

export function imageFallback(item, width = 1200, height = 800) {
  return (event) => {
    if (event.currentTarget.dataset.fallbackApplied === "true") return;
    event.currentTarget.dataset.fallbackApplied = "true";
    event.currentTarget.src = placeholderFor(item, width, height);
  };
}

export const img = imageOf;

function formatDate(value, opts = {}) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: opts.long ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function sortByDateDesc(a, b) {
  return String(b.date || "").localeCompare(String(a.date || ""));
}

function createCategoryLabel(value) {
  const labels = {
    flagship: "Flagship",
    league: "League",
    community: "Community",
    women: "Women",
    international: "International",
    alumni: "Alumni",
  };
  return labels[value] || titleCaseFromSlug(value);
}

function listPublicImages(prefix) {
  return [...KNOWN_PUBLIC_ASSETS.entries()]
    .filter(([path]) => path.startsWith(prefix))
    .map(([path, url]) => ({ path, url }));
}

function buildGalleryItems() {
  const metaByFile = new Map(
    (mediaData.gallery ?? []).map((item) => [item.filename.toLowerCase(), item]),
  );
  const localGalleryAssets = listPublicImages("/photos/gallery/");
  const seen = new Set();

  const localItems = localGalleryAssets.map(({ path }, index) => {
    const filename = path.split("/").pop();
    const meta = metaByFile.get(filename.toLowerCase());
    seen.add(filename.toLowerCase());

    return {
      id: `gallery-local-${index + 1}`,
      caption: meta?.title || titleCaseFromSlug(filename),
      title: meta?.title || titleCaseFromSlug(filename),
      category: meta?.category || "Campus Sports",
      categoryLabel: meta?.category || "Campus Sports",
      date: meta?.date || "",
      image: path,
      placeholderTheme: "brand",
    };
  });

  const placeholderItems = (mediaData.gallery ?? [])
    .filter((item) => !seen.has(item.filename.toLowerCase()))
    .map((item, index) => ({
      id: `gallery-placeholder-${index + 1}`,
      caption: item.title,
      title: item.title,
      category: item.category,
      categoryLabel: item.category,
      date: item.date,
      image: `/photos/gallery/${item.filename}`,
      placeholderTheme: slugify(item.category).includes("director")
        ? "magenta"
        : slugify(item.category).includes("league")
          ? "brand"
          : "gold",
    }));

  return [...localItems, ...placeholderItems].sort(sortByDateDesc);
}

function withIds(list, mapper) {
  return (list ?? []).map((item, index) => mapper(item, index));
}

export const institute = {
  ...instituteData,
};

export const homeStats = instituteData.homeStats ?? [];
export const aboutSports = instituteData.aboutSports ?? {
  title: "About Sports at IIM Indore",
  paragraphs: [],
};
export const mission = instituteData.mission ?? {
  title: "Sports. Leadership. Community.",
  paragraphs: [],
};
export const interIIM = instituteData.interIIM ?? {
  title: "Representing Planet-I",
  description: "",
};
export const footerLinks = instituteData.footerLinks ?? [];

export const slides = withIds(eventsData.heroSlides, (slide, index) => ({
  id: index + 1,
  title: slide.title,
  desc: slide.subtitle,
  tag: slide.tag,
  section: slide.title,
  href: slide.route,
  image: slide.image,
  placeholderTheme: index % 2 === 0 ? "brand" : "magenta",
}));

export const eventCategories = [
  { id: "all", label: "All" },
  ...withIds(eventsData.categories, (category) => ({
    id: category.id,
    label: category.label,
  })).filter((category) => category.id !== "all"),
];

export const events = withIds(eventsData.items, (event, index) => ({
  id: index + 1,
  slug: event.slug,
  name: event.cardTitle || event.title,
  title: event.title,
  navLabel: event.navLabel || event.cardTitle || event.title,
  href: event.route,
  route: event.route,
  queryAliases: event.queryAliases || [],
  blurb: event.blurb,
  tag: event.tag || createCategoryLabel(event.category),
  category: event.category,
  categoryLabel: createCategoryLabel(event.category),
  color: event.color || (index % 2 === 0 ? "brand" : "magenta"),
  when: event.when || formatDate(event.date, { long: true }),
  date: event.date || "",
  venue: event.venue || "",
  image: event.image || "",
  overview: event.overview || [],
  facts: event.facts || [],
  sections: event.sections || [],
  sports: event.sports || [],
  rules: event.rules || [],
  trophy: event.trophy || null,
  gallery: (event.gallery || []).map((item, galleryIndex) => ({
    ...item,
    id: `${event.slug}-gallery-${galleryIndex + 1}`,
    placeholderTheme: event.color || "brand",
  })),
  placeholderTheme: event.color || "brand",
}));

const eventBySlug = new Map(events.map((event) => [event.slug, event]));
for (const event of events) {
  for (const alias of event.queryAliases || []) {
    eventBySlug.set(alias, event);
  }
}

export function findEventBySlug(slug) {
  return eventBySlug.get(slug) || null;
}

export const featuredEvents = events.filter((event) =>
  ["/events/dronotsav", "/events/panchathlon", "/events/directors-cup", "/events/fantasy-premier-league"].includes(
    event.route,
  ),
);

export const news = withIds(eventsData.news, (item, index) => ({
  id: index + 1,
  title: item.title,
  tag: item.tag,
  featured: Boolean(item.featured),
  href: item.href,
  image: item.image,
  date: formatDate(item.date, { long: true }),
  rawDate: item.date,
  placeholderTheme: index === 0 ? "magenta" : "brand",
})).sort((a, b) => String(b.rawDate).localeCompare(String(a.rawDate)));

export const calendarItems = withIds(eventsData.calendar, (item, index) => ({
  id: index + 1,
  title: item.title,
  tag: item.tag,
  when: item.when,
  status: item.status,
}));

export const achievements = withIds(
  achievementsData.tournaments,
  (tournament, index) => ({
    id: index + 1,
    ...tournament,
    total: tournament.gold + tournament.silver + tournament.bronze,
    image: tournament.image,
    placeholderTheme: index % 2 === 0 ? "gold" : "brand",
  }),
);

export const medalTally = achievementsData.medalTally ?? [];
export const achievementMilestones = achievementsData.milestones ?? [];
export const achievementSeason = achievementsData.season || "";
export const achievementOverview = achievementsData.overview || "";

export const facilities = withIds(facilitiesData.items, (facility, index) => ({
  id: index + 1,
  name: facility.name,
  desc: facility.description,
  highlight: facility.highlight,
  image: facility.image,
  icon: facility.name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase(),
  placeholderTheme: index % 2 === 0 ? "teal" : "brand",
}));
export const facilityOverview = facilitiesData.overviewParagraphs ?? [];
export const facilityStoryBullets = facilitiesData.storyBullets ?? [];

export const leagues = {
  ...leaguesData,
  champions: withIds(leaguesData.champions, (item, index) => ({
    id: index + 1,
    ...item,
    image: `/photos/events/leagues-${slugify(item.sport)}.jpg`,
    placeholderTheme: index % 3 === 0 ? "gold" : index % 3 === 1 ? "brand" : "magenta",
  })),
};

export const sectionWars = {
  ...sectionWarsData,
};

export const standings = withIds(sectionWarsData.leaderboard, (row, index) => ({
  pos: index + 1,
  team: row.team,
  p: row.played,
  w: row.won,
  d: row.drawn,
  l: row.lost,
  pts: row.pts,
  form: row.form || [],
}));

export const galleryCategories = [
  "All",
  ...(mediaData.galleryCategories || []),
];
export const gallery = buildGalleryItems();

export const videos = withIds(mediaData.videos, (video, index) => ({
  id: video.id || "",
  key: `video-${index + 1}`,
  title: video.title,
  date: video.date || "",
  description: video.description || "",
  image: video.image || "",
  placeholderTheme: "brand",
})).sort(sortByDateDesc);

export const reels = withIds(mediaData.reels, (reel, index) => ({
  key: `reel-${index + 1}`,
  title: reel.title,
  url: reel.url || "",
  date: reel.date || "",
  description: reel.description || "",
  placeholderTheme: "magenta",
})).sort(sortByDateDesc);

export const highlights = withIds(mediaData.highlights, (item, index) => ({
  id: index + 1,
  title: item.title,
  description: item.description,
  date: item.date,
  image: item.image,
  placeholderTheme: index % 2 === 0 ? "teal" : "gold",
})).sort(sortByDateDesc);

export const committeeMembers = withIds(
  committeeData.members,
  (member, index) => ({
    id: index + 1,
    ...member,
    placeholderTheme: index % 2 === 0 ? "brand" : "magenta",
  }),
);
export const committeeIntro = committeeData.intro || "";
export const committeeStructure = committeeData.structure || [];

export const caseStudies = withIds(caseStudiesData, (item, index) => ({
  id: index + 1,
  title: item.title,
  blurb: item.summary,
  source: item.source,
  tag: item.tag,
  image: item.image,
  href: item.href || "",
  placeholderTheme:
    item.tag === "Analytics"
      ? "brand"
      : item.tag === "Marketing"
        ? "magenta"
        : item.tag === "Operations"
          ? "teal"
          : "gold",
}));

export const aboutMenuLinks = [
  {
    label: "Mission",
    to: "/about?section=mission",
  },
  {
    label: "Facilities",
    to: "/facilities",
  },
  {
    label: "Contact",
    to: "/contact",
  },
];

export const eventMenuLinks = [
  {
    label: "Dronotsav",
    to: "/events/dronotsav",
  },
  {
    label: "Rookie Toes",
    to: "/events/dronotsav?section=rookie-toes",
  },
  {
    label: "Panchathlon",
    to: "/events/panchathlon",
  },
  {
    label: "Director's Cup",
    to: "/events/directors-cup",
  },
  {
    label: "Fantasy Premier League",
    to: "/events/fantasy-premier-league",
  },
  {
    label: "Ind vs Europe",
    to: "/events/india-vs-europe",
  },
  {
    label: "Footprints",
    to: "/events/footprints",
  },
  {
    label: "Leagues",
    to: "/leagues",
  },
  {
    label: "Section Wars",
    to: "/section-wars",
  },
];

export const mediaMenuLinks = [
  {
    label: "Gallery",
    to: "/gallery",
  },
  {
    label: "Videos",
    to: "/media?tab=videos",
  },
  {
    label: "Reels",
    to: "/media?tab=reels",
  },
];

export const navTree = [
  {
    label: "Home",
    to: "/",
    matchPaths: ["/"],
  },
  {
    label: "About",
    to: "/about",
    matchPaths: ["/about", "/facilities", "/contact", "/committee"],
    children: aboutMenuLinks,
  },
  {
    label: "Events",
    to: "/events",
    matchPaths: ["/events", "/leagues", "/section-wars"],
    children: eventMenuLinks,
  },
  {
    label: "Media",
    to: "/media",
    matchPaths: ["/media", "/gallery"],
    children: mediaMenuLinks,
  },
  {
    label: "Achievements",
    to: "/achievements",
    matchPaths: ["/achievements"],
  },
  {
    label: "Case Studies",
    to: "/case-studies",
    matchPaths: ["/case-studies"],
  },
];

export const navLinks = navTree.map(({ label, to }) => ({ label, to }));

const routeMeta = {
  "/": { label: "Home" },
  "/about": { label: "About", parent: "/" },
  "/committee": { label: "Committee", parent: "/about" },
  "/contact": { label: "Contact", parent: "/about" },
  "/facilities": { label: "Facilities", parent: "/about" },
  "/events": { label: "Events", parent: "/" },
  "/leagues": { label: "Leagues", parent: "/events" },
  "/section-wars": { label: "Section Wars", parent: "/events" },
  "/media": { label: "Media", parent: "/" },
  "/gallery": { label: "Gallery", parent: "/media" },
  "/achievements": { label: "Achievements", parent: "/" },
  "/case-studies": { label: "Case Studies", parent: "/" },
};

for (const event of events) {
  if (event.route.startsWith("/events/")) {
    routeMeta[event.route] = {
      label: event.title,
      parent: "/events",
    };
  }
}

export function routeLabel(pathname) {
  return routeMeta[pathname]?.label || "Explore";
}

export function breadcrumbsForPath(pathname) {
  const trail = [];
  let current = pathname;

  if (!routeMeta[current]) {
    return [{ label: "Home", to: "/" }];
  }

  while (current) {
    const meta = routeMeta[current];
    if (!meta) break;
    trail.unshift({ label: meta.label, to: current });
    current = meta.parent;
  }

  return trail;
}

export function isNavActive(item, pathname) {
  if (item.to === "/") return pathname === "/";
  return (item.matchPaths || [item.to]).some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

export function parseSectionLink(search, key = "section") {
  const params = new URLSearchParams(search);
  return params.get(key) || "";
}

export function formatDisplayDate(value, long = false) {
  return formatDate(value, { long });
}
