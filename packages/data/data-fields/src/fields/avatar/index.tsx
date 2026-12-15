import { CircleUserIcon } from 'lucide-react';
import loadable from '@loadable/component';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import FieldIcon from '../../components/FieldIcon';

const mocks = loadable(() => import('./mocks'));

const Avatar: ColumnDef<unknown> = {
  meta: {
    kind: 'avatar',
    name: (
      <FormattedMessage
        defaultMessage="Avatar"
        id="uidu.data-fields.avatar.name"
      />
    ),
    icon: <FieldIcon icon={CircleUserIcon} />,
    description: (
      <FormattedMessage
        defaultMessage="Insert a rounded avatar for the record"
        id="uidu.data-fields.avatar.description"
      />
    ),
    color: '#008080',
    isPrivate: true,
  },
  enableSorting: false,
  mocks,
};

export default Avatar;
