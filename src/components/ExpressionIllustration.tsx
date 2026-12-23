import { VISUAL_THEMES, resolveVisualKey } from '@/src/data/visualThemes';
import type { Expression, VisualSceneKey } from '@/src/types/learning';

interface ExpressionIllustrationProps {
  visualKey?: VisualSceneKey;
  expression?: Pick<Expression, 'visualKey' | 'english' | 'unitId' | 'id' | 'keyPhrases'>;
  className?: string;
  compact?: boolean;
  /** Keep false in quiz/matching games so no clue leaks the answer */
  showCaption?: boolean;
  label?: string;
}

const THEME_SURFACE_CLASSES: Record<VisualSceneKey, string> = {
  'phone-call': 'bg-[#EDF4F7] dark:bg-[#12212B]',
  'coffee-catchup': 'bg-[#F7F1E8] dark:bg-[#231C16]',
  'clock-schedule': 'bg-[#EEF2F6] dark:bg-[#151E2E]',
  'office-meeting': 'bg-[#EAF1F2] dark:bg-[#102024]',
  'laptop-work': 'bg-[#EEF2FF] dark:bg-[#161D35]',
  'agreement-handshake': 'bg-[#EBF5F0] dark:bg-[#11241D]',
  'balance-opinion': 'bg-[#F2F3F7] dark:bg-[#181C2B]',
  'road-decision': 'bg-[#F4F1EC] dark:bg-[#211E1A]',
  'compass-direction': 'bg-[#EDF3F3] dark:bg-[#122122]',
  'umbrella-backup': 'bg-[#EDF2F7] dark:bg-[#141D29]',
  'puzzle-solution': 'bg-[#EEF6F5] dark:bg-[#102423]',
  'lightbulb-idea': 'bg-[#FAF5E8] dark:bg-[#242014]',
  'magnifying-detail': 'bg-[#F0F4F8] dark:bg-[#161F2A]',
  'calendar-plan': 'bg-[#EDF3F6] dark:bg-[#131F26]',
  'travel-map': 'bg-[#EEF4F1] dark:bg-[#13211B]',
  'shopping-bag': 'bg-[#F6F1EE] dark:bg-[#221B18]',
  'receipt-refund': 'bg-[#F2F4F3] dark:bg-[#181E1C]',
  'gift-package': 'bg-[#F6F2EC] dark:bg-[#231E17]',
  'message-envelope': 'bg-[#EDF2F7] dark:bg-[#141D2A]',
  'group-friends': 'bg-[#EFF5EF] dark:bg-[#142216]',
  'door-welcome': 'bg-[#F7F2EB] dark:bg-[#241E16]',
  'sun-relief': 'bg-[#F9F5E9] dark:bg-[#252014]',
  'cloud-stress': 'bg-[#F0F2F5] dark:bg-[#181C24]',
  'spark-joy': 'bg-[#EEF6F4] dark:bg-[#11231F]',
  'book-explain': 'bg-[#F3F2EE] dark:bg-[#1E1D19]',
  'stairs-progress': 'bg-[#EAF4F3] dark:bg-[#0F2221]',
  'hourglass-wait': 'bg-[#F4F1EC] dark:bg-[#201D18]',
  'bridge-compromise': 'bg-[#EDF3F4] dark:bg-[#131F22]',
  'wrench-repair': 'bg-[#F0F3F5] dark:bg-[#171E24]',
  'target-goal': 'bg-[#EDF4F4] dark:bg-[#112122]',
  'home-cozy': 'bg-[#F6F1EA] dark:bg-[#221C16]',
  'dinner-table': 'bg-[#F7F1EB] dark:bg-[#231C16]',
  'shield-trust': 'bg-[#EDF4F1] dark:bg-[#12221C]',
  'headphones-listen': 'bg-[#EEF2F6] dark:bg-[#151D28]',
  'flag-milestone': 'bg-[#EEF3F2] dark:bg-[#13201E]',
  'leaf-calm': 'bg-[#EEF5EF] dark:bg-[#132216]',
};

