import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ASSETS_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "assets");
const USERNAME = process.env.GITHUB_USERNAME || "anilov777";
const TIMEZONE = process.env.TIMEZONE || "Asia/Singapore";
const TOKEN = process.env.PROFILE_TOKEN || process.env.GITHUB_TOKEN || "";

const TOTAL_W = 720;
const RAIL_W = 36;
const CONTENT_X = 60;
const CONTENT_W = 600;
const WEEKS_TO_SHOW = 18;

const HEADER = {
  watermark: "ANILOV",
  line1: "aspiring ai engineer",
  line2: "interested in rust, ai, reverse engineering, software factory",
};

const ICONS = {
  rust: "M23.8346 11.7033l-1.0073-.6236a13.7268 13.7268 0 00-.0283-.2936l.8656-.8069a.3483.3483 0 00-.1154-.578l-1.1066-.414a8.4958 8.4958 0 00-.087-.2856l.6904-.9587a.3462.3462 0 00-.2257-.5446l-1.1663-.1894a9.3574 9.3574 0 00-.1407-.2622l.49-1.0761a.3437.3437 0 00-.0274-.3361.3486.3486 0 00-.3006-.154l-1.1845.0416a6.7444 6.7444 0 00-.1873-.2268l.2723-1.153a.3472.3472 0 00-.417-.4172l-1.1532.2724a14.0183 14.0183 0 00-.2278-.1873l.0415-1.1845a.3442.3442 0 00-.49-.328l-1.076.491c-.0872-.0476-.1742-.0952-.2623-.1407l-.1903-1.1673A.3483.3483 0 0016.256.955l-.9597.6905a8.4867 8.4867 0 00-.2855-.086l-.414-1.1066a.3483.3483 0 00-.5781-.1154l-.8069.8666a9.2936 9.2936 0 00-.2936-.0284L12.2946.1683a.3462.3462 0 00-.5892 0l-.6236 1.0073a13.7383 13.7383 0 00-.2936.0284L9.9803.3374a.3462.3462 0 00-.578.1154l-.4141 1.1065c-.0962.0274-.1903.0567-.2855.086L7.744.955a.3483.3483 0 00-.5447.2258L7.009 2.348a9.3574 9.3574 0 00-.2622.1407l-1.0762-.491a.3462.3462 0 00-.49.328l.0416 1.1845a7.9826 7.9826 0 00-.2278.1873L3.8413 3.425a.3472.3472 0 00-.4171.4171l.2713 1.1531c-.0628.075-.1255.1509-.1863.2268l-1.1845-.0415a.3462.3462 0 00-.328.49l.491 1.0761a9.167 9.167 0 00-.1407.2622l-1.1662.1894a.3483.3483 0 00-.2258.5446l.6904.9587a13.303 13.303 0 00-.087.2855l-1.1065.414a.3483.3483 0 00-.1155.5781l.8656.807a9.2936 9.2936 0 00-.0283.2935l-1.0073.6236a.3442.3442 0 000 .5892l1.0073.6236c.008.0982.0182.1964.0283.2936l-.8656.8079a.3462.3462 0 00.1155.578l1.1065.4141c.0273.0962.0567.1914.087.2855l-.6904.9587a.3452.3452 0 00.2268.5447l1.1662.1893c.0456.088.0922.1751.1408.2622l-.491 1.0762a.3462.3462 0 00.328.49l1.1834-.0415c.0618.0769.1235.1528.1873.2277l-.2713 1.1541a.3462.3462 0 00.4171.4161l1.153-.2713c.075.0638.151.1255.2279.1863l-.0415 1.1845a.3442.3442 0 00.49.327l1.0761-.49c.087.0486.1741.0951.2622.1407l.1903 1.1662a.3483.3483 0 00.5447.2268l.9587-.6904a9.299 9.299 0 00.2855.087l.414 1.1066a.3452.3452 0 00.5781.1154l.8079-.8656c.0972.0111.1954.0203.2936.0294l.6236 1.0073a.3472.3472 0 00.5892 0l.6236-1.0073c.0982-.0091.1964-.0183.2936-.0294l.8069.8656a.3483.3483 0 00.578-.1154l.4141-1.1066a8.4626 8.4626 0 00.2855-.087l.9587.6904a.3452.3452 0 00.5447-.2268l.1903-1.1662c.088-.0456.1751-.0931.2622-.1407l1.0762.49a.3472.3472 0 00.49-.327l-.0415-1.1845a6.7267 6.7267 0 00.2267-.1863l1.1531.2713a.3472.3472 0 00.4171-.416l-.2713-1.1542c.0628-.0749.1255-.1508.1863-.2278l1.1845.0415a.3442.3442 0 00.328-.49l-.49-1.076c.0475-.0872.0951-.1742.1407-.2623l1.1662-.1893a.3483.3483 0 00.2258-.5447l-.6904-.9587.087-.2855 1.1066-.414a.3462.3462 0 00.1154-.5781l-.8656-.8079c.0101-.0972.0202-.1954.0283-.2936l1.0073-.6236a.3442.3442 0 000-.5892zm-6.7413 8.3551a.7138.7138 0 01.2986-1.396.714.714 0 11-.2997 1.396zm-.3422-2.3142a.649.649 0 00-.7715.5l-.3573 1.6685c-1.1035.501-2.3285.7795-3.6193.7795a8.7368 8.7368 0 01-3.6951-.814l-.3574-1.6684a.648.648 0 00-.7714-.499l-1.473.3158a8.7216 8.7216 0 01-.7613-.898h7.1676c.081 0 .1356-.0141.1356-.088v-2.536c0-.074-.0536-.0881-.1356-.0881h-2.0966v-1.6077h2.2677c.2065 0 1.1065.0587 1.394 1.2088.0901.3533.2875 1.5044.4232 1.8729.1346.413.6833 1.2381 1.2685 1.2381h3.5716a.7492.7492 0 00.1296-.0131 8.7874 8.7874 0 01-.8119.9526zM6.8369 20.024a.714.714 0 11-.2997-1.396.714.714 0 01.2997 1.396zM4.1177 8.9972a.7137.7137 0 11-1.304.5791.7137.7137 0 011.304-.579zm-.8352 1.9813l1.5347-.6824a.65.65 0 00.33-.8585l-.3158-.7147h1.2432v5.6025H3.5669a8.7753 8.7753 0 01-.2834-3.348zm6.7343-.5437V8.7836h2.9601c.153 0 1.0792.1772 1.0792.8697 0 .575-.7107.7815-1.2948.7815zm10.7574 1.4862c0 .2187-.008.4363-.0243.651h-.9c-.09 0-.1265.0586-.1265.1477v.413c0 .973-.5487 1.1846-1.0296 1.2382-.4576.0517-.9648-.1913-1.0275-.4717-.2704-1.5186-.7198-1.8436-1.4305-2.4034.8817-.5599 1.799-1.386 1.799-2.4915 0-1.1936-.819-1.9458-1.3769-2.3153-.7825-.5163-1.6491-.6195-1.883-.6195H5.4682a8.7651 8.7651 0 014.907-2.7699l1.0974 1.151a.648.648 0 00.9182.0213l1.227-1.1743a8.7753 8.7753 0 016.0044 4.2762l-.8403 1.8982a.652.652 0 00.33.8585l1.6178.7188c.0283.2875.0425.577.0425.8717zm-9.3006-9.5993a.7128.7128 0 11.984 1.0316.7137.7137 0 01-.984-1.0316zm8.3389 6.71a.7107.7107 0 01.9395-.3625.7137.7137 0 11-.9405.3635z",
  python: "M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088",
  typescript: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z",
  docker: "M20.5 5A2.5 2.5 0 0 0 18 7.5 2.5 2.5 0 0 0 15.5 5H12v2a3 3 0 0 0 3 3h1.5v1.5H15A4.5 4.5 0 0 1 10.5 7V5H4a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h11a4 4 0 0 0 4-4v-5h2a3 3 0 0 0 3-3V5Z",
  git: "M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z",
  googlecloud: "M12.19 2.38a9.344 9.344 0 0 0-9.234 6.893c.053-.02-.055.013 0 0-3.875 2.551-3.922 8.11-.247 10.941l.006-.007-.007.03a6.717 6.717 0 0 0 4.077 1.356h5.173l.03.03h5.192c6.687.053 9.376-8.605 3.835-12.35a9.365 9.365 0 0 0-2.821-4.552l-.043.043.006-.05A9.344 9.344 0 0 0 12.19 2.38zm-.358 4.146c1.244-.04 2.518.368 3.486 1.15a5.186 5.186 0 0 1 1.862 4.078v.518c3.53-.07 3.53 5.262 0 5.193h-5.193l-.008.009v-.04H6.785a2.59 2.59 0 0 1-1.067-.23h.001a2.597 2.597 0 1 1 3.437-3.437l3.013-3.012A6.747 6.747 0 0 0 8.11 8.24c.018-.01.04-.026.054-.023a5.186 5.186 0 0 1 3.67-1.69z",
};

