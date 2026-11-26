import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell,
  LabelList,
} from 'recharts';
import { BookOpen, Eye, Layers, Sparkles } from 'lucide-react';
import { PROGRESS_CHART_DATA, ChartMilestone } from './data';
import { StylisedChestXRay } from './StylisedChestXRay';
import { TermTooltip } from './TermTooltip';

/* ============================================================================
 * FIGURE 5: Vertical research journey timeline (Starting point + Steps 1, 2, 3)
 * ==========================================================================*/
export const Figure5Journey: React.FC = () => {
  return (
    <figure className="mt-8">
      <div className="relative pl-6 sm:pl-9 space-y-6 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-[2px] before:bg-slate-200">
        {/* Starting Point */}
        <article className="relative rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <span
            aria-hidden="true"
            className="absolute -left-[25px] sm:-left-[33px] top-6 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0E9F9A] bg-white text-[#0A7A76]"
          >
            <BookOpen className="w-3.5 h-3.5" />
          </span>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <div className="text-xs font-mono text-[#465E73]">Starting point · Baseline reproduction</div>
            <div className="font-mono text-sm font-semibold tabular-nums text-[#0F2A44]">
              0.324 mIoU
            </div>
          </div>
          <h3 className="font-editorial text-xl font-semibold text-[#0F2A44] mb-2">
            The AFLoc baseline
          </h3>
          <p className="text-sm sm:text-base text-[#0F2A44]/90 leading-relaxed">
            I reproduced AFLoc, a recent annotation-free model (published in{' '}
            <em>Nature Biomedical Engineering</em>) that uses a ResNet-50 image reader and a
            ClinicalBERT text reader. On the MS-CXR test it scores{' '}
            <strong className="font-mono tabular-nums text-[#0F2A44]">0.324</strong>{' '}
            <TermTooltip termKey="mIoU">mIoU</TermTooltip> — a score measuring how much the AI’s
            highlighted area overlaps the doctor’s box, from 0 (no overlap) to 1 (perfect).
          </p>
        </article>

        {/* Step 1 */}
        <article className="relative rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <span
            aria-hidden="true"
            className="absolute -left-[25px] sm:-left-[33px] top-6 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0E9F9A] bg-white text-[#0A7A76]"
          >
            <Layers className="w-3.5 h-3.5" />
          </span>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <div className="text-xs font-mono text-[#0A7A76]">
              Step 1 · Published &amp; presented at Text2Story @ ECIR 2026
            </div>
            <div className="font-mono text-sm font-semibold tabular-nums text-[#0A7A76]">
              0.330 mIoU (+0.006)
            </div>
          </div>
          <h3 className="font-editorial text-xl font-semibold text-[#0F2A44] mb-2">
            Teaching the text side precise medical meaning
          </h3>
          <p className="text-sm sm:text-base text-[#0F2A44]/90 leading-relaxed">
            I added precise clinical definitions and structured knowledge from the report text, so
            the model understands what each medical word really means. Result:{' '}
            <strong className="font-mono tabular-nums">0.330 mIoU</strong>.
          </p>
          <p className="mt-3 text-xs sm:text-sm text-[#465E73] leading-relaxed">
            Published and presented:{' '}
            <em>
              “Narrative-Aware Domain Knowledge Integration for Annotation-Free Medical Image
              Localisation”
            </em>{' '}
            (T. A. Munna, N. Guimarães, A. Jorge), Text2Story 2026 workshop at ECIR 2026 (Ninth
            Workshop on Narrative Extraction From Texts).{' '}
            <span className="font-mono text-xs text-[#9A3412]">[PLACEHOLDER: link to paper]</span>
          </p>
        </article>

        {/* Step 2 */}
        <article className="relative rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <span
            aria-hidden="true"
            className="absolute -left-[25px] sm:-left-[33px] top-6 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0E9F9A] bg-white text-[#0A7A76]"
          >
            <Eye className="w-3.5 h-3.5" />
          </span>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <div className="text-xs font-mono text-[#0A7A76]">
              Step 2 · Submitted to ECIR 2027 (under review)
            </div>
            <div className="font-mono text-sm font-semibold tabular-nums text-[#0A7A76]">
              0.338 → 0.367 mIoU (+0.043)
            </div>
          </div>
          <h3 className="font-editorial text-xl font-semibold text-[#0F2A44] mb-2">
            Fixing the “blurry eyes” of the image reader (KAF-Ground)
          </h3>
          <p className="text-sm sm:text-base text-[#0F2A44]/90 leading-relaxed">
            I discovered that the old image reader sees the X-ray as a coarse 19 × 19 grid whose
            views overlap by about 96%, blurring small findings together like reading small print
            through frosted glass. I replaced it with RAD-DINO (a chest X-ray image reader with a
            much finer 37 × 37 grid) and added a{' '}
            <TermTooltip termKey="knowledge graph">knowledge graph</TermTooltip> built from each
            report with RadGraph (a map of findings, body parts, and how they relate).
          </p>

          {/* Mini inline visual comparing coarse 19x19 vs fine 37x37 grid */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-lg bg-[#F7F9FB] border border-slate-200 p-3.5">
            <div className="flex items-center gap-3">
              <svg
                viewBox="0 0 64 64"
                className="w-14 h-14 shrink-0"
                role="img"
                aria-label="Coarse blurry 19 by 19 overlapping grid illustration"
              >
                <rect x="2" y="2" width="60" height="60" rx="5" fill="#102235" />
                <circle cx="38" cy="40" r="19" fill="#F97316" fillOpacity="0.45" />
                {[22, 42].map((p) => (
                  <React.Fragment key={p}>
                    <line x1={p} y1="2" x2={p} y2="62" stroke="#94A3B8" strokeWidth="1" opacity="0.6" />
                    <line x1="2" y1={p} x2="62" y2={p} stroke="#94A3B8" strokeWidth="1" opacity="0.6" />
                  </React.Fragment>
                ))}
              </svg>
              <div className="text-xs leading-snug">
                <div className="font-semibold text-[#0F2A44]">Old ResNet-50: 19 × 19</div>
                <div className="text-[#465E73]">~96% overlap · small findings blur together</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <svg
                viewBox="0 0 64 64"
                className="w-14 h-14 shrink-0"
                role="img"
                aria-label="Sharp 37 by 37 RAD-DINO patch grid illustration"
              >
                <rect x="2" y="2" width="60" height="60" rx="5" fill="#102235" />
                <circle cx="42" cy="44" r="9" fill="#EA580C" fillOpacity="0.85" />
                {[12, 22, 32, 42, 52].map((p) => (
                  <React.Fragment key={p}>
                    <line x1={p} y1="2" x2={p} y2="62" stroke="#0E9F9A" strokeWidth="0.7" opacity="0.75" />
                    <line x1="2" y1={p} x2="62" y2={p} stroke="#0E9F9A" strokeWidth="0.7" opacity="0.75" />
                  </React.Fragment>
                ))}
              </svg>
              <div className="text-xs leading-snug">
                <div className="font-semibold text-[#0A7A76]">RAD-DINO: 37 × 37</div>
                <div className="text-[#465E73]">Sharp local patches · recovers &gt;90% missed cases</div>
              </div>
            </div>
          </div>

          <p className="mt-3 text-sm sm:text-base text-[#0F2A44]/90 leading-relaxed">
            The new model, <strong>KAF-Ground</strong> (Knowledge-graph-guided Annotation-Free
            Grounding), reached <strong className="font-mono tabular-nums">0.338 mIoU</strong>, and{' '}
            <strong className="font-mono tabular-nums">0.367 mIoU</strong> with two simple
            test-time refinements. It also improved on an unseen Spanish hospital collection
            (PadChest-GR: <span className="font-mono tabular-nums">0.289 → 0.308</span>) and
            recovers over 90% of cases where the baseline completely missed (zero overlap).
          </p>
          <p className="mt-2.5 text-xs sm:text-sm text-[#465E73]">
            Submitted to the ECIR 2027 main conference:{' '}
            <em>
              “Knowledge Graph-Guided Annotation-Free Phrase Grounding in Chest X-Ray Images”
            </em>{' '}
            (under review).
          </p>
        </article>

        {/* Step 3 */}
        <article className="relative rounded-xl border border-[#0E9F9A]/50 bg-[#F7FCFC] p-5 sm:p-6">
          <span
            aria-hidden="true"
            className="absolute -left-[25px] sm:-left-[33px] top-6 flex h-7 w-7 items-center justify-center rounded-full bg-[#0A7A76] text-white"
          >
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <div className="text-xs font-mono text-[#0A7A76]">
              Step 3 · Current work · Best result so far
            </div>
            <div className="font-mono text-sm font-semibold tabular-nums text-[#0A7A76]">
              0.387 mIoU (+0.063)
            </div>
          </div>
          <h3 className="font-editorial text-xl font-semibold text-[#0F2A44] mb-2">
            Adding medical ontology knowledge
          </h3>
          <p className="text-sm sm:text-base text-[#0F2A44]/90 leading-relaxed">
            An <TermTooltip termKey="ontology">ontology</TermTooltip> is like a medical dictionary
            plus family tree: it knows that “pleural fluid” and “effusion” are the same thing, that
            the left lower lobe is part of the left lung, and that “apical” means the top of the
            lung. I am adding knowledge from the UMLS medical ontology to the text side. Best
            result so far: <strong className="font-mono tabular-nums">0.387 mIoU</strong> on
            MS-CXR.
          </p>
          <p className="mt-2.5 text-xs sm:text-sm text-[#465E73]">
            A journal or conference article is being prepared with my supervisors.{' '}
            <span className="font-mono text-xs text-[#9A3412]">[PLACEHOLDER: status]</span>
          </p>
        </article>
      </div>
      <figcaption className="mt-3 text-sm text-[#465E73] leading-relaxed">
        <strong className="font-semibold text-[#0F2A44]">Figure 5.</strong> Three main milestones
        moving from reproducing the baseline to ontology-guided phrase grounding.
      </figcaption>
    </figure>
  );
};

/* ============================================================================
 * FIGURE 6: Recharts Bar Chart of mIoU Progress (0.30 to 0.43)
 * ==========================================================================*/
interface CustomBarShapeProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: ChartMilestone;
}

const ProgressBarShape: React.FC<CustomBarShapeProps> = ({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  payload,
}) => {
  if (height <= 0 || width <= 0) return null;
  const isTarget = payload?.isTarget;
  const isBest = payload?.isBest;
  const fill = isTarget ? '#FFFFFF' : isBest ? '#0A7A76' : '#0E9F9A';
  const stroke = isTarget ? '#0A7A76' : isBest ? '#0F2A44' : '#0A7A76';

  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={4}
      ry={4}
      fill={fill}
      fillOpacity={isTarget ? 0.5 : isBest ? 1 : 0.78}
      stroke={stroke}
      strokeWidth={isTarget ? 2 : 1}
      strokeDasharray={isTarget ? '5 4' : undefined}
    />
  );
};

