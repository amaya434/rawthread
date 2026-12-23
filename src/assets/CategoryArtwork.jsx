/**
 * Bespoke minimalist editorial artwork for each RAWTHREAD occasion category.
 * Designed as fine-art archival stationery plates (0.9–1.2px line work, muted
 * pastel washes, soft organic shadows). When the owner uploads custom category
 * photography (`category.imageUrl`), CategorySection renders that photo instead.
 */
export function CategoryArtwork({ artworkKey, accent = '#B7A28E', ink = '#38322C' }) {
  switch (artworkKey) {
    case 'birthday':
      return (
        <svg viewBox="0 0 240 300" className="h-full w-full" aria-hidden="true">
          {/* Soft sun halo behind candle */}
          <circle cx="120" cy="116" r="54" fill={accent} opacity="0.16" />
          <circle cx="120" cy="116" r="32" fill="#FDFBF8" opacity="0.55" />
          {/* Delicate arched card frame */}
          <path
            d="M46 254V112C46 71.1 79.1 38 120 38C160.9 38 194 71.1 194 112V254"
            fill="none"
            stroke={ink}
            strokeWidth="0.75"
            opacity="0.22"
          />
          {/* Sculptural taper candle */}
          <rect x="115" y="132" width="10" height="84" rx="2" fill="#FDFBF8" stroke={ink} strokeWidth="0.9" opacity="0.9" />
          {/* Wick */}
          <line x1="120" y1="132" x2="120" y2="123" stroke={ink} strokeWidth="0.85" />
          {/* Minimalist teardrop flame */}
          <path
            d="M120 100C120 100 128 111 128 118C128 122.4 124.4 126 120 126C115.6 126 112 122.4 112 118C112 111 120 100 120 100Z"
            fill={accent}
            opacity="0.55"
          />
          <path
            d="M120 108C120 108 124 114.5 124 118C124 120.2 122.2 122 120 122C117.8 122 116 120.2 116 118C116 114.5 120 108 120 108Z"
            fill="#FDFBF8"
            opacity="0.85"
          />
          {/* Travertine candle plinth */}
          <ellipse cx="120" cy="216" rx="34" ry="8" fill="#FDFBF8" stroke={ink} strokeWidth="0.85" opacity="0.85" />
          <path
            d="M86 216V228C86 232.4 101.2 236 120 236C138.8 236 154 232.4 154 228V216"
            fill="#FDFBF8"
            fillOpacity="0.65"
            stroke={ink}
            strokeWidth="0.85"
            opacity="0.8"
          />
          {/* Fine chamomile accent sprigs */}
          <path d="M68 236Q76 196 89 178" fill="none" stroke={ink} strokeWidth="0.7" opacity="0.38" />
          <circle cx="91" cy="176" r="4" fill="#FDFBF8" stroke={ink} strokeWidth="0.65" opacity="0.75" />
          <circle cx="77" cy="196" r="3" fill={accent} opacity="0.4" />
          <line x1="60" y1="254" x2="180" y2="254" stroke={ink} strokeWidth="0.6" opacity="0.22" />
        </svg>
      );

    case 'anniversary':
      return (
        <svg viewBox="0 0 240 300" className="h-full w-full" aria-hidden="true">
          {/* Two interlocking archival circles representing shared years */}
          <circle cx="102" cy="144" r="56" fill="#FDFBF8" fillOpacity="0.4" stroke={ink} strokeWidth="0.85" opacity="0.65" />
          <circle cx="138" cy="144" r="56" fill={accent} fillOpacity="0.16" stroke={ink} strokeWidth="0.85" opacity="0.65" />
          {/* Inner delicate dashed ring */}
          <circle
            cx="120"
            cy="144"
            r="30"
            fill="none"
            stroke={ink}
            strokeWidth="0.6"
            strokeDasharray="2 3"
            opacity="0.32"
          />
          {/* Flowing silk ribbon thread crossing softly */}
          <path
            d="M36 226C78 214 102 184 120 144C138 104 162 74 204 62"
            fill="none"
            stroke={accent}
            strokeWidth="1.2"
            opacity="0.7"
          />
          <circle cx="120" cy="144" r="4.5" fill={accent} opacity="0.75" />
          {/* Editorial hairline caption bars */}
          <line x1="88" y1="234" x2="152" y2="234" stroke={ink} strokeWidth="0.7" opacity="0.28" />
          <line x1="104" y1="244" x2="136" y2="244" stroke={ink} strokeWidth="0.6" opacity="0.2" />
        </svg>
      );

    case 'love-romance':
      return (
        <svg viewBox="0 0 240 300" className="h-full w-full" aria-hidden="true">
          {/* Soft blush backdrop oval */}
          <ellipse cx="120" cy="142" rx="68" ry="86" fill="#FDFBF8" opacity="0.42" />
          {/* Minimalist envelope silhouette */}
          <rect x="52" y="132" width="136" height="92" rx="2" fill="#FDFBF8" fillOpacity="0.75" stroke={ink} strokeWidth="0.8" opacity="0.65" />
          <path d="M52 132L120 182L188 132" fill="none" stroke={ink} strokeWidth="0.75" opacity="0.5" />
          {/* Single-line minimalist botanical bloom rising softly from envelope */}
          <path
            d="M120 132C120 108 118 88 122 68"
            fill="none"
            stroke={ink}
            strokeWidth="0.8"
            opacity="0.55"
          />
          <path
            d="M122 68C108 62 104 46 116 42C126 38 134 46 130 58C138 56 144 68 133 76C128 80 123 76 122 68Z"
            fill={accent}
            fillOpacity="0.32"
            stroke={ink}
            strokeWidth="0.75"
            opacity="0.7"
          />
          <path d="M120 106C106 102 98 92 100 84C110 86 118 94 120 106Z" fill="none" stroke={ink} strokeWidth="0.7" opacity="0.45" />
          <path d="M120 116C134 112 142 104 141 96C131 98 123 106 120 116Z" fill="none" stroke={ink} strokeWidth="0.7" opacity="0.45" />
          {/* Small embossed wax seal */}
          <circle cx="120" cy="182" r="11" fill={accent} opacity="0.72" />
          <circle cx="120" cy="182" r="7.5" fill="none" stroke="#FDFBF8" strokeWidth="0.65" opacity="0.7" />
        </svg>
      );

    case 'friendship':
      return (
        <svg viewBox="0 0 240 300" className="h-full w-full" aria-hidden="true">
          {/* Soft sage circle field */}
          <circle cx="120" cy="148" r="72" fill="#FDFBF8" opacity="0.4" />
          {/* Twin minimalist botanical stems leaning gently together */}
          <path d="M96 232C94 176 102 128 118 82" fill="none" stroke={ink} strokeWidth="0.85" opacity="0.58" />
          <path d="M144 232C146 176 138 128 122 82" fill="none" stroke={ink} strokeWidth="0.85" opacity="0.58" />
          {/* Delicate olive leaves along left stem */}
          <path d="M97 190C80 182 72 170 76 160C88 164 96 176 97 190Z" fill={accent} fillOpacity="0.45" stroke={ink} strokeWidth="0.6" opacity="0.7" />
          <path d="M101 154C84 144 78 130 84 122C95 128 101 140 101 154Z" fill="#FDFBF8" fillOpacity="0.6" stroke={ink} strokeWidth="0.6" opacity="0.65" />
          <path d="M109 118C96 108 92 94 98 88C107 94 111 106 109 118Z" fill={accent} fillOpacity="0.35" stroke={ink} strokeWidth="0.6" opacity="0.65" />
          {/* Delicate olive leaves along right stem */}
          <path d="M143 190C160 182 168 170 164 160C152 164 144 176 143 190Z" fill="#FDFBF8" fillOpacity="0.6" stroke={ink} strokeWidth="0.6" opacity="0.65" />
          <path d="M139 154C156 144 162 130 156 122C145 128 139 140 139 154Z" fill={accent} fillOpacity="0.45" stroke={ink} strokeWidth="0.6" opacity="0.7" />
          <path d="M131 118C144 108 148 94 142 88C133 94 129 106 131 118Z" fill="#FDFBF8" fillOpacity="0.6" stroke={ink} strokeWidth="0.6" opacity="0.65" />
          {/* Tied silk bow line at base */}
          <path d="M90 218Q120 206 150 218" fill="none" stroke={ink} strokeWidth="0.75" opacity="0.45" />
          <line x1="78" y1="248" x2="162" y2="248" stroke={ink} strokeWidth="0.6" opacity="0.2" />
        </svg>
      );

    case 'wedding':
      return (
        <svg viewBox="0 0 240 300" className="h-full w-full" aria-hidden="true">
          {/* Outer couture card silhouette */}
          <rect x="46" y="42" width="148" height="216" rx="2" fill="#FDFBF8" fillOpacity="0.72" stroke={ink} strokeWidth="0.75" opacity="0.45" />
          {/* Sculptural architectural double arch */}
          <path
            d="M66 238V116C66 86.2 90.2 62 120 62C149.8 62 174 86.2 174 116V238"
            fill="none"
            stroke={ink}
            strokeWidth="0.8"
            opacity="0.55"
          />
          <path
            d="M78 238V118C78 94.8 96.8 76 120 76C143.2 76 162 94.8 162 118V238"
            fill={accent}
            fillOpacity="0.12"
            stroke={ink}
            strokeWidth="0.65"
            opacity="0.4"
          />
          {/* Fine serif monogram-inspired diamond ornament (non-text) */}
          <path d="M120 118L130 138L120 158L110 138Z" fill="none" stroke={ink} strokeWidth="0.75" opacity="0.55" />
          <circle cx="120" cy="138" r="2.5" fill={accent} opacity="0.8" />
          {/* Minimalist horizontal suite lines */}
          <line x1="94" y1="186" x2="146" y2="186" stroke={ink} strokeWidth="0.65" opacity="0.32" />
          <line x1="104" y1="198" x2="136" y2="198" stroke={ink} strokeWidth="0.55" opacity="0.24" />
          <line x1="112" y1="210" x2="128" y2="210" stroke={ink} strokeWidth="0.55" opacity="0.2" />
        </svg>
      );

    case 'invitations':
      return (
        <svg viewBox="0 0 240 300" className="h-full w-full" aria-hidden="true">
          {/* Background stacked envelope offset */}
          <rect
            x="64"
            y="72"
            width="124"
            height="162"
            rx="2"
            transform="rotate(7 126 153)"
            fill="#FDFBF8"
            fillOpacity="0.55"
            stroke={ink}
            strokeWidth="0.7"
            opacity="0.4"
          />
          {/* Foreground linen envelope */}
          <rect x="44" y="102" width="144" height="106" rx="2" fill="#FDFBF8" fillOpacity="0.86" stroke={ink} strokeWidth="0.85" opacity="0.7" />
          {/* Envelope top flap */}
          <path d="M44 102L116 158L188 102" fill={accent} fillOpacity="0.18" stroke={ink} strokeWidth="0.75" opacity="0.55" />
          {/* Inner letter sheet peeking above flap */}
          <path d="M62 102V78H170V102" fill="#FDFBF8" stroke={ink} strokeWidth="0.7" opacity="0.5" />
          <line x1="80" y1="90" x2="130" y2="90" stroke={ink} strokeWidth="0.6" opacity="0.28" />
          {/* Embossed dust-blue circular seal */}
          <circle cx="116" cy="158" r="14" fill={accent} opacity="0.78" />
          <circle cx="116" cy="158" r="9.5" fill="none" stroke="#FDFBF8" strokeWidth="0.7" opacity="0.75" />
          <circle cx="116" cy="158" r="2" fill="#FDFBF8" opacity="0.8" />
          {/* Subtle shadow line */}
          <line x1="58" y1="228" x2="178" y2="228" stroke={ink} strokeWidth="0.6" opacity="0.16" />
        </svg>
      );

    case 'festivals':
      return (
        <svg viewBox="0 0 240 300" className="h-full w-full" aria-hidden="true">
          {/* Radiant soft warm halo */}
          <circle cx="120" cy="138" r="74" fill={accent} opacity="0.14" />
          <circle cx="120" cy="138" r="48" fill="#FDFBF8" opacity="0.48" />
          {/* Subtle geometric four-point starlight rays */}
          <path
            d="M120 52L123.5 84L154 88L123.5 92L120 124L116.5 92L86 88L116.5 84Z"
            fill={accent}
            opacity="0.32"
          />
          {/* Minimalist sculptural diya flame */}
          <path
            d="M120 116C120 116 132 132 132 142C132 148.6 126.6 154 120 154C113.4 154 108 148.6 108 142C108 132 120 116 120 116Z"
            fill={accent}
            opacity="0.65"
          />
          <path
            d="M120 128C120 128 126 137 126 142C126 145.3 123.3 148 120 148C116.7 148 114 145.3 114 142C114 137 120 128 120 128Z"
            fill="#FDFBF8"
            opacity="0.9"
          />
          {/* Minimalist curved ceramic vessel */}
          <path
            d="M68 168H172C168 198 147 216 120 216C93 216 72 198 68 168Z"
            fill="#FDFBF8"
            fillOpacity="0.82"
            stroke={ink}
            strokeWidth="0.85"
            opacity="0.72"
          />
          <line x1="88" y1="228" x2="152" y2="228" stroke={ink} strokeWidth="0.6" opacity="0.24" />
          {/* Tiny floating light dots */}
          <circle cx="76" cy="112" r="2" fill={accent} opacity="0.6" />
          <circle cx="168" cy="126" r="1.8" fill={accent} opacity="0.55" />
          <circle cx="158" cy="70" r="1.5" fill={ink} opacity="0.28" />
        </svg>
      );

    case 'special-moments':
    default:
      return (
        <svg viewBox="0 0 240 300" className="h-full w-full" aria-hidden="true">
          {/* Calm stone horizon circle */}
          <circle cx="120" cy="116" r="52" fill="#FDFBF8" opacity="0.5" />
          <circle cx="120" cy="116" r="52" fill="none" stroke={ink} strokeWidth="0.65" opacity="0.2" />
          {/* Minimalist ceramic bud vase */}
          <path
            d="M110 156H130L136 184C144 198 140 226 120 226C100 226 96 198 104 184L110 156Z"
            fill="#FDFBF8"
            fillOpacity="0.82"
            stroke={ink}
            strokeWidth="0.85"
            opacity="0.72"
          />
          {/* Graceful curving botanical branch */}
          <path
            d="M120 156C116 128 124 98 152 72"
            fill="none"
            stroke={ink}
            strokeWidth="0.8"
            opacity="0.58"
          />
          <ellipse cx="136" cy="108" rx="9" ry="4" transform="rotate(-38 136 108)" fill={accent} fillOpacity="0.45" stroke={ink} strokeWidth="0.55" opacity="0.65" />
          <ellipse cx="118" cy="96" rx="8" ry="3.5" transform="rotate(32 118 96)" fill="#FDFBF8" stroke={ink} strokeWidth="0.55" opacity="0.6" />
          <ellipse cx="148" cy="84" rx="7" ry="3.2" transform="rotate(-24 148 84)" fill={accent} fillOpacity="0.4" stroke={ink} strokeWidth="0.55" opacity="0.6" />
          {/* Minimalist river pebble beside vase */}
          <ellipse cx="76" cy="220" rx="15" ry="7" fill={accent} fillOpacity="0.28" stroke={ink} strokeWidth="0.6" opacity="0.45" />
          <line x1="56" y1="240" x2="184" y2="240" stroke={ink} strokeWidth="0.6" opacity="0.2" />
        </svg>
      );
  }
}