const STACK_ROWS = [
  {
    title: "learning & using",
    widths: [194, 196, 194],
    items: [
      { label: "RUST", icon: "rust", accent: "#F74C00" },
      { label: "PYTHON", icon: "python", accent: "#3776AB" },
      { label: "TYPESCRIPT", icon: "typescript", accent: "#3178C6" },
    ],
  },
  {
    title: "workflow & cloud",
    widths: [194, 196, 194],
    items: [
      { label: "DOCKER", icon: "docker", accent: "#2496ED" },
      { label: "GIT", icon: "git", accent: "#F05032" },
      { label: "GOOGLE CLOUD", icon: "googlecloud", accent: "#4285F4" },
    ],
  },
];

const THEMES = {
  dark: {
    hatch: "#1f2633",
    cardHatch: "#1b212c",
    title: "#f0f6fc",
    subtitle: "#c9d1d9",
    chipBg: "#11151c",
    chipBorder: "#272d36",
    chipText: "#e6edf3",
    iconFill: "#c9d1d9",
    cardBg: "#11151c",
    cardBorder: "#272d36",
    avatarBorder: "#30363d",
    divider: "#21262d",
    countText: "#f0f6fc",
    labelText: "#8b949e",
    metaText: "#6e7681",
    liveDot: "#3fb950",
    todayRing: "#f0f6fc",
    pip: "#f0f6fc",
    levels: {
      NONE: "#1b2028",
      FIRST_QUARTILE: "#3a414c",
      SECOND_QUARTILE: "#6e7681",
      THIRD_QUARTILE: "#b1bac4",
      FOURTH_QUARTILE: "#f0f6fc",
    },
  },
  light: {
    hatch: "#e0e6ee",
    cardHatch: "#eaedf2",
    title: "#1f2328",
    subtitle: "#424a53",
    chipBg: "#ffffff",
    chipBorder: "#d0d7de",
    chipText: "#1f2328",
    iconFill: "#24292f",
    cardBg: "#ffffff",
    cardBorder: "#d0d7de",
    avatarBorder: "#d0d7de",
    divider: "#e5e9ee",
    countText: "#1f2328",
    labelText: "#656d76",
    metaText: "#8c959f",
    liveDot: "#1a7f37",
    todayRing: "#1f2328",
    pip: "#1f2328",
    levels: {
      NONE: "#ebedf0",
      FIRST_QUARTILE: "#c8d1d9",
      SECOND_QUARTILE: "#8c959f",
      THIRD_QUARTILE: "#57606a",
      FOURTH_QUARTILE: "#1f2328",
    },
  },
};

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hatchPattern(id, color) {
  return `<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="${color}" stroke-width="2.2" /></pattern>`;
}

