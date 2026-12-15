import { MenuIcon } from 'lucide-react';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import FieldIcon from '../../components/FieldIcon';

const Collection: ColumnDef<unknown> = {
  meta: {
    kind: 'collection',
    name: (
      <FormattedMessage
        id="uidu.data-fields.collection.name"
        defaultMessage="Collection"
      />
    ),
    icon: <FieldIcon icon={MenuIcon} />,
    description: (
      <FormattedMessage
        id="uidu.data-fields.collection.description"
        defaultMessage="A collection is a list of items with one or more fields."
      />
    ),
    color: '#73BEC8',
  },
  mocks: {
    value: 'foo',
    options: [
      { id: 'foo', name: 'foo' },
      { id: 'bar', name: 'bar' },
    ],
  },
};

export default Collection;
