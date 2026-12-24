import warframes from "../data/warframes.json";

export function getWarframes() {
  return warframes;
}

export function getWarframeBySlug(slug) {
  return warframes.find((w) => w.slug === slug) || null;
}

const NAMED_UPDATE_RANKS = {
  "The Silver Grove": 18.5,
};

export function getIntroducedRank(introduced) {
  if (!introduced) return -1;
  if (introduced === "Vanilla") return 0;

  const named = Object.entries(NAMED_UPDATE_RANKS).find(([name]) =>
    introduced.includes(name)
  );
  const versionMatch = introduced.match(/(\d+)(?:\.(\d+))?(?:\.(\d+))?/);

  let major = 0;
  let minor = 0;
  let hotfix = 0;

  if (named) {
    major = Math.floor(named[1]);
    minor = Math.round((named[1] % 1) * 10);
    const namedHotfix = introduced.match(/(\d+)\s*$/);
    hotfix = namedHotfix ? Number(namedHotfix[1]) : 0;
  } else if (versionMatch) {
    major = Number(versionMatch[1]);
    minor = Number(versionMatch[2] || 0);
    hotfix = Number(versionMatch[3] || 0);
  } else {
    return -1;
  }

  return major * 10000 + minor * 100 + hotfix;
}

export function compareWarframesByRelease(a, b, direction = "newest") {
  const rankA = getIntroducedRank(a.introduced);
  const rankB = getIntroducedRank(b.introduced);
  const diff = direction === "oldest" ? rankA - rankB : rankB - rankA;
  return diff || a.name.localeCompare(b.name);
}

// Variant type colors
export const WARFRAME_VARIANT_COLORS = {
  Prime: "#f0d060",
  Umbra: "#4080d0",
  Base: "#808080",
};

// Stat display info
export const WARFRAME_STATS = [
  { key: "health", label: "Salute", color: "#d04040", icon: "❤️" },
  { key: "shield", label: "Scudo", color: "#4080d0", icon: "🛡️" },
  { key: "armor", label: "Armatura", color: "#d0a040", icon: "🔰" },
  { key: "energy", label: "Energia", color: "#40d0d0", icon: "⚡" },
  { key: "sprint", label: "Velocità", color: "#40d040", icon: "🏃" },
];