function sideRails(height, patternId = "rail-hatch") {
  return `<rect x="0" y="0" width="${RAIL_W}" height="${height}" fill="url(#${patternId})" /><rect x="${TOTAL_W - RAIL_W}" y="0" width="${RAIL_W}" height="${height}" fill="url(#${patternId})" />`;
}

function getLocalBounds(now, timeZone) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "short",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value])
  );

  const rawOffset =
    new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "shortOffset" })
      .formatToParts(now)
      .find((p) => p.type === "timeZoneName")?.value || "GMT";

  let isoOffset = "+00:00";
  let shortOffset = "UTC";
  const m = rawOffset.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
  if (m) {
    const hh = m[2].padStart(2, "0");
    const mm = (m[3] || "00").padStart(2, "0");
    isoOffset = `${m[1]}${hh}:${mm}`;
    shortOffset =
      mm === "00"
        ? `UTC${m[1]}${parseInt(hh, 10)}`
        : `UTC${m[1]}${parseInt(hh, 10)}:${mm}`;
  }

  const dowIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
    parts.weekday
  );
  const weekStartDate = new Date(
    Date.UTC(
      Number(parts.year),
      Number(parts.month) - 1,
      Number(parts.day) - Math.max(0, dowIndex)
    )
  );
  const weekStartKey = weekStartDate.toISOString().slice(0, 10);
  const dateKey = `${parts.year}-${parts.month}-${parts.day}`;
  const monthShort = new Intl.DateTimeFormat("en-US", {
    timeZone,
    month: "short",
  })
    .format(now)
    .toUpperCase();

  return {
    year: parts.year,
    dateKey,
    displayDate: `${monthShort} ${parseInt(parts.day, 10)}`,
    displayMonth: `${monthShort} ${parts.year}`,
    shortOffset,
    dayFrom: `${dateKey}T00:00:00${isoOffset}`,
    weekFrom: `${weekStartKey}T00:00:00${isoOffset}`,
    monthFrom: `${parts.year}-${parts.month}-01T00:00:00${isoOffset}`,
    to: `${dateKey}T23:59:59${isoOffset}`,
  };
}

