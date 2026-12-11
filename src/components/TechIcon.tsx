import {
  siAstro,
  siAmazonwebservices,
  siClaude,
  siCloudflare,
  siDocker,
  siFastapi,
  siGithubactions,
  siGo,
  siGraphql,
  siHuggingface,
  siJavascript,
  siLangchain,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siOpenai,
  siPostgresql,
  siPrisma,
  siPytorch,
  siPython,
  siReact,
  siRedis,
  siRust,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTerraform,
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
  githubactions: siGithubactions,
  terraform: siTerraform,
  linux: siLinux,
  cloudflare: siCloudflare,
};

/**
 * Brand colors are accurate, but a few logos are almost black.
 * Lift those toward white so they stay legible on a black canvas.
 */
const readableBrandColor = (hex: string) => {
  const value = hex.replace('#', '');
  if (value.length !== 6) return '#EDEDED';

  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

  if (luminance < 0.06) return '#EDEDED';
  if (luminance >= 0.22) return hex;

  const lift = (channel: number) =>
    Math.round(channel + (255 - channel) * 0.55)
      .toString(16)
      .padStart(2, '0');

  return `#${lift(r)}${lift(g)}${lift(b)}`;
};

interface TechIconProps {
  icon: string;
  className?: string;
}

/** Official brand mark rendered in its original brand color. */
export const TechIcon = ({ icon, className }: TechIconProps) => {
  const data = ICONS[icon];
  if (!data) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      style={{ color: readableBrandColor(data.hex) }}
      className={className}
    >
      <path d={data.path} fill="currentColor" />
    </svg>
  );
};