export const Figure6ResultsChart: React.FC = () => {
  return (
    <figure className="mt-10">
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <div>
            <div className="text-xs font-mono text-[#465E73]">
              MS-CXR benchmark · mIoU score (0.30 to 0.43)
            </div>
            <h3 className="font-editorial text-lg font-semibold text-[#0F2A44]">
              Grounding accuracy across PhD milestones
            </h3>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#465E73]">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded-xs bg-[#0E9F9A]" aria-hidden="true" />
              Achieved
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block w-3 h-3 rounded-xs border-2 border-dashed border-[#0A7A76] bg-white"
                aria-hidden="true"
              />
              PhD target
            </span>
          </div>
        </div>

        <div
          className="w-full h-[330px] sm:h-[360px]"
          role="img"
          aria-label="Bar chart showing mIoU progress on MS-CXR: AFLoc baseline 0.324, Step 1 clinical knowledge 0.330 (+0.006), Step 2 KAF-Ground 0.338 (+0.014), Step 2 with test-time refinements 0.367 (+0.043), Step 3 UMLS ontology 0.387 (+0.063), and outlined PhD target at 0.420 with a dashed horizontal line labelled PhD goal 0.420+."
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={PROGRESS_CHART_DATA}
              margin={{ top: 32, right: 16, left: 0, bottom: 32 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="shortLabel"
                tick={{ fill: '#0F2A44', fontSize: 11, fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                axisLine={{ stroke: '#CBD5E1' }}
                tickLine={false}
                interval={0}
                angle={-14}
                textAnchor="end"
                height={52}
              />
              <YAxis
                domain={[0.3, 0.43]}
                ticks={[0.3, 0.32, 0.34, 0.36, 0.38, 0.4, 0.42]}
                tickFormatter={(v: number) => v.toFixed(2)}
                tick={{ fill: '#465E73', fontSize: 11, fontFamily: 'IBM Plex Mono, monospace' }}
                axisLine={false}
                tickLine={false}
                width={46}
              />
              <Tooltip
                cursor={{ fill: '#F1F5F9' }}
                content={({ active, payload }) => {
                  if (!active || !payload || !payload.length) return null;
                  const item = payload[0].payload as ChartMilestone;
                  return (
                    <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-md max-w-[260px]">
                      <div className="text-xs font-semibold text-[#0F2A44]">{item.label}</div>
                      <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#0A7A76]">
                        {item.miou.toFixed(3)} mIoU{' '}
                        <span className="text-xs text-[#465E73]">({item.delta})</span>
                      </div>
                      <p className="mt-1 text-xs text-[#465E73] leading-snug">{item.detail}</p>
                    </div>
                  );
                }}
              />
              <ReferenceLine
                y={0.42}
                stroke="#0F2A44"
                strokeDasharray="6 4"
                strokeWidth={1.5}
                label={{
                  value: 'PhD goal: 0.420+',
                  position: 'insideTopLeft',
                  fill: '#0F2A44',
                  fontSize: 11,
                  fontWeight: 600,
                  fontFamily: 'IBM Plex Mono, monospace',
                }}
              />
              <Bar dataKey="miou" maxBarSize={52} shape={<ProgressBarShape />}>
                {PROGRESS_CHART_DATA.map((entry) => (
                  <Cell key={entry.label} />
                ))}
                <LabelList
                  dataKey="miou"
                  position="top"
                  content={(props: {
                    x?: string | number;
                    y?: string | number;
                    width?: string | number;
                    index?: number;
                  }) => {
                    const idx = props.index ?? 0;
                    const item = PROGRESS_CHART_DATA[idx];
                    if (!item) return null;
                    const cx = Number(props.x ?? 0) + Number(props.width ?? 0) / 2;
                    const cy = Number(props.y ?? 0);
                    return (
                      <g>
                        <text
                          x={cx}
                          y={cy - 18}
                          textAnchor="middle"
                          fill={item.isTarget ? '#465E73' : '#0A7A76'}
                          fontSize="10"
                          fontWeight="600"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {item.delta === 'Baseline' || item.isTarget ? '' : item.delta}
                        </text>
                        <text
                          x={cx}
                          y={cy - 5}
                          textAnchor="middle"
                          fill="#0F2A44"
                          fontSize="11.5"
                          fontWeight="700"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {item.miou.toFixed(3)}
                        </text>
                      </g>
                    );
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Accessible tabular fallback summary for screen readers & quick scanning */}
        <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
          {PROGRESS_CHART_DATA.map((item) => (
            <div key={item.label} className="text-[#465E73]">
              <div className="font-medium text-[#0F2A44] truncate" title={item.label}>
                {item.shortLabel}
              </div>
              <div className="font-mono tabular-nums text-[#0A7A76]">
                {item.miou.toFixed(3)} · {item.delta}
              </div>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-[#465E73] leading-relaxed">
        <strong className="font-semibold text-[#0F2A44]">Figure 6.</strong> Each step of the PhD
        moved the AI closer to the doctors’ boxes. Higher is better.
      </figcaption>
    </figure>
  );
};

/* ============================================================================
 * FIGURE 7: Knowledge Graph + Ontology SVG Illustration
 * ==========================================================================*/
export const Figure7KnowledgeGraph: React.FC = () => {
  return (
    <figure className="mt-8">
      <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-4 sm:p-6 overflow-x-auto">
        <div className="text-xs font-mono text-[#465E73] mb-3">
          Example sentence: “Small left pleural effusion, no pneumothorax.”
        </div>
        <svg
          viewBox="0 0 820 300"
          role="img"
          aria-label="Knowledge graph illustration for the sentence Small left pleural effusion, no pneumothorax. Pleural effusion is marked PRESENT, described by small, located in left pleural cavity, which is part of left hemithorax. Pneumothorax is marked ABSENT and crossed out with a note saying not shown on the heatmap. A side box labelled From the ontology notes that effusion equals pleural fluid and consolidation is a type of opacity."
          className="w-full min-w-[620px] h-auto"
        >
          <defs>
            <marker
              id="kg-arrow-teal"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0A7A76" />
            </marker>
            <marker
              id="kg-arrow-navy"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#465E73" />
            </marker>
          </defs>

          {/* Main Graph Panel */}
          <rect x="4" y="4" width="546" height="292" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />

          {/* Node: "small" */}
          <g transform="translate(26, 26)">
            <rect width="102" height="44" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.4" />
            <text x="51" y="27" textAnchor="middle" fill="#0F2A44" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              small
            </text>
          </g>

          {/* Arrow: small -> describes -> pleural effusion */}
          <line
            x1="77"
            y1="70"
            x2="77"
            y2="112"
            stroke="#465E73"
            strokeWidth="1.6"
            markerEnd="url(#kg-arrow-navy)"
          />
          <rect x="44" y="81" width="66" height="17" rx="3" fill="#FFFFFF" />
          <text x="77" y="93" textAnchor="middle" fill="#465E73" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            describes
          </text>

          {/* Node: "pleural effusion" (PRESENT) */}
          <g transform="translate(18, 118)">
            <rect width="154" height="62" rx="8" fill="#F0FDFA" stroke="#0E9F9A" strokeWidth="2" />
            <text x="77" y="27" textAnchor="middle" fill="#0F2A44" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              pleural effusion
            </text>
            <text x="77" y="48" textAnchor="middle" fill="#0A7A76" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              ✓ PRESENT
            </text>
          </g>

          {/* Arrow: pleural effusion -> located in -> left pleural cavity */}
          <line
            x1="172"
            y1="149"
            x2="246"
            y2="149"
            stroke="#0A7A76"
            strokeWidth="1.8"
            markerEnd="url(#kg-arrow-teal)"
          />
          <text x="209" y="140" textAnchor="middle" fill="#0A7A76" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            located in
          </text>

          {/* Node: "left pleural cavity" */}
          <g transform="translate(252, 121)">
            <rect width="144" height="56" rx="8" fill="#FFFFFF" stroke="#0F2A44" strokeWidth="1.6" />
            <text x="72" y="25" textAnchor="middle" fill="#0F2A44" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              left pleural
            </text>
            <text x="72" y="43" textAnchor="middle" fill="#0F2A44" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              cavity
            </text>
          </g>

          {/* Arrow: left pleural cavity -> part of -> left hemithorax */}
          <line
            x1="324"
            y1="121"
            x2="324"
            y2="82"
            stroke="#0A7A76"
            strokeWidth="1.8"
            markerEnd="url(#kg-arrow-teal)"
          />
          <rect x="298" y="92" width="52" height="17" rx="3" fill="#FFFFFF" />
          <text x="324" y="104" textAnchor="middle" fill="#0A7A76" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            part of
          </text>

          {/* Node: "left hemithorax (left side of chest)" */}
          <g transform="translate(226, 22)">
            <rect width="206" height="54" rx="8" fill="#F8FAFC" stroke="#0E9F9A" strokeWidth="1.4" strokeDasharray="4 3" />
            <text x="103" y="24" textAnchor="middle" fill="#0F2A44" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              left hemithorax
            </text>
            <text x="103" y="42" textAnchor="middle" fill="#465E73" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              (left side of chest)
            </text>
          </g>

          {/* Divider inside graph */}
          <line x1="20" y1="205" x2="530" y2="205" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />

          {/* Node: "pneumothorax" (ABSENT, crossed out) */}
          <g transform="translate(18, 222)">
            <rect width="168" height="58" rx="8" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
            <text
              x="84"
              y="26"
              textAnchor="middle"
              fill="#64748B"
              fontSize="13.5"
              fontWeight="600"
              textDecoration="line-through"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              pneumothorax
            </text>
            <text x="84" y="46" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              ✕ ABSENT
            </text>
          </g>

          {/* Note next to ABSENT node */}
          <line x1="186" y1="251" x2="226" y2="251" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
          <text x="234" y="247" fill="#465E73" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Not shown on the heatmap
          </text>
          <text x="234" y="264" fill="#64748B" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
            Negated findings are filtered out so the AI does not highlight them.
          </text>

          {/* Connector from ontology box to main graph */}
          <line x1="550" y1="149" x2="574" y2="149" stroke="#0E9F9A" strokeWidth="1.8" strokeDasharray="4 3" />

          {/* Side Box: From the ontology */}
          <g transform="translate(574, 20)">
            <rect width="242" height="260" rx="10" fill="#FFFFFF" stroke="#0E9F9A" strokeWidth="1.6" />
            <rect width="242" height="38" rx="9" fill="#0F2A44" />
            <text x="16" y="24" fill="#FFFFFF" fontSize="12.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              From the ontology
            </text>

            {/* Fact 1 */}
            <text x="16" y="66" fill="#0A7A76" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              SYNONYM LINK
            </text>
            <text x="16" y="86" fill="#0F2A44" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              effusion = pleural fluid
            </text>
            <text x="16" y="104" fill="#465E73" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              (same medical concept)
            </text>

            <line x1="16" y1="124" x2="226" y2="124" stroke="#E2E8F0" />

            {/* Fact 2 */}
            <text x="16" y="148" fill="#0A7A76" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              HIERARCHY LINK
            </text>
            <text x="16" y="168" fill="#0F2A44" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              consolidation is a type
            </text>
            <text x="16" y="186" fill="#0F2A44" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              of opacity
            </text>

            <line x1="16" y1="206" x2="226" y2="206" stroke="#E2E8F0" />

            {/* Ontology sources */}
            <text x="16" y="230" fill="#465E73" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              UMLS · SNOMED CT · RadLex
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 text-sm text-[#465E73] leading-relaxed">
        <strong className="font-semibold text-[#0F2A44]">Figure 7.</strong> A knowledge graph turns
        a sentence into a small map of facts: what is present, what is absent, and where it is.
      </figcaption>
    </figure>
  );
};

/* ============================================================================
 * FIGURE 8: Before / After Medical Knowledge Comparison
 * ==========================================================================*/
export const Figure8BeforeAfter: React.FC = () => {
  return (
    <figure className="mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-5">
          <div className="flex items-baseline justify-between mb-3">
            <h3 className="font-editorial text-lg font-semibold text-[#0F2A44]">
              Without medical knowledge
            </h3>
            <span className="text-xs font-mono text-[#9A3412]">Query: “left pleural effusion”</span>
          </div>
          <div className="max-w-[290px] mx-auto">
            <StylisedChestXRay
              idSuffix="before"
              heatmap="diffuse-wrong"
              animateHeatmap={false}
              labelText="Spread out, partly wrong side"
              ariaLabel="Illustration of a chest X-ray heatmap without medical knowledge: the warm glow is spread out and spills partly onto the patient's right lung on the left side of the image."
            />
          </div>
          <p className="mt-3 text-xs sm:text-sm text-[#465E73] leading-relaxed">
            The heatmap spreads broadly and leaks onto the wrong lung (patient’s right side).
          </p>
        </div>

        <div className="rounded-xl border border-[#0E9F9A]/45 bg-white p-5">
          <div className="flex items-baseline justify-between mb-3">
            <h3 className="font-editorial text-lg font-semibold text-[#0F2A44]">
              With knowledge graph + ontology
            </h3>
            <span className="text-xs font-mono text-[#0A7A76]">Query: “left pleural effusion”</span>
          </div>
          <div className="max-w-[290px] mx-auto">
            <StylisedChestXRay
              idSuffix="after"
              heatmap="focused-correct"
              animateHeatmap={false}
              labelText="Focused on left lower lung"
              ariaLabel="Illustration of a chest X-ray heatmap with knowledge graph and ontology: the warm orange-red glow is sharply focused at the lower outer corner of the patient's left lung on the right side of the image."
            />
          </div>
          <p className="mt-3 text-xs sm:text-sm text-[#465E73] leading-relaxed">
            The heatmap concentrates tightly at the lower corner of the patient’s left lung.
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-[#465E73] leading-relaxed">
        <strong className="font-semibold text-[#0F2A44]">Figure 8.</strong> Medical knowledge helps
        the AI pick the right side and the right part of the lung. (Illustration of the idea, not a
        real result.)
      </figcaption>
    </figure>
  );
};
