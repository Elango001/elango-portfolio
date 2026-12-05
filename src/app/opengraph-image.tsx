import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Elangovan S | AI & Backend Engineer — FastAPI, LangGraph, PyTorch";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const [dmSansBlack, dmSansBold, dmSansMedium, dmMonoMedium] = await Promise.all([
  readFile(join(process.cwd(), "src/app/fonts/DMSans-Black.ttf")),
  readFile(join(process.cwd(), "src/app/fonts/DMSans-Bold.ttf")),
  readFile(join(process.cwd(), "src/app/fonts/DMSans-Medium.ttf")),
  readFile(join(process.cwd(), "src/app/fonts/DMMono-Medium.ttf")),
]);

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0A",
          color: "#EDEDED",
          padding: "56px 68px",
          position: "relative",
          fontFamily: "DM Sans",
          overflow: "hidden",
        }}
      >
        {/* Subtle studio grid lines matching .dark .bg-dev-grid */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
          }}
        >
          <defs>
            <pattern
              id="grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="rgba(0, 255, 194, 0.06)"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="mintGlow" cx="85%" cy="22%" r="55%">
              <stop offset="0%" stopColor="#00FFC2" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#00FFC2" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#00FFC2" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="630" fill="url(#grid)" />
          <rect width="1200" height="630" fill="url(#mintGlow)" />

          {/* Geometric 4D Tesseract wireframe motif on the right */}
          <g
            transform="translate(880, 145)"
            stroke="#00FFC2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            {/* Outer cube */}
            <polygon
              points="40,30 210,10 250,150 80,170"
              strokeWidth="2"
              strokeOpacity="0.28"
            />
            <polygon
              points="10,95 180,75 220,215 50,235"
              strokeWidth="2"
              strokeOpacity="0.22"
            />
            <line x1="40" y1="30" x2="10" y2="95" strokeWidth="1.5" strokeOpacity="0.22" />
            <line x1="210" y1="10" x2="180" y2="75" strokeWidth="1.5" strokeOpacity="0.22" />
            <line x1="250" y1="150" x2="220" y2="215" strokeWidth="1.5" strokeOpacity="0.22" />
            <line x1="80" y1="170" x2="50" y2="235" strokeWidth="1.5" strokeOpacity="0.22" />

            {/* Inner cube */}
            <polygon
              points="85,78 175,68 195,142 105,152"
              strokeWidth="2"
              strokeOpacity="0.45"
            />
            <polygon
              points="68,112 158,102 178,176 88,186"
              strokeWidth="2"
              strokeOpacity="0.38"
            />
            <line x1="85" y1="78" x2="68" y2="112" strokeWidth="1.5" strokeOpacity="0.35" />
            <line x1="175" y1="68" x2="158" y2="102" strokeWidth="1.5" strokeOpacity="0.35" />
            <line x1="195" y1="142" x2="178" y2="176" strokeWidth="1.5" strokeOpacity="0.35" />
            <line x1="105" y1="152" x2="88" y2="186" strokeWidth="1.5" strokeOpacity="0.35" />

            {/* 4D struts connecting inner and outer cubes */}
            <line x1="40" y1="30" x2="85" y2="78" strokeWidth="1.2" strokeOpacity="0.18" />
            <line x1="210" y1="10" x2="175" y2="68" strokeWidth="1.2" strokeOpacity="0.18" />
            <line x1="250" y1="150" x2="195" y2="142" strokeWidth="1.2" strokeOpacity="0.18" />
            <line x1="80" y1="170" x2="105" y2="152" strokeWidth="1.2" strokeOpacity="0.18" />
            <line x1="10" y1="95" x2="68" y2="112" strokeWidth="1.2" strokeOpacity="0.18" />
            <line x1="180" y1="75" x2="158" y2="102" strokeWidth="1.2" strokeOpacity="0.18" />
            <line x1="220" y1="215" x2="178" y2="176" strokeWidth="1.2" strokeOpacity="0.18" />
            <line x1="50" y1="235" x2="88" y2="186" strokeWidth="1.2" strokeOpacity="0.18" />
          </g>
        </svg>

        {/* Outer frame accent border */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            right: 20,
            bottom: 20,
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: 24,
            display: "flex",
          }}
        />

        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            zIndex: 2,
          }}
        >
          {/* Left: Monogram E mark + domain */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="46" height="46" viewBox="0 0 128 128">
              <rect
                width="128"
                height="128"
                rx="34"
                fill="#11141B"
                stroke="#00FFC2"
                strokeWidth="3"
                strokeOpacity="0.45"
              />
              <path
                d="M30 32 C30 27.58 33.58 24 38 24 H90 C94.42 24 98 27.58 98 32 C98 36.42 94.42 40 90 40 H38 C33.58 40 30 36.42 30 32 Z"
                fill="#00FFC2"
              />
              <path
                d="M30 32 H46 V96 H30 C25.58 96 22 92.42 22 88 V40 C22 35.58 25.58 32 30 32 Z"
                fill="#00FFC2"
              />
              <path
                d="M38 56 H76 C80.42 56 84 59.58 84 64 C84 68.42 80.42 72 76 72 H38 C33.58 72 30 68.42 30 64 C30 59.58 33.58 56 38 56 Z"
                fill="#00FFC2"
              />
              <path
                d="M30 96 C30 91.58 33.58 88 38 88 H90 C94.42 88 98 91.58 98 96 C98 100.42 94.42 104 90 104 H38 C33.58 104 30 100.42 30 96 Z"
                fill="#00FFC2"
              />
              <circle cx="94" cy="64" r="5" fill="#00FFC2" />
            </svg>
            <span
              style={{
                fontFamily: "DM Mono",
                fontSize: 18,
                fontWeight: 500,
                color: "#A1A1A1",
                letterSpacing: "0.04em",
              }}
            >
              elango-portfolio.vercel.app
            </span>
          </div>

          {/* Right: Location badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              backgroundColor: "rgba(0, 255, 194, 0.08)",
              border: "1px solid rgba(0, 255, 194, 0.3)",
              fontFamily: "DM Mono",
              fontSize: 17,
              fontWeight: 500,
              color: "#00FFC2",
              letterSpacing: "0.04em",
            }}
          >
            <div
              style={{
                width: 9,
                height: 9,
                borderRadius: 999,
                backgroundColor: "#00FFC2",
                display: "flex",
              }}
            />
            <span>Salem, Tamil Nadu</span>
          </div>
        </div>

        {/* Center Hero Typography */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            zIndex: 2,
            maxWidth: 880,
          }}
        >
          <div
            style={{
              fontFamily: "DM Sans",
              fontSize: 92,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "-0.04em",
              lineHeight: 0.96,
              display: "flex",
            }}
          >
            Elangovan S
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              marginTop: 4,
            }}
          >
            <div
              style={{
                width: 44,
                height: 4,
                borderRadius: 2,
                backgroundColor: "#00FFC2",
                display: "flex",
              }}
            />
            <div
              style={{
                fontFamily: "DM Sans",
                fontSize: 40,
                fontWeight: 700,
                color: "#00FFC2",
                letterSpacing: "-0.02em",
                display: "flex",
              }}
            >
              AI &amp; Backend Engineer
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: 26,
            borderTop: "1px solid rgba(255, 255, 255, 0.09)",
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 24px",
              borderRadius: 12,
              backgroundColor: "#141414",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              fontFamily: "DM Mono",
              fontSize: 22,
              fontWeight: 500,
              color: "#EDEDED",
              letterSpacing: "0.02em",
            }}
          >
            FastAPI · LangGraph · PyTorch
          </div>

          <div
            style={{
              fontFamily: "DM Mono",
              fontSize: 16,
              fontWeight: 500,
              color: "#737373",
              letterSpacing: "0.08em",
              display: "flex",
            }}
          >
            SYSTEMS ARCHITECTURE
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "DM Sans",
          data: dmSansBlack,
          style: "normal",
          weight: 900,
        },
        {
          name: "DM Sans",
          data: dmSansBold,
          style: "normal",
          weight: 700,
        },
        {
          name: "DM Sans",
          data: dmSansMedium,
          style: "normal",
          weight: 500,
        },
        {
          name: "DM Mono",
          data: dmMonoMedium,
          style: "normal",
          weight: 500,
        },
      ],
    }
  );
}