function loadAvatarDataUri() {
  for (const [file, mime] of [
    ["avatar.jpg", "image/jpeg"],
    ["avatar.jpeg", "image/jpeg"],
    ["avatar.png", "image/png"],
    ["avatar.webp", "image/webp"],
  ]) {
    const full = path.join(ASSETS_DIR, file);
    if (fs.existsSync(full)) {
      return `data:${mime};base64,${fs.readFileSync(full).toString("base64")}`;
    }
  }
  throw new Error(`No avatar found in ${ASSETS_DIR}`);
}

async function fetchStats(login, bounds) {
  const idx = process.argv.indexOf("--data-file");
  if (idx !== -1 && process.argv[idx + 1]) {
    return JSON.parse(fs.readFileSync(process.argv[idx + 1], "utf8"));
  }
  if (!TOKEN) {
    throw new Error("Missing GITHUB_TOKEN (or PROFILE_TOKEN)");
  }

  const query = `
    query($login: String!, $dayFrom: DateTime!, $weekFrom: DateTime!, $monthFrom: DateTime!, $to: DateTime!) {
      user(login: $login) {
        today: contributionsCollection(from: $dayFrom, to: $to) {
          contributionCalendar { totalContributions }
        }
        week: contributionsCollection(from: $weekFrom, to: $to) {
          contributionCalendar { totalContributions }
        }
        month: contributionsCollection(from: $monthFrom, to: $to) {
          contributionCalendar { totalContributions }
        }
        year: contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays { date contributionCount contributionLevel }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "anilov777-profile",
    },
    body: JSON.stringify({
      query,
      variables: {
        login,
        dayFrom: bounds.dayFrom,
        weekFrom: bounds.weekFrom,
        monthFrom: bounds.monthFrom,
        to: bounds.to,
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL error (${res.status}): ${await res.text()}`);
  }
  const payload = await res.json();
  if (payload.errors?.length) {
    throw new Error(`GraphQL errors: ${JSON.stringify(payload.errors)}`);
  }
  return payload.data.user;
}

