import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Zenvyx — Calm Minds. Powerful Innovation.";
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";

// Logo ko module scope pe load karo — Cache Components mein route static rahega
const logoBuffer = await readFile(join(process.cwd(), "public", "logo.png"));
const logoBase64 = `data:image/png;base64,${logoBuffer.toString("base64")}`;

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    position: "relative",
                    backgroundColor: "#08080f",
                    backgroundImage:
                        "radial-gradient(circle at 18% 18%, rgba(139,92,246,0.38), transparent 48%), radial-gradient(circle at 85% 82%, rgba(6,182,212,0.32), transparent 48%), radial-gradient(circle at 50% 110%, rgba(232,121,249,0.2), transparent 45%)",
                    padding: "56px 64px",
                    fontFamily: "sans-serif",
                    color: "#ffffff",
                    overflow: "hidden",
                }}
            >
                {/* Outer Glass Frame */}
                <div
                    style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        borderRadius: "36px",
                        border: "1.5px solid rgba(255,255,255,0.14)",
                        backgroundColor: "rgba(255,255,255,0.03)",
                        padding: "44px 52px",
                        position: "relative",
                    }}
                >
                    {/* Top Row */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            width: "100%",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "16px",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    borderRadius: "24px",
                                    border: "1px solid rgba(255,255,255,0.16)",
                                    backgroundColor: "#000000",
                                    padding: "10px 14px",
                                }}
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={logoBase64}
                                    alt="Zenvyx"
                                    width={110}
                                    height={110}
                                    style={{ objectFit: "contain", borderRadius: "16px" }}
                                />
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                                <div
                                    style={{
                                        fontSize: "32px",
                                        fontWeight: 900,
                                        letterSpacing: "6px",
                                        color: "#ffffff",
                                    }}
                                >
                                    ZENVYX
                                </div>
                                <div
                                    style={{
                                        fontSize: "13px",
                                        letterSpacing: "3.5px",
                                        color: "#a1a1aa",
                                        textTransform: "uppercase",
                                        marginTop: "4px",
                                    }}
                                >
                                    CALM MINDS · POWERFUL INNOVATION
                                </div>
                            </div>
                        </div>

                        {/* Live Badge */}
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                borderRadius: "999px",
                                border: "1px solid rgba(34,211,238,0.35)",
                                backgroundColor: "rgba(6,182,212,0.12)",
                                padding: "10px 22px",
                                fontSize: "16px",
                                fontWeight: 600,
                                color: "#67e8f9",
                            }}
                        >
                            <div
                                style={{
                                    width: "10px",
                                    height: "10px",
                                    borderRadius: "999px",
                                    backgroundColor: "#34d399",
                                }}
                            />
                            AI-FIRST DIGITAL AGENCY
                        </div>
                    </div>

                    {/* Middle Headline */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            marginTop: "12px",
                            marginBottom: "12px",
                        }}
                    >
                        <div
                            style={{
                                fontSize: "72px",
                                fontWeight: 900,
                                lineHeight: 1.08,
                                letterSpacing: "-2px",
                                color: "#ffffff",
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            <span>Futuristic AI &amp; Web</span>
                            <span style={{ color: "#22d3ee" }}>
                                Experiences That Convert.
                            </span>
                        </div>
                        <div
                            style={{
                                fontSize: "22px",
                                color: "#a1a1aa",
                                marginTop: "18px",
                                lineHeight: 1.4,
                            }}
                        >
                            AI Web Development · Custom LLM &amp; Automation · Glassmorphism UI/UX
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            borderTop: "1px solid rgba(255,255,255,0.1)",
                            paddingTop: "24px",
                            width: "100%",
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                <span style={{ fontSize: "20px", fontWeight: 800, color: "#a78bfa" }}>
                                    6+
                                </span>
                                <span style={{ fontSize: "15px", color: "#d4d4d8" }}>
                                    AI Products
                                </span>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                <span style={{ fontSize: "20px", fontWeight: 800, color: "#22d3ee" }}>
                                    100
                                </span>
                                <span style={{ fontSize: "15px", color: "#d4d4d8" }}>
                                    Performance
                                </span>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                <span style={{ fontSize: "20px", fontWeight: 800, color: "#f472b6" }}>
                                    Next.js 16
                                </span>
                                <span style={{ fontSize: "15px", color: "#d4d4d8" }}>
                                    + React 19
                                </span>
                            </div>
                        </div>

                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                fontSize: "16px",
                                fontWeight: 600,
                                color: "#e4e4e7",
                            }}
                        >
                            <span style={{ color: "#a78bfa" }}>@teamzenvyx</span>
                            <span style={{ color: "#52525b" }}>•</span>
                            <span>contact.zenvyx@gmail.com</span>
                        </div>
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}