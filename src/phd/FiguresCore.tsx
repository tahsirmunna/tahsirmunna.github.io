import React, { useState, useEffect } from 'react';
import { StylisedChestXRay, HeatmapMode } from './StylisedChestXRay';

const HERO_SENTENCE = 'Small left pleural effusion.';

/* ============================================================================
 * FIGURE 1: Hero animated report-to-X-ray grounding visual
 * ==========================================================================*/
export const Figure1Hero: React.FC = () => {
  const [charCount, setCharCount] = useState(HERO_SENTENCE.length);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCharCount(HERO_SENTENCE.length);
      return;
    }

    setCharCount(0);
    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setCharCount(current);
      if (current >= HERO_SENTENCE.length) {
        window.clearInterval(interval);
      }
    }, 52);

    return () => window.clearInterval(interval);
  }, [runId]);

  const isDone = charCount >= HERO_SENTENCE.length;
  const typed = HERO_SENTENCE.slice(0, charCount);
  const highlightStart = HERO_SENTENCE.indexOf('left pleural effusion');
  const beforeHighlight = typed.slice(0, Math.min(typed.length, highlightStart));
  const highlightedPart =
    typed.length > highlightStart
      ? typed.slice(highlightStart, Math.min(typed.length, highlightStart + 'left pleural effusion'.length))
      : '';
  const afterHighlight =
    typed.length > highlightStart + 'left pleural effusion'.length
      ? typed.slice(highlightStart + 'left pleural effusion'.length)
      : '';

  return (
    <figure className="mt-8">
      <div className="relative rounded-xl border border-slate-200 bg-[#F7F9FB] p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative">
          {/* Left side: Report sentence card */}
          <div className="md:col-span-5 flex flex-col justify-between bg-white border border-slate-200 rounded-lg p-5">
            <div>
              <div className="flex items-center justify-between text-xs text-[#465E73] mb-3">
                <span className="font-mono font-medium">Radiology report excerpt</span>
                <button
                  id="fig1-replay"
                  type="button"
                  onClick={() => setRunId((r) => r + 1)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0A7A76] hover:text-[#0F2A44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E9F9A] cursor-pointer transition-colors"
                  aria-label="Replay typing and heatmap animation"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                  <span>Replay</span>
                </button>
              </div>

              <div className="min-h-[68px] flex items-center">
                <p className="font-editorial text-xl sm:text-2xl leading-snug text-[#0F2A44]">
                  “<span id="fig1-before">{beforeHighlight}</span>
                  <span
                    id="fig1-highlight"
                    className={
                      isDone
                        ? 'rounded px-1 bg-[#F97316]/15 text-[#9A3412] underline decoration-[#F97316] decoration-2 underline-offset-4 transition-colors duration-300'
                        : ''
                    }
                  >
                    {highlightedPart}
                  </span>
                  <span id="fig1-after">{afterHighlight}</span>
                  <span
                    id="fig1-cursor"
                    aria-hidden="true"
                    className={`${isDone ? 'phd-hidden ' : ''}inline-block w-[2px] h-5 bg-[#0E9F9A] ml-0.5 align-middle`}
                  />
                  ”
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-[#465E73] flex items-center justify-between gap-2">
              <span id="fig1-status-left">{isDone ? 'Grounded on the lower left lung' : 'Reading sentence...'}</span>
              <span id="fig1-status-right" className="font-mono text-[#0A7A76]">
                {isDone ? 'Heatmap active' : 'Processing'}
              </span>
            </div>
          </div>

          {/* Desktop dashed connector SVG overlay */}
          <div className="hidden md:flex md:col-span-2 items-center justify-center" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="w-full h-24 overflow-visible">
              <defs>
                <marker
                  id="hero-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#EA580C" />
                </marker>
              </defs>
              <g id="fig1-connector-desktop" className={isDone ? undefined : 'phd-hidden'}>
                <path
                  d="M -8 45 C 32 45, 76 72, 128 84"
                  fill="none"
                  stroke="#EA580C"
                  strokeWidth="2.2"
                  className="connector-draw"
                  markerEnd="url(#hero-arrow)"
                />
                <text
                  x="56"
                  y="38"
                  textAnchor="middle"
                  fill="#9A3412"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  grounds to
                </text>
              </g>
            </svg>
          </div>

          {/* Mobile connector arrow */}
          <div className="flex md:hidden items-center justify-center -my-2" aria-hidden="true">
            <svg viewBox="0 0 80 36" className="w-20 h-9">
              <defs>
                <marker
                  id="hero-arrow-m"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#EA580C" />
                </marker>
              </defs>
              <line
                id="fig1-connector-mobile-line"
                x1="40"
                y1="2"
                x2="40"
                y2="29"
                stroke={isDone ? '#EA580C' : '#CBD5E1'}
                strokeWidth="2"
                strokeDasharray="4 3"
                markerEnd={isDone ? 'url(#hero-arrow-m)' : undefined}
              />
            </svg>
          </div>

          {/* Right side: Stylised X-ray */}
          <div className="md:col-span-5 max-w-[300px] mx-auto w-full">
            <StylisedChestXRay
              idSuffix="hero"
              heatmapGroupId="fig1-xray-heatmap"
              heatmap={isDone ? 'left-effusion' : 'none'}
              labelText="Left pleural effusion"
              ariaLabel="Stylised chest X-ray illustration showing an orange-red heatmap glow at the bottom of the patient's left lung, located on the right side of the image."
            />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-[#465E73] leading-relaxed">
        <strong className="font-semibold text-[#0F2A44]">Figure 1.</strong> The goal: the AI reads
        a sentence from the report and shows where on the image it is. (Illustration, not a real
        patient.)
      </figcaption>
    </figure>
  );
};

/* ============================================================================
 * FIGURE 2: Side-by-side comparison — The expensive way vs My way
 * ==========================================================================*/
export const Figure2Comparison: React.FC = () => {
  return (
    <figure className="mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left Panel: The expensive way */}
        <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-5 flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono text-[#465E73] mb-1">Traditional approach</div>
            <h3 className="font-editorial text-lg font-semibold text-[#0F2A44] mb-4">
              The expensive way
            </h3>
            <svg
              viewBox="0 0 360 170"
              role="img"
              aria-label="Illustration of a doctor manually drawing boxes on X-ray images, paired with a clock and euro symbol to represent high time and cost."
              className="w-full h-auto"
            >
              {/* X-ray frame with hand-drawn box */}
              <rect x="22" y="20" width="118" height="126" rx="8" fill="#102235" stroke="#334E68" strokeWidth="1.5" />
              {/* Mini lungs */}
              <ellipse cx="62" cy="80" rx="18" ry="34" fill="#1E3A56" stroke="#647E96" strokeWidth="1" />
              <ellipse cx="100" cy="80" rx="18" ry="34" fill="#1E3A56" stroke="#647E96" strokeWidth="1" />
              {/* Hand-drawn red box */}
              <rect
                x="88"
                y="92"
                width="28"
                height="24"
                fill="#F97316"
                fillOpacity="0.2"
                stroke="#EA580C"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
              {/* Stylus / pencil drawing box */}
              <path d="M 116 116 L 146 92 L 152 98 L 122 122 Z" fill="#0F2A44" />
              <polygon points="116,116 122,122 112,125" fill="#EA580C" />

              {/* Doctor icon */}
              <g transform="translate(178, 26)">
                <circle cx="28" cy="20" r="14" fill="#E2E8F0" stroke="#0F2A44" strokeWidth="1.6" />
                <path
                  d="M 8 62 C 8 44, 48 44, 48 62"
                  fill="#FFFFFF"
                  stroke="#0F2A44"
                  strokeWidth="1.6"
                />
                {/* Stethoscope */}
                <path
                  d="M 20 42 C 20 56, 36 56, 36 42"
                  fill="none"
                  stroke="#0E9F9A"
                  strokeWidth="1.8"
                />
                <circle cx="28" cy="57" r="3" fill="#0E9F9A" />
                <text
                  x="28"
                  y="78"
                  textAnchor="middle"
                  fill="#465E73"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Doctor draws
                </text>
                <text
                  x="28"
                  y="91"
                  textAnchor="middle"
                  fill="#465E73"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  every box
                </text>
              </g>

              {/* Clock + Euro icons */}
              <g transform="translate(268, 28)">
                {/* Clock */}
                <circle cx="26" cy="22" r="16" fill="#FFFFFF" stroke="#9A3412" strokeWidth="1.6" />
                <path d="M 26 13 L 26 22 L 33 25" fill="none" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" />
                <text x="52" y="26" fill="#9A3412" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  Slow
                </text>

                {/* Euro */}
                <circle cx="26" cy="74" r="16" fill="#FFFFFF" stroke="#9A3412" strokeWidth="1.6" />
                <text
                  x="26"
                  y="80"
                  textAnchor="middle"
                  fill="#9A3412"
                  fontSize="18"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  €
                </text>
                <text x="52" y="78" fill="#9A3412" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  Costly
                </text>
              </g>
            </svg>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 flex items-baseline justify-between gap-2">
            <span className="text-sm font-semibold text-[#9A3412]">
              About 1 thousand labelled examples
            </span>
            <span className="text-xs font-mono tabular-nums text-[#465E73]">MS-CXR: 1,162</span>
          </div>
        </div>

        {/* Right Panel: My way */}
        <div className="rounded-xl border border-[#0E9F9A]/40 bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono text-[#0A7A76] mb-1">Annotation-free approach</div>
            <h3 className="font-editorial text-lg font-semibold text-[#0F2A44] mb-4">My way</h3>
            <svg
              viewBox="0 0 360 170"
              role="img"
              aria-label="Illustration of a large stack of hospital chest X-rays paired directly with their existing written reports, requiring no hand-drawn boxes."
              className="w-full h-auto"
            >
              {/* Stacked X-rays */}
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${18 + i * 10}, ${34 - i * 8})`}>
                  <rect
                    width="96"
                    height="108"
                    rx="7"
                    fill="#102235"
                    stroke="#0E9F9A"
                    strokeOpacity={0.35 + i * 0.25}
                    strokeWidth="1.4"
                  />
                  <ellipse cx="32" cy="54" rx="14" ry="27" fill="#1E3A56" stroke="#647E96" strokeWidth="0.9" />
                  <ellipse cx="64" cy="54" rx="14" ry="27" fill="#1E3A56" stroke="#647E96" strokeWidth="0.9" />
                </g>
              ))}

              {/* Plus connector */}
              <circle cx="164" cy="82" r="14" fill="#0E9F9A" fillOpacity="0.14" stroke="#0E9F9A" strokeWidth="1.4" />
              <path d="M 158 82 L 170 82 M 164 76 L 164 88" stroke="#0A7A76" strokeWidth="2" strokeLinecap="round" />

              {/* Stacked Written Reports */}
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${196 + i * 10}, ${34 - i * 8})`}>
                  <rect
                    width="104"
                    height="108"
                    rx="7"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                    strokeWidth="1.4"
                  />
                  <line x1="14" y1="24" x2="68" y2="24" stroke="#0A7A76" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="14" y1="40" x2="88" y2="40" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
                  <line x1="14" y1="54" x2="82" y2="54" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
                  <line x1="14" y1="68" x2="88" y2="68" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
                  <line x1="14" y1="82" x2="62" y2="82" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
                </g>
              ))}

              {/* Bottom note inside diagram */}
              <text
                x="180"
                y="156"
                textAnchor="middle"
                fill="#0A7A76"
                fontSize="11"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Already collected in daily hospital care · No boxes needed
              </text>
            </svg>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-baseline justify-between gap-2">
            <span className="text-sm font-semibold text-[#0A7A76]">
              Hundreds of thousands of image + report pairs, no boxes
            </span>
            <span className="text-xs font-mono tabular-nums text-[#465E73]">MIMIC-CXR: 377,000+</span>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-[#465E73] leading-relaxed">
        <strong className="font-semibold text-[#0F2A44]">Figure 2.</strong> Drawing boxes by hand
        is slow and rare; image and report pairs already exist at large scale.
      </figcaption>
    </figure>
  );
};