function renderHeader(themeName) {
  const t = THEMES[themeName];
  const H = 106;
  const cx = TOTAL_W / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${TOTAL_W}" height="${H}" viewBox="0 0 ${TOTAL_W} ${H}" role="img" aria-label="${esc(`${HEADER.line1} — ${HEADER.line2}`)}">
  <defs>
    ${hatchPattern("rail-hatch", t.hatch)}
    <style>.s{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}</style>
  </defs>
  ${sideRails(H)}
  <text x="${cx}" y="88" text-anchor="middle" class="s" font-size="104" font-weight="900" letter-spacing="10" fill="url(#rail-hatch)">${esc(HEADER.watermark)}</text>
  <text x="${cx}" y="42" text-anchor="middle" class="s" font-size="15" font-weight="600" letter-spacing="0.2" fill="${t.title}">${esc(HEADER.line1)}</text>
  <text x="${cx}" y="72" text-anchor="middle" class="s" font-size="14" font-weight="600" letter-spacing="0.15" fill="${t.subtitle}">${esc(HEADER.line2)}</text>
</svg>
`;
}

function renderStack(themeName) {
  const t = THEMES[themeName];
  const labelH = 14;
  const rowH = 30;
  const colGap = 8;
  const blockGap = 14;
  const blockH = labelH + rowH;
  const H = 2 + STACK_ROWS.length * blockH + (STACK_ROWS.length - 1) * blockGap + 2;

  const chips = [];
  STACK_ROWS.forEach((row, rIdx) => {
    const blockY = 2 + rIdx * (blockH + blockGap);
    const y = blockY + labelH;
    chips.push(
      `  <text x="${CONTENT_X}" y="${blockY + 9}" class="m" font-size="9.5" font-weight="500" letter-spacing="0.8" fill="${t.metaText}">${esc(row.title)}</text>`
    );
    let curX = CONTENT_X;
    row.items.forEach((item, cIdx) => {
      const w = row.widths[cIdx];
      const x = curX;
      curX += w + colGap;
      const accent =
        item.accent || (themeName === "dark" ? item.accentDark : item.accentLight);
      const isLong = item.label.length >= 11;
      const fontSize = isLong ? 10 : 10.5;
      const ls = isLong ? 0.8 : 1.0;
      const iconPath = item.icon ? ICONS[item.icon] : null;
      const innerCenter = x + 3.5 + (w - 3.5) / 2;

      let content;
      if (iconPath) {
        const iconSize = 12;
        const gap = 6;
        const estTextW = item.label.length * (fontSize * 0.62 + ls);
        const startX = innerCenter - (iconSize + gap + estTextW) / 2;
        const iconY = y + (rowH - iconSize) / 2;
        content = `<g transform="translate(${startX.toFixed(1)},${iconY.toFixed(1)}) scale(${(iconSize / 24).toFixed(4)})"><path d="${iconPath}" fill="${t.iconFill}" /></g><text x="${(startX + iconSize + gap).toFixed(1)}" y="${y + 18.8}" class="m" font-size="${fontSize}" font-weight="700" letter-spacing="${ls}" fill="${t.chipText}">${esc(item.label)}</text>`;
      } else {
        content = `<text x="${innerCenter.toFixed(1)}" y="${y + 18.8}" text-anchor="middle" class="m" font-size="${fontSize}" font-weight="700" letter-spacing="${ls}" fill="${t.chipText}">${esc(item.label)}</text>`;
      }

      chips.push(
        `  <g><rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${rowH - 1}" fill="${t.chipBg}" stroke="${t.chipBorder}" stroke-width="1" /><rect x="${x}" y="${y}" width="3.5" height="${rowH}" fill="${accent}" />${content}</g>`
      );
    });
  });

  const allLabels = STACK_ROWS.flatMap((r) => r.items.map((i) => i.label)).join(", ");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${TOTAL_W}" height="${H}" viewBox="0 0 ${TOTAL_W} ${H}" role="img" aria-label="Tech stack: ${esc(allLabels)}">
  <defs>
    ${hatchPattern("rail-hatch", t.hatch)}
    <style>.m{font-family:ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,monospace}</style>
  </defs>
  ${sideRails(H)}
