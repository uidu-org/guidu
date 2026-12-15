import type { LucideIcon, LucideProps } from 'lucide-react';
import React from 'react';

type Props = Omit<LucideProps, 'ref'> & {
  icon: LucideIcon;
};

// Scales with the surrounding font size and stays inline with text, even when a
// CSS reset makes svgs display: block.
export default function EditorIcon({ icon: Icon, style, ...rest }: Props) {
  return (
    <Icon
      size="1em"
      style={{ display: 'inline-block', verticalAlign: '-0.125em', ...style }}
      // eslint-disable-next-line react/jsx-props-no-spreading
      {...rest}
    />
  );
}
