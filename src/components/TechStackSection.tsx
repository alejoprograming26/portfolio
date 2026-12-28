import { useLanguage } from '../context/useLanguage';
import { getPortfolioContent } from '../data/portfolioData';
import type { Technology } from '../types/portfolio';
import { Section } from './Section';
import { TechIcon } from './TechIcon';
import { TiltCard } from './TiltCard';

const Chip = ({ name, icon }: Technology) => (
  <span className="group mr-2 flex shrink-0 items-center gap-2 rounded-md border border-line/70 bg-transparent px-3 py-2 transition-[background-color,border-color] duration-200 hover:border-line-hover hover:bg-surface">
    <TechIcon
      icon={icon}
      className="h-4 w-4 opacity-45 grayscale transition-[opacity,filter,transform] duration-200 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0"
    />
    <span className="whitespace-nowrap font-mono text-[11px] font-medium text-muted transition-colors duration-200 group-hover:text-fg">
      {name}
    </span>
  </span>
);

/** Decorative infinite carousel; the full list lives in the catalog below. */
const MarqueeRow = ({
  items,
  direction,
}: {
  items: Technology[];
  direction: 'left' | 'right';
}) => (
  <div className="marquee" aria-hidden="true">
    <div
      className="marquee-track flex w-max items-center py-2"
      data-direction={direction}
    >
      {[...items, ...items].map((item, index) => (
        <span
          key={`${item.icon}-${index}`}
          className={index >= items.length ? 'marquee-clone contents' : 'contents'}
        >
          <Chip {...item} />
        </span>
      ))}
    </div>
  </div>
);

export const TechStackSection = () => {
  const { lang } = useLanguage();
  const { tech } = getPortfolioContent(lang);
  const technologies = tech.groups.flatMap((group) => group.items);
  const total = technologies.length;
  const rows = [
    technologies.filter((_, index) => index % 2 === 0),
    technologies.filter((_, index) => index % 2 === 1),
  ];

  return (
    <Section
      id="conocimientos"
      index="01"
      kicker={tech.kicker}
      label={tech.label}
      meta={`${total} ${tech.metaSuffix}`}
    >
      <div className="flex flex-col gap-1">
        {rows.map((row, index) => {
          const direction = index === 0 ? 'left' : 'right';
          return <MarqueeRow key={direction} items={row} direction={direction} />;
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {tech.groups.map((group, groupIndex) => (
          <TiltCard
            key={group.id}
            maxTilt={5}
            className="rounded-lg border border-line bg-surface/60 p-5 hover:border-line-hover hover:bg-surface hover:shadow-[0_0_50px_-24px_rgba(37,99,235,0.45)] sm:p-6"
          >
            <div className="flex flex-1 flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[10px] font-medium text-accent">
                    {String(groupIndex + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-sm font-medium tracking-[-0.01em] text-fg">
                    {group.label}
                  </h3>
                </div>

                <span className="font-mono text-[10px] font-medium text-muted">
                  {String(group.items.length).padStart(2, '0')}
                </span>
              </div>

              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                {group.note}
              </p>

              {group.highlights && group.highlights.length > 0 && (
                <ul className="mt-4 space-y-1.5">
                  {group.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted"
                    >
                      <span
                        className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <ul className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
              {group.items.map((item) => (
                <li
                  key={item.icon}
                  className="group inline-flex items-center gap-2 rounded-md border border-line bg-canvas px-2.5 py-1.5 transition-[border-color,background-color] duration-200 hover:border-line-hover hover:bg-surface-hover"
                >
                  <TechIcon
                    icon={item.icon}
                    className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                  />
                  <span className="font-mono text-[11px] font-medium text-fg">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
            </div>
          </TiltCard>
        ))}
      </div>
    </Section>
  );
};
