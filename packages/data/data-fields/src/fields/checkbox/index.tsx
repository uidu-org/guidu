import { SquareCheckIcon } from 'lucide-react';
import loadable from '@loadable/component';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import Cell from './Cell';
import FieldIcon from '../../components/FieldIcon';

const mocks = loadable(() => import('./mocks'));

const Checkbox: ColumnDef<unknown> = {
  meta: {
    kind: 'checkbox',
    name: (
      <FormattedMessage
        defaultMessage="Checkbox"
        id="uidu.data-fields.checkbox.name"
      />
    ),
    icon: <FieldIcon icon={SquareCheckIcon} />,
    description: (
      <FormattedMessage
        defaultMessage="A single checkbox that can be checked or unchecked."
        id="uidu.data-fields.checkbox.description"
      />
    ),
    color: '#C75875',
  },
  cell: Cell,
  mocks,
};

export default Checkbox;
