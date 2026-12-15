import { UsersIcon } from 'lucide-react';
import loadable from '@loadable/component';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import Cell from './Cell';
import FieldIcon from '../../components/FieldIcon';

const Filter = loadable(
  () => import('../../components/filters/SelectFilterForm'),
);

const Member: ColumnDef<unknown> = {
  meta: {
    kind: 'member',
    name: (
      <FormattedMessage
        defaultMessage="Member"
        id="uidu.data-fields.member.name"
      />
    ),
    icon: <FieldIcon icon={UsersIcon} />,
    color: 'hotpink',
    description: (
      <FormattedMessage
        defaultMessage="A collaborator field lets you add collaborators to your records. Collaborators can optionally be notified when they're added."
        id="uidu.data-fields.member.description"
      />
    ),
  },
  // Filter
  cell: Cell,
};

export default Member;
