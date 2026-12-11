import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { CLAIMS, shortDate, sortByLatest, type Verdict } from "@/lib/claims";

// Round-up card of the 4 newest claims, rebuilt on every deploy:
//   /cards/latest/story.png  1080x1920  TikTok, Reels, Stories, Shorts
//   /cards/latest/post.png   1080x1350  Instagram feed post
export const dynamic = "force-static";

const FORMATS = {
  "story.png": { width: 1080, height: 1920 },
  "post.png": { width: 1080, height: 1350 },
} as const;
type FileName = keyof typeof FORMATS;

export function generateStaticParams() {
  return (Object.keys(FORMATS) as FileName[]).map((file) => ({ file }));
}

const fontDir = join(process.cwd(), "node_modules/@fontsource/overpass/files");
const fonts = [
  { name: "Overpass", data: readFileSync(join(fontDir, "overpass-latin-600-normal.woff")), weight: 600 as const, style: "normal" as const },
  { name: "Overpass", data: readFileSync(join(fontDir, "overpass-latin-800-normal.woff")), weight: 800 as const, style: "normal" as const },
  { name: "Overpass", data: readFileSync(join(fontDir, "overpass-latin-900-normal.woff")), weight: 900 as const, style: "normal" as const },
];

const INK = "#1b1e20";
const STAMP: Record<Verdict, { color: string; word: string }> = {
  CONFIRMED: { color: "#2fbf71", word: "CONFIRMED" },
  BUSTED: { color: "#ff4d3d", word: "BUSTED" },
  UNVERIFIED: { color: "#ffc629", word: "UNVERIFIED" },
};

export async function GET(_req: Request, ctx: RouteContext<"/cards/latest/[file]">) {
  const { file } = await ctx.params;
  const format = FORMATS[file as FileName];
  if (!format) return new Response("Not found", { status: 404 });

  const { width, height } = format;
  const story = height > 1500;
  const latest = sortByLatest(CLAIMS).slice(0, 4);
  const asOf = shortDate(latest[0].updated);

  // Story keeps clear of TikTok/Reels/Shorts UI (top bar, right buttons, caption area).
  const padding = story ? "220px 150px 360px 88px" : "80px 88px";
  const textSize = story ? 44 : 44;
  const stampSize = story ? 30 : 30;

  return new ImageResponse(
    (
      <div style={{ width, height, display: "flex", flexDirection: "column", background: INK, padding, fontFamily: "Overpass", borderTop: "22px solid #ffc629" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", border: "4px solid #ffffff", borderRadius: 12, padding: "6px 18px 2px", fontSize: 40, fontWeight: 800, color: "#ffffff" }}>
            GTA 6 Claims
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: "#9aa6ab" }}>Updated {asOf}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: story ? 48 : 52 }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, color: "#9aa6ab", letterSpacing: 3 }}>THE LATEST VERDICTS</div>
          <div style={{ display: "flex", fontSize: story ? 58 : 62, fontWeight: 900, color: "#ffffff", lineHeight: 1.05, marginTop: 8 }}>
            4 GTA 6 claims, checked
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center", gap: story ? 22 : 22 }}>
          {latest.map((c) => {
            const s = STAMP[c.verdict];
            return (
              <div
                key={c.slug}
                style={{
                  display: "flex", flexDirection: "column", gap: 14, background: "#26292b",
                  borderLeft: `12px solid ${s.color}`, borderRadius: 14, padding: "20px 26px 18px",
                }}
              >
                <div style={{ display: "flex", fontSize: textSize, fontWeight: 800, color: "#ffffff", lineHeight: 1.12 }}>
                  &ldquo;{c.short}&rdquo;
                </div>
                <div style={{ display: "flex" }}>
                  <div
                    style={{
                      display: "flex", transform: "rotate(-3deg)", border: `5px solid ${s.color}`, borderRadius: 10,
                      padding: "6px 16px 0px", color: s.color, fontSize: stampSize, fontWeight: 900, letterSpacing: 3,
                    }}
                  >
                    {s.word}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: "#d7dee1" }}>Every claim, with sources:</div>
          <div style={{ display: "flex", fontSize: 50, fontWeight: 800, color: "#ffc629" }}>gta6claims.com</div>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 600, color: "#8b979c", marginTop: 6 }}>
            Unofficial fan site. Not affiliated with Rockstar Games.
          </div>
        </div>
      </div>
    ),
    { width, height, fonts }
  );
}
