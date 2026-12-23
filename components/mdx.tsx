import defaultMdxComponents from 'fumadocs-ui/mdx';
import { List, Terminal, Pencil, type LucideProps } from 'lucide-react';
import type { MDXComponents } from 'mdx/types';

function Icon({
  icon: LucideIcon,
  className,
  ...props
}: { icon: React.ComponentType<LucideProps> } & LucideProps) {
  return (
    <LucideIcon
      aria-hidden="true"
      className={className ?? 'inline size-4 align-[-0.125em]'}
      {...props}
    />
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Pencil,
    Terminal,
    List,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
