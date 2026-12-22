import type { SkillItem } from '../data/projects';

interface SkillArtworkProps {
  icon: SkillItem['icon'];
  title?: string;
}

export function SkillArtwork({ icon, title }: SkillArtworkProps) {
  const bgId = `skill-bg-${icon}`;
  const spotId = `skill-spot-${icon}`;

  return (
    <svg
      viewBox="0 0 400 250"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#28070b" />
          <stop offset="100%" stopColor="#120204" />
        </linearGradient>
        <radialGradient id={spotId} cx="50%" cy="44%" r="46%">
          <stop offset="0%" stopColor="#E9C27A" stopOpacity="0.16" />
          <stop offset="55%" stopColor="#E9C27A" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#E9C27A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="250" fill={`url(#${bgId})`} />
      <rect width="400" height="250" fill={`url(#${spotId})`} />

      {/* Subtle museum hairline ring */}
      <circle
        cx="200"
        cy="125"
        r="76"
        stroke="#E9C27A"
        strokeOpacity="0.14"
        strokeWidth="1"
      />

      {icon === 'frontend' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect
            x="118"
            y="68"
            width="164"
            height="114"
            rx="12"
            fill="rgba(250, 245, 236, 0.03)"
            stroke="#E9C27A"
            strokeWidth="2"
          />
          <line x1="118" y1="94" x2="282" y2="94" stroke="#E9C27A" strokeOpacity="0.4" strokeWidth="1.5" />
          <circle cx="136" cy="81" r="2.6" fill="#E9C27A" fillOpacity="0.75" />
          <circle cx="148" cy="81" r="2.6" fill="#FAF5EC" fillOpacity="0.45" />
          <circle cx="160" cy="81" r="2.6" fill="#FAF5EC" fillOpacity="0.28" />
          <polyline points="178 122 158 138 178 154" stroke="#FAF5EC" strokeWidth="2.4" />
          <polyline points="222 122 242 138 222 154" stroke="#FAF5EC" strokeWidth="2.4" />
          <line x1="208" y1="116" x2="192" y2="160" stroke="#E9C27A" strokeWidth="2.2" />
        </g>
      )}

      {icon === 'backend' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect
            x="126"
            y="74"
            width="148"
            height="42"
            rx="10"
            fill="rgba(250, 245, 236, 0.035)"
            stroke="#E9C27A"
            strokeWidth="2"
          />
          <circle cx="148" cy="95" r="4" fill="#E9C27A" />
          <line x1="168" y1="95" x2="248" y2="95" stroke="#FAF5EC" strokeOpacity="0.55" strokeWidth="2" />

          <rect
            x="126"
            y="128"
            width="148"
            height="42"
            rx="10"
            fill="rgba(250, 245, 236, 0.035)"
            stroke="#E9C27A"
            strokeWidth="2"
          />
          <circle cx="148" cy="149" r="4" fill="#E9C27A" fillOpacity="0.72" />
          <line x1="168" y1="149" x2="232" y2="149" stroke="#FAF5EC" strokeOpacity="0.55" strokeWidth="2" />

          <line x1="200" y1="170" x2="200" y2="192" stroke="#E9C27A" strokeOpacity="0.6" strokeWidth="1.8" />
          <line x1="158" y1="192" x2="242" y2="192" stroke="#E9C27A" strokeWidth="2" />
          <circle cx="200" cy="192" r="4" fill="#120204" stroke="#FAF5EC" strokeWidth="2" />
        </g>
      )}

      {icon === 'database' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M140 84v82c0 12.15 26.86 22 60 22s60-9.85 60-22V84"
            fill="rgba(250, 245, 236, 0.03)"
            stroke="#E9C27A"
            strokeWidth="2"
          />
          <ellipse
            cx="200"
            cy="84"
            rx="60"
            ry="20"
            fill="rgba(233, 194, 122, 0.08)"
            stroke="#FAF5EC"
            strokeWidth="2"
          />
          <path d="M140 112c0 11.6 26.86 20 60 20s60-8.4 60-20" stroke="#E9C27A" strokeOpacity="0.7" strokeWidth="1.8" />
          <path d="M140 139c0 11.6 26.86 20 60 20s60-8.4 60-20" stroke="#E9C27A" strokeOpacity="0.7" strokeWidth="1.8" />
        </g>
      )}

      {icon === 'erp' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="176" y1="95" x2="224" y2="95" stroke="#E9C27A" strokeOpacity="0.55" strokeWidth="1.8" />
          <line x1="176" y1="155" x2="224" y2="155" stroke="#E9C27A" strokeOpacity="0.55" strokeWidth="1.8" />
          <line x1="154" y1="118" x2="154" y2="132" stroke="#E9C27A" strokeOpacity="0.55" strokeWidth="1.8" />
          <line x1="246" y1="118" x2="246" y2="132" stroke="#E9C27A" strokeOpacity="0.55" strokeWidth="1.8" />

          <rect
            x="132"
            y="72"
            width="46"
            height="46"
            rx="10"
            fill="rgba(233, 194, 122, 0.08)"
            stroke="#FAF5EC"
            strokeWidth="2"
          />
          <rect
            x="222"
            y="72"
            width="46"
            height="46"
            rx="10"
            fill="rgba(250, 245, 236, 0.03)"
            stroke="#E9C27A"
            strokeWidth="2"
          />
          <rect
            x="132"
            y="132"
            width="46"
            height="46"
            rx="10"
            fill="rgba(250, 245, 236, 0.03)"
            stroke="#E9C27A"
            strokeWidth="2"
          />
          <rect
            x="222"
            y="132"
            width="46"
            height="46"
            rx="10"
            fill="rgba(233, 194, 122, 0.08)"
            stroke="#FAF5EC"
            strokeWidth="2"
          />
          <circle cx="200" cy="125" r="5" fill="#120204" stroke="#E9C27A" strokeWidth="2" />
        </g>
      )}

      {icon === 'motion' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <ellipse
            cx="200"
            cy="128"
            rx="94"
            ry="28"
            transform="rotate(-14 200 128)"
            stroke="#E9C27A"
            strokeOpacity="0.65"
            strokeWidth="1.8"
          />
          <path
            d="M200 68l50 28v56l-50 28-50-28V96l50-28z"
            fill="rgba(250, 245, 236, 0.04)"
            stroke="#FAF5EC"
            strokeWidth="2"
          />
          <polyline points="150 96 200 124 250 96" stroke="#E9C27A" strokeWidth="1.8" />
          <line x1="200" y1="124" x2="200" y2="180" stroke="#E9C27A" strokeWidth="1.8" />
          <circle cx="288" cy="106" r="4" fill="#E9C27A" />
        </g>
      )}

      {icon === 'ai' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <circle
            cx="200"
            cy="125"
            r="50"
            stroke="#E9C27A"
            strokeOpacity="0.32"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <path
            d="M200 72l13.5 39.5L253 125l-39.5 13.5L200 178l-13.5-39.5L147 125l39.5-13.5L200 72z"
            fill="rgba(233, 194, 122, 0.08)"
            stroke="#FAF5EC"
            strokeWidth="2"
          />
          <circle cx="256" cy="78" r="3.5" fill="#E9C27A" />
          <circle cx="144" cy="84" r="2.5" fill="#FAF5EC" fillOpacity="0.7" />
          <circle cx="252" cy="172" r="2.5" fill="#E9C27A" fillOpacity="0.75" />
        </g>
      )}
    </svg>
  );
}
