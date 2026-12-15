import { ListTodoIcon } from 'lucide-react';
import loadable from '@loadable/component';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import Cell from './Cell';
import FieldIcon from '../../components/FieldIcon';

const mocks = loadable(() => import('./mocks'));

const Progress: ColumnDef<unknown, number> = {
  meta: {
    kind: 'progress',
    name: (
      <FormattedMessage
        defaultMessage="Progress"
        id="uidu.data-fields.progress.name"
      />
    ),
    description: (
      <FormattedMessage
        defaultMessage="Show a progress bar with progress value"
        id="uidu.data-fields.progress.description"
      />
    ),
    icon: <FieldIcon icon={ListTodoIcon} />,
    color: '#8fbc8f',
  },
  cell: Cell,
  mocks,
};

export default Progress;
