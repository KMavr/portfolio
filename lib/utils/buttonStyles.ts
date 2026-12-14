import { cn } from '@/lib/utils/cn';

const base = cn(
  'rounded-full px-4 py-1.5 text-sm font-medium',
  'whitespace-nowrap transition-colors active:translate-y-px',
);

export const buttonStyles = {
  primary: cn(base, 'bg-accent hover:bg-accent-hover text-paper'),
  secondary: cn(base, 'border-accent text-accent hover:bg-accent hover:text-paper border'),
};