${chips.join("\n")}
</svg>
`;
}

function renderSlide(count, label, meta, cls, t) {
  const countStr = String(count);
  const countSize = countStr.length >= 4 ? 42 : countStr.length === 3 ? 52 : 58;
  const countY = countStr.length >= 4 ? 72 : 76;
  const labelSize = label.length >= 22 ? 9.5 : 10.5;
  const labelLs = label.length >= 22 ? 1.15 : 1.5;
  const tx = CONTENT_X + 150;
  return `    <g class="slide ${cls}">
      <text x="${tx}" y="${countY}" class="s" font-size="${countSize}" font-weight="800" letter-spacing="-2" fill="${t.countText}">${esc(countStr)}</text>
      <text x="${tx + 1}" y="99" class="s" font-size="${labelSize}" font-weight="600" letter-spacing="${labelLs}" fill="${t.labelText}">${esc(label)}</text>
      <circle cx="${tx + 4.5}" cy="116" r="3" fill="${t.liveDot}" />
      <text x="${tx + 13}" y="119.5" class="m" font-size="9.5" font-weight="500" letter-spacing="0.6" fill="${t.metaText}">${esc(meta)}</text>
    </g>`;
}

function renderContributions(themeName, stats, bounds, avatarDataUri) {
  const t = THEMES[themeName];
  const H = 148;
  const todayCount = stats.today.contributionCalendar.totalContributions;
  const weekCount = stats.week.contributionCalendar.totalContributions;
  const monthCount = stats.month.contributionCalendar.totalContributions;
  const yearTotal = stats.year.contributionCalendar.totalContributions;
  const weeks = (stats.year.contributionCalendar.weeks || []).slice(-WEEKS_TO_SHOW);

  const gridStartX = CONTENT_X + 356;
  const gridStartY = 44;
  const cellSize = 9;
  const pitch = 12.5;
  const rects = [];
  weeks.forEach((week, col) => {
    (week.contributionDays || []).forEach((day, row) => {
      const x = (gridStartX + col * pitch).toFixed(1);
      const y = (gridStartY + row * pitch).toFixed(1);
      const fill = t.levels[day.contributionLevel] || t.levels.NONE;
      const ring =
        day.date === bounds.dateKey
          ? ` stroke="${t.todayRing}" stroke-width="1.15"`
          : "";
      rects.push(
        `    <rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="2" fill="${fill}"${ring}><title>${esc(`${day.date}: ${day.contributionCount}`)}</title></rect>`
      );
    });
  });

  const formattedYear = Number(yearTotal).toLocaleString("en-US");
  const pipX = CONTENT_X + 286;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${TOTAL_W}" height="${H}" viewBox="0 0 ${TOTAL_W} ${H}" role="img" aria-label="${esc(`${todayCount} contributions today, ${weekCount} this week, ${monthCount} this month`)}">
  <defs>
    ${hatchPattern("rail-hatch", t.hatch)}
    ${hatchPattern("card-hatch", t.cardHatch)}
    <clipPath id="card-clip"><rect x="${CONTENT_X}" y="0" width="${CONTENT_W}" height="${H}" rx="14" /></clipPath>
    <clipPath id="avatar-clip"><rect x="${CONTENT_X + 20}" y="20" width="108" height="108" rx="10" /></clipPath>
    <clipPath id="zone-clip"><rect x="${CONTENT_X + 142}" y="10" width="188" height="128" /></clipPath>
    <style>
      .s{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
      .m{font-family:ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,monospace}
      .slide{animation:statCycle 15s cubic-bezier(.22,1,.36,1) infinite}
      .pip{animation:pipCycle 15s linear infinite}
      .d1{animation-delay:0s}
      .d2{animation-delay:-10s}
      .d3{animation-delay:-5s}
      @keyframes statCycle{
        0%,29%{opacity:1;transform:translateY(0)}
        33%{opacity:0;transform:translateY(-6px)}
        96%{opacity:0;transform:translateY(6px)}
        100%{opacity:1;transform:translateY(0)}
      }
      @keyframes fadeCycle{
        0%,29%{opacity:1}
        33%,96%{opacity:0}
        100%{opacity:1}
      }
      @keyframes pipCycle{
        0%,29%{opacity:.95}
        33%,96%{opacity:.22}
        100%{opacity:.95}
      }
      @media (prefers-reduced-motion:reduce){
        .slide{animation-name:fadeCycle}
      }
    </style>
  </defs>
  ${sideRails(H)}
  <g clip-path="url(#card-clip)">
    <rect x="${CONTENT_X + 0.5}" y="0.5" width="${CONTENT_W - 1}" height="${H - 1}" rx="14" fill="${t.cardBg}" />
    <g clip-path="url(#zone-clip)">
      <text x="${CONTENT_X + 150}" y="84" class="s" font-size="70" font-weight="900" letter-spacing="2" fill="url(#card-hatch)">${esc(bounds.year)}</text>
    </g>
    <image x="${CONTENT_X + 20}" y="20" width="108" height="108" href="${avatarDataUri}" preserveAspectRatio="xMidYMid slice" clip-path="url(#avatar-clip)" />
    <rect x="${CONTENT_X + 20.5}" y="20.5" width="107" height="107" rx="9.5" fill="none" stroke="${t.avatarBorder}" stroke-width="1" />
    <g>
${renderSlide(todayCount, "CONTRIBUTIONS TODAY", `${bounds.displayDate} · ${bounds.shortOffset}`, "d1", t)}
${renderSlide(weekCount, "CONTRIBUTIONS THIS WEEK", `THIS WEEK · ${bounds.shortOffset}`, "d2", t)}
${renderSlide(monthCount, "CONTRIBUTIONS THIS MONTH", `${bounds.displayMonth} · ${bounds.shortOffset}`, "d3", t)}
    </g>
    <rect x="${pipX}" y="115" width="10" height="2" rx="1" fill="${t.pip}" class="pip d1" />
    <rect x="${pipX + 14}" y="115" width="10" height="2" rx="1" fill="${t.pip}" class="pip d2" />
    <rect x="${pipX + 28}" y="115" width="10" height="2" rx="1" fill="${t.pip}" class="pip d3" />
    <line x1="${CONTENT_X + 334}" y1="20" x2="${CONTENT_X + 334}" y2="128" stroke="${t.divider}" stroke-width="1" />
    <text x="${CONTENT_X + 356}" y="31" class="m" font-size="9" font-weight="600" letter-spacing="1.2" fill="${t.metaText}">LAST ${WEEKS_TO_SHOW} WEEKS</text>
    <text x="${CONTENT_X + 577.5}" y="31" text-anchor="end" class="m" font-size="9" font-weight="600" letter-spacing="0.6" fill="${t.labelText}">${esc(`${formattedYear} / YR`)}</text>
    <g>
${rects.join("\n")}
    </g>
  </g>
  <rect x="${CONTENT_X + 0.5}" y="0.5" width="${CONTENT_W - 1}" height="${H - 1}" rx="14" fill="none" stroke="${t.cardBorder}" stroke-width="1" />
</svg>
`;
}

