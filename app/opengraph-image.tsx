import { ImageResponse } from "next/og";
import { shades } from "@/content/films";

export const alt = "Cooltex Cambodia — Less heat. More comfort. Nano-ceramic window film.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAVY = "#081c28";
const ICE = "#9fe3ff";

// Latin-only text: the OG renderer's default font has no Khmer glyphs, so both locales share this card.
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: 80, background: NAVY, color: "#fff" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 28, letterSpacing: 5, color: ICE }}>COOLTEX CAMBODIA</div>
          <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.05, marginTop: 24 }}>Less heat.</div>
          <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.05, color: ICE }}>More comfort.</div>
          <div style={{ fontSize: 30, color: "#c9dbe4", marginTop: 32 }}>Nano-ceramic window film · 99% UV rejection</div>
        </div>
        {/* Same tinted-glass panes as the hero. */}
        <div style={{ display: "flex", gap: 14 }}>
          {shades.map((vlt) => (
            <div key={vlt} style={{ display: "flex", width: 56, height: 300, borderRadius: 10, background: "linear-gradient(#bfeaff, #7cc3e6)" }}>
              <div style={{ display: "flex", flex: 1, borderRadius: 10, background: `rgba(8,28,40,${1 - vlt / 100})` }} />
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
