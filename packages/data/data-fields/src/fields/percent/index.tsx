import { PercentIcon } from 'lucide-react';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import Cell from './Cell';
import FieldIcon from '../../components/FieldIcon';

const Percent: ColumnDef<unknown, number> = {
  meta: {
    kind: 'percent',
    name: (
      <FormattedMessage
        defaultMessage="Percent"
        id="uidu.data-fields.percent.name"
      />
    ),
    description: (
      <FormattedMessage
        defaultMessage="Format a percentage"
        id="uidu.data-fields.percent.description"
      />
    ),
    icon: <FieldIcon icon={PercentIcon} />,
    color: '#bdb76b',
    valueFormatter: (value) => `${value}%`,
  },
  cell: Cell,
  aggregate: 'average',
};

export default Percent;
