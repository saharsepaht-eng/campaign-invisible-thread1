import type { HTMLAttributes } from 'react';

type SectionMarkupProps = {
  id: string;
  className: string;
  markup: string;
} & Omit<HTMLAttributes<HTMLElement>, 'id' | 'className' | 'dangerouslySetInnerHTML'>;

/** Keeps the reviewed Persian content intact while giving each station its own React boundary. */
export function SectionMarkup({ id, className, markup, ...props }: SectionMarkupProps) {
  return (
    <section
      id={id}
      className={className}
      dangerouslySetInnerHTML={{ __html: markup }}
      {...props}
    />
  );
}