function renderSceneArtwork(key: VisualSceneKey, accent: string, secondary: string) {
  switch (key) {
    case 'phone-call':
      return (
        <g>
          <circle cx="110" cy="60" r="36" fill={secondary} opacity="0.18" />
          <rect x="64" y="20" width="44" height="78" rx="9" fill={accent} />
          <rect x="69" y="29" width="34" height="54" rx="4" fill="#FFFFFF" opacity="0.92" />
          <circle cx="86" cy="90" r="3" fill="#FFFFFF" opacity="0.85" />
          <path d="M122 44c8 6 8 26 0 32" stroke={accent} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M132 36c13 11 13 37 0 48" stroke={secondary} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.85" />
          <rect x="75" y="40" width="22" height="5" rx="2.5" fill={accent} opacity="0.55" />
          <rect x="75" y="51" width="16" height="5" rx="2.5" fill={secondary} opacity="0.65" />
          <circle cx="86" cy="70" r="6" fill={accent} opacity="0.85" />
        </g>
      );
    case 'coffee-catchup':
      return (
        <g>
          <ellipse cx="96" cy="93" rx="52" ry="7" fill={accent} opacity="0.16" />
          <rect x="52" y="48" width="40" height="40" rx="6" fill={accent} />
          <path d="M92 56h9a8 8 0 0 1 0 16h-9" stroke={accent} strokeWidth="4.5" fill="none" />
          <rect x="48" y="88" width="52" height="5" rx="2.5" fill={secondary} />
          <path d="M64 41c-3-6 4-9 1-16M77 41c-3-6 4-9 1-16" stroke={secondary} strokeWidth="3" strokeLinecap="round" fill="none" />
          <rect x="112" y="54" width="32" height="34" rx="5" fill={secondary} opacity="0.9" />
          <path d="M144 61h7a6 6 0 0 1 0 12h-7" stroke={secondary} strokeWidth="4" fill="none" />
          <path d="M126 47c-2-5 3-7 1-13" stroke={accent} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
        </g>
      );
    case 'clock-schedule':
      return (
        <g>
          <circle cx="96" cy="58" r="39" fill={secondary} opacity="0.16" />
          <circle cx="96" cy="58" r="32" fill="#FFFFFF" stroke={accent} strokeWidth="5" />
          <line x1="96" y1="58" x2="96" y2="38" stroke={accent} strokeWidth="4.5" strokeLinecap="round" />
          <line x1="96" y1="58" x2="112" y2="66" stroke={secondary} strokeWidth="4" strokeLinecap="round" />
          <circle cx="96" cy="58" r="4" fill={accent} />
          <circle cx="96" cy="31" r="2.2" fill={accent} />
          <circle cx="123" cy="58" r="2.2" fill={accent} />
          <circle cx="96" cy="85" r="2.2" fill={accent} />
          <circle cx="69" cy="58" r="2.2" fill={accent} />
          <path d="M140 34l8-8M146 43l9-2" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'office-meeting':
      return (
        <g>
          <rect x="44" y="20" width="104" height="58" rx="6" fill="#FFFFFF" stroke={accent} strokeWidth="3.5" />
          <rect x="56" y="34" width="28" height="32" rx="3" fill={secondary} opacity="0.28" />
          <rect x="61" y="50" width="6" height="12" rx="1.5" fill={accent} />
          <rect x="70" y="42" width="6" height="20" rx="1.5" fill={secondary} />
          <rect x="94" y="36" width="40" height="5" rx="2.5" fill={accent} opacity="0.65" />
          <rect x="94" y="47" width="32" height="4" rx="2" fill={secondary} opacity="0.7" />
          <rect x="94" y="57" width="24" height="4" rx="2" fill={accent} opacity="0.35" />
          <rect x="58" y="88" width="76" height="8" rx="4" fill={accent} opacity="0.85" />
          <circle cx="72" cy="84" r="7" fill={secondary} />
          <circle cx="96" cy="84" r="7" fill={accent} />
          <circle cx="120" cy="84" r="7" fill={secondary} opacity="0.8" />
        </g>
      );
    case 'laptop-work':
      return (
        <g>
          <rect x="52" y="26" width="88" height="54" rx="6" fill={accent} />
          <rect x="58" y="32" width="76" height="42" rx="3" fill="#FFFFFF" opacity="0.94" />
          <rect x="66" y="40" width="32" height="5" rx="2.5" fill={accent} opacity="0.75" />
          <rect x="66" y="50" width="58" height="4" rx="2" fill={secondary} opacity="0.5" />
          <rect x="66" y="59" width="44" height="4" rx="2" fill={secondary} opacity="0.35" />
          <circle cx="118" cy="43" r="6" fill={secondary} opacity="0.75" />
          <path d="M36 82h120l-8 12H44l-8-12z" fill={accent} opacity="0.85" />
          <rect x="80" y="85" width="32" height="4" rx="2" fill="#FFFFFF" opacity="0.55" />
        </g>
      );
    case 'agreement-handshake':
      return (
        <g>
          <circle cx="96" cy="58" r="38" fill={secondary} opacity="0.18" />
          <path d="M40 58l24-16 20 12 24-12 26 18" stroke={accent} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M62 66l18 16a8 8 0 0 0 11 0l22-18" stroke={secondary} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="96" cy="28" r="9" fill={accent} />
          <path d="M92 28l3 3 6-6" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      );
    case 'balance-opinion':
      return (
        <g>
          <rect x="93" y="26" width="6" height="62" rx="3" fill={accent} />
          <rect x="70" y="86" width="52" height="8" rx="4" fill={accent} />
          <path d="M52 40h88" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          <path d="M58 40l-14 26h28l-14-26z" fill={secondary} opacity="0.85" />
          <path d="M134 40l-14 26h28l-14-26z" fill={accent} opacity="0.8" />
          <circle cx="96" cy="26" r="6" fill={secondary} />
          <circle cx="58" cy="58" r="7" fill="#FFFFFF" opacity="0.9" />
          <circle cx="134" cy="58" r="7" fill="#FFFFFF" opacity="0.9" />
        </g>
      );
    case 'road-decision':
      return (
        <g>
          <rect x="92" y="24" width="8" height="72" rx="3" fill={accent} />
          <path d="M92 34H50l-12 10 12 10h42V34z" fill={secondary} />
          <path d="M100 50h42l12 10-12 10h-42V50z" fill={accent} />
          <ellipse cx="96" cy="96" rx="36" ry="5" fill={accent} opacity="0.2" />
          <circle cx="66" cy="44" r="3.5" fill="#FFFFFF" opacity="0.85" />
          <circle cx="126" cy="60" r="3.5" fill="#FFFFFF" opacity="0.85" />
        </g>
      );
    case 'compass-direction':
      return (
        <g>
          <circle cx="96" cy="58" r="38" fill={secondary} opacity="0.18" />
          <circle cx="96" cy="58" r="30" fill="#FFFFFF" stroke={accent} strokeWidth="4.5" />
          <polygon points="96,34 105,58 96,52 87,58" fill={accent} />
          <polygon points="96,82 105,58 96,64 87,58" fill={secondary} />
          <circle cx="96" cy="58" r="4" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <circle cx="96" cy="24" r="4" fill={secondary} />
        </g>
      );
    case 'umbrella-backup':
      return (
        <g>
          <path d="M46 60a50 42 0 0 1 100 0H46z" fill={accent} />
          <path d="M71 60a25 42 0 0 1 50 0H71z" fill={secondary} opacity="0.85" />
          <path d="M96 18v58a9 9 0 0 1-18 0" stroke={accent} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M42 32l-4 10M60 22l-4 10M142 26l-4 10M154 44l-4 10" stroke={secondary} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </g>
      );
    case 'puzzle-solution':
      return (
        <g>
          <rect x="52" y="34" width="42" height="42" rx="6" fill={accent} />
          <circle cx="94" cy="55" r="9" fill={accent} />
          <rect x="98" y="38" width="42" height="42" rx="6" fill={secondary} />
          <circle cx="119" cy="38" r="9" fill={secondary} />
          <circle cx="73" cy="55" r="6" fill="#FFFFFF" opacity="0.85" />
          <path d="M113 59l4 4 9-9" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      );
    case 'lightbulb-idea':
      return (
        <g>
          <circle cx="96" cy="48" r="30" fill={secondary} opacity="0.22" />
          <path d="M74 48a22 22 0 1 1 44 0c0 10-7 16-10 24H84c-3-8-10-14-10-24z" fill={secondary} />
          <rect x="84" y="75" width="24" height="10" rx="4" fill={accent} />
          <rect x="88" y="88" width="16" height="5" rx="2.5" fill={accent} opacity="0.75" />
          <path d="M96 14v8M56 48h8M128 48h8M68 22l6 6M124 22l-6 6" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M90 54c0-6 12-6 12 0" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'magnifying-detail':
      return (
        <g>
          <rect x="44" y="26" width="66" height="62" rx="6" fill="#FFFFFF" stroke={secondary} strokeWidth="3" />
          <rect x="54" y="38" width="38" height="5" rx="2.5" fill={accent} opacity="0.45" />
          <rect x="54" y="49" width="46" height="4" rx="2" fill={secondary} opacity="0.5" />
          <rect x="54" y="60" width="30" height="4" rx="2" fill={secondary} opacity="0.4" />
          <rect x="54" y="71" width="40" height="4" rx="2" fill={accent} opacity="0.3" />
          <circle cx="110" cy="56" r="24" fill="#FFFFFF" fillOpacity="0.92" stroke={accent} strokeWidth="5.5" />
          <line x1="127" y1="73" x2="146" y2="92" stroke={accent} strokeWidth="7" strokeLinecap="round" />
          <circle cx="104" cy="50" r="6" fill={secondary} opacity="0.35" />
        </g>
      );
    case 'calendar-plan':
      return (
        <g>
          <rect x="52" y="28" width="88" height="68" rx="8" fill="#FFFFFF" stroke={accent} strokeWidth="3.5" />
          <rect x="52" y="28" width="88" height="20" rx="8" fill={accent} />
          <rect x="70" y="18" width="7" height="16" rx="3.5" fill={secondary} />
          <rect x="115" y="18" width="7" height="16" rx="3.5" fill={secondary} />
          <rect x="66" y="58" width="14" height="12" rx="3" fill={secondary} opacity="0.35" />
          <rect x="89" y="58" width="14" height="12" rx="3" fill={accent} />
          <rect x="112" y="58" width="14" height="12" rx="3" fill={secondary} opacity="0.35" />
          <rect x="66" y="76" width="14" height="11" rx="3" fill={secondary} opacity="0.25" />
          <rect x="89" y="76" width="14" height="11" rx="3" fill={secondary} opacity="0.55" />
          <rect x="112" y="76" width="14" height="11" rx="3" fill={secondary} opacity="0.25" />
        </g>
      );
    case 'travel-map':
      return (
        <g>
          <path d="M40 34l36-10 40 12 36-10v62l-36 10-40-12-36 10V34z" fill="#FFFFFF" stroke={accent} strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="76" y1="24" x2="76" y2="86" stroke={secondary} strokeWidth="2.5" opacity="0.6" />
          <line x1="116" y1="36" x2="116" y2="98" stroke={secondary} strokeWidth="2.5" opacity="0.6" />
          <path d="M58 70c18-10 26-28 50-16s20-16 26-14" stroke={accent} strokeWidth="3.5" strokeDasharray="5 5" fill="none" strokeLinecap="round" />
          <circle cx="58" cy="70" r="6" fill={secondary} />
          <path d="M128 24c-7 0-12 5-12 12 0 10 12 20 12 20s12-10 12-20c0-7-5-12-12-12z" fill={accent} />
          <circle cx="128" cy="36" r="4" fill="#FFFFFF" />
        </g>
      );
    case 'shopping-bag':
      return (
        <g>
          <ellipse cx="96" cy="94" rx="44" ry="6" fill={accent} opacity="0.16" />
          <path d="M62 42h68l8 50H54l8-50z" fill={accent} />
          <path d="M78 42V32a18 18 0 0 1 36 0v10" stroke={secondary} strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="78" y="58" width="36" height="18" rx="4" fill="#FFFFFF" opacity="0.88" />
          <circle cx="88" cy="67" r="3" fill={accent} />
          <rect x="95" y="65" width="12" height="4" rx="2" fill={secondary} />
        </g>
      );
    case 'receipt-refund':
      return (
        <g>
          <path d="M64 20h64v74l-8-6-8 6-8-6-8 6-8-6-8 6-8-6-8 6V20z" fill="#FFFFFF" stroke={accent} strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="76" y="34" width="40" height="5" rx="2.5" fill={accent} opacity="0.7" />
          <rect x="76" y="46" width="28" height="4" rx="2" fill={secondary} opacity="0.75" />
          <rect x="76" y="57" width="40" height="4" rx="2" fill={secondary} opacity="0.55" />
          <circle cx="124" cy="70" r="15" fill={accent} />
          <path d="M128 66a6 6 0 1 0 1 7" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <polygon points="124,62 132,63 128,70" fill="#FFFFFF" />
        </g>
      );
    case 'gift-package':
      return (
        <g>
          <rect x="52" y="44" width="88" height="48" rx="6" fill={accent} />
          <rect x="46" y="34" width="100" height="16" rx="4" fill={secondary} />
          <rect x="90" y="34" width="12" height="58" fill="#FFFFFF" opacity="0.88" />
          <path d="M96 34c-14-18-30-6-12 0" stroke={accent} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M96 34c14-18 30-6 12 0" stroke={accent} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'message-envelope':
      return (
        <g>
          <rect x="46" y="30" width="100" height="62" rx="8" fill="#FFFFFF" stroke={accent} strokeWidth="4" />
          <path d="M48 34l48 34 48-34" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="136" cy="30" r="12" fill={secondary} />
          <path d="M132 30l3 3 6-6" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      );
    case 'group-friends':
      return (
        <g>
          <circle cx="96" cy="38" r="14" fill={accent} />
          <path d="M68 88c0-18 12-30 28-30s28 12 28 30" fill={accent} opacity="0.9" />
          <circle cx="58" cy="46" r="11" fill={secondary} />
          <path d="M38 88c0-14 9-24 20-24s18 8 20 20" fill={secondary} opacity="0.82" />
          <circle cx="134" cy="46" r="11" fill={secondary} />
          <path d="M114 84c2-12 9-20 20-20s20 10 20 24" fill={secondary} opacity="0.82" />
        </g>
      );
    case 'door-welcome':
      return (
        <g>
          <rect x="64" y="20" width="64" height="74" rx="5" fill={accent} />
          <rect x="74" y="30" width="44" height="64" rx="3" fill={secondary} opacity="0.9" />
          <path d="M118 30L92 38v56l26-6V30z" fill="#FFFFFF" opacity="0.88" />
          <circle cx="101" cy="64" r="3.5" fill={accent} />
          <ellipse cx="96" cy="96" rx="46" ry="5" fill={accent} opacity="0.2" />
        </g>
      );
    case 'sun-relief':
      return (
        <g>
          <circle cx="96" cy="58" r="42" fill={secondary} opacity="0.16" />
          <circle cx="96" cy="58" r="24" fill={secondary} />
          <circle cx="96" cy="58" r="16" fill={accent} opacity="0.88" />
          <path d="M96 14v12M96 90v12M52 58h12M128 58h12M65 27l8 8M119 81l8 8M127 27l-8 8M73 81l-8 8" stroke={accent} strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'cloud-stress':
      return (
        <g>
          <path d="M58 68h74a18 18 0 0 0 2-36 26 26 0 0 0-50-6 20 20 0 0 0-26 42z" fill={accent} opacity="0.88" />
          <path d="M84 68l-6 14h10l-4 14 16-20H90l8-8H84z" fill={secondary} />
          <circle cx="66" cy="84" r="3.5" fill={secondary} />
          <circle cx="124" cy="84" r="3.5" fill={secondary} />
        </g>
      );
    case 'spark-joy':
      return (
        <g>
          <circle cx="96" cy="58" r="36" fill={secondary} opacity="0.16" />
          <path d="M96 20l9 28 29 9-29 9-9 28-9-28-29-9 29-9 9-28z" fill={accent} />
          <path d="M138 26l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9z" fill={secondary} />
          <path d="M52 72l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7z" fill={secondary} />
          <circle cx="96" cy="57" r="6" fill="#FFFFFF" opacity="0.9" />
        </g>
      );
    case 'book-explain':
      return (
        <g>
          <path d="M44 30c20-4 36 0 52 10 16-10 32-14 52-10v56c-20-4-36 0-52 10-16-10-32-14-52-10V30z" fill="#FFFFFF" stroke={accent} strokeWidth="4" strokeLinejoin="round" />
          <line x1="96" y1="40" x2="96" y2="96" stroke={accent} strokeWidth="3.5" />
          <rect x="56" y="46" width="28" height="4" rx="2" fill={secondary} />
          <rect x="56" y="57" width="24" height="4" rx="2" fill={accent} opacity="0.45" />
          <rect x="56" y="68" width="28" height="4" rx="2" fill={secondary} opacity="0.6" />
          <rect x="108" y="46" width="28" height="4" rx="2" fill={accent} opacity="0.65" />
          <rect x="108" y="57" width="22" height="4" rx="2" fill={secondary} opacity="0.7" />
          <rect x="108" y="68" width="26" height="4" rx="2" fill={accent} opacity="0.35" />
        </g>
      );
    case 'stairs-progress':
      return (
        <g>
          <path d="M44 88h26V70h26V52h26V34h26v54H44z" fill={accent} />
          <path d="M46 66l24-22 18 10 30-28" stroke={secondary} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <polygon points="118,22 128,24 124,34" fill={secondary} />
          <circle cx="46" cy="66" r="4" fill={secondary} />
        </g>
      );
    case 'hourglass-wait':
      return (
        <g>
          <rect x="64" y="20" width="64" height="7" rx="3.5" fill={accent} />
          <rect x="64" y="89" width="64" height="7" rx="3.5" fill={accent} />
          <path d="M72 27c0 22 24 22 24 31s-24 9-24 31h48c0-22-24-22-24-31s24-9 24-31H72z" fill="#FFFFFF" stroke={accent} strokeWidth="3.5" />
          <path d="M80 34h32c-4 12-16 14-16 20s-12-8-16-20z" fill={secondary} opacity="0.85" />
          <path d="M80 86h32c-2-10-10-14-16-18-6 4-14 8-16 18z" fill={secondary} />
        </g>
      );
    case 'bridge-compromise':
      return (
        <g>
          <rect x="34" y="54" width="124" height="10" rx="4" fill={accent} />
          <path d="M44 90V64a22 22 0 0 1 44 0v26M104 90V64a22 22 0 0 1 44 0v26" stroke={secondary} strokeWidth="5" fill="none" />
          <path d="M42 54l16-18 38 18 38-18 16 18" stroke={accent} strokeWidth="3.5" strokeLinejoin="round" fill="none" />
          <circle cx="96" cy="40" r="6" fill={secondary} />
        </g>
      );
    case 'wrench-repair':
      return (
        <g>
          <circle cx="96" cy="58" r="36" fill={secondary} opacity="0.16" />
          <path d="M114 28a18 18 0 0 0-21 23l-34 34a7 7 0 0 0 10 10l34-34a18 18 0 0 0 23-21l-11 11-12-12 11-11z" fill={accent} />
          <circle cx="72" cy="82" r="3.5" fill="#FFFFFF" opacity="0.85" />
          <rect x="112" y="68" width="24" height="24" rx="5" fill={secondary} opacity="0.8" />
          <path d="M118 80l4 4 8-8" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      );
    case 'target-goal':
      return (
        <g>
          <circle cx="96" cy="58" r="36" fill={accent} opacity="0.16" />
          <circle cx="96" cy="58" r="28" fill="#FFFFFF" stroke={accent} strokeWidth="6" />
          <circle cx="96" cy="58" r="16" fill={secondary} opacity="0.85" />
          <circle cx="96" cy="58" r="7" fill={accent} />
          <line x1="126" y1="28" x2="98" y2="56" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <polygon points="122,24 134,20 130,32" fill={secondary} />
        </g>
      );
    case 'home-cozy':
      return (
        <g>
          <polygon points="96,20 42,58 150,58" fill={accent} />
          <rect x="54" y="54" width="84" height="40" rx="4" fill="#FFFFFF" stroke={accent} strokeWidth="3.5" />
          <rect x="86" y="68" width="20" height="26" rx="3" fill={secondary} />
          <rect x="64" y="66" width="14" height="14" rx="2" fill={accent} opacity="0.3" />
          <rect x="114" y="66" width="14" height="14" rx="2" fill={accent} opacity="0.3" />
        </g>
      );
    case 'dinner-table':
      return (
        <g>
          <ellipse cx="96" cy="70" rx="52" ry="18" fill={secondary} opacity="0.3" />
          <circle cx="96" cy="60" r="28" fill="#FFFFFF" stroke={accent} strokeWidth="4" />
          <circle cx="96" cy="60" r="18" fill={secondary} opacity="0.4" />
          <line x1="50" y1="32" x2="50" y2="86" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <path d="M44 32v14h12V32" stroke={accent} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M140 32c6 8 6 20 0 28v26" stroke={accent} strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'shield-trust':
      return (
        <g>
          <path d="M96 18l38 14v24c0 24-16 36-38 44-22-8-38-20-38-44V32l38-14z" fill={accent} />
          <path d="M96 28l27 10v18c0 17-11 26-27 32-16-6-27-15-27-32V38l27-10z" fill={secondary} opacity="0.35" />
          <path d="M82 58l10 10 20-22" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      );
    case 'headphones-listen':
      return (
        <g>
          <path d="M56 64V54a40 40 0 0 1 80 0v10" stroke={accent} strokeWidth="7" fill="none" strokeLinecap="round" />
          <rect x="46" y="58" width="18" height="32" rx="7" fill={secondary} />
          <rect x="128" y="58" width="18" height="32" rx="7" fill={secondary} />
          <path d="M80 68v-12M92 74V50M104 68v-12M114 64v-4" stroke={accent} strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'flag-milestone':
      return (
        <g>
          <line x1="66" y1="20" x2="66" y2="96" stroke={accent} strokeWidth="5.5" strokeLinecap="round" />
          <path d="M68 24h64l-14 18 14 18H68V24z" fill={accent} />
          <circle cx="96" cy="42" r="7" fill={secondary} />
          <rect x="46" y="90" width="40" height="6" rx="3" fill={secondary} />
        </g>
      );
    case 'leaf-calm':
      return (
        <g>
          <circle cx="96" cy="58" r="38" fill={secondary} opacity="0.16" />
          <path d="M58 84c0-38 26-62 74-64-2 46-26 70-74 64z" fill={accent} />
          <path d="M58 84c20-20 40-36 74-64" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.85" />
          <path d="M78 64l-6-16M96 50l16 4" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        </g>
      );
  }
}

export function ExpressionIllustration({
  visualKey,
  expression,
  className = '',
  compact = false,
  showCaption = false,
  label,
}: ExpressionIllustrationProps) {
  const key = visualKey ?? (expression ? resolveVisualKey(expression) : 'compass-direction');
  const theme = VISUAL_THEMES[key] ?? VISUAL_THEMES['compass-direction'];
  const surfaceClass = THEME_SURFACE_CLASSES[key] ?? THEME_SURFACE_CLASSES['compass-direction'];
  const captionText = label ?? theme.labelAr;

  return (
    <figure
      className={`relative overflow-hidden rounded-xl border border-slate-200/80 dark:border-slate-700/80 ${surfaceClass} ${className}`}
      aria-label={showCaption ? captionText : 'رسم توضيحي مرتبط بالمعنى'}
    >
      <svg
        viewBox="0 0 192 116"
        className={`w-full block ${compact ? 'h-24' : 'h-32 sm:h-36'}`}
        role="img"
        aria-hidden={!showCaption}
      >
        <defs>
          <pattern
            id={`grid-${key}`}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 16 0 L 0 0 0 16"
              fill="none"
              stroke={theme.accent}
              strokeOpacity="0.07"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="192" height="116" fill={`url(#grid-${key})`} />
        <circle cx="24" cy="20" r="24" fill={theme.secondary} opacity="0.1" />
        <circle cx="176" cy="100" r="28" fill={theme.accent} opacity="0.08" />
        {renderSceneArtwork(key, theme.accent, theme.secondary)}
      </svg>
      {showCaption && (
        <figcaption
          dir="rtl"
          className="px-3 py-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 border-t border-slate-200/60 dark:border-slate-700/60 bg-white/75 dark:bg-slate-900/65 text-center truncate"
        >
          {captionText}
        </figcaption>
      )}
    </figure>
  );
}
