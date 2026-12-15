import {
  Heading1Icon,
  Heading2Icon,
  Heading3Icon,
  Heading4Icon,
  Heading5Icon,
  Heading6Icon,
} from 'lucide-react';
import loadable from '@loadable/component';
import React from 'react';
import { HeadingLevels } from '../../block-type/types';
import { IconProps } from '../types';
import EditorIcon from '../../../ui/EditorIcon';

export const IconAction = loadable(() => import('./action'));
export const IconFeedback = loadable(() => import('./feedback'));
export const IconDecision = loadable(() => import('./decision'));
export const IconDivider = loadable(() => import('./divider'));
export const IconExpand = loadable(() => import('./expand'));
export const IconPanelError = loadable(() => import('./panel-error'));
export const IconPanelNote = loadable(() => import('./panel-note'));
export const IconPanelSuccess = loadable(() => import('./panel-success'));
export const IconPanelWarning = loadable(() => import('./panel-warning'));
export const IconPanel = loadable(() => import('./panel'));
export const IconFallback = loadable(() => import('./fallback'));

type HeadingProps = IconProps & {
  level: HeadingLevels;
};

export function IconHeading({ level }: HeadingProps) {
  switch (level) {
    case 1:
      return <EditorIcon icon={Heading1Icon} />;
    case 2:
      return <EditorIcon icon={Heading2Icon} />;
    case 3:
      return <EditorIcon icon={Heading3Icon} />;
    case 4:
      return <EditorIcon icon={Heading4Icon} />;
    case 5:
      return <EditorIcon icon={Heading5Icon} />;
    default:
      return <EditorIcon icon={Heading6Icon} />;
  }
}
