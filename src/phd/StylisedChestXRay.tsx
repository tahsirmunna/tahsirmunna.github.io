import React from 'react';

export type HeatmapMode =
  | 'none'
  | 'left-effusion'
  | 'right-upper-opacity'
  | 'cardiomegaly'
  | 'diffuse-wrong'
  | 'focused-correct';

interface StylisedChestXRayProps {
  heatmap: HeatmapMode;
  showGrid?: boolean;
  showLabel?: boolean;
  labelText?: string;
  animateHeatmap?: boolean;
  ariaLabel: string;
  className?: string;
  idSuffix: string;
  svgId?: string;
  heatmapGroupId?: string;
  interactiveDemo?: boolean;
}

export const StylisedChestXRay: React.FC<StylisedChestXRayProps> = ({
  heatmap,
  showGrid = false,
  showLabel = true,
  labelText,
  animateHeatmap = true,
  ariaLabel,
  className = 'w-full h-auto',
  idSuffix,
  svgId,
  heatmapGroupId,
  interactiveDemo = false,
}) => {
  const gradMain = `heat-main-${idSuffix}`;
  const gradSoft = `heat-soft-${idSuffix}`;
  const clipLungs = `clip-thorax-${idSuffix}`;

  const renderSingleHeatmap = (mode: HeatmapMode, overrideLabel?: string, extraClass?: string, dataKey?: string) => {
    if (mode === 'none') return null;

    const animClass = `${animateHeatmap ? 'heatmap-fade' : ''}${extraClass ? ` ${extraClass}` : ''}`.trim();

    if (mode === 'left-effusion' || mode === 'focused-correct') {
      // Patient's LEFT lung = RIGHT side of the frontal X-ray image (x ~ 215-256, y ~ 238-270)
      return (
        <g id={!dataKey ? heatmapGroupId : undefined} data-demo-heatmap={dataKey} className={animClass || undefined}>
          <ellipse cx="234" cy="252" rx="34" ry="26" fill={`url(#${gradMain})`} />
          <ellipse
            cx="234"
            cy="252"
            rx="24"
            ry="18"
            fill="none"
            stroke="#FED7AA"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <ellipse
            cx="236"
            cy="254"
            rx="12"
            ry="9"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
          {showLabel && (
            <g>
              <line
                x1="234"
                y1="233"
                x2="210"
                y2="205"
                stroke="#FDBA74"
                strokeWidth="1.2"
                strokeDasharray="3 2"
              />
              <rect
                x="130"
                y="186"
                width="126"
                height="21"
                rx="4"
                fill="#0F2A44"
                fillOpacity="0.92"
                stroke="#F97316"
                strokeWidth="1"
              />
              <text
                x="193"
                y="200"
                textAnchor="middle"
                fill="#FFF7ED"
                fontSize="10"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {overrideLabel || labelText || 'Left pleural effusion'}
              </text>
            </g>
          )}
        </g>
      );
    }

    if (mode === 'right-upper-opacity') {
      // Patient's RIGHT upper lobe = LEFT upper side of the frontal X-ray image (x ~ 76-138, y ~ 88-138)
      return (
        <g id={!dataKey ? heatmapGroupId : undefined} data-demo-heatmap={dataKey} className={animClass || undefined}>
          <ellipse cx="106" cy="114" rx="36" ry="28" fill={`url(#${gradMain})`} />
          <ellipse
            cx="106"
            cy="114"
            rx="25"
            ry="19"
            fill="none"
            stroke="#FED7AA"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <ellipse
            cx="106"
            cy="114"
            rx="12"
            ry="9"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
          {showLabel && (
            <g>
              <line
                x1="106"
                y1="142"
                x2="106"
                y2="165"
                stroke="#FDBA74"
                strokeWidth="1.2"
                strokeDasharray="3 2"
              />
              <rect
                x="44"
                y="165"
                width="136"
                height="21"
                rx="4"
                fill="#0F2A44"
                fillOpacity="0.92"
                stroke="#F97316"
                strokeWidth="1"
              />
              <text
                x="112"
                y="179"
                textAnchor="middle"
                fill="#FFF7ED"
                fontSize="10"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {overrideLabel || labelText || 'Right upper lobe'}
              </text>
            </g>
          )}
        </g>
      );
    }

    if (mode === 'cardiomegaly') {
      // Enlarged heart shadow = central, extending slightly toward viewer's right (patient's left)
      return (
        <g id={!dataKey ? heatmapGroupId : undefined} data-demo-heatmap={dataKey} className={animClass || undefined}>
          <ellipse cx="170" cy="212" rx="56" ry="44" fill={`url(#${gradMain})`} />
          <ellipse
            cx="170"
            cy="212"
            rx="42"
            ry="32"
            fill="none"
            stroke="#FED7AA"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <ellipse
            cx="170"
            cy="212"
            rx="22"
            ry="17"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
          {showLabel && (
            <g>
              <rect
                x="96"
                y="264"
                width="148"
                height="21"
                rx="4"
                fill="#0F2A44"
                fillOpacity="0.92"
                stroke="#F97316"
                strokeWidth="1"
              />
              <text
                x="170"
                y="278"
                textAnchor="middle"
                fill="#FFF7ED"
                fontSize="10"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {overrideLabel || labelText || 'Enlarged heart shadow'}
              </text>
            </g>
          )}
        </g>
      );
    }

    if (mode === 'diffuse-wrong') {
      // Spread-out heatmap spilling onto the wrong side (viewer's left = patient's right)
      return (
        <g id={!dataKey ? heatmapGroupId : undefined} data-demo-heatmap={dataKey} className={animClass || undefined}>
          <ellipse cx="122" cy="222" rx="64" ry="46" fill={`url(#${gradSoft})`} />
          <ellipse cx="204" cy="206" rx="46" ry="38" fill={`url(#${gradSoft})`} />
          <ellipse
            cx="122"
            cy="222"
            rx="48"
            ry="33"
            fill="none"
            stroke="#FDBA74"
            strokeWidth="1.4"
            strokeDasharray="5 4"
          />
          <ellipse
            cx="204"
            cy="206"
            rx="32"
            ry="25"
            fill="none"
            stroke="#FDBA74"
            strokeWidth="1.2"
            strokeDasharray="5 4"
          />
          {showLabel && (
            <g>
              <rect
                x="56"
                y="266"
                width="174"
                height="21"
                rx="4"
                fill="#0F2A44"
                fillOpacity="0.92"
                stroke="#FB923C"
                strokeWidth="1"
              />
              <text
                x="143"
                y="280"
                textAnchor="middle"
                fill="#FFEDD5"
                fontSize="10"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {overrideLabel || labelText || 'Diffuse glow, partly wrong side'}
              </text>
            </g>
          )}
        </g>
      );
    }

    return null;
  };

  const renderHeatmap = () => {
    if (interactiveDemo) {
      return (
        <>
          {renderSingleHeatmap('left-effusion', 'Left pleural effusion', heatmap === 'left-effusion' ? '' : 'phd-hidden', 'left-effusion')}
          {renderSingleHeatmap('right-upper-opacity', 'Right upper lobe', heatmap === 'right-upper-opacity' ? '' : 'phd-hidden', 'right-upper-opacity')}
          {renderSingleHeatmap('cardiomegaly', 'Enlarged heart shadow', heatmap === 'cardiomegaly' ? '' : 'phd-hidden', 'cardiomegaly')}
        </>
      );
    }
    return renderSingleHeatmap(heatmap);
  };

  return (
    <svg
      id={svgId}
      viewBox="0 0 320 330"
      role="img"
      aria-label={ariaLabel}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={gradMain} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#DC2626" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#F97316" stopOpacity="0.72" />
          <stop offset="78%" stopColor="#FBBF24" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={gradSoft} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#FB923C" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
        </radialGradient>
        <clipPath id={clipLungs}>
          <rect x="16" y="16" width="288" height="298" rx="10" />
        </clipPath>
      </defs>

      {/* Radiographic plate backdrop */}
      <rect
        x="4"
        y="4"
        width="312"
        height="322"
        rx="12"
        fill="#102235"
        stroke="#243D56"
        strokeWidth="1.5"
      />

      {/* Subtle corner orientation markers (Patient Right on Viewer Left, Patient Left on Viewer Right) */}
      <text
        x="22"
        y="30"
        fill="#94A3B8"
        fontSize="12"
        fontWeight="700"
        fontFamily="IBM Plex Mono, monospace"
      >
        R
      </text>
      <text
        x="36"
        y="30"
        fill="#64748B"
        fontSize="8.5"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        (patient right)
      </text>
      <text
        x="298"
        y="30"
        textAnchor="end"
        fill="#94A3B8"
        fontSize="12"
        fontWeight="700"
        fontFamily="IBM Plex Mono, monospace"
      >
        L
      </text>
      <text
        x="284"
        y="30"
        textAnchor="end"
        fill="#64748B"
        fontSize="8.5"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        (patient left)
      </text>

      <g clipPath={`url(#${clipLungs})`}>
        {/* Soft torso / shoulder silhouette */}
        <path
          d="M 134 24 L 134 44 C 102 48, 66 56, 44 82 C 34 94, 32 138, 36 184 L 44 304 L 276 304 L 284 184 C 288 138, 286 94, 276 82 C 254 56, 218 48, 186 44 L 186 24 Z"
          fill="#1B344D"
          fillOpacity="0.65"
          stroke="#324F6D"
          strokeWidth="1.2"
        />

        {/* Trachea & subtle spine column */}
        <rect x="154" y="28" width="12" height="92" rx="5" fill="#0B1929" stroke="#3B5B7A" strokeWidth="1" />
        <path d="M 160 116 L 142 136 M 160 116 L 178 136" stroke="#3B5B7A" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
        {[68, 92, 116, 140, 164, 188, 212, 236, 260].map((y) => (
          <rect
            key={y}
            x="151"
            y={y}
            width="18"
            height="14"
            rx="3"
            fill="#647E96"
            fillOpacity="0.22"
          />
        ))}

        {/* Patient's RIGHT Lung (Viewer's LEFT side) */}
        <path
          d="M 144 68 C 122 62, 92 78, 76 112 C 62 146, 56 206, 62 262 C 84 246, 116 244, 144 252 Z"
          fill="#0B1A2B"
          stroke="#5C7A96"
          strokeWidth="1.4"
        />

        {/* Patient's LEFT Lung (Viewer's RIGHT side, with cardiac notch) */}
        <path
          d="M 176 68 C 198 62, 228 78, 244 112 C 258 146, 264 210, 258 268 C 234 254, 212 252, 198 250 C 194 226, 186 204, 176 184 Z"
          fill="#0B1A2B"
          stroke="#5C7A96"
          strokeWidth="1.4"
        />

        {/* Heart Shadow (Mediastinum extending slightly toward patient's left = viewer's right) */}
        <path
          d="M 152 152 C 142 164, 138 192, 144 224 C 148 242, 164 252, 188 250 C 206 248, 212 232, 206 206 C 200 182, 186 160, 172 150 Z"
          fill="#4A6782"
          fillOpacity="0.48"
          stroke="#7594B0"
          strokeWidth="1.2"
        />

        {/* Clavicles */}
        <path
          d="M 150 64 Q 108 56 62 72"
          fill="none"
          stroke="#9CB4CA"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M 170 64 Q 212 56 258 72"
          fill="none"
          stroke="#9CB4CA"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.72"
        />

        {/* 7 Pairs of Stylised Ribs */}
        {[86, 108, 132, 156, 180, 204, 228].map((y, idx) => {
          const spread = 82 + idx * 4.5;
          const drop = 14 + idx * 2;
          return (
            <g key={y} opacity="0.34" stroke="#B8CCE0" strokeWidth="2.4" fill="none" strokeLinecap="round">
              {/* Left side of image (patient right ribs) */}
              <path d={`M 148 ${y} Q ${150 - spread * 0.55} ${y - 6} ${152 - spread} ${y + drop}`} />
              {/* Right side of image (patient left ribs) */}
              <path d={`M 172 ${y} Q ${170 + spread * 0.55} ${y - 6} ${168 + spread} ${y + drop}`} />
            </g>
          );
        })}

        {/* Diaphragm domes */}
        <path
          d="M 60 264 Q 104 238 148 254"
          fill="none"
          stroke="#8AA6C0"
          strokeWidth="1.8"
          opacity="0.7"
        />
        <path
          d="M 172 256 Q 216 244 260 270"
          fill="none"
          stroke="#8AA6C0"
          strokeWidth="1.8"
          opacity="0.7"
        />

        {/* Optional patch grid overlay */}
        {(showGrid || interactiveDemo) && (
          <g
            data-demo-grid={interactiveDemo ? '' : undefined}
            className={interactiveDemo && !showGrid ? 'phd-hidden' : undefined}
            stroke="#38BDF8"
            strokeWidth="0.45"
            opacity="0.28"
          >
            {Array.from({ length: 11 }).map((_, idx) => {
              const pos = 56 + idx * 20;
              return (
                <React.Fragment key={idx}>
                  <line x1={pos} y1="54" x2={pos} y2="278" />
                  <line x1="56" y1={54 + idx * 22} x2="264" y2={54 + idx * 22} />
                </React.Fragment>
              );
            })}
          </g>
        )}

        {/* Heatmap overlay */}
        {renderHeatmap()}
      </g>

      {/* Bottom illustration label */}
      <text
        x="20"
        y="314"
        fill="#94A3B8"
        fontSize="10"
        fontWeight="500"
        fontFamily="IBM Plex Mono, monospace"
      >
        Illustration
      </text>
      <text
        x="300"
        y="314"
        textAnchor="end"
        fill="#64748B"
        fontSize="9"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Frontal chest X-ray
      </text>
    </svg>
  );
};