/* ============================================================================
 * FIGURE 3: 5-step pipeline diagram (horizontal on desktop, vertical on mobile)
 * ==========================================================================*/
export const Figure3Pipeline: React.FC = () => {
  return (
    <figure className="mt-8">
      <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-5 sm:p-6">
        <div
          role="img"
          aria-label="Five-step pipeline diagram: X-ray image goes through an image reader that cuts it into patches; report sentence goes through a text reader turning words into numbers; both meet at the matching step where matching pairs attract and non-matching pairs repel; output is a glowing orange-red heatmap; finally scored against a doctor's box only at test time."
          className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch"
        >
          {/* Steps 1 & 2 stacked on the left */}
          <div className="lg:col-span-3 flex flex-col gap-3 justify-between">
            {/* Box 1: Image Reader */}
            <div className="bg-white border border-slate-200 rounded-lg p-3.5 flex-1">
              <div className="text-[11px] font-mono text-[#0A7A76] mb-1">1. Image reader</div>
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0" aria-hidden="true">
                  <rect x="2" y="2" width="60" height="60" rx="6" fill="#102235" />
                  <ellipse cx="22" cy="32" rx="9" ry="18" fill="#1E3A56" />
                  <ellipse cx="42" cy="32" rx="9" ry="18" fill="#1E3A56" />
                  {/* Patch grid */}
                  {[16, 32, 48].map((p) => (
                    <React.Fragment key={p}>
                      <line x1={p} y1="2" x2={p} y2="62" stroke="#0E9F9A" strokeWidth="0.9" strokeOpacity="0.8" />
                      <line x1="2" y1={p} x2="62" y2={p} stroke="#0E9F9A" strokeWidth="0.9" strokeOpacity="0.8" />
                    </React.Fragment>
                  ))}
                </svg>
                <div className="text-xs leading-snug text-[#0F2A44]">
                  <div className="font-semibold">X-ray → Vision encoder</div>
                  <p className="text-[#465E73] mt-0.5">Cuts the X-ray into a grid of small patches.</p>
                </div>
              </div>
            </div>

            {/* Box 2: Text Reader */}
            <div className="bg-white border border-slate-200 rounded-lg p-3.5 flex-1">
              <div className="text-[11px] font-mono text-[#0A7A76] mb-1">2. Text reader</div>
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0" aria-hidden="true">
                  <rect x="2" y="2" width="60" height="60" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
                  <line x1="10" y1="16" x2="48" y2="16" stroke="#0F2A44" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="10" y1="26" x2="54" y2="26" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
                  {/* Vector bars */}
                  {[14, 24, 34, 44, 52].map((x, idx) => (
                    <rect
                      key={x}
                      x={x - 3}
                      y={54 - [14, 20, 11, 18, 13][idx]}
                      width="5"
                      height={[14, 20, 11, 18, 13][idx]}
                      rx="1"
                      fill="#0E9F9A"
                    />
                  ))}
                </svg>
                <div className="text-xs leading-snug text-[#0F2A44]">
                  <div className="font-semibold">Sentence → Language model</div>
                  <p className="text-[#465E73] mt-0.5">Turns clinical words into numbers.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow 1→3 */}
          <div className="lg:col-span-1 flex items-center justify-center" aria-hidden="true">
            <svg viewBox="0 0 40 80" className="hidden lg:block w-8 h-20">
              <path d="M 4 20 L 22 40 L 4 60" fill="none" stroke="#94A3B8" strokeWidth="1.8" />
              <line x1="22" y1="40" x2="36" y2="40" stroke="#0E9F9A" strokeWidth="2" />
              <polygon points="33,35 40,40 33,45" fill="#0E9F9A" />
            </svg>
            <svg viewBox="0 0 40 24" className="lg:hidden w-10 h-6">
              <line x1="20" y1="0" x2="20" y2="18" stroke="#0E9F9A" strokeWidth="2" />
              <polygon points="15,15 20,23 25,15" fill="#0E9F9A" />
            </svg>
          </div>

          {/* Box 3: Matching Step with magnets */}
          <div className="lg:col-span-3 bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-mono text-[#0A7A76] mb-1">3. Matching step</div>
              <div className="font-semibold text-sm text-[#0F2A44] mb-2">
                Pull matches together, push mismatches apart
              </div>
            </div>
            <svg viewBox="0 0 210 96" className="w-full h-auto my-1" aria-hidden="true">
              {/* Attracting pair */}
              <rect x="6" y="8" width="198" height="36" rx="6" fill="#F0FDFA" stroke="#99F6E4" />
              {/* Left U-magnet */}
              <path d="M 28 18 L 44 18 A 8 8 0 0 1 44 34 L 28 34" fill="none" stroke="#0A7A76" strokeWidth="3.5" />
              {/* Right U-magnet facing left */}
              <path d="M 96 18 L 80 18 A 8 8 0 0 0 80 34 L 96 34" fill="none" stroke="#0A7A76" strokeWidth="3.5" />
              {/* Pull arrows */}
              <path d="M 55 26 L 69 26" stroke="#0A7A76" strokeWidth="1.8" />
              <polygon points="59,23 53,26 59,29" fill="#0A7A76" />
              <polygon points="65,23 71,26 65,29" fill="#0A7A76" />
              <text x="112" y="29" fill="#0F2A44" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                Matching pair
              </text>

              {/* Repelling pair */}
              <rect x="6" y="52" width="198" height="36" rx="6" fill="#FFF7ED" stroke="#FED7AA" />
              <path d="M 44 62 L 28 62 A 8 8 0 0 0 28 78 L 44 78" fill="none" stroke="#C2410C" strokeWidth="3.5" />
              <path d="M 80 62 L 96 62 A 8 8 0 0 1 96 78 L 80 78" fill="none" stroke="#C2410C" strokeWidth="3.5" />
              <path d="M 54 70 L 70 70" stroke="#C2410C" strokeWidth="1.6" strokeDasharray="2 2" />
              <text x="62" y="73" textAnchor="middle" fill="#C2410C" fontSize="10" fontWeight="700">×</text>
              <text x="112" y="73" fill="#0F2A44" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                Wrong pair
              </text>
            </svg>
            <p className="text-xs text-[#465E73] leading-snug">
              Contrastive training aligns image patches with the words that belong together.
            </p>
          </div>

          {/* Arrow 3→4 */}
          <div className="lg:col-span-1 flex items-center justify-center" aria-hidden="true">
            <svg viewBox="0 0 36 24" className="hidden lg:block w-8 h-6">
              <line x1="0" y1="12" x2="28" y2="12" stroke="#0E9F9A" strokeWidth="2" />
              <polygon points="25,7 34,12 25,17" fill="#0E9F9A" />
            </svg>
            <svg viewBox="0 0 40 24" className="lg:hidden w-10 h-6">
              <line x1="20" y1="0" x2="20" y2="18" stroke="#0E9F9A" strokeWidth="2" />
              <polygon points="15,15 20,23 25,15" fill="#0E9F9A" />
            </svg>
          </div>

          {/* Boxes 4 & 5 */}
          <div className="lg:col-span-3 flex flex-col gap-3 justify-between">
            {/* Box 4: Heatmap */}
            <div className="bg-white border border-slate-200 rounded-lg p-3.5 flex-1">
              <div className="text-[11px] font-mono text-[#0A7A76] mb-1">4. Output: Heatmap</div>
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0" aria-hidden="true">
                  <defs>
                    <radialGradient id="pipe-heat" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#DC2626" stopOpacity="0.95" />
                      <stop offset="55%" stopColor="#F97316" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect x="2" y="2" width="60" height="60" rx="6" fill="#102235" />
                  <ellipse cx="22" cy="32" rx="9" ry="18" fill="#1E3A56" />
                  <ellipse cx="42" cy="32" rx="9" ry="18" fill="#1E3A56" />
                  <circle cx="45" cy="45" r="14" fill="url(#pipe-heat)" />
                </svg>
                <div className="text-xs leading-snug text-[#0F2A44]">
                  <div className="font-semibold">Matching patches glow</div>
                  <p className="text-[#465E73] mt-0.5">Strong matches light up warm orange-red.</p>
                </div>
              </div>
            </div>

            {/* Box 5: Score */}
            <div className="bg-white border border-slate-200 rounded-lg p-3.5 flex-1">
              <div className="text-[11px] font-mono text-[#0A7A76] mb-1">5. Test-time score</div>
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0" aria-hidden="true">
                  <rect x="2" y="2" width="60" height="60" rx="6" fill="#102235" />
                  <circle cx="42" cy="42" r="12" fill="#F97316" fillOpacity="0.6" />
                  <rect
                    x="32"
                    y="32"
                    width="20"
                    height="19"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeDasharray="3 2"
                  />
                </svg>
                <div className="text-xs leading-snug text-[#0F2A44]">
                  <div className="font-semibold">Overlap with doctor’s box</div>
                  <p className="text-[#465E73] mt-0.5">Boxes are used only for testing, never training.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-[#465E73] leading-relaxed">
        <strong className="font-semibold text-[#0F2A44]">Figure 3.</strong> The AI learns to match
        pieces of the image with words of the report, then turns those matches into a heatmap.
      </figcaption>
    </figure>
  );
};

