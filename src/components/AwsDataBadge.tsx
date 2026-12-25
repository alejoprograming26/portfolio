import type { Language } from '../context/useLanguage';

interface AwsDataBadgeProps {
  lang: Language;
  className?: string;
}

/** Custom SVG badge emulating the AWS certification hexagon for AWS Data Engineering. */
export const AwsDataBadge = ({ lang, className }: AwsDataBadgeProps) => {
  const line1 = lang === 'es' ? 'Ingeniería' : 'Data';
  const line2 = lang === 'es' ? 'de Datos' : 'Engineering';
  const tier = lang === 'es' ? 'FUNDAMENTOS' : 'FUNDAMENTALS';

  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id="aws-badge-grad" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#352fd9" />
          <stop offset="55%" stopColor="#1c2ab3" />
          <stop offset="100%" stopColor="#090d4a" />
        </linearGradient>
      </defs>

      {/* Outer hexagon with bright blue border */}
      <polygon
        points="60,6 107,33 107,87 60,114 13,87 13,33"
        fill="url(#aws-badge-grad)"
        stroke="#388bff"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Top "aws" + orange checkmark hexagon + "certified" */}
      <text
        x="53"
        y="30"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="11"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        letterSpacing="-0.3"
      >
        aws
      </text>
      <polygon
        points="71,21.5 76,24.3 76,29.7 71,32.5 66,29.7 66,24.3"
        fill="#ff9900"
      />
      <path
        d="M68.6 27.1l1.6 1.6 3.2-3.3"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="60"
        y="40"
        textAnchor="middle"
        fill="#e2e8f0"
        fontSize="7.5"
        fontWeight="400"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        certified
      </text>

      {/* Top divider */}
      <line
        x1="28"
        y1="46"
        x2="92"
        y2="46"
        stroke="#ffffff"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />

      {/* Certification title */}
      <text
        x="60"
        y="59.5"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="11"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        letterSpacing="-0.2"
      >
        {line1}
      </text>
      <text
        x="60"
        y="72"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="11"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        letterSpacing="-0.2"
      >
        {line2}
      </text>

      {/* Bottom divider */}
      <line
        x1="28"
        y1="79"
        x2="92"
        y2="79"
        stroke="#ffffff"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />

      {/* Bottom tier label */}
      <text
        x="60"
        y="91"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="6.4"
        fontWeight="600"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        letterSpacing="1.1"
      >
        {tier}
      </text>
    </svg>
  );
};
