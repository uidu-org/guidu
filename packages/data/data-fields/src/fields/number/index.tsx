import { HashIcon } from 'lucide-react';
import loadable from '@loadable/component';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import Cell from './Cell';
import FieldIcon from '../../components/FieldIcon';

const Filter = loadable(
  () => import('../../components/filters/NumberFilterForm'),
);

const Number: ColumnDef<unknown, number> = {
  meta: {
    kind: 'number',
    name: (
      <FormattedMessage
        defaultMessage="Number"
        id="uidu.data-fields.number.name"
      />
    ),
    description: (
      <FormattedMessage
        defaultMessage="Integer or decimal number"
        id="uidu.data-fields.number.description"
      />
    ),
    icon: <FieldIcon icon={HashIcon} />,
    color: '#9291D0',
  },
  cell: Cell,
  Filter,
};

export default Number;
