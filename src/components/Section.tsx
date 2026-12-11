import type { ReactNode } from 'react';
import { SectionHeader } from './SectionHeader';

interface SectionProps {
  id: string;
  index: string;
  kicker: string;
  label: string;
  meta?: string;
  children: ReactNode;
}

/** Section separated by whitespace; the blue light comes from the page aurora. */
export const Section = ({
  id,
  index,
  kicker,
  label,
  meta,
  children,
}: SectionProps) => (
  <section id={id} className="relative py-12 sm:py-20">
    <SectionHeader index={index} kicker={kicker} label={label} meta={meta} />
    <div className="mt-10 sm:mt-12">{children}</div>
  </section>
);
