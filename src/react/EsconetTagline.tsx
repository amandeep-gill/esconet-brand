import type { HTMLAttributes, ReactElement } from 'react';
import { useEsconetBrand } from './EsconetProvider.js';

export interface EsconetTaglineProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'children'> {
  variant?: 'primary' | 'secondary';
}

/** Renders a brand tagline as plain text (React-escaped). */
export function EsconetTagline({ variant = 'primary', ...rest }: EsconetTaglineProps): ReactElement {
  const { taglines } = useEsconetBrand().tokens;
  return <p {...rest}>{taglines[variant]}</p>;
}