function selfCheck() {
  const b = getLocalBounds(new Date("2026-12-25T07:00:00Z"), "Asia/Singapore");
  assert.equal(b.dateKey, "2026-12-25");
  assert.equal(b.weekFrom, "2026-12-20T00:00:00+08:00");
  assert.equal(b.monthFrom, "2026-12-01T00:00:00+08:00");
  assert.equal(esc(`<a&"b">`), "&lt;a&amp;&quot;b&quot;&gt;");
  for (const row of STACK_ROWS) {
    const sum = row.widths.reduce((a, n) => a + n, 0) + (row.widths.length - 1) * 8;
    assert.equal(sum, CONTENT_W);
  }
}

async function main() {
  selfCheck();
  if (process.argv.includes("--check")) return;

  const bounds = getLocalBounds(new Date(), TIMEZONE);
  const stats = await fetchStats(USERNAME, bounds);
  const avatarDataUri = loadAvatarDataUri();

  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  for (const theme of ["dark", "light"]) {
    fs.writeFileSync(path.join(ASSETS_DIR, `header-${theme}.svg`), renderHeader(theme));
    fs.writeFileSync(path.join(ASSETS_DIR, `stack-${theme}.svg`), renderStack(theme));
    fs.writeFileSync(
      path.join(ASSETS_DIR, `contributions-${theme}.svg`),
      renderContributions(theme, stats, bounds, avatarDataUri)
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
