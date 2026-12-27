import type { CSSProperties } from 'react';
import {
  siAlpinedotjs,
  siAstro,
  siAmazonwebservices,
  siAxios,
  siChartdotjs,
  siClaude,
  siCloudflare,
  siCloudinary,
  siDocker,
  siExpress,
  siFastapi,
  siGit,
  siGithubactions,
  siGo,
  siGraphql,
  siHuggingface,
  siJavascript,
  siJsonwebtokens,
  siLangchain,
  siLaravel,
  siLinux,
  siLivewire,
  siLucide,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siOpenai,
  siPhp,
  siPostgresql,
  siPrisma,
  siPusher,
  siPytorch,
  siPython,
  siReact,
  siReactquery,
  siReactrouter,
  siRedis,
  siRust,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTerraform,
  siTurso,
  siTypescript,
  siVercel,
  siVite,
} from 'simple-icons';

interface SimpleIconData {
  title: string;
  path: string;
  hex: string;
}

const ICONS: Record<string, SimpleIconData> = {
  typescript: siTypescript,
  javascript: siJavascript,
  python: siPython,
  go: siGo,
  rust: siRust,
  react: siReact,
  nextdotjs: siNextdotjs,
  tailwindcss: siTailwindcss,
  vite: siVite,
  astro: siAstro,
  nodedotjs: siNodedotjs,
  fastapi: siFastapi,
  graphql: siGraphql,
  prisma: siPrisma,
  redis: siRedis,
  postgresql: siPostgresql,
  mysql: siMysql,
  mongodb: siMongodb,
  supabase: siSupabase,
  sqlite: siSqlite,
  openai: siOpenai,
  claude: siClaude,
  langchain: siLangchain,
  huggingface: siHuggingface,
  pytorch: siPytorch,
  ollama: siOllama,
  docker: siDocker,
  aws: siAmazonwebservices,
  vercel: siVercel,
  git: siGit,
  githubactions: siGithubactions,
  terraform: siTerraform,
  linux: siLinux,
  cloudflare: siCloudflare,
  laravel: siLaravel,
  php: siPhp,
  livewire: siLivewire,
  alpinedotjs: siAlpinedotjs,
  chartdotjs: siChartdotjs,
  lucide: siLucide,
  reactrouter: siReactrouter,
  express: siExpress,
  reactquery: siReactquery,
  axios: siAxios,
  pusher: siPusher,
  turso: siTurso,
  jsonwebtokens: siJsonwebtokens,
  cloudinary: siCloudinary,
};

/**
 * Compute readable icon colors for both dark and light backgrounds.
 * Dark-mode lifts near-black icons toward white; light-mode darkens near-white
 * icons so logos like Next.js, Rust, Ollama, Prisma, and OpenAI stay sharp.
 */
const normalizeHex = (hex: string) => (hex.startsWith('#') ? hex : `#${hex}`);

const parseRgb = (hex: string): [number, number, number] | null => {
  const value = hex.replace('#', '');
  if (value.length !== 6) return null;
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ];
};

const getLuminance = (r: number, g: number, b: number) =>
  (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

const readableDarkColor = (hex: string) => {
  const normalized = normalizeHex(hex);
  const rgb = parseRgb(normalized);
  if (!rgb) return '#F1F5F9';
  const [r, g, b] = rgb;
  const luminance = getLuminance(r, g, b);

  if (luminance < 0.06) return '#F1F5F9';
  if (luminance >= 0.22) return normalized;

  const lift = (channel: number) =>
    Math.round(channel + (255 - channel) * 0.55)
      .toString(16)
      .padStart(2, '0');

  return `#${lift(r)}${lift(g)}${lift(b)}`;
};

const readableLightColor = (hex: string) => {
  const normalized = normalizeHex(hex);
  const rgb = parseRgb(normalized);
  if (!rgb) return '#0F172A';
  const [r, g, b] = rgb;
  const luminance = getLuminance(r, g, b);

  if (luminance > 0.78) return '#1E293B';
  if (luminance <= 0.55) return normalized;

  const darken = (channel: number) =>
    Math.round(channel * 0.62)
      .toString(16)
      .padStart(2, '0');

  return `#${darken(r)}${darken(g)}${darken(b)}`;
};

interface TechIconProps {
  icon: string;
  className?: string;
}

/** Official brand mark rendered with adaptive contrast for light and dark modes. */
export const TechIcon = ({ icon, className }: TechIconProps) => {
  const data = ICONS[icon];
  if (!data) return null;

  const style = {
    '--icon-dark': readableDarkColor(data.hex),
    '--icon-light': readableLightColor(data.hex),
  } as CSSProperties;

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      style={style}
      className={`tech-icon ${className ?? ''}`}
    >
      <path d={data.path} fill="currentColor" />
    </svg>
  );
};
