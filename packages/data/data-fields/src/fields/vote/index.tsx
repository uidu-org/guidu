import { ChartBarIcon } from 'lucide-react';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import FieldIcon from '../../components/FieldIcon';

const Vote: ColumnDef<unknown, object> = {
  meta: {
    kind: 'vote',
    name: (
      <FormattedMessage defaultMessage="Vote" id="uidu.data-fields.vote.name" />
    ),
    icon: <FieldIcon icon={ChartBarIcon} />,
  },
};

export default Vote;
