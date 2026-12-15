import { StarIcon } from 'lucide-react';
import loadable from '@loadable/component';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import Cell from './Cell';
import FieldIcon from '../../components/FieldIcon';

const mocks = loadable(() => import('./mocks'));

const Rating: ColumnDef<unknown, number> = {
  meta: {
    kind: 'rating',
    name: (
      <FormattedMessage
        defaultMessage="Rating"
        id="uidu.data-fields.rating.name"
      />
    ),
    description: (
      <FormattedMessage
        defaultMessage="Insert a rating for the column"
        id="uidu.data-fields.rating.description"
      />
    ),
    icon: <FieldIcon icon={StarIcon} />,
    color: '#deb887',
  },
  cell: Cell,
  mocks,
};

export default Rating;
