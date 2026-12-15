import { TypeIcon } from 'lucide-react';
import loadable from '@loadable/component';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import Cell from './Cell';
import FieldIcon from '../../components/FieldIcon';

const Filter = loadable(
  () => import('../../components/filters/TextFilterForm'),
);

const String: ColumnDef<unknown, string> = {
  meta: {
    kind: 'string',
    name: (
      <FormattedMessage
        defaultMessage="String"
        id="uidu.data-fields.string.name"
      />
    ),
    icon: <FieldIcon icon={TypeIcon} />,
    description: (
      <FormattedMessage
        defaultMessage="A single line of text. You can optionally prefill each new cell with a default value"
        id="uidu.data-fields.string.description"
      />
    ),
    color: '#E4BA3F',
  },
  cell: Cell,
  Filter,
};

export default String;
