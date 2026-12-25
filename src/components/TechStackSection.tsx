import { useLanguage } from '../context/useLanguage';
import { getPortfolioContent } from '../data/portfolioData';
import type { Technology } from '../types/portfolio';
import { Section } from './Section';
import { TechIcon } from './TechIcon';

const Chip = ({ name, icon }: Technology) => (
  <span className="group mr-2 flex shrink-0 items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 transition-colors duration-200 hover:border-line-hover hover:bg-surface-hover">
    <TechIcon
      icon={icon}
      className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
    />
    <span className="whitespace-nowrap font-mono text-[11px] font-medium text-fg">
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

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tech.groups.map((group) => (
          <article
            key={group.id}
            className="rounded-lg border border-line bg-surface/60 p-6 transition-[background-color,border-color,box-shadow] duration-200 hover:border-line-hover hover:bg-surface hover:shadow-[0_0_50px_-24px_rgba(37,99,235,0.45)]"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-sm font-medium tracking-[-0.01em] text-fg">
                {group.label}
              </h3>
              <span className="font-mono text-[10px] font-medium text-muted">
                {String(group.items.length).padStart(2, '0')}
              </span>
            </div>

            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
              {group.note}
            </p>

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li
                  key={item.icon}
                  className="group flex items-center gap-2 rounded-md border border-line bg-canvas px-2.5 py-1.5 transition-[border-color,background-color] duration-200 hover:border-line-hover hover:bg-surface-hover"
                >
                  <TechIcon
                    icon={item.icon}
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110"
                  />
                  <span className="font-mono text-[11px] font-medium text-fg">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
};
