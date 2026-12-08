import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `MILO FORMULA: Milo the Orange Cat and the Rain Lantern
LOCK (paste in every scene prompt): Milo, orange tabby, cream belly, red scarf, round ears, head:body 1:1.2, teal-orange grade.
SOUND LOCK: rain -18dB every scene; lantern hum 60Hz -24dB; piano 72BPM D minor; whispered narration only.
HOOK 0-2s: close-up, Milo's green eyes in a puddle, lantern flare, ripples.
S1 Rainy street: LOCK. Wide 35mm, slow dolly-in; Milo crosses wet cobblestones, neon blurred.
S2 Following light: LOCK. Tracking at cat height, 50mm; glow leads, piano enters.
S3 Finding lantern: LOCK. Low-angle close-up, 85mm; paw touches lantern, hum peaks, rain -21dB.
S4 Lantern light: LOCK. Slow crane-up, 35mm; warm glow floods street, piano resolves, rain -18dB.
WORKFLOW: 1 Midjourney v6.1, seed 7, --ar 16:9 --chaos 5. 2 Runway Gen-4, 24fps, locked camera. 3 Topaz 4K, Proteus, denoise 30. 4 DaVinci teal-orange LUT, shadows +8. 5 CHECK every shot vs LOCK; drift = regenerate, same seed. 6 Export 1080p24 H.264, -16 LUFS.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
