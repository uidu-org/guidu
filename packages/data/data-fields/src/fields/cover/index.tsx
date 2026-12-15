import { ImageIcon } from 'lucide-react';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import FieldIcon from '../../components/FieldIcon';

const Cover: ColumnDef<unknown> = {
  meta: {
    kind: 'cover',
    name: (
      <FormattedMessage
        defaultMessage="Cover"
        id="uidu.data-fields.cover.name"
      />
    ),
    icon: <FieldIcon icon={ImageIcon} />,
    description: (
      <FormattedMessage
        defaultMessage="Add a cover image to your record"
        id="uidu.data-fields.cover.description"
      />
    ),
    isPrivate: true,
    color: '#87ceeb',
  },
  enableSorting: false,
};

export default Cover;
