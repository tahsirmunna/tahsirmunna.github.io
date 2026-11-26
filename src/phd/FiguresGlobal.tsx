import React, { useState } from 'react';
import { DATASETS, ROADMAP_STEPS } from './data';

/* ============================================================================
 * FIGURE 9: World Map SVG + Dataset Cards (Generalisation across hospitals)
 * ==========================================================================*/
type RegionFilter = 'all' | 'USA' | 'Spain' | 'New Zealand';

export const Figure9Datasets: React.FC = () => {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');

  const filtered =
    regionFilter === 'all'
      ? DATASETS
      : DATASETS.filter((d) => d.region === regionFilter || (regionFilter === 'USA' && d.region === 'USA'));

  const toggleRegion = (target: RegionFilter) => {
    setRegionFilter((prev) => (prev === target ? 'all' : target));
  };

  return (
    <figure className="mt-8">
      <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-4 sm:p-6">
        {/* Filter bar for interactive map + cards */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="text-xs font-mono text-[#465E73]">
            Click a country pin or region to highlight datasets
          </div>
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-white border border-slate-200">
            {(['all', 'USA', 'Spain', 'New Zealand'] as RegionFilter[]).map((r) => (
              <button
                key={r}
                type="button"
                data-region-btn={r}
                onClick={() => setRegionFilter(r)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0E9F9A] ${
                  regionFilter === r
                    ? 'bg-[#0A7A76] text-white'
                    : 'text-[#465E73] hover:text-[#0F2A44]'
                }`}
              >
                {r === 'all' ? 'All (7)' : r}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Stylised World Map SVG */}
        <div className="rounded-lg bg-white border border-slate-200 p-3 mb-5">
          <svg
            viewBox="0 0 800 320"
            role="img"
            aria-label="Stylised world map showing chest X-ray dataset regions in the United States, Spain, and New Zealand."
            className="w-full h-auto"
          >
            {/* Subtle ocean grid */}
            <rect width="800" height="320" rx="6" fill="#F8FAFC" />
            {[80, 160, 240].map((y) => (
              <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#E2E8F0" strokeWidth="0.8" strokeDasharray="3 4" />
            ))}

            {/* Stylised Continents (clean geometric silhouettes) */}
            <g fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1">
              {/* North America */}
              <path d="M 74 52 L 154 44 L 224 58 L 246 88 L 214 128 L 184 146 L 160 176 L 142 162 L 128 134 L 94 114 L 78 82 Z" />
              {/* South America */}
              <path d="M 184 184 L 222 188 L 256 220 L 236 270 L 212 302 L 194 282 L 186 236 L 176 206 Z" />
              {/* Europe */}
              <path d="M 358 64 L 418 52 L 456 64 L 448 98 L 414 112 L 386 116 L 366 106 L 354 88 Z" />
              {/* Africa */}
              <path d="M 362 128 L 424 124 L 464 152 L 456 210 L 426 266 L 398 262 L 382 214 L 354 176 Z" />
              {/* Asia */}
              <path d="M 456 54 L 584 48 L 664 78 L 656 126 L 614 162 L 560 166 L 516 146 L 466 128 L 454 96 Z" />
              {/* Australia */}
              <path d="M 616 218 L 678 214 L 696 248 L 670 274 L 622 268 L 610 242 Z" />
              {/* New Zealand */}
              <path d="M 724 264 L 738 256 L 744 274 L 728 292 L 716 286 Z" />
            </g>

            {/* Curved connection arcs showing cross-hospital transfer */}
            <path
              d="M 176 112 Q 280 58 378 106"
              fill="none"
              stroke="#0E9F9A"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.7"
            />
            <path
              d="M 378 106 Q 580 120 730 274"
              fill="none"
              stroke="#0E9F9A"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.7"
            />

            {/* PIN: USA */}
            <g
              transform="translate(176, 112)"
              data-map-pin="USA"
              onClick={() => toggleRegion('USA')}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Filter datasets from the USA"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleRegion('USA');
                }
              }}
            >
              <circle
                data-pin-ring=""
                r={regionFilter === 'USA' ? 14 : 10}
                fill="#0E9F9A"
                fillOpacity="0.22"
              />
              <circle r="6" fill="#0A7A76" stroke="#FFFFFF" strokeWidth="2" />
              <rect x="-56" y="-38" width="112" height="24" rx="4" fill="#0F2A44" />
              <text
                x="0"
                y="-22"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                USA · 4 datasets
              </text>
            </g>

            {/* PIN: Spain */}
            <g
              transform="translate(378, 106)"
              data-map-pin="Spain"
              onClick={() => toggleRegion('Spain')}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Filter datasets from Spain"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleRegion('Spain');
                }
              }}
            >
              <circle
                data-pin-ring=""
                r={regionFilter === 'Spain' ? 14 : 10}
                fill="#F97316"
                fillOpacity="0.25"
              />
              <circle r="6" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />
              <rect x="-58" y="-38" width="116" height="24" rx="4" fill="#0F2A44" />
              <text
                x="0"
                y="-22"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Spain · PadChest-GR
              </text>
            </g>

            {/* PIN: New Zealand */}
            <g
              transform="translate(730, 274)"
              data-map-pin="New Zealand"
              onClick={() => toggleRegion('New Zealand')}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Filter datasets from New Zealand"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleRegion('New Zealand');
                }
              }}
            >
              <circle
                data-pin-ring=""
                r={regionFilter === 'New Zealand' ? 14 : 10}
                fill="#0E9F9A"
                fillOpacity="0.22"
              />
              <circle r="6" fill="#0A7A76" stroke="#FFFFFF" strokeWidth="2" />
              <rect x="-126" y="-36" width="144" height="24" rx="4" fill="#0F2A44" />
              <text
                x="-54"
                y="-20"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                New Zealand · CANDID-PTX
              </text>
            </g>
          </svg>
        </div>

        {/* Dataset Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filtered.map((ds) => (
            <div
              key={ds.name}
              data-dataset-region={ds.region}
              className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 text-xs text-[#465E73] mb-1">
                  <span className="font-mono text-[#0A7A76]">{ds.locationLabel}</span>
                  <span>{ds.role}</span>
                </div>
                <h3 className="font-editorial text-base font-semibold text-[#0F2A44] mb-1.5">
                  {ds.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#465E73] leading-relaxed">{ds.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-[#465E73] leading-relaxed">
        <strong className="font-semibold text-[#0F2A44]">Figure 9.</strong> Datasets from several
        countries, each pairing images with written text.
      </figcaption>
    </figure>
  );
};

/* ============================================================================
 * FIGURE 10: Circular Active Learning Loop SVG
 * ==========================================================================*/
export const Figure10ActiveLearning: React.FC = () => {
  return (
    <figure className="mt-8">
      <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-4 sm:p-6">
        <svg
          viewBox="0 0 740 340"
          role="img"
          aria-label="Circular active learning loop with four steps: 1. AI trains on images plus reports; 2. AI finds the cases it is most unsure about; 3. A doctor draws a box on only those few cases; 4. AI retrains and improves, looping back to step 1. Central note reads: a few hundred boxes instead of thousands."
          className="w-full max-w-[700px] mx-auto h-auto"
        >
          <defs>
            <marker
              id="al-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0A7A76" />
            </marker>
          </defs>

          {/* Curved circular arrows connecting the 4 stations */}
          {/* 1 -> 2 (top-left to top-right) */}
          <path
            d="M 278 68 Q 370 36 456 68"
            fill="none"
            stroke="#0A7A76"
            strokeWidth="2.2"
            markerEnd="url(#al-arrow)"
          />
          {/* 2 -> 3 (top-right to bottom-right) */}
          <path
            d="M 604 120 Q 640 170 604 220"
            fill="none"
            stroke="#0A7A76"
            strokeWidth="2.2"
            markerEnd="url(#al-arrow)"
          />
          {/* 3 -> 4 (bottom-right to bottom-left) */}
          <path
            d="M 462 274 Q 370 306 284 274"
            fill="none"
            stroke="#0A7A76"
            strokeWidth="2.2"
            markerEnd="url(#al-arrow)"
          />
          {/* 4 -> 1 (bottom-left to top-left) */}
          <path
            d="M 136 220 Q 100 170 136 120"
            fill="none"
            stroke="#0A7A76"
            strokeWidth="2.2"
            markerEnd="url(#al-arrow)"
          />

          {/* Step 1: Top Left */}
          <g transform="translate(52, 34)">
            <rect width="224" height="82" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="16" y="25" fill="#0A7A76" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              STEP 1
            </text>
            <text x="16" y="47" fill="#0F2A44" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              AI trains on images
            </text>
            <text x="16" y="65" fill="#0F2A44" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              + reports
            </text>
          </g>

          {/* Step 2: Top Right */}
          <g transform="translate(464, 34)">
            <rect width="224" height="82" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="16" y="25" fill="#0A7A76" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              STEP 2
            </text>
            <text x="16" y="47" fill="#0F2A44" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              AI finds the cases it is
            </text>
            <text x="16" y="65" fill="#0F2A44" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              most unsure about
            </text>
          </g>

          {/* Step 3: Bottom Right */}
          <g transform="translate(464, 224)">
            <rect width="224" height="82" rx="10" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.6" />
            <text x="16" y="25" fill="#9A3412" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              STEP 3 · HUMAN EXPERT
            </text>
            <text x="16" y="47" fill="#0F2A44" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              A doctor draws a box on
            </text>
            <text x="16" y="65" fill="#0F2A44" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              only those few cases
            </text>
          </g>

          {/* Step 4: Bottom Left */}
          <g transform="translate(52, 224)">
            <rect width="224" height="82" rx="10" fill="#F0FDFA" stroke="#0E9F9A" strokeWidth="1.6" />
            <text x="16" y="25" fill="#0A7A76" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              STEP 4
            </text>
            <text x="16" y="47" fill="#0F2A44" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              AI retrains and improves
            </text>
            <text x="16" y="65" fill="#465E73" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
              Repeats with sharper accuracy
            </text>
          </g>

          {/* Center Callout */}
          <g transform="translate(238, 134)">
            <rect width="264" height="72" rx="10" fill="#0F2A44" />
            <text
              x="132"
              y="32"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              A few hundred boxes
            </text>
            <text
              x="132"
              y="52"
              textAnchor="middle"
              fill="#5EEAD4"
              fontSize="12.5"
              fontWeight="500"
              fontFamily="IBM Plex Mono, monospace"
            >
              instead of thousands
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 text-sm text-[#465E73] leading-relaxed">
        <strong className="font-semibold text-[#0F2A44]">Figure 10.</strong> Active learning: ask
        the doctor only where it helps most.
      </figcaption>
    </figure>
  );
};

/* ============================================================================
 * FIGURE 11: Horizontal (desktop) / Vertical (mobile) PhD Roadmap Timeline
 * ==========================================================================*/
export const Figure11Roadmap: React.FC = () => {
  return (
    <figure className="mt-8">
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        {/* Legend */}
        <div className="flex flex-wrap items-center gap-5 text-xs text-[#465E73] mb-6 pb-4 border-b border-slate-100">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-[#0A7A76]" aria-hidden="true" />
            Completed
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="relative inline-flex items-center justify-center w-3 h-3" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-[#0E9F9A] phd-current-pulse" />
              <span className="relative w-3 h-3 rounded-full bg-[#0E9F9A]" />
            </span>
            Current work
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block w-3 h-3 rounded-full border-2 border-[#0A7A76] bg-white"
              aria-hidden="true"
            />
            Planned
          </span>
        </div>

        {/* Horizontal track on lg+, vertical on mobile/tablet */}
        <ol className="relative grid grid-cols-1 lg:grid-cols-6 gap-6 lg:gap-4">
          {/* Connecting line (desktop horizontal) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[11px] left-4 right-4 h-[2px] bg-slate-200"
          />

          {ROADMAP_STEPS.map((step) => {
            const stateLabel =
              step.state === 'completed'
                ? 'Completed'
                : step.state === 'current'
                ? 'Current'
                : 'Planned';

            return (
              <li
                key={step.period}
                className="relative pl-8 lg:pl-0 lg:pt-8 border-l-2 border-slate-200 lg:border-l-0 pb-2 lg:pb-0 last:border-l-transparent"
              >
                {/* Marker dot */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[9px] top-0.5 lg:left-0 lg:top-[3px] flex items-center justify-center w-4 h-4"
                >
                  {step.state === 'completed' && (
                    <span className="w-3.5 h-3.5 rounded-full bg-[#0A7A76] ring-4 ring-white" />
                  )}
                  {step.state === 'current' && (
                    <span className="relative flex items-center justify-center w-4 h-4">
                      <span className="absolute inset-0 rounded-full bg-[#0E9F9A] phd-current-pulse" />
                      <span className="relative w-3.5 h-3.5 rounded-full bg-[#0E9F9A] ring-4 ring-white" />
                    </span>
                  )}
                  {step.state === 'planned' && (
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-[#0A7A76] bg-white ring-4 ring-white" />
                  )}
                </div>

                <div className="text-xs font-mono font-semibold text-[#0A7A76]">{step.period}</div>
                <div className="text-[11px] text-[#465E73] mb-1">{stateLabel}</div>
                <h3 className="font-editorial text-base font-semibold text-[#0F2A44] leading-snug mb-1.5">
                  {step.title}
                </h3>
                <p className="text-xs text-[#465E73] leading-relaxed">{step.summary}</p>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="mt-3 text-sm text-[#465E73] leading-relaxed">
        <strong className="font-semibold text-[#0F2A44]">Figure 11.</strong> The PhD at a glance.
      </figcaption>
    </figure>
  );
};
