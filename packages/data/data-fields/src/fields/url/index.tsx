import { ExternalLinkIcon } from 'lucide-react';
import loadable from '@loadable/component';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import FieldIcon from '../../components/FieldIcon';

const Filter = loadable(
  () => import('../../components/filters/TextFilterForm'),
);

const Url: ColumnDef<unknown, string> = {
  meta: {
    kind: 'url',
    name: (
      <FormattedMessage defaultMessage="Url" id="uidu.data-fields.url.name" />
    ),
    icon: <FieldIcon icon={ExternalLinkIcon} />,
    color: '#B0B480',
    description: (
      <FormattedMessage
        id="uidu.data-fields.url.description"
        defaultMessage="A valid URL (e.g. airtable.com or https://airtable.com/universe)."
      />
    ),
  },
  Filter,
};

export default Url;