/* ============================================================================
 * FIGURE 4: Interactive heatmap demo (3 finding choices)
 * ==========================================================================*/
interface DemoOption {
  id: HeatmapMode;
  sentence: string;
  locationNote: string;
  labelText: string;
}

const DEMO_OPTIONS: DemoOption[] = [
  {
    id: 'left-effusion',
    sentence: 'Small left pleural effusion',
    locationNote:
      'Lights up the lower outer corner of the patient’s left lung (shown on the right side of the frontal image).',
    labelText: 'Left pleural effusion',
  },
  {
    id: 'right-upper-opacity',
    sentence: 'Right upper lobe opacity',
    locationNote:
      'Lights up the upper region of the patient’s right lung (shown on the left side of the frontal image).',
    labelText: 'Right upper lobe',
  },
  {
    id: 'cardiomegaly',
    sentence: 'Enlarged heart (cardiomegaly)',
    locationNote:
      'Lights up a broad central region over the heart shadow, extending slightly toward the patient’s left side.',
    labelText: 'Enlarged heart shadow',
  },
];

export const Figure4InteractiveDemo: React.FC = () => {
  const [selected, setSelected] = useState<HeatmapMode>('left-effusion');
  const [showGrid, setShowGrid] = useState(false);

  const active = DEMO_OPTIONS.find((opt) => opt.id === selected) ?? DEMO_OPTIONS[0];

  return (
    <figure className="mt-8">
      <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-5 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Interactive Controls */}
          <div className="md:col-span-6 flex flex-col gap-4">
            <div>
              <div className="text-xs font-mono text-[#0A7A76] mb-2">
                Choose a radiology sentence
              </div>
              <div
                role="radiogroup"
                aria-label="Choose a finding sentence to ground on the chest X-ray"
                className="flex flex-col gap-2"
              >
                {DEMO_OPTIONS.map((option) => {
                  const isActive = option.id === selected;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      data-demo-option={option.id}
                      data-demo-note={option.locationNote}
                      data-demo-sentence={option.sentence}
                      onClick={() => setSelected(option.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E9F9A] ${
                        isActive
                          ? 'bg-[#0A7A76] text-white border-[#0A7A76]'
                          : 'bg-white text-[#0F2A44] border-slate-200 hover:border-[#0E9F9A]'
                      }`}
                    >
                      “{option.sentence}”
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-lg bg-white border border-slate-200 p-4">
              <div className="text-xs font-mono text-[#465E73] mb-1">Where the AI looks</div>
              <p id="fig4-location-note" className="text-sm text-[#0F2A44] leading-relaxed">{active.locationNote}</p>
              <p className="mt-2.5 text-xs text-[#0A7A76] font-medium">
                Remember: the patient’s left is on the right of the image.
              </p>
            </div>

            <label className="inline-flex items-center gap-2.5 text-xs text-[#465E73] cursor-pointer select-none w-fit">
              <input
                id="fig4-grid-toggle"
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-[#0E9F9A] cursor-pointer"
              />
              <span>Show image patch grid overlay</span>
            </label>
          </div>

          {/* Interactive X-ray Output */}
          <div className="md:col-span-6 max-w-[320px] mx-auto w-full">
            <StylisedChestXRay
              svgId="fig4-xray-svg"
              idSuffix="demo"
              interactiveDemo={true}
              heatmap={selected}
              showGrid={showGrid}
              labelText={active.labelText}
              ariaLabel={`Interactive stylised chest X-ray illustration showing the grounded heatmap for ${active.sentence}.`}
            />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-[#465E73] leading-relaxed">
        <strong className="font-semibold text-[#0F2A44]">Figure 4.</strong> Try it: each sentence
        makes a different part of the image light up. (Illustration.)
      </figcaption>
    </figure>
  );
};
